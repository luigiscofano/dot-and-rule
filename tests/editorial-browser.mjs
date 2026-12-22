import {chromium} from 'playwright';
import {games} from '../src/app/session.mjs';
import assert from 'node:assert/strict';
const b=await chromium.launch();
const appUrl=process.env.APP_URL??'http://127.0.0.1:8765';
for(const width of [320,390,844,1440]){
 const touch=width<500;
 const p=await b.newPage({viewport:{width,height:844},hasTouch:touch,isMobile:touch,reducedMotion:'reduce',serviceWorkers:'block'});
 await p.goto(appUrl);await p.locator('.home-menu').waitFor();
 for(const theme of ['light','dark']){
   await p.locator('[data-action="view-settings"]').click();await p.locator('[data-action="preference-theme-'+theme+'"]').click();
   for(const compact of [false,true]){
    await p.locator('#menu-compact').setChecked(compact);await p.locator('[data-action="view-menu"]').click();
    assert.equal(await p.locator('.catalog-guide-card').count(),19);
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
    assert.ok(await p.locator('.catalog-guide-card').evaluateAll(rows=>rows.every(row=>row.scrollWidth<=row.clientWidth+1)));
    await p.locator('[data-action="view-settings"]').click();
   }
   await p.locator('#menu-compact').uncheck();await p.locator('[data-action="view-menu"]').click();
   for(const g of games){
     await p.locator('[data-action="catalog-levels-'+g.id+'"]').click();
     await p.locator('.catalog-campaign-dialog button[data-action^="l"]').first().click();
     await p.locator('.play-layout').waitFor();
     assert.equal(await p.locator('.play-heading h1').textContent(),g.title);
     assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,g.title+' '+width+' '+theme);
     assert.ok(await p.locator('.field').isVisible(),g.title);
     await p.locator('.play-menu').click();
   }
 }
 await p.close();console.log(width,'19 jogos, 2 temas, 2 menus OK');
}
await b.close();
