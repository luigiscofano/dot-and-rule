import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { chromium, webkit, devices } = createRequire(import.meta.url)('playwright');
const engineName = process.env.DAR_BROWSER ?? 'chromium';
const engine = engineName === 'webkit' ? webkit : chromium;
const browser = await engine.launch({
  headless: true,
  executablePath: engineName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const appUrl = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const content = (page) => page.locator('meta[name=viewport]').getAttribute('content');
const source = 'width=device-width,initial-scale=1,viewport-fit=cover';
async function events(page) {
  return page.evaluate(() => {
    const field = document.querySelector('.field') ?? document.querySelector('#app');
    function event(type, touches) {
      const e = new Event(type, { cancelable: true, bubbles: true });
      Object.defineProperty(e, 'touches', { value: Array.from({ length: touches }) });
      field.dispatchEvent(e);
      return e.defaultPrevented;
    }
    return [
      event('touchstart', 1),
      event('touchmove', 1),
      event('touchstart', 2),
      event('touchmove', 2),
      event('gesturestart', 0),
      event('gesturechange', 0),
      event('gestureend', 0)
    ];
  });
}
try {
  const phone = await browser.newPage({
    ...devices['iPhone 13'],
    viewport: { width: 390, height: 640 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  await phone.goto(appUrl);
  await phone.locator('.home-menu').waitFor();
  assert.equal(await content(phone), source);
  await phone.locator('[data-action=g28]').tap();
  await phone.locator('.field').waitFor();
  assert.match(await content(phone), /minimum-scale=1,maximum-scale=1,user-scalable=no/);
  assert.equal(await phone.locator('html').getAttribute('data-touch-play'), '');
  for (const sel of ['html', 'body', '#app', '.field', '.field button']) {
    assert.equal(
      await phone
        .locator(sel)
        .first()
        .evaluate((el) => getComputedStyle(el).touchAction),
      'pan-y',
      sel
    );
  }
  assert.deepEqual(await events(phone), [false, false, true, true, true, true, true]);

  if (engineName === 'chromium') {
    // Envia contatos de toque reais pelo protocolo Chromium (não gesto de mouse).
    const cdp = await phone.context().newCDPSession(phone);
    const touches = (type, points) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
    await touches('touchStart', [
      { x: 155, y: 310, id: 1 },
      { x: 235, y: 310, id: 2 }
    ]);
    for (let n = 1; n <= 8; n++) {
      await touches('touchMove', [
        { x: 155 - n * 10, y: 310, id: 1 },
        { x: 235 + n * 10, y: 310, id: 2 }
      ]);
      await phone.waitForTimeout(20);
    }
    await touches('touchEnd', []);
    await phone.waitForTimeout(200);
    assert.ok(
      Math.abs((await phone.evaluate(() => visualViewport.scale)) - 1) < 0.02,
      'Pinça não amplia o viewport'
    );
    const old = await phone.evaluate(() => scrollY);
    await touches('touchStart', [{ x: 365, y: 540, id: 1 }]);
    for (let n = 1; n <= 10; n++) {
      await touches('touchMove', [{ x: 365, y: 540 - n * 30, id: 1 }]);
      await phone.waitForTimeout(20);
    }
    await touches('touchEnd', []);
    await phone.waitForTimeout(200);
    assert.ok((await phone.evaluate(() => scrollY)) > old, 'Um dedo conserva a rolagem vertical');
  }
  await phone.locator('[data-action=menu]').tap();
  await phone.locator('.home-menu').waitFor();
  assert.equal(await content(phone), source);
  assert.equal(await phone.locator('html').getAttribute('data-touch-play'), null);
  assert.deepEqual(await events(phone), [false, false, false, false, false, false, false]);
  await phone.goto(new URL('#game-28', appUrl).href);
  await phone.locator('.field').waitFor();
  assert.match(await content(phone), /maximum-scale=1/);
  await phone.close();

  const desktop = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  await desktop.goto(new URL('#game-28', appUrl).href);
  await desktop.locator('.field').waitFor();
  assert.equal(await content(desktop), source);
  assert.equal(await desktop.locator('html').getAttribute('data-touch-play'), null);
  assert.deepEqual(await events(desktop), [false, false, false, false, false, false, false]);
  await desktop.close();
  console.log(engineName + ': viewport de toque, cancelamento de gestos, menu e desktop OK');
} finally {
  await browser.close();
}
