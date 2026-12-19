import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch(process.env.DAR_CHROMIUM?
  {executablePath:process.env.DAR_CHROMIUM,args:['--no-sandbox']}:{headless:true});
try {
  for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
    const mobile=viewport.width===390;
    const page=await browser.newPage({viewport,reducedMotion:'reduce',hasTouch:mobile,isMobile:mobile});
    const errors=[];
    page.on('pageerror',err=>errors.push(String(err)));
    const action=k=>page.locator('[data-action="'+k+'"]').first();
    const select=async k=>mobile?action(k).tap():action(k).press('Enter');
    await page.goto(process.env.APP_URL??'http://127.0.0.1:8765/');
    await select('g06');
    await select('random');
    assert.deepEqual(await page.locator('#difficulty option').evaluateAll(options=>options.map(x=>x.value)),
      ['easy','medium','hard','expert']);
    for(const [locale,label] of [['en','Very hard'],['pt-BR','Muito difícil'],
      ['es','Muy difícil'],['fr','Très difficile']]){
      await page.locator('#language').selectOption(locale);
      assert.equal(await page.locator('#difficulty option[value="expert"]').textContent(),label);
    }
    await page.locator('#language').selectOption('pt-BR');
    await page.locator('#difficulty').selectOption('expert');
    await select('generate');
    await page.getByText(/Muito difícil .*v2-\d+/).waitFor();
    const current=await page.locator('.eyebrow').textContent();
    const board=await page.locator('.graph').innerHTML();
    assert.ok(board.includes('root'));
    await page.reload();
    await page.getByText(/Muito difícil .*v2-\d+/).waitFor();
    assert.equal(await page.locator('.eyebrow').textContent(),current);
    assert.equal(await page.locator('.graph').innerHTML(),board);
    assert.deepEqual(errors,[]);
    await page.close();
  }
}finally{await browser.close();}
console.log('Quatro idiomas, geração V2 e retomada verificados em 390×844 e 1440×900.');
