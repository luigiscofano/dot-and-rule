import assert from 'node:assert/strict';
import { revealPlayControl, selectPlayLanguage } from './play-controls.mjs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { chromium } from 'playwright';

const root = new URL('../', import.meta.url);
const types = {
  html: 'text/html',
  js: 'text/javascript',
  mjs: 'text/javascript',
  css: 'text/css',
  webmanifest: 'application/manifest+json',
  svg: 'image/svg+xml',
  png: 'image/png'
};
let revision = 1;
const server = createServer(async (req, res) => {
  const prefix = '/preview/';
  const address = new URL(req.url, 'http://localhost').pathname;
  if (!address.startsWith(prefix)) return res.writeHead(404).end();
  const name = address.slice(prefix.length);
  const file = (name.startsWith('jogar/') ? name.slice(6) : name) || 'index.html';
  try {
    let bytes = await readFile(new URL(file, root));
    if (file === 'index.html')
      bytes = String(bytes).replace('<body>', `<body data-release="${revision}">`);
    if (file === 'offline-assets.js')
      bytes = String(bytes).replace(/("version": "[^"]+)/, '$1-' + revision);
    res
      .writeHead(200, {
        'content-type': types[file.split('.').at(-1)] ?? 'text/plain',
        'cache-control': 'no-store'
      })
      .end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const url = 'http://127.0.0.1:' + server.address().port + '/preview/';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await context.newPage();
  await page.goto(url);
  const updatePanel = page.locator('#app-update-panel[data-offline-ready="true"]');
  await updatePanel.waitFor({ state: 'attached' });
  assert.equal(await updatePanel.isVisible(), false);
  assert.equal(await page.locator('[data-pwa="install"]').count(), 0);
  assert.equal(
    await page.evaluate(() =>
      window.dispatchEvent(new Event('beforeinstallprompt', { cancelable: true }))
    ),
    true,
    'O site não intercepta a instalação do navegador'
  );
  await selectPlayLanguage(page, 'pt-BR');
  await page.locator('[data-action="g28"]').tap();
  await (await revealPlayControl(page, 'random')).tap();
  await page.locator('[data-action="generate"]').tap();
  const activeKey = (tab) =>
    tab.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active);
  await page
    .locator('.phase-toggle .eyebrow')
    .filter({ hasText: /^Fácil$/ })
    .waitFor();
  let active = await activeKey(page);
  assert.match(active, /^28:easy:[^:]+$/);
  await context.setOffline(true);
  await page.reload();
  assert.equal(await activeKey(page), active);
  await page.locator('[data-action="hint"]').tap();
  assert.match(await page.locator('.notice').textContent(), /Raciocínio/);
  // O trabalhador e seus módulos precisam estar no cache, não só o mapa anterior.
  await (await revealPlayControl(page, 'random')).tap();
  await page.locator('#difficulty').selectOption('hard');
  await page.locator('[data-action="generate"]').tap();
  await page.waitForFunction((previous) => {
    const label = document.querySelector('.phase-toggle .eyebrow')?.textContent;
    const key = JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active;
    return key !== previous && key.startsWith('28:hard:') && label === 'Difícil';
  }, active);
  active = await activeKey(page);
  await context.setOffline(false);
  revision = 2;
  await page.evaluate(async () => {
    const sw = await navigator.serviceWorker.getRegistration();
    await sw.update();
  });
  const update = page.locator('[data-pwa="update"]');
  await update.waitFor();
  assert.equal(await activeKey(page), active);
  await Promise.all([page.waitForEvent('load'), update.tap()]);
  assert.equal(await activeKey(page), active);
  assert.equal(await page.locator('html').getAttribute('lang'), 'pt-BR');
  // Uma aba com o cache anterior não impede a rota alternativa de abrir o pacote novo.
  revision = 3;
  assert.equal(await page.locator('body').getAttribute('data-release'), '2');
  const fresh = await context.newPage();
  await fresh.goto(url + 'jogar/#game-28');
  await fresh.locator('.field').waitFor();
  assert.equal(await fresh.locator('body').getAttribute('data-release'), '3');
  assert.equal(await fresh.locator('html').getAttribute('lang'), 'pt-BR');
  assert.equal(await activeKey(fresh), active);
  assert.equal(await fresh.locator('.phase-toggle .eyebrow').textContent(), 'Difícil');
  await fresh.close();
  assert.deepEqual(
    await page.evaluate(async () =>
      (await caches.keys()).filter((key) => !key.includes('/jogar/')).map((key) => key.slice(-2))
    ),
    ['-2']
  );
  await context.close();
  console.log(
    'PWA: subdiretório, partida aleatória offline e atualização explícita sem perder idioma ou progresso.'
  );
} finally {
  await browser.close();
  server.close();
}
