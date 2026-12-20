import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch({headless:true});
const origin=process.env.APP_URL??'http://127.0.0.1:8765';
try{
  for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce',serviceWorkers:'block'});
    // Exercita a ação real e mantém a folha montada para testar o PDF sem abrir o seletor do sistema.
    await page.addInitScript(()=>{window.print=()=>{window.printRequests=(window.printRequests??0)+1;};});
    for(const id of ['25','27','28']){
      await page.goto(origin+'/?paper='+id+'#game-'+id);
      const button=page.getByRole('button',{name:'Print level',exact:true});
      await button.waitFor();
      const before=await page.locator('.field').innerHTML();
      await button.click();
      assert.equal(await page.evaluate(()=>window.printRequests),1);
      const sheets=page.locator('.paper-print-sheet');
      assert.equal(await sheets.count(),2);
      assert.match(await sheets.nth(0).textContent(),/Worksheet/);
      assert.match(await sheets.nth(1).textContent(),/One valid solution/);
      assert.equal(await sheets.first().isVisible(),false,'A folha não aparece no jogo');
      if(width===1440){
        const pdf=await page.pdf({format:'A4'});
        assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)??[]).length,2,
          'O tabuleiro e a solução ocupam exatamente duas páginas');
      }
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      assert.equal(await sheets.count(),0);
      assert.equal(await page.locator('.field').innerHTML(),before);
    }
    await page.goto(origin+'/#game-06');
    await page.locator('.field').waitFor();
    assert.equal(await page.locator('[data-action="print-phase"]').count(),0);
    await page.close();
  }
}finally{await browser.close();}
