import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { games, languages } from '../src/app/session.mjs';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce'
  });
  const button = (id) => page.locator(`[data-action="${id}"]`).first();
  const active = () => page.evaluate(() => document.activeElement?.dataset.action);
  const key = (id) => button(id).press('Enter');
  const choose = async (id) => {
    if (await button('menu').count()) await key('menu');
    await key('g' + id);
    await key('levels');
    await key('l1');
  };
  await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
  await choose('08');
  await key('c3');
  assert.equal(await active(), 'c3', 'activating a cell stays on that cell');
  assert.equal(await button('c3').locator('.symbol.dot').count(), 1);
  await page.keyboard.press('Space');
  assert.equal(await active(), 'c3');
  assert.equal(await button('c3').locator('.symbol.triangle').count(), 1);
  await page.keyboard.press('Enter');
  assert.equal(await button('c3').locator('.symbol.square').count(), 1);
  await page.keyboard.press('ArrowRight');
  assert.equal(await active(), 'c4', 'ArrowRight finds the next board control');
  await key('c4');
  await key('c4');
  await key('c4');
  assert.equal(await button('c4').locator('.symbol.square').count(), 1);
  await key('c5');
  assert.equal(await active(), 'advance', 'the primary action receives focus on victory');
  await choose('27');
  const live = await page.locator('#game-announcement').elementHandle();
  await key('hint');
  assert.equal(
    await live.evaluate((node) => node === document.querySelector('#game-announcement')),
    true
  );
  assert.match(await live.textContent(), /Reasoning/);
  await key('c0');
  assert.equal(await live.textContent(), '', 'a move clears the previous hint');
  // Links arquivados não podem levar o teclado a um tabuleiro descontinuado.
  const appUrl = (process.env.APP_URL ?? 'http://127.0.0.1:8765').replace(/\/?$/, '/');
  for (const id of ['11', '12']) {
    await page.goto(appUrl + '#game-' + id);
    await page.locator('.catalog').waitFor();
    assert.equal(new URL(page.url()).hash, '');
    assert.equal(await page.locator('.field').count(), 0);
    assert.equal(await button('g' + id).count(), 0);
    await page.keyboard.press('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement.matches('button, select, a[href]')),
      true
    );
  }

  // A auditoria de nomes usa partidas novas: Cascade já foi concluído acima.
  const auditPage = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce'
  });
  await auditPage.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
  const auditKey = (id) => auditPage.locator(`[data-action="${id}"]`).first().press('Enter');
  for (const language of languages) {
    await auditPage.locator('#language').selectOption(language);
    for (const game of games) {
      if (await auditPage.locator('[data-action=menu]').count()) await auditKey('menu');
      await auditKey('g' + game.id);
      assert.equal(await auditPage.locator('html').getAttribute('lang'), language);
      const labels = await auditPage
        .locator('.field button[data-action]:not(:disabled)')
        .evaluateAll((buttons) =>
          buttons.map((button) => button.getAttribute('aria-label') || button.textContent.trim())
        );
      assert.ok(labels.length > 0, game.title);
      assert.ok(labels.every(Boolean), game.title + ' ' + language + ' has an unnamed action');
    }
  }
  console.log(
    'Accessibility smoke: native keyboard, focus persistence, live region identity, all game names in four locales.'
  );
} finally {
  await browser.close();
}
