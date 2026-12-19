import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch({headless:true});
const url=process.env.APP_URL??'http://127.0.0.1:8765';
try {
  for(const phone of [true,false]){
    const page=await browser.newPage({viewport:phone?{width:320,height:640}:{width:1440,height:900},
      hasTouch:phone,isMobile:phone,reducedMotion:phone?'reduce':'no-preference'});
    const el=id=>page.locator(`[data-action="${id}"]`).first();
    const press=id=>phone?el(id).tap():el(id).press('Enter');
    const style=id=>el(id).evaluate(node=>getComputedStyle(node,'::after').borderTopStyle);
    await page.goto(url+'#game-01');
    await page.locator('#language').selectOption('pt-BR');
    const phases=await page.locator('.levels').boundingBox();
    const random=await el('random').boundingBox();
    assert.ok(random.x>=phases.x+phases.width-1);
    assert.equal(await page.locator('[data-action^=tab-]').count(),0);
    assert.equal(await el('menu').getAttribute('class'),'menu-back');
    await press('assist');
    await press('c1');
    assert.match(await page.locator('.notice').textContent(),/impediria a resolução/i);
    await press('assist');
    for(const i of [3,6,11]) await press('c'+i);
    assert.equal(await el('l1').getAttribute('data-completion'),'assisted');
    assert.equal(await style('l1'),'dashed');
    assert.equal(await el('back-level').isDisabled(),true);
    assert.equal(await el('advance').isEnabled(),true);
    assert.match(await el('l1').getAttribute('aria-label'),/modo assistido/);
    assert.equal(await page.locator('.victory-fresh').evaluate(node=>getComputedStyle(node).animationName),phone?'none':'victory-arrive');
    await press('advance');
    assert.equal(await el('l2').getAttribute('aria-pressed'),'true');
    for(const i of [1,6,7,14]) await press('c'+i);
    assert.equal(await el('l2').getAttribute('data-completion'),'unassisted');
    assert.equal(await style('l2'),'solid');
    await press('assist');
    await page.reload();
    assert.equal(await el('l2').getAttribute('data-completion'),'unassisted');
    assert.equal(await page.locator('.victory-fresh').count(),0);
    await press('back-level');
    assert.equal(await el('l1').getAttribute('aria-pressed'),'true');
    await press('assist');
    page.once('dialog',dialog=>dialog.accept());
    await press('restart');
    assert.equal(await style('l1'),'dashed');
    for(const i of [3,6,11]) await press('c'+i);
    assert.equal(await style('l1'),'solid');
    await page.evaluate(()=>{
      const key='dot-and-rule.save.v1', save=JSON.parse(localStorage.getItem(key));
      save.completed['01:1']=true;
      localStorage.setItem(key,JSON.stringify(save));
    });
    await page.reload();
    assert.equal(await style('l1'),'dotted');
    assert.match(await el('l1').getAttribute('aria-label'),/modo não registrado/);
    await press('theme');
    assert.equal(await style('l1'),'dotted');
    assert.equal(await style('l2'),'solid');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
  console.log('Vitória real e contornos verificados em celular e computador.');
}finally{await browser.close();}
