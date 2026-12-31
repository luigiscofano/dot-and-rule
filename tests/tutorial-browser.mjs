import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { games } from '../src/app/session.mjs';

const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
});
try {
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      viewport: mobile ? { width: 320, height: 640 } : { width: 1440, height: 900 },
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: mobile ? 'reduce' : 'no-preference'
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const el = (id) => page.locator(`#app [data-action="${id}"]`);
    const tap = (locator) => (mobile ? locator.tap() : locator.press('Enter'));
    await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
    if (mobile) await page.locator('#language').selectOption('pt-BR');
    for (const { id, title } of games) {
      if (await el('menu').count()) await el('menu').click();
      assert.equal(await page.locator('.catalog .catalog-guide-card').count(), 18, title);
      await el('g' + id).click();
      const saveBefore = await page.evaluate(() => localStorage.getItem('dot-and-rule.save.v1'));
      await tap(el('tutorial'));
      const dialog = page.getByRole('dialog', { name: new RegExp(title) });
      await dialog.waitFor();
      assert.ok(await dialog.evaluate((node) => node.scrollWidth <= node.clientWidth + 1), title);
      assert.equal(await dialog.getByRole('heading', { level: 3 }).count(), 3);
      assert.equal(await dialog.locator('.tutorial-cases').count(), 0);
      assert.ok((await dialog.locator('.tutorial-rule').count()) >= 2, title);
      assert.equal(
        await dialog.locator('.tutorial-comparison > figure').count(),
        2 * (await dialog.locator('.tutorial-rule').count())
      );
      assert.equal(
        await dialog.locator('.tutorial-picture[inert]').count(),
        2 * (await dialog.locator('.tutorial-rule').count())
      );
      assert.ok(
        (await dialog.locator('.tutorial-comparison .rule-example-good .rule-status').count()) >= 2,
        title
      );
      assert.ok(
        (await dialog.locator('.tutorial-comparison .rule-example-bad .rule-status').count()) >= 2,
        title
      );
      assert.ok((await dialog.locator('.tutorial-picture .rule-mark').count()) > 0, title);
      assert.equal(
        await dialog
          .locator('#tutorial-demo,.tutorial-jump,.tutorial-controls,.tutorial-board')
          .count(),
        0,
        title
      );
      assert.equal(await dialog.getByRole('button').count(), 1, title);
      if (mobile) await tap(dialog.getByRole('button', { name: 'Fechar' }));
      else await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
      assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), 'tutorial');
      assert.equal(
        await page.evaluate(() => localStorage.getItem('dot-and-rule.save.v1')),
        saveBefore
      );
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log(
    '16 tutoriais: desktop e celular, figuras, sem reprodução final, isolamento do progresso e foco.'
  );
} finally {
  await browser.close();
}
