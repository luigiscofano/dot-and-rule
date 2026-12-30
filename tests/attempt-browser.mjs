import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { revealPlayControl } from './play-controls.mjs';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce'
  });
  const action = (id) => page.locator(`[data-action="${id}"]`).first();
  const click = async (id) => (await revealPlayControl(page, id)).click();
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
  const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
  await page.goto(url);
  await action('view-settings').click();
  await page.locator('#menu-timer').check();
  await action('view-menu').click();
  await action('catalog-levels-01').click();
  await click('l1');
  assert.equal(await page.locator('[data-attempt-timer]').textContent(), '00:00');
  assert.equal(
    await page.locator('[data-attempt-timer]').evaluate((el) => getComputedStyle(el).fontWeight),
    '700'
  );
  const timer = await page.locator('.attempt-timer').boundingBox(),
    field = await page.locator('.field').boundingBox();
  assert.ok(
    timer.x >= field.x - 0.5 && timer.x - field.x < 8 && timer.y + timer.height <= field.y,
    'Relógio discreto, à esquerda e acima do tabuleiro'
  );
  assert.equal(
    await page.locator('.attempt-timer').evaluate((el) => getComputedStyle(el).backgroundColor),
    'rgba(0, 0, 0, 0)'
  );
  await click('c3');
  assert.ok((await saved()).sessions['01:1'].board.dots.includes(3));
  // Gestos de múltiplos dedos e do Safari são cancelados apenas em partida.
  const gesture = () =>
    page.evaluate(() => {
      function send(name, count) {
        const event = new Event(name, { cancelable: true, bubbles: true });
        if (count !== undefined)
          Object.defineProperty(event, 'touches', { value: Array(count).fill({}) });
        document.querySelector('#app').dispatchEvent(event);
        return event.defaultPrevented;
      }
      return [
        send('touchstart', 1),
        send('touchmove', 1),
        send('touchstart', 2),
        send('touchmove', 2),
        send('gesturestart'),
        send('gesturechange')
      ];
    });
  assert.deepEqual(await gesture(), [false, false, true, true, true, true]);
  assert.equal(
    await page.locator('html').evaluate((el) => getComputedStyle(el).touchAction),
    'pan-y'
  );
  // Envie uma pinça real pelo protocolo de toque do Chromium; ela não move
  // a câmera, não altera o tabuleiro, e não bloqueia a rolagem de um dedo.
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, points) =>
    cdp.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id }))
    });
  const dots = (await saved()).sessions['01:1'].board.dots;
  await touch('touchStart', [
    [160, 250],
    [220, 250]
  ]);
  await touch('touchMove', [
    [145, 250],
    [235, 250]
  ]);
  await touch('touchMove', [
    [115, 250],
    [265, 250]
  ]);
  await touch('touchEnd', []);
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => visualViewport.scale), 1);
  assert.deepEqual((await saved()).sessions['01:1'].board.dots, dots);
  await touch('touchStart', [[190, 630]]);
  for (const y of [610, 570, 530, 490, 450, 400, 360]) {
    await touch('touchMove', [[190, y]]);
    await page.waitForTimeout(24);
  }
  await touch('touchEnd', []);
  await page.waitForTimeout(250);
  assert.ok(await page.evaluate(() => scrollY > 0), 'A rolagem vertical continua disponível');
  await page.evaluate(() => scrollTo(0, 0));

  await action('menu').click();
  assert.deepEqual(await gesture(), [false, false, false, false, false, false]);
  await action('catalog-levels-01').click();
  await click('l1');
  assert.equal((await saved()).sessions['01:1'].board.dots.length, 0);
  for (const id of ['c3', 'c6', 'c11']) await click(id);
  await page.locator('.victory').waitFor();
  assert.equal((await saved()).completed['01:1'], 'unassisted');
  await action('menu').click();
  await action('catalog-levels-01').click();
  assert.equal(await action('l1').getAttribute('data-completion'), 'unassisted');
  await click('l1');
  assert.equal((await saved()).sessions['01:1'].board.dots.length, 0);
  assert.equal((await saved()).completed['01:1'], 'unassisted');
  await click('c3');
  // Navegar para outro documento e voltar também deve criar uma tentativa limpa.
  // Se o navegador usar BFCache, o evento pageshow percorre a mesma regra.
  await page.goto('about:blank');
  await page.goBack({ waitUntil: 'domcontentloaded' });
  await page.locator('[data-attempt-timer]').waitFor();
  assert.equal((await saved()).sessions['01:1'].board.dots.length, 0);
  assert.equal((await saved()).completed['01:1'], 'unassisted');
  await action('menu').click();
  await action('view-settings').click();
  await page.locator('#menu-timer').uncheck();
  await action('view-menu').click();
  await action('catalog-levels-01').click();
  await click('l1');
  assert.equal(await page.locator('[data-attempt-timer]').count(), 0);
  console.log('Tentativas limpas, conclusão preservada e cronômetro opcional: OK');
} finally {
  await browser.close();
}
