import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {games} from '../src/app/session.mjs';

const browser=await chromium.launch({headless:true});
try {
  for(const mobile of [false,true]){
    const page=await browser.newPage({
      viewport:mobile?{width:320,height:640}:{width:1440,height:900},
      isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference',
    });
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const el=id=>page.locator(`#app [data-action="${id}"]`);
    const tap=locator=>mobile?locator.tap():locator.press('Enter');
    await page.goto(process.env.APP_URL??'http://127.0.0.1:8765');
    if(mobile) await page.locator('#language').selectOption('pt-BR');
    for(const {id,title} of games){
      if(await el('menu').count()) await el('menu').click();
      assert.equal(await page.locator('.catalog button').count(),29,title);
      await el('g'+id).click();
      const saveBefore=await page.evaluate(()=>localStorage.getItem('dot-and-rule.save.v1'));
      await tap(el('tutorial'));
      const dialog=page.getByRole('dialog',{name:new RegExp(title)});
      await dialog.waitFor();
      assert.ok(await dialog.evaluate(node=>node.scrollWidth<=node.clientWidth+1),title);
      assert.equal(await dialog.locator('.tutorial-board').evaluate(node=>node.inert),true);
      const next=dialog.getByRole('button',{name:mobile?'Próxima etapa':'Next step'});
      const count=dialog.locator('.tutorial-count');
      assert.match(await count.textContent(),/^1 \/ \d+$/);
      if(mobile) assert.equal(await dialog.getByRole('button',{name:'Reproduzir'}).count(),0);
      else if(id==='01'){
        await page.clock.install();
        await tap(dialog.getByRole('button',{name:'Play',exact:true}));
        await page.clock.runFor(2610);
        assert.match(await count.textContent(),/^2 \/ \d+$/);
        await tap(dialog.getByRole('button',{name:'Pause',exact:true}));
        await page.clock.runFor(2700);
        assert.match(await count.textContent(),/^2 \/ \d+$/);
        await tap(dialog.getByRole('button',{name:'Replay from start'}));
      }
      await tap(next);
      assert.match(await count.textContent(),/^2 \/ \d+$/);
      if(mobile) await tap(dialog.getByRole('button',{name:'Fechar'}));
      else await page.keyboard.press('Escape');
      await dialog.waitFor({state:'detached'});
      assert.equal(await page.evaluate(()=>document.activeElement?.dataset.action),'tutorial');
      assert.equal(await page.evaluate(()=>localStorage.getItem('dot-and-rule.save.v1')),saveBefore);
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('29 tutoriais: desktop e celular, isolamento do progresso, foco e movimento reduzido.');
}finally{await browser.close();}
