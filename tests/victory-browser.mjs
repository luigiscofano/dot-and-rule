import assert from 'node:assert/strict';
import {reloadDocument} from './play-controls.mjs';

export async function checkVictoryStamp(browser,appUrl,browserName){
  for(const [viewport,hasTouch,reducedMotion] of [
    [{width:390,height:844},true,'no-preference'],
    [{width:1440,height:900},false,'no-preference'],
    [{width:390,height:844},true,'reduce'],
  ]){
    const context=await browser.newContext({viewport,hasTouch,isMobile:hasTouch&&browserName!=='firefox',
      reducedMotion,serviceWorkers:'block'});
    try{
      const page=await context.newPage();
      const play=action=>page.locator(`[data-action="${action}"]`);
      await page.goto(new URL('#game-01',appUrl).href);
      for(const id of ['c3','c6','c11'])await play(id).click();
      const stamp=page.locator('.victory-fresh');
      await stamp.waitFor();
      const timings=await stamp.evaluate(el=>['ring','tick','flourish'].map(part=>{
        const style=getComputedStyle(el.querySelector('.victory-'+part));
        return {name:style.animationName,delay:parseFloat(style.animationDelay)*1000};
      }));
      if(reducedMotion==='reduce')assert.ok(timings.every(({name})=>name==='none'));
      else{
        assert.equal(timings[0].name,'victory-ink');
        assert.match(timings[1].name,/victory-stamp/);
        assert.equal(timings[2].name,'victory-flourish');
        assert.ok(timings[0].delay<timings[1].delay&&timings[1].delay<timings[2].delay);
      }
      assert.equal(await play('advance').isEnabled(),true,'A animação não bloqueia a próxima fase');
      await reloadDocument(page);
      await page.locator('.victory').waitFor();
      assert.equal(await page.locator('.victory-fresh,.victory-flourish').count(),0);
      assert.equal(await play('advance').isEnabled(),true);
    }finally{await context.close();}
  }
}
