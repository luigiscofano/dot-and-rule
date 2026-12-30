import assert from 'node:assert/strict';
import { revealPlayControl, selectPlayLanguage } from './play-controls.mjs';
import { chromium } from 'playwright';
import { getLevel } from '../src/app/session.mjs';
import { solveMirror } from '../src/logic/prints.mjs';
const b = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
try {
  for (const mobile of [true, false]) {
    const page = await b.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: 'reduce'
    });
    const a = (id) => page.locator('[data-action="' + id + '"]').first();
    const enter = async (id) => {
      const button = await revealPlayControl(page, id);
      return mobile ? button.tap() : button.press('Enter');
    };
    await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765/');
    if (await a('menu').count()) await enter('menu');
    await enter('g01');
    await enter('levels');
    await enter('l1');
    await selectPlayLanguage(page, 'pt-BR');
    const solution = solveMirror(getLevel('01:1'));
    const editable = await page
      .locator('.field button:not(:disabled)')
      .evaluateAll((x) => x.map((y) => y.dataset.action));
    const invalid = editable.find(
      (x) => /^c\d+$/.test(x) && !solution.includes(Number(x.slice(1)))
    );
    const valid = editable.find((x) => /^c\d+$/.test(x) && solution.includes(Number(x.slice(1))));
    assert.ok(invalid && valid);
    assert.equal(await a('assist').getAttribute('aria-pressed'), 'false');
    await enter('assist');
    await enter(invalid);
    assert.match(await page.locator('.notice').textContent(), /impediria a resolução/);
    assert.doesNotMatch(await a(invalid).getAttribute('class'), /played/);
    assert.ok(await a('undo').isDisabled());
    await enter(valid);
    assert.match(await a(valid).getAttribute('class'), /played/);
    await page.reload();
    assert.equal(await a('assist').getAttribute('aria-pressed'), 'true');
    await enter('assist');
    await enter(invalid);
    assert.match(await a(invalid).getAttribute('class'), /played/);
    await enter('undo');
    assert.doesNotMatch(await a(invalid).getAttribute('class'), /played/);
    await enter(invalid);
    assert.match(await a(invalid).getAttribute('class'), /played/);
    await enter('hint');
    assert.match(await page.locator('.notice').textContent(), /Raciocínio/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    console.log(mobile ? 'Celular (toque): OK' : 'Computador (teclado): OK');
    await page.close();
  }
} finally {
  await b.close();
}
