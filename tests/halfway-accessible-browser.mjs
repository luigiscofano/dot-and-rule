import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { solveHalfway } from '../src/logic/paired-routes.mjs';
import { revealPlayControl, reloadDocument } from './play-controls.mjs';

// Resolve fases reais em vez de injetar um tabuleiro já completo.
const browserType = { chromium, firefox, webkit }[process.env.DAR_BROWSER ?? 'chromium'];
const browser = await browserType.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
const campaign = campaignLevels('24');
const positions = [1, 10, 11, 25, 26, 50, 51, 75, 76, 99, 100];

try {
  for (const mobile of [true, false]) {
    const page = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      isMobile: mobile && browserType !== firefox,
      hasTouch: mobile,
      serviceWorkers: 'block',
      reducedMotion: 'reduce'
    });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      if (!localStorage.getItem('dot-and-rule.save.v1'))
        localStorage.setItem(
          'dot-and-rule.save.v1',
          JSON.stringify({
            version: 1,
            lang: 'pt-BR',
            theme: 'light'
          })
        );
    });
    await page.goto(url + '/#game-24');
    const board = page.locator('.field .halfway-board');
    await board.waitFor();
    const activate = async (id) => {
      const control = await revealPlayControl(page, id);
      return mobile ? control.tap() : control.click();
    };
    const complete = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).completed);

    for (const position of positions) {
      const { data, number } = campaign[position - 1];
      const key = '24:' + number;
      await activate('l' + number);
      await board.waitFor();
      assert.equal(await board.locator('.pair-diamond').count(), data.c.length, key);
      assert.equal(await board.locator('[data-action^="c"]').count(), data.w ** 2, key);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true,
        key
      );
      assert.equal(await page.locator('[data-action="advance"]').count(), 0, key);
      const solution = solveHalfway(data).solutions[0];
      for (const [a, b] of solution) {
        await activate('c' + a);
        await activate('c' + b);
      }
      await page.locator('.victory').waitFor();
      assert.equal(await board.locator('.pair-diamond.used').count(), data.c.length, key);
      assert.equal((await complete())[key], 'unassisted', key);
    }
    await reloadDocument(page);
    for (const position of positions) {
      const number = campaign[position - 1].number;
      assert.equal((await complete())['24:' + number], 'unassisted');
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log(
    'Halfway: 22 vitórias reais nas cinco faixas, celular/computador, créditos e recarga.'
  );
} finally {
  await browser.close();
}
