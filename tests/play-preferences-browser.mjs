import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
try {
  for (const width of [320, 390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    const button = (id) => page.locator('[data-action="' + id + '"]').first();
    const state = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
    const books = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule:paper-booklets:v1')));
    await page.goto(url.replace(/\/?$/, '/') + '#settings');
    // Idiomas e dimensões: cada controle deve continuar acessível no menor celular.
    for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
      await page.locator('#menu-language').selectOption(lang);
      for (const id of [
        'menu-confirmHint',
        'menu-quickRulesOpen',
        'menu-boardContrast',
        'menu-boardSymbols',
        'menu-paperLayout'
      ]) {
        const item = page.locator('#' + id);
        assert.ok(await item.isVisible());
        const box = await item.boundingBox();
        assert.ok(box.x >= 0 && box.x + box.width <= width + 1, lang + ' ' + id);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    }
    await page.locator('#menu-language').selectOption('en');
    assert.equal(await page.locator('#menu-confirmHint').isChecked(), false);
    assert.equal(await page.locator('#menu-quickRulesOpen').inputValue(), 'true');
    await page.locator('#menu-confirmHint').check();
    await page.locator('#menu-boardContrast').check();
    await page.locator('#menu-boardSymbols').check();
    await page.locator('#menu-quickRulesOpen').selectOption('false');
    await page.locator('#menu-paperLayout').selectOption('4');
    await page.reload();
    assert.equal(await page.locator('#menu-paperLayout').inputValue(), '4');
    assert.equal(await page.locator('#menu-confirmHint').isChecked(), true);
    assert.equal(await page.locator('#menu-quickRulesOpen').inputValue(), 'false');

    const peer = await context.newPage();
    await peer.goto(url.replace(/\/?$/, '/') + '#settings');
    assert.equal(await peer.locator('#menu-paperLayout').inputValue(), '4');
    assert.equal(await peer.locator('#menu-confirmHint').isChecked(), true);
    await peer.close();

    // Apenas tabuleiro, em tema claro e escuro; o fundo do hub não muda.
    await button('preference-theme-light').click();
    await button('view-menu').click();
    await button('catalog-levels-28').click();
    await button('l1').click();
    const field = page.locator('.play-layout .field');
    assert.equal(await field.getAttribute('data-board-contrast'), 'true');
    assert.equal(await field.getAttribute('data-board-symbols'), 'true');
    assert.equal(await page.locator('.quick-rules').getAttribute('open'), null);
    assert.equal(await page.locator('.board-symbol-key').count(), 1);
    await page.locator('.quick-rules summary').click();
    await page.waitForFunction(() => document.querySelector('.quick-rules').open);
    await page.locator('.field button[data-action^="c"]:not(:disabled)').first().click();
    assert.equal(await page.locator('.quick-rules').getAttribute('open'), '');
    assert.equal(
      await field.evaluate((el) => getComputedStyle(el).getPropertyValue('--fine').trim()),
      '#746f65'
    );
    const activeKey = (await state()).active;
    const before = (await state()).sessions[activeKey];
    const hint = button('hint');
    await hint.click();
    assert.equal(await page.locator('.hint-confirm-dialog[open]').count(), 1);
    await page.locator('.hint-confirm-dialog [value=cancel]').click();
    await page.locator('.hint-confirm-dialog').waitFor({ state: 'detached' });
    assert.deepEqual((await state()).sessions[activeKey].board, before.board);
    assert.equal(
      Boolean((await state()).sessions[activeKey].assistanceUsed),
      Boolean(before.assistanceUsed)
    );
    assert.equal(await hint.getAttribute('aria-disabled'), null);
    await hint.press('Enter');
    await page.keyboard.press('Escape');
    await page.locator('.hint-confirm-dialog').waitFor({ state: 'detached' });
    assert.equal(await hint.getAttribute('aria-disabled'), null);
    await hint.click();
    await page.locator('.hint-confirm-dialog [value=hint]').click();
    await page.locator('[data-active-hint]').waitFor();
    assert.equal((await state()).sessions[activeKey].assistanceUsed, true);
    assert.equal(await hint.getAttribute('aria-disabled'), 'true');

    await button('menu').click();
    await button('view-settings').click();
    await button('preference-theme-dark').click();
    await button('view-menu').click();
    await button('catalog-levels-28').click();
    await button('l1').click();
    assert.equal(
      await field.evaluate((el) => getComputedStyle(el).getPropertyValue('--fine').trim()),
      '#ada599'
    );
    await button('menu').click();
    await button('view-paper').click();
    await button('paper-new').click();
    const first = await books();
    assert.equal(first.books.find((b) => b.id === first.active).layout, 4);
    await button('view-settings').click();
    await page.locator('#menu-paperLayout').selectOption('2');
    await button('view-paper').click();
    await button('paper-new').click();
    const second = await books();
    assert.equal(second.books.find((b) => b.id === first.active).layout, 4);
    assert.equal(second.books.find((b) => b.id === second.active).layout, 2);
    await context.close();
  }
  console.log('Preferências, temas, confirmação e layout por caderno: 320, 390 e 1440 px.');
} finally {
  await browser.close();
}
