import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { games } from '../src/app/session.mjs';

const baseline = process.env.DAR_BASE_DIR;
const candidate = fileURLToPath(new URL('../', import.meta.url));
if (!baseline) throw new Error('Defina DAR_BASE_DIR com a cópia da versão de referência.');

const prefix = '/dot-and-rule/';
const saveKey = 'dot-and-rule.save.v1';
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json'
};
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');

// Reproduz as duas rotas públicas em cada versão e impede que uma origem
// com cache antigo faça a candidata carregar a aplicação de referência.
async function serve(directory) {
  let current = resolve(directory);
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (!path.startsWith(prefix)) return res.writeHead(404).end();
    const relative = path.slice(prefix.length).replace(/^jogar\//, '') || 'index.html';
    const file = resolve(current, relative);
    if (!file.startsWith(current + sep)) return res.writeHead(403).end();
    try {
      const bytes = await readFile(file);
      res
        .writeHead(200, {
          'content-type': mime[extname(file)] ?? 'application/octet-stream',
          'cache-control': 'no-store'
        })
        .end(bytes);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return {
    url: 'http://127.0.0.1:' + server.address().port + prefix,
    update(root) {
      current = resolve(root);
    },
    close: () => new Promise((done) => server.close(done))
  };
}

const storageFixture = (theme) => ({
  version: 1,
  theme,
  lang: 'pt-BR',
  reduceMotion: true,
  completed: { '01:1': 'unassisted', '06:1': 'assisted' },
  activityDays: ['2026-12-28', '2026-12-29']
});

async function setupPage(browser, contextOptions, theme) {
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date('2026-12-29T15:00:00Z'));
  await page.addInitScript(
    ({ key, fixture }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(fixture));
    },
    { key: saveKey, fixture: storageFixture(theme) }
  );
  return { context, page, errors };
}

async function settle(page, route) {
  // Cada rota precisa apresentar sua tela real antes da captura, não o layout anterior.
  const selector = route.includes('#game-')
    ? '.play-layout .field'
    : route.endsWith('#settings')
      ? '.settings-editorial'
      : route.endsWith('#paper')
        ? '.hub-extra'
        : route.endsWith('#progress')
          ? '.progress-editorial'
          : '.home-menu';
  await page.locator(selector).waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}

async function snapshot(page) {
  const markup = await page.locator('#app').innerHTML();
  const png = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
  return { markup, pixels: digest(png) };
}

async function storedProgress(page) {
  const save = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), saveKey);
  // O token aleatório distingue tentativas em abas distintas. O restante é
  // comparado exatamente, inclusive preferências, tabuleiro, histórico e créditos.
  for (const session of Object.values(save.sessions)) delete session.attemptToken;
  return save;
}

let screenshots = 0;
let moves = 0;
const baseServer = await serve(baseline);
const nextServer = await serve(candidate);
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  for (const width of [390, 1440]) {
    for (const theme of ['light', 'dark']) {
      const options = {
        viewport: { width, height: 844 },
        deviceScaleFactor: 1,
        colorScheme: theme,
        hasTouch: width < 500,
        isMobile: width < 500,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      };
      const base = await setupPage(browser, options, theme);
      const next = await setupPage(browser, options, theme);
      try {
        const routes = [
          '',
          '#progress',
          '#paper',
          '#settings',
          ...games.map(({ id }) => '#game-' + id),
          '#game-28/2026-12-29',
          'jogar/',
          'jogar/#game-28'
        ];
        for (const route of routes) {
          await Promise.all([
            base.page.goto(baseServer.url + route),
            next.page.goto(nextServer.url + route)
          ]);
          await Promise.all([settle(base.page, route), settle(next.page, route)]);
          const tag = [width, theme, route || 'menu'].join(' / ');
          assert.deepEqual(await snapshot(next.page), await snapshot(base.page), tag);
          screenshots++;
          if (route.startsWith('#game-') && !route.includes('/')) {
            const selector = '.field button[data-action]:not(:disabled):visible';
            const first = base.page.locator(selector).first();
            if (await first.count()) {
              const key = await first.getAttribute('data-action');
              const pair = next.page.locator(selector).first();
              assert.equal(await pair.getAttribute('data-action'), key, tag);
              if (width < 500) await Promise.all([first.tap(), pair.tap()]);
              else await Promise.all([first.click(), pair.click()]);
              await Promise.all([settle(base.page, route), settle(next.page, route)]);
              // O clique de uma mesma coordenada deve produzir idênticos resultado e estado salvo.
              assert.equal(
                await next.page.locator('#app').innerHTML(),
                await base.page.locator('#app').innerHTML(),
                tag + ' ação'
              );
              assert.deepEqual(
                await storedProgress(next.page),
                await storedProgress(base.page),
                tag + ' armazenamento'
              );
              moves++;
            }
          }
        }
        assert.deepEqual(base.errors, []);
        assert.deepEqual(next.errors, []);
      } finally {
        await base.context.close();
        await next.context.close();
      }
      console.log('DOM e captura idênticos: ' + width + ' px / ' + theme);
    }
  }

  // Atualização real da aplicação instalada: mesma origem, primeiro com o cache
  // da versão anterior. Uma sessão separada impede interferência nas capturas.
  const upgrade = await serve(baseline);
  const active = await setupPage(
    browser,
    {
      viewport: { width: 390, height: 844 },
      colorScheme: 'light',
      hasTouch: true,
      isMobile: true,
      reducedMotion: 'reduce'
    },
    'light'
  );
  try {
    const { page, context } = active;
    await page.goto(upgrade.url + '#game-28');
    await page
      .locator('#app-update-panel[data-offline-ready="true"]')
      .waitFor({ state: 'attached' });
    const baselineVersion = JSON.parse(
      (await readFile(resolve(baseline, 'offline-assets.js'), 'utf8'))
        .split(' = ')[1]
        .trim()
        .slice(0, -1)
    ).version;
    const candidateVersion = JSON.parse(
      (await readFile(resolve(candidate, 'offline-assets.js'), 'utf8'))
        .split(' = ')[1]
        .trim()
        .slice(0, -1)
    ).version;
    assert.notEqual(
      candidateVersion,
      baselineVersion,
      'Manifesto precisa refletir os novos arquivos'
    );
    const cacheVersions = (tab) =>
      tab.evaluate(async () => (await caches.keys()).map((key) => key.split(':').at(-1)));
    assert.ok((await cacheVersions(page)).includes(baselineVersion));
    const before = await storedProgress(page);
    upgrade.update(candidate);
    await page.evaluate(async () => {
      const worker = await navigator.serviceWorker.getRegistration();
      await worker.update();
    });
    const update = page.locator('[data-pwa="update"]');
    await update.waitFor();
    assert.equal((await storedProgress(page)).active, before.active);
    await Promise.all([page.waitForEvent('load'), update.tap()]);
    await settle(page, '#game-28');
    assert.ok((await cacheVersions(page)).includes(candidateVersion));
    assert.ok(!(await cacheVersions(page)).includes(baselineVersion));
    assert.deepEqual((await storedProgress(page)).completed, before.completed);
    assert.equal((await storedProgress(page)).lang, before.lang);
    await context.setOffline(true);
    await page.reload();
    await settle(page, '#game-28');
    assert.deepEqual((await storedProgress(page)).completed, before.completed);
    await page.locator('.field button[data-action]:not(:disabled):visible').first().tap();
    await context.setOffline(false);
    const alternate = await context.newPage();
    await alternate.goto(upgrade.url + 'jogar/#game-28');
    await settle(alternate, '#game-28');
    assert.deepEqual((await storedProgress(alternate)).completed, before.completed);
    await alternate.close();
    assert.deepEqual(active.errors, []);
    console.log(
      'PWA: atualização da versão anterior, cache novo, progresso e idioma preservados offline e em /jogar/.'
    );
  } finally {
    await active.context.close();
    await upgrade.close();
  }
  console.log(JSON.stringify({ screenshots, moves }));
} finally {
  await browser.close();
  await Promise.all([baseServer.close(), nextServer.close()]);
}
