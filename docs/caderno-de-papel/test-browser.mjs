import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
const puzzles=JSON.parse(readFileSync(new URL('./tabuleiros.json',import.meta.url)));
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
try{
 for(const viewport of [{width:320,height:640},{width:1440,height:900}]){
  const page=await browser.newPage({viewport,hasTouch:viewport.width===320});
  await page.goto(new URL('./jogar.html',import.meta.url).href);
  for(const sample of puzzles){
   await page.selectOption('#game',sample.game);
   await page.selectOption('#level',String(sample.level));
   await page.click('#verify');
   assert.doesNotMatch(await page.locator('#feedback').innerText(),/concluída/);
   const fixed=new Set(sample.fixed.map(([y,x])=>[y,x].join(',')));
   for(let y=0;y<sample.size;y++)for(let x=0;x<sample.size;x++){
    const cell=page.locator(`button[data-pos="${y},${x}"]`);
    if(!fixed.has([y,x].join(',')) && ((sample.solution[y]>>x)&1)){
     if(viewport.width===320) await cell.tap(); else await cell.press('Enter');
    }
   }
   await page.click('#verify');
   assert.match(await page.locator('#feedback').innerText(),/concluída/,`${sample.game} ${sample.level}`);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await page.close();
 }
 console.log('9 vitórias em cada perfil: toque 320px, teclado 1440px.');
}finally{await browser.close();}
