import assert from 'node:assert/strict';
import {chromium,firefox,webkit} from 'playwright';

const engine=process.env.DAR_BROWSER??'chromium';
const browser=await {chromium,firefox,webkit}[engine].launch({
  executablePath:engine==='chromium'?process.env.CHROMIUM_PATH:undefined,
});
const url=process.env.APP_URL??'http://127.0.0.1:8765';
try{
  for(const viewport of [{width:320,height:740},{width:1024,height:840}]){
    for(const [lang,label] of Object.entries({en:'Collections','pt-BR':'Coleções',es:'Colecciones',fr:'Collections'})){
      const context=await browser.newContext({viewport,hasTouch:viewport.width<500,reducedMotion:'reduce',serviceWorkers:'block'});
      const page=await context.newPage();
      await page.addInitScript(language=>localStorage.setItem('dot-and-rule.save.v1',JSON.stringify({version:1,lang:language})),lang);
      await page.goto(url);
      const tab=page.getByRole('button',{name:label,exact:true});
      await tab.click();
      await page.locator('.collections-page').waitFor();
      assert.equal(await tab.getAttribute('aria-current'),'page');
      assert.equal(new URL(page.url()).hash,'#collections');
      assert.equal(await page.locator('.collection-card').count(),3);
      assert(await page.evaluate(()=>{
        const nav=document.querySelector('.hub-navigation-pages');
        const bounds=nav.getBoundingClientRect();
        return [...nav.querySelectorAll('button')].every(button=>{
          const size=button.getBoundingClientRect();
          return size.left>=0&&size.right<=window.innerWidth+1&&size.right<=bounds.right+1&&size.height>=44;
        })&&document.documentElement.scrollWidth<=window.innerWidth;
      }),lang+' barra e página sem corte');
      await page.reload();
      await page.locator('.collection-card summary').first().click();
      const game=page.getByRole('button',{name:'Tandem',exact:true});
      await game.click();
      // Quando ainda não há estoque diário, a mesma ação abre o seletor de fases.
      const open=await page.locator('dialog[open]').count();
      if(open)await page.locator('dialog[open] button[data-action=l1]').first().click();
      await page.waitForURL(/#game-28/);
      await page.goBack();
      await page.locator('.collections-page').waitFor();
      await context.close();
    }
  }
}finally{await browser.close();}
console.log(engine+': Coleções, jogo e navegação nos quatro idiomas');
