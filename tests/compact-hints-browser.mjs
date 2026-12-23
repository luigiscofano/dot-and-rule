import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {games,getLevel,newSession} from '../src/app/session.mjs';
import {completeBoard} from '../src/logic/completion.mjs';
import {campaignLevels} from '../src/app/campaign-order.mjs';
import {revealPlayControl} from './play-controls.mjs';
const url=process.env.APP_URL??'http://127.0.0.1:8765/';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
try{
  for(const viewport of [{width:320,height:640},{width:1440,height:900}]){
    for(const [index,lang] of ['en','pt-BR','es','fr'].entries()){
      const mobile=viewport.width<600,theme=index%2===0?'light':'dark';
      const page=await browser.newPage({viewport,hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce',colorScheme:theme,serviceWorkers:'block'});
      const act=selector=>mobile?page.locator(selector).first().tap():page.locator(selector).first().click();
      const stores=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).sessions);
      await page.goto(url);
      await act('[data-action="view-settings"]');
      await page.locator('#menu-language').selectOption(lang);
      const panel=page.locator('[data-active-hint]');
      const style=()=>panel.evaluate(el=>{
        const css=getComputedStyle(el),heading=getComputedStyle(el.querySelector('b'));
        const mark=el.closest('.play-layout').querySelector('[data-board-hint]');
        const marked=mark?getComputedStyle(mark):null;
        return {bg:css.backgroundColor,heading:heading.color,width:el.clientWidth,scroll:el.scrollWidth,height:el.getBoundingClientRect().height,
          outline:marked?.outlineColor,kind:marked?.outlineStyle,pattern:marked?.backgroundImage};
      });
      const expected=theme==='light'?'rgb(65, 103, 130)':'rgb(168, 198, 221)';
      for(const game of games){
        await page.goto(url+'#game-'+game.id);
        await page.getByRole('heading',{name:game.title,exact:true}).waitFor();
        const before=await stores();
        await act('[data-action="hint"]');await panel.waitFor();
        const body=await panel.evaluate(el=>[...el.childNodes].filter(n=>n.nodeType===3||n.matches?.('.hint-piece')).map(n=>n.textContent??'').join('').trim());
        assert.doesNotMatch(body,/undefined|NaN|\{\w+\}/);
        assert.ok((body.match(/[.!?](?=\s|$)/g)||[]).length<=2,`${lang} · ${game.id}: ${body}`);
        const actual=await style();
        assert.ok(actual.scroll<=actual.width+1,`${game.id} · ${lang}: texto cortado`);
        assert.ok(actual.height<=175,`${game.id} · ${lang}: ${actual.height}px`);
        assert.equal(actual.heading,expected);assert.equal(actual.outline,expected);assert.equal(actual.kind,'dashed');
        const after=await stores();
        const key=Object.keys(after).find(k=>k.startsWith(game.id+':'));
        assert.deepEqual(after[key].board,before[key].board,'pedir dica não joga automaticamente');
        assert.equal(await panel.locator('button').count(),0,'O cartão não oferece outro botão');
        if(mobile){
          const visible=el=>{const r=el.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1;};
          assert.ok(await panel.evaluate(visible),`${game.id}: cartão em vista`);
          assert.ok(await page.locator('[data-board-hint-primary]').evaluate(visible),`${game.id}: marca em vista sem outro toque`);
        }
        // Confere a aparência de uma única marca incompatível sem fabricar uma jogada.
        const marked=page.locator('[data-board-hint-primary]');
        await marked.evaluate(el=>el.setAttribute('data-board-hint','error'));
        const hatch=await marked.evaluate(el=>{const css=getComputedStyle(el);return {pattern:css.backgroundImage,outline:css.outlineStyle,color:css.outlineColor};});
        assert.match(hatch.pattern,/repeating-linear-gradient/,`${game.id}: hachura visível`);
        assert.equal(hatch.outline,'double');assert.equal(hatch.color,expected);
        await marked.evaluate(el=>el.setAttribute('data-board-hint','next'));
      }
      if(mobile&&lang==='pt-BR'){
        for(const game of games){
          await page.goto(url+'#game-'+game.id);await page.getByRole('heading',{name:game.title,exact:true}).waitFor();
          const last=campaignLevels(game.id).at(-1).number;
          await (await revealPlayControl(page,'l'+last)).tap();
          await act('[data-action="hint"]');await panel.waitFor();
          const visible=el=>{const r=el.getBoundingClientRect();return r.top>=-1&&r.bottom<=innerHeight+1;};
          assert.ok(await panel.evaluate(visible),`${game.id}: dica da fase 100 visível`);
          assert.ok(await page.locator('[data-board-hint-primary]').evaluate(visible),`${game.id}: marca da fase 100 visível`);
          assert.equal(await panel.locator('button').count(),0);
          console.log(`Fase 100 · ${game.title}: texto e marca visíveis`);
        }
      }
      // Revisão real: coloque um ponto fora do espelho e peça a dica.
      await page.goto(url+'#game-01');await page.getByRole('heading',{name:'Mirror Line',exact:true}).waitFor();
      await (await revealPlayControl(page,'l1'))[mobile?'tap':'click']();
      await act('[data-action="hint"]');await panel.waitFor();const next=await style();
      const l=getLevel('01:1'),proof=completeBoard('01',l,newSession(l).board);
      const bad=Array.from({length:l.w**2},(_,i)=>i).find(i=>!l.g.includes(i)&&!proof.solution.dots.includes(i));
      await act(`.field [data-action="c${bad}"]`);
      const dot=page.locator(`.field [data-action="c${bad}"] .symbol.dot`);
      const dotStyle=el=>{const rect=el.getBoundingClientRect(),css=getComputedStyle(el);return {width:rect.width,height:rect.height,background:css.backgroundColor,opacity:css.opacity};};
      const originalDot=await dot.evaluate(dotStyle);
      await act('[data-action="hint"]');await panel.waitFor();
      assert.deepEqual(await dot.evaluate(dotStyle),originalDot,'A hachura não muda o ponto em primeiro plano.');
      assert.ok(await panel.evaluate(el=>el.classList.contains('warning')));
      const wrong=await style();assert.equal(wrong.bg,next.bg,'A revisão usa o mesmo papel, não fundo de derrota.');
      assert.equal(wrong.heading,expected);assert.equal(wrong.outline,expected);assert.equal(wrong.kind,'double');
      assert.match(wrong.pattern,/repeating-linear-gradient/);
      assert.ok(await page.locator(`[data-board-hint="error"][data-action="c${bad}"]`).count());
      assert.ok((await panel.textContent()).length<260);
      if(lang==='en'){
        // Inflow: uma seta realmente incompatível mantém sua geometria e cor
        // durante a revisão; hachuras são o fundo dos nós, não uma camada sobre o desenho.
        await page.goto(url+'#game-06');await page.getByRole('heading',{name:'Inflow',exact:true}).waitFor();
        const badArrow=page.locator('.field .arrow[data-arrow-from="0"][data-arrow-to="1"]');
        for(let i=0;i<4&&!await badArrow.count();i++)await act('.field [data-action="c0"]');
        await badArrow.waitFor();
        const arrowStyle=el=>{const r=el.getBoundingClientRect(),css=getComputedStyle(el);return {d:el.getAttribute('d'),stroke:css.stroke,width:r.width,height:r.height,opacity:css.opacity};};
        const original=await badArrow.evaluate(arrowStyle);
        await act('[data-action="hint"]');await panel.waitFor();
        assert.ok(await page.locator('.field [data-action="c0"][data-board-hint="error"]').count());
        assert.deepEqual(await badArrow.evaluate(arrowStyle),original,'A sugestão não encobre nem muda a seta desenhada.');
        console.log(`Inflow · ${viewport.width}px: seta intacta na revisão`);
      }
      await page.close();
      console.log(`Dicas e revisão neutra: ${viewport.width}px · ${lang} · ${theme} · 16 jogos OK`);
    }
  }
}finally{await browser.close();}
