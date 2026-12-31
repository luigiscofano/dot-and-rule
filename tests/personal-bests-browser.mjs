import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { revealPlayControl, reloadDocument } from './play-controls.mjs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  for (const viewport of [
    { width: 320, height: 640 },
    { width: 1440, height: 900 }
  ]) {
    const mobile = viewport.width < 600;
    const page = await browser.newPage({
      viewport,
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: 'reduce'
    });
    // O relógio segue a passagem determinística de tempo, não a velocidade da máquina de CI.
    await page.addInitScript(() => {
      window.recordNow = 0;
      Object.defineProperty(performance, 'now', { value: () => window.recordNow });
    });
    const action = (id) => page.locator(`[data-action="${id}"]`).first();
    const click = async (id) => (await revealPlayControl(page, id)).click();
    const saved = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
    const pass = (ms) =>
      page.evaluate((ms) => {
        window.recordNow += ms;
      }, ms);
    const open = async () => {
      await action('catalog-levels-01').click();
      await click('l1');
    };
    const solve = async (ms) => {
      await pass(ms);
      for (const id of ['c3', 'c6', 'c11']) await click(id);
      await page.locator('.victory').waitFor();
    };
    const menu = async () => action('menu').click();
    const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
    await page.goto(url);
    await action('view-settings').click();
    await page.locator('#menu-timer').check();
    await action('view-menu').click();
    await open();
    await solve(27000);
    const notice = page.locator('[data-record-victory]');
    assert.equal(await notice.locator('linearGradient[id^="record-clock-brasa-"]').count(), 1);
    assert.match(await notice.textContent(), /First personal time/);
    assert.equal((await saved()).personalBests[0].ms, 27000);
    // Uma recarga não anuncia nem recria a mesma conquista.
    await reloadDocument(page);
    await page.locator('.victory').waitFor();
    assert.equal(await notice.count(), 0);
    assert.equal((await saved()).personalBests.length, 1);
    await menu();
    await open();
    await solve(19000);
    assert.match(await notice.textContent(), /New personal best/);
    assert.equal((await saved()).personalBests[0].ms, 19000);
    await menu();
    await open();
    await solve(34000);
    assert.equal(await notice.count(), 0);
    await menu();
    await open();
    await click('hint');
    await solve(10000);
    assert.match(await notice.textContent(), /With help/);
    assert.equal((await saved()).personalBests.length, 2);
    assert.equal((await saved()).completed['01:1'], 'unassisted');
    await menu();
    await action('view-progress').click();
    await page.locator('#personal-best-details summary').click();
    assert.equal(
      await page
        .locator('#personal-best-details summary linearGradient[id^="record-clock-brasa-"]')
        .count(),
      1
    );
    await page.locator('#record-game').selectOption('01');
    await page.locator('#record-mode').selectOption('solo');
    const overall = page.locator('[data-record-band="all"]');
    assert.match(await overall.textContent(), /00:19.000/);
    await page.locator('#record-mode').selectOption('help');
    assert.match(await overall.textContent(), /00:10.000/);
    const size = await page
      .locator('.personal-bests')
      .evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth }));
    assert.ok(size.scroll <= size.client + 1, JSON.stringify(size));
    for (const lang of ['pt-BR', 'es', 'fr']) {
      await action('view-settings').click();
      await page.locator('#menu-language').selectOption(lang);
      await action('view-progress').click();
      if (!(await page.locator('#personal-best-details').evaluate((e) => e.open)))
        await page.locator('#personal-best-details summary').click();
      assert.match(await overall.textContent(), /00:10,000/);
    }
    await action('view-settings').click();
    await page.locator('#menu-timer').uncheck();
    await action('view-menu').click();
    await open();
    await solve(1000);
    assert.equal(await notice.count(), 0);
    assert.equal((await saved()).personalBests.length, 2);
    assert.equal((await saved()).personalBests.find((r) => r.mode === 'solo').ms, 19000);
    // Uma aba que passa a mostrar o cronômetro numa tentativa previamente sem
    // medição (por exemplo, após uma recarga de preferências) não pode bater recorde.
    await menu();
    await open();
    await click('c3');
    await page.evaluate(() => {
      const key = 'dot-and-rule.save.v1',
        data = JSON.parse(localStorage.getItem(key));
      data.timer = true;
      localStorage.setItem(key, JSON.stringify(data));
    });
    await reloadDocument(page);
    assert.equal(await page.locator('[data-attempt-timer]').count(), 1);
    await pass(1000);
    for (const id of ['c6', 'c11']) await click(id);
    await page.locator('.victory').waitFor();
    assert.equal(await notice.count(), 0);
    assert.equal((await saved()).personalBests.find((r) => r.mode === 'solo').ms, 19000);
    await menu();
    await open();
    await solve(12000);
    assert.equal((await saved()).personalBests.find((r) => r.mode === 'solo').ms, 12000);
    assert.equal((await saved()).completed['01:1'], 'unassisted');
    await page.close();
    console.log(`Recordes reais no navegador ${viewport.width}px: OK`);
  }
} finally {
  await browser.close();
}
