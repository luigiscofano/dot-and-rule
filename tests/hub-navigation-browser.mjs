import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';

const engine = process.env.DAR_BROWSER ?? 'chromium';
const browser = await { chromium, firefox, webkit }[engine].launch({
  executablePath: engine === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
try {
  for (const viewport of [
    { width: 320, height: 740 },
    { width: 1024, height: 840 }
  ]) {
    for (const [lang, labels] of Object.entries({
      en: ['Settings', 'Settings'],
      'pt-BR': ['Ajustes', 'Configurações'],
      es: ['Ajustes', 'Configuración'],
      fr: ['Réglages', 'Paramètres']
    })) {
      const context = await browser.newContext({
        viewport,
        hasTouch: viewport.width < 500,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      const page = await context.newPage();
      await page.addInitScript(
        (language) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, lang: language })
          ),
        lang
      );
      await page.goto(new URL('#collections', url).href);
      await page.locator('.home-menu').waitFor();
      assert.equal(new URL(page.url()).hash, '');
      const nav = page.locator('.hub-navigation-pages');
      assert.deepEqual(
        await nav.locator('button').evaluateAll((buttons) => buttons.map((b) => b.dataset.action)),
        ['view-menu', 'view-progress', 'view-paper', 'view-settings']
      );
      const setting = nav.locator('[data-action="view-settings"]');
      const visibleLabel = setting.locator(
        viewport.width < 500 ? '.hub-label-short' : '.hub-label-long'
      );
      assert(await visibleLabel.isVisible(), lang + ' rótulo de Configurações visível');
      assert.equal(await visibleLabel.textContent(), labels[viewport.width < 500 ? 0 : 1]);
      assert.equal(
        await nav.locator('[aria-current="page"]').getAttribute('data-action'),
        'view-menu'
      );
      assert(
        await page.evaluate(() => {
          const nav = document.querySelector('.hub-navigation-pages');
          const bounds = nav.getBoundingClientRect();
          return (
            [...nav.querySelectorAll('button')].every((button) => {
              const size = button.getBoundingClientRect();
              return (
                size.left >= 0 &&
                size.right <= window.innerWidth + 1 &&
                size.right <= bounds.right + 1 &&
                size.height >= 44
              );
            }) && document.documentElement.scrollWidth <= window.innerWidth
          );
        }),
        lang + ' barra e página sem corte'
      );
      for (const [name, selector] of [
        ['progress', '.progress-overall'],
        ['paper', '.paper-library'],
        ['settings', '#settings-page']
      ]) {
        await nav.locator('[data-action="view-' + name + '"]').click();
        await page.locator(selector).waitFor();
        assert.equal(new URL(page.url()).hash, '#' + name);
        if (name === 'paper') {
          assert(await page.locator('.paper-library').isVisible(), lang + ' biblioteca visível');
          assert.equal(await page.locator('.paper-editor').isVisible(), false);
          await page.locator('[data-action=paper-open-1]').click();
          assert(await page.locator('.paper-editor').isVisible(), lang + ' editor visível');
          assert(
            await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
            lang + ' No Papel sem corte'
          );
        }
      }
      await page.goBack();
      await page.locator('.paper-workspace').waitFor();
      await page.goBack();
      await page.locator('.progress-overall').waitFor();
      await page.goBack();
      await page.locator('.home-menu').waitFor();
      await context.close();
    }
  }
} finally {
  await browser.close();
}
console.log(engine + ': Quatro páginas e compatibilidade da rota antiga nos quatro idiomas');
