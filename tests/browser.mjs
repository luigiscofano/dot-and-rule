import assert from 'node:assert/strict';
import { campaignLevels, campaignPosition } from '../src/app/campaign-order.mjs';
import {
  revealPlayControl,
  selectPlayLanguage,
  togglePlayTheme,
  reloadDocument
} from './play-controls.mjs';
import {
  campaignRevision,
  chooseCell,
  gameFor,
  games,
  getLevel,
  newSession
} from '../src/app/session.mjs';
import { checkVictoryStamp } from './victory-browser.mjs';
import { checkQuickRulesFit } from './quick-rules-browser.mjs';
import { checkCatalogControls } from './catalog-controls-browser.mjs';
import { checkOficinaMenu } from './oficina-menu-browser.mjs';
import { dailyPuzzle, dailyPuzzleForStamp } from '../src/app/daily-menu.mjs';
import { completeBoard } from '../src/logic/completion.mjs';
import { midpoint, solveHalfway } from '../src/logic/paired-routes.mjs';
import { chromium, firefox, webkit } from 'playwright';

const browserName = process.env.DAR_BROWSER ?? 'chromium';
const engine = { chromium, firefox, webkit }[browserName];
if (!engine) throw new Error('Navegador não disponível: ' + browserName);
const browser = await engine.launch({
  headless: true,
  executablePath: browserName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const paper = { light: 'rgb(255, 253, 246)', dark: 'rgb(36, 35, 31)' };
const ink = { light: 'rgb(29, 30, 26)', dark: 'rgb(250, 247, 237)' };
const appUrl = process.env.APP_URL ?? 'http://127.0.0.1:8765';
const meta = (page, mode) => page.locator('meta[data-color-scheme="' + mode + '"]');
async function checkPaper(page, mode, { htmlOnly = false } = {}) {
  const actual = await page.evaluate(() => ({
    html: getComputedStyle(document.documentElement).backgroundColor,
    body: getComputedStyle(document.body).backgroundColor,
    ink: getComputedStyle(document.body).color
  }));
  assert.equal(actual.html, paper[mode], mode + ' document canvas');
  if (!htmlOnly) {
    assert.equal(actual.body, paper[mode], mode + ' body');
    assert.equal(actual.ink, ink[mode], mode + ' body ink');
  }
  assert.equal(await meta(page, 'light').getAttribute('content'), '#FFFDF6');
  assert.equal(await meta(page, 'dark').getAttribute('content'), '#24231F');
}
async function checkStartupPaper() {
  for (const [system, stored] of [
    ['light', null],
    ['dark', null],
    ['light', 'dark'],
    ['dark', 'light']
  ]) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: system,
      hasTouch: true,
      isMobile: browserName !== 'firefox',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      if (stored)
        await page.addInitScript(
          (mode) =>
            localStorage.setItem(
              'dot-and-rule.save.v1',
              JSON.stringify({ version: 1, theme: mode })
            ),
          stored
        );
      await page.route('**/src/app/**', (route) => route.abort());
      await page.goto(appUrl);
      await checkPaper(page, stored ?? system, { htmlOnly: true });
      if (stored) assert.equal(await meta(page, stored).getAttribute('media'), 'all');
      assert.equal(await page.locator('#app').textContent(), '', 'external app remains unloaded');
    } finally {
      await context.close();
    }
  }

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: 'dark',
    hasTouch: true,
    isMobile: browserName !== 'firefox',
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  const page = await context.newPage();
  try {
    await page.route('**/src/app/style.css', async (route) => {
      const response = await route.fetch();
      const body = (await response.text()).replaceAll(
        'color:light-dark(#fffdf6,#24231f)',
        'color:__unsupported__'
      );
      await route.fulfill({ response, body });
    });
    await page.goto(appUrl);
    await checkPaper(page, 'dark');
    await page.locator('[data-action=theme]').tap();
    await checkPaper(page, 'light');
    assert.equal(await meta(page, 'light').getAttribute('media'), 'all');
    assert.equal(await meta(page, 'dark').getAttribute('media'), 'not all');
  } finally {
    await context.close();
  }
}
async function checkOpening(page) {
  await page.addInitScript(() => {
    // Mantém a abertura disponível apenas no teste para inspecionar seus momentos.
    const nativeTimeout = window.setTimeout;
    window.setTimeout = (fn, ms, ...args) => nativeTimeout(fn, ms === 2880 ? 30000 : ms, ...args);
  });
  await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
  await page.locator('.opening').waitFor();
  const sample = (ms) =>
    page.evaluate(async (ms) => {
      for (const animation of document.getAnimations()) {
        animation.pause();
        animation.currentTime = ms;
      }
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const paths = [...document.querySelectorAll('.opening-strokes path')].map((path) =>
        path.getAttribute('d')
      );
      const dot = +getComputedStyle(document.querySelector('.opening .brand'), '::after').opacity;
      return { paths, dot };
    }, ms);
  const start = await sample(310),
    middle = await sample(800),
    full = await sample(1800),
    end = await sample(2300);
  assert.equal(start.paths.length, 2);
  assert.notDeepEqual(start.paths, middle.paths);
  assert.notDeepEqual(middle.paths, full.paths);
  assert.deepEqual(full.paths, end.paths);
  assert.deepEqual([start.dot, middle.dot, full.dot, end.dot], [0, 0, 0, 1]);
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('.opening').count(), 0);
  await page.close();
}

async function checkButtonMotion() {
  const normal = await browser.newContext({
    serviceWorkers: 'block',
    reducedMotion: 'no-preference'
  });
  const touch = await browser.newContext({
    serviceWorkers: 'block',
    hasTouch: true,
    reducedMotion: 'reduce',
    viewport: { width: 390, height: 844 }
  });
  try {
    const desktop = await normal.newPage();
    await desktop.goto(appUrl);
    const desktopTheme = desktop.locator('[data-action="theme"]');
    await desktopTheme.press('Tab'); // Também dispensa a abertura antes de testar o hover.
    await desktopTheme.hover();
    const shadow = () => desktopTheme.evaluate((el) => getComputedStyle(el).boxShadow);
    // Alguns navegadores sem janela não anunciam um mouse nas media queries.
    if (await desktop.evaluate(() => matchMedia('(hover:hover) and (pointer:fine)').matches)) {
      await desktop.waitForFunction(
        () => getComputedStyle(document.querySelector('[data-action="theme"]')).boxShadow !== 'none'
      );
      assert.notEqual(await shadow(), 'none');
    } else assert.equal(await shadow(), 'none');

    const mobile = await touch.newPage();
    await mobile.goto(appUrl);
    const theme = mobile.locator('[data-action="theme"]');
    await theme.press('Tab');
    await mobile.clock.install();
    const gesture = { pointerType: 'touch', pointerId: 1, isPrimary: true, clientX: 5, clientY: 5 };
    const held = () => theme.evaluate((el) => el.classList.contains('button-held'));
    await theme.dispatchEvent('pointerdown', gesture);
    await mobile.clock.runFor(100);
    await theme.dispatchEvent('pointerup', gesture);
    await mobile.clock.runFor(400);
    assert.equal(await held(), false, 'Toque rápido sem realce persistente');

    await theme.dispatchEvent('pointerdown', gesture);
    await mobile.clock.runFor(400);
    assert.equal(await held(), true);
    assert.equal(await theme.evaluate((el) => getComputedStyle(el).transitionDuration), '0s');
    await theme.dispatchEvent('pointermove', { ...gesture, clientX: 30 });
    assert.equal(await held(), false, 'Arrastar cancela o realce');

    await theme.dispatchEvent('pointerdown', gesture);
    await mobile.clock.runFor(400);
    await theme.dispatchEvent('pointercancel', gesture);
    assert.equal(await held(), false);
  } finally {
    await normal.close();
    await touch.close();
  }
}

async function checkHubSwipeSurface() {
  if (browserName !== 'chromium') return;
  const context = await browser.newContext({
    viewport: { width: 390, height: 980 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  const page = await context.newPage();
  try {
    const input = await context.newCDPSession(page);
    const swipe = async (x1, y1, x2, y2) => {
      const dispatch = (type, touchPoints) =>
        input.send('Input.dispatchTouchEvent', { type, touchPoints });
      await dispatch('touchStart', [{ x: x1, y: y1 }]);
      for (let step = 1; step <= 8; step++)
        await dispatch('touchMove', [
          {
            x: x1 + ((x2 - x1) * step) / 8,
            y: y1 + ((y2 - y1) * step) / 8
          }
        ]);
      await dispatch('touchEnd', []);
    };
    await page.goto(new URL('#daily', appUrl).href);
    await page.locator('.home-menu').waitFor();
    assert.equal(new URL(page.url()).hash, '');
    // O filtro de dificuldade e os seletores do caderno têm gestos nativos.
    // Comece no título estático, medido na página atual, sem tocar nesses controles.
    const swipeFromHeading = async (from, to) => {
      const heading = await page.locator('#app > main h1').boundingBox();
      assert.ok(heading, 'A página deve exibir um título visível');
      const y = Math.round(heading.y + heading.height / 2);
      assert.equal(
        await page.evaluate(
          ([x, y]) =>
            Boolean(
              document.elementFromPoint(x, y)?.closest('select,input,dialog,.hub-navigation')
            ),
          [from, y]
        ),
        false
      );
      await swipe(from, y, to, y);
    };
    await swipe(290, 230, 105, 230);
    await page.waitForURL('**/#progress', { timeout: 3000 });
    await swipeFromHeading(290, 105);
    await page.waitForURL('**/#paper', { timeout: 3000 });
    await swipeFromHeading(290, 105);
    await page.waitForURL('**/#settings', { timeout: 3000 });
    // As novas preferências ocupam mais altura: a área vazia inferior não é garantida.
    // Verifique um gesto real no título sem acionar nenhum controle.
    await swipeFromHeading(100, 285);
    await page.waitForURL('**/#paper', { timeout: 3000 });
    await swipeFromHeading(105, 290);
    await page.waitForURL('**/#progress', { timeout: 3000 });
    await swipeFromHeading(105, 290);
    await page.waitForURL((url) => url.hash === '', { timeout: 3000 });
    await swipe(195, 620, 200, 320);
    assert.equal(new URL(page.url()).hash, '');
    await page.waitForFunction(() => scrollY > 0, null, { timeout: 3000 });
  } finally {
    await context.close();
  }
}

async function checkHubAndVictoryMotion() {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: browserName !== 'firefox',
      reducedMotion,
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      await page.addInitScript(() => {
        const animate = Element.prototype.animate;
        window.hubMotions = [];
        Element.prototype.animate = function (frames, options) {
          if (this.matches('main.home-menu,main.settings-page,main.hub-extra')) {
            window.hubMotions.push({
              from: parseFloat(frames[0].transform.slice(11)),
              to: parseFloat(frames.at(-1).transform.slice(11)),
              outgoing: !!this.closest('.hub-outgoing'),
              fades: frames.some((frame) => frame.opacity !== undefined)
            });
          }
          return animate.call(this, frames, options);
        };
      });
      const control = (name) => page.locator(`[data-action="${name}"]`).first();
      const move = (dx, dy, stop) =>
        page.evaluate(
          ([dx, dy, stop]) => {
            const el = document.querySelector('#app > main');
            const event = (name, touches) =>
              Object.assign(new Event(name, { bubbles: true, cancelable: true }), {
                touches,
                changedTouches: [{ clientX: 200 + dx, clientY: 330 + dy }]
              });
            el.dispatchEvent(event('touchstart', [{ clientX: 200, clientY: 330 }]));
            el.dispatchEvent(event('touchmove', [{ clientX: 200 + dx, clientY: 330 + dy }]));
            const translate = el.style.translate;
            el.dispatchEvent(event(stop ? 'touchcancel' : 'touchend', []));
            return translate;
          },
          [dx, dy, stop]
        );
      await page.goto(appUrl);
      const navigation = page.locator('.hub-navigation');
      const baseline = await navigation.boundingBox();
      await control('view-settings').tap();
      await page.locator('#settings-page').waitFor();
      await control('view-menu').tap();
      await page.locator('.home-menu').waitFor();
      const motions = await page.evaluate(() => window.hubMotions);
      if (reducedMotion === 'reduce') assert.deepEqual(motions, []);
      else {
        assert.equal(motions.length, 2);
        assert.ok(!motions[0].outgoing && motions[0].from > 0 && motions[0].to === 0);
        assert.ok(!motions[1].outgoing && motions[1].from < 0 && motions[1].to === 0);
      }
      assert.deepEqual(await navigation.boundingBox(), baseline);
      assert.equal(await page.locator('.hub-outgoing').count(), 0);
      await page.locator('.hub-outgoing').waitFor({ state: 'detached' });
      assert.equal(await move(12, 105, true), '');
      assert.equal(new URL(page.url()).hash, '');
      const drag = await move(-44, 4, true);
      if (reducedMotion === 'reduce') assert.equal(drag, '');
      else assert.ok(parseFloat(drag) < 0);
      assert.equal(new URL(page.url()).hash, '');
      // Depois de soltar, só a nova página se move: nenhuma camada antiga ou transparência.
      for (const [dx, target, sign] of [
        [-95, '.progress-overall', 1],
        [95, '.home-menu', -1]
      ]) {
        await page.evaluate(() => {
          window.hubMotions.length = 0;
        });
        await move(dx, 4, false);
        await page.locator(target).waitFor();
        assert.equal(await page.locator('.hub-outgoing').count(), 0);
        const swipeMotions = await page.evaluate(() => window.hubMotions);
        if (reducedMotion === 'reduce') assert.deepEqual(swipeMotions, []);
        else {
          assert.equal(swipeMotions.length, 1);
          const [entry] = swipeMotions;
          assert.ok(entry.from * sign > 0 && Math.abs(entry.from) <= 30);
          assert.equal(entry.to, 0);
          assert.equal(entry.outgoing, false);
          assert.equal(entry.fades, false);
        }
        assert.deepEqual(await navigation.boundingBox(), baseline);
      }
      await control('view-menu').tap();
      await page.locator('.home-menu').waitFor();
      await page.goto(new URL('#game-01', appUrl).href);
      for (const action of ['c3', 'c6', 'c11']) await control(action).tap();
      const fresh = page.locator('.victory-fresh');
      await fresh.waitFor();
      assert.equal(
        await fresh.locator('.victory-disk').evaluate((el) => getComputedStyle(el).animationName),
        reducedMotion === 'reduce' ? 'none' : 'victory-disk-grow'
      );
      assert.equal(await control('advance').isEnabled(), true);
      await reloadDocument(page);
      await page.locator('.victory').waitFor();
      assert.equal(await fresh.count(), 0);
    } finally {
      await context.close();
    }
  }
}

async function checkDailyPage() {
  const now = new Date('2027-01-04T12:00:00Z');
  const today = dailyPuzzle(now, '28');
  for (const width of [320, 1440]) {
    const touch = width === 320;
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      await page.clock.setFixedTime(now);
      const completed = {
        [today.key]: 'unassisted',
        [dailyPuzzleForStamp('2027-01-03', '28').key]: true,
        [dailyPuzzleForStamp('2027-01-02', '28').key]: 'assisted',
        [dailyPuzzle(now, '06').key]: 'unassisted'
      };
      const sessions = Object.fromEntries(
        Object.keys(completed).map((key) => [
          key,
          {
            ...newSession(getLevel(key)),
            campaignRevision: campaignRevision(key)
          }
        ])
      );
      await page.addInitScript(
        (initial) => {
          const storageKey = 'dot-and-rule.save.v1';
          if (!localStorage.getItem(storageKey))
            localStorage.setItem(storageKey, JSON.stringify(initial));
        },
        { version: 1, completed, sessions }
      );
      await page.goto(appUrl);
      await page.locator('.home-menu').waitFor();
      const navigation = page.locator('.hub-navigation');
      const swipe = async (selector, delta) =>
        page.locator(selector).evaluate((el, [dx, dy]) => {
          const start = new Event('touchstart', { bubbles: true, cancelable: true });
          Object.defineProperty(start, 'touches', { value: [{ clientX: 160, clientY: 330 }] });
          const end = new Event('touchend', { bubbles: true, cancelable: true });
          Object.defineProperties(end, {
            touches: { value: [] },
            changedTouches: { value: [{ clientX: 160 + dx, clientY: 330 + dy }] }
          });
          el.dispatchEvent(start);
          el.dispatchEvent(end);
        }, delta);
      const topSafe = page.locator('.safe-top');
      if (touch) {
        assert.equal(await topSafe.evaluate((el) => getComputedStyle(el).position), 'fixed');
        const [safeBox, mastBox] = await Promise.all([
          topSafe.boundingBox(),
          page.locator('.menu-mast').boundingBox()
        ]);
        assert.ok(safeBox.y + safeBox.height <= mastBox.y, 'A margem sólida não cobre a marca');
        assert.equal(
          await topSafe.evaluate((el) => getComputedStyle(el).backgroundColor),
          await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor)
        );
      } else assert.equal(await topSafe.isVisible(), false);
      assert.equal(await navigation.locator('button').count(), 4);
      assert.equal(await navigation.locator('[data-action="view-collections"]').count(), 0);
      assert.equal(
        await navigation.locator('[aria-current="page"]').getAttribute('data-action'),
        'view-menu'
      );
      if (touch) {
        assert.equal(await navigation.evaluate((el) => getComputedStyle(el).position), 'fixed');
        assert.ok(
          Math.abs(
            (await navigation.boundingBox()).y + (await navigation.boundingBox()).height - 844
          ) < 2
        );
        await swipe('.home-menu', [-11, 135]);
        assert.equal(new URL(page.url()).hash, '');
        await swipe('.home-menu', [-95, 4]);
        await page.locator('.progress-overall').waitFor();
        await swipe('.hub-extra', [-95, 4]);
        await page.locator('.paper-workspace').waitFor();
        await swipe('.hub-extra', [-95, 4]);
        await page.locator('#settings-page').waitFor();
        await swipe('#settings-page', [105, -3]);
        await page.locator('.paper-workspace').waitFor();
        await navigation.locator('[data-action="view-settings"]').tap();
      } else {
        assert.notEqual(await navigation.evaluate((el) => getComputedStyle(el).position), 'fixed');
        await swipe('.home-menu', [-95, 4]);
        assert.equal(new URL(page.url()).hash, '');
        await navigation.locator('[data-action="view-settings"]').press('Enter');
      }
      assert.equal(
        await navigation.locator('[aria-current="page"]').getAttribute('data-action'),
        'view-settings'
      );
      await page.locator('#settings-page').waitFor();
      assert.equal(await page.locator('.catalog-mast-subtitle').textContent(), 'Pencil Puzzles');
      assert.equal(new URL(page.url()).hash, '#settings');
      const heading = page.locator('#settings-page h1');
      assert.equal(await heading.evaluate((el) => el === document.activeElement), true);
      assert.equal(await heading.evaluate((el) => getComputedStyle(el).outlineStyle), 'none');
      const checkHubTitleSpacing = async () => {
        const [mast, title, intro] = await Promise.all([
          page.locator('.menu-mast').boundingBox(),
          page.locator('.hub-extra > h1').boundingBox(),
          page.locator('.hub-extra > .extra-intro').boundingBox()
        ]);
        assert.equal(await page.locator('.catalog-mast-subtitle').textContent(), 'Pencil Puzzles');
        assert.ok(title.y - (mast.y + mast.height) >= 17, 'O título não fica colado à marca');
        assert.ok(
          intro.y - (title.y + title.height) >= 9,
          'O subtítulo tem respiro abaixo do título'
        );
      };
      await navigation.locator('[data-action="view-progress"]').click();
      const details = page.locator('#game-progress-details');
      const progress = page.locator('.extra-progress-grid');
      await details.waitFor();
      assert.equal(await progress.isVisible(), false);
      await details.locator('summary').click();
      await progress.waitFor();
      const progressIds = () =>
        progress
          .locator('.extra-progress-card')
          .evaluateAll((cards) => cards.map((card) => card.dataset.action.slice(-2)));
      const originalOrder = await progressIds();
      assert.deepEqual(originalOrder, [
        '28',
        '27',
        '24',
        '01',
        '03',
        '31',
        '25',
        '07',
        '06',
        '13',
        '21',
        '26',
        '30',
        '22',
        '29',
        '08',
        '20',
        '32'
      ]);
      await page.locator('[data-action="progress-reorder"]').click();
      const orderEditor = page.locator('.progress-order-dialog');
      await orderEditor.locator('li').first().locator('[data-order-down]').click();
      await orderEditor.locator('[data-order-save]').click();
      assert.deepEqual((await progressIds()).slice(0, 3), ['27', '28', '24']);
      await reloadDocument(page);
      assert.equal(await progress.isVisible(), false);
      await details.locator('summary').click();
      await progress.waitFor();
      assert.deepEqual((await progressIds()).slice(0, 3), ['27', '28', '24']);
      await page.locator('[data-action="progress-reorder"]').click();
      await orderEditor.locator('[data-order-reset]').click();
      await orderEditor.locator('[data-order-save]').click();
      assert.deepEqual(await progressIds(), originalOrder);
      const orderTrigger = page.locator('[data-action="progress-reorder"]');
      assert.equal(await orderTrigger.locator('svg').count(), 1);
      assert.equal(await orderTrigger.textContent(), '');
      assert.ok(await orderTrigger.getAttribute('aria-label'));
      if (browserName === 'chromium') {
        await orderTrigger.click();
        const grip = await orderEditor
          .locator('li')
          .first()
          .locator('.progress-order-grip')
          .boundingBox();
        const third = await orderEditor.locator('li').nth(2).boundingBox();
        await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
        await page.mouse.down();
        await orderEditor.locator('.progress-order-float').waitFor();
        assert.equal(await orderEditor.locator('li.is-dragging').count(), 1);
        await page.mouse.move(grip.x + grip.width / 2, third.y + third.height * 0.8, { steps: 8 });
        await page.mouse.up();
        await orderEditor.locator('.progress-order-float').waitFor({ state: 'detached' });
        assert.deepEqual(
          await orderEditor
            .locator('.progress-order-list > li')
            .evaluateAll((rows) => rows.slice(0, 3).map((row) => row.dataset.orderId)),
          ['27', '24', '28']
        );
        await orderEditor.locator('[data-order-reset]').click();
        await orderEditor.locator('[data-order-save]').click();
      }
      const tandemProgress = progress.locator('[data-action="catalog-levels-28"]');
      assert.match(await tandemProgress.textContent(), /\/ 100/);
      await page.locator('#progress-tier').selectOption('expert');
      assert.match(await tandemProgress.textContent(), /\/ 25/);
      await page.locator('#progress-tier').selectOption('extreme');
      assert.match(await tandemProgress.textContent(), /\/ 25/);
      await page.locator('#progress-tier').selectOption('all');
      await checkHubTitleSpacing();
      await progress.locator('[data-action="catalog-levels-28"]').click();
      const phases = page.locator('.catalog-campaign-dialog');
      await phases.waitFor();
      await phases.locator('[data-campaign-close]').click();
      await navigation.locator('[data-action="view-paper"]').click();
      await page.locator('.paper-workspace').waitFor();
      assert.match(await page.locator('.extra-intro').textContent(), /print/i);
      await checkHubTitleSpacing();
      if (!(await page.locator('.paper-editor').isVisible()))
        await page.locator('[data-action=paper-open-1]').click();
      await page.locator('[data-action="paper-remove-27:7"]').click();
      const paperSlantwise = page.locator('#paper-add-level');
      assert.equal(await paperSlantwise.locator('option').count(), 100);
      await paperSlantwise.selectOption({ index: 99 });
      await page.locator('[data-action="paper-add"]').click();
      await page.locator('[data-action="preview-paper"]').click();
      const paper = page.locator('.paper-preview-dialog');
      assert.equal(await paper.locator('article').count(), 3);
      assert.match(await paper.locator('article').last().textContent(), /Slantwise.*100/);
      await paper.locator('form button').click();
      await navigation.locator('[data-action="view-menu"]').click();
      await page.locator('.home-menu').waitFor();
      if (!touch) {
        await page.keyboard.press('Tab');
        const focus = await page.evaluate(() => {
          const el = document.activeElement;
          return [getComputedStyle(el).outlineStyle, getComputedStyle(el).outlineColor];
        });
        assert.deepEqual(focus, ['solid', ink.light]);
      }
      const subtitle = page.locator('.catalog-mast-subtitle');
      assert.equal(await subtitle.textContent(), 'Pencil Puzzles');
      const [subtitleBox, brandBox] = await Promise.all([
        subtitle.boundingBox(),
        page.locator('.menu-mast .brand').boundingBox()
      ]);
      assert.ok(subtitleBox.y >= brandBox.y + brandBox.height);
      assert.ok(subtitleBox.height < brandBox.height);
      assert.equal(await page.locator('.catalog-guide-card').count(), games.length);
      assert.equal(await page.locator('.catalog-daily-mark').count(), 2);
      assert.match(
        await page.locator('[data-action="daily-calendar-28"]').getAttribute('aria-label'),
        /3 days in a row/
      );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      for (const [id, state, word] of [
        ['06', 'solved', 'Solved'],
        ['28', 'streak', '3 days in a row']
      ]) {
        const opener = page.locator('[data-action="daily-calendar-' + id + '"]');
        const badge = opener.locator('.catalog-daily-mark');
        assert.match(await opener.getAttribute('aria-label'), new RegExp(word));
        assert.equal(await badge.getAttribute('data-marker'), state);
        assert.equal(await badge.getAttribute('aria-hidden'), 'true');
        const [target, marker, icon, calendarIcon] = await Promise.all([
          opener.boundingBox(),
          badge.boundingBox(),
          badge.locator('svg').boundingBox(),
          opener.locator(':scope > svg').boundingBox()
        ]);
        assert.equal(marker.width, 15);
        assert.equal(icon.width, 11);
        assert.equal(icon.height, 11);
        assert.ok(
          icon.x >= marker.x && icon.x + icon.width <= marker.x + marker.width,
          'símbolo inteiro dentro do selo'
        );
        assert.ok(
          marker.x + marker.width <= target.x + target.width,
          'selo inteiro dentro do botão'
        );
        assert.ok(
          marker.x + marker.width / 2 > calendarIcon.x + calendarIcon.width,
          'selo separado do calendário'
        );
      }
      const calendarButton = page.locator('[data-action="daily-calendar-28"]');
      assert.equal(await page.locator('.daily-calendar-trigger').count(), games.length);
      assert.equal(await page.locator('.catalog-levels-trigger').count(), games.length);
      await calendarButton.click();
      const calendar = page.locator('.daily-calendar-dialog');
      await calendar.waitFor();
      assert.match(await calendar.locator('h3').textContent(), /January 2027/);
      assert.equal(
        await calendar.locator('[data-day="2027-01-03"]').getAttribute('data-solved'),
        'true'
      );
      for (const [date, marker] of [
        ['2027-01-01', 'pending'],
        ['2027-01-03', 'solved'],
        ['2027-01-04', 'streak']
      ]) {
        const cell = calendar.locator(`[data-day="${date}"]`);
        assert.equal(await cell.locator('[data-marker]').getAttribute('data-marker'), marker);
        assert.equal((await cell.textContent()).trim(), String(Number(date.slice(-2))));
      }
      assert.match(
        await calendar.locator('[data-day="2027-01-04"]').getAttribute('aria-label'),
        /3 days in a row/
      );
      assert.equal(await calendar.locator('[data-day="2027-01-05"]').count(), 0);
      assert.equal(await calendar.locator('[data-month-step="1"]').isDisabled(), true);

      // Mantém o calendário aberto enquanto o relógio de Brasília passa para o dia seguinte.
      const lastDay = calendar.locator('[data-day="2027-01-04"]');
      const nextDay = calendar.locator('[data-day="2027-01-05"]');
      await lastDay.focus();
      await page.clock.setFixedTime(new Date('2027-01-05T03:00:01Z'));
      await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      assert.equal(await lastDay.locator('[data-marker]').getAttribute('data-marker'), 'solved');
      assert.equal(await lastDay.getAttribute('aria-current'), null);
      assert.equal(await nextDay.locator('[data-marker]').getAttribute('data-marker'), 'pending');
      assert.equal(await nextDay.getAttribute('aria-current'), 'date');
      assert.equal(await lastDay.evaluate((el) => el === document.activeElement), true);
      assert.match(await calendar.locator('h3').textContent(), /January 2027/);
      await page.clock.setFixedTime(now);
      await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      const bounds = await calendar.boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width + 1);
      await page.keyboard.press('Escape');
      await calendar.waitFor({ state: 'detached' });
      assert.equal(await calendarButton.evaluate((el) => el === document.activeElement), true);
      await calendarButton.click();
      await calendar.locator('[data-month-step="-1"]').click();
      assert.match(await calendar.locator('h3').textContent(), /December 2026/);
      assert.equal(await calendar.locator('[data-day="2026-12-19"]').count(), 0);
      await calendar.locator('[data-day="2026-12-20"]').click();
      await calendar.waitFor({ state: 'detached' });
      await page.waitForURL('**/#game-28/2026-12-20');
      await reloadDocument(page);
      assert.equal(
        await page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active),
        '28:daily-v2:2026-12-20'
      );
      await page.locator('.play-menu').click();
      await page.locator('.home-menu').waitFor();
      await page.locator('[data-action="g30"]').click();
      await page.getByRole('heading', { name: 'Backbeat', exact: true }).waitFor();
      assert.equal(
        await page.locator('.play-mast .catalog-mast-subtitle').textContent(),
        'Pencil Puzzles'
      );
      assert.equal(await navigation.count(), 0);
      const active = await page.evaluate(
        () => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active
      );
      assert.equal(active, dailyPuzzle(now, '30').key);
      await page.locator('.play-menu').click();
      await page.locator('.home-menu').waitFor();
      await reloadDocument(page);
      await page.locator('.home-menu').waitFor();
      assert.equal(await page.locator('.catalog-daily-mark').count(), 2);
      await page.locator('[data-action="view-menu"]').click();
      await page.locator('.home-menu').waitFor();
    } finally {
      await context.close();
    }
  }
}

async function checkDailyMenu() {
  const instant = new Date('2027-01-01T12:00:00Z');
  const daily = dailyPuzzle(instant, '06');
  const seed = '28:easy:17';
  const seededLevel = getLevel(seed);
  const session = { ...newSession(seededLevel), campaignRevision: campaignRevision(seed) };
  for (
    let cell = 0;
    cell < seededLevel.w * (seededLevel.h ?? seededLevel.w) && !session.undo.length;
    cell++
  ) {
    chooseCell('28', seededLevel, session, cell, { free: true });
  }
  assert.ok(session.undo.length);
  for (const width of [320, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      hasTouch: width === 320,
      isMobile: width === 320 && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    const saved = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
    const control = (name) => page.locator(`[data-action="${name}"]`);
    const activate = async (name) => {
      const button = /^l\d+$/.test(name) ? await revealPlayControl(page, name) : control(name);
      return width === 320 ? button.tap() : button.click();
    };
    try {
      await page.clock.setFixedTime(instant);
      await page.goto(appUrl);
      await page.locator('.home-menu .catalog').waitFor();
      assert.equal(await control('open-daily').count(), 0);
      assert.equal(await control('resume-puzzle').count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const shortcut = control('catalog-levels-06');
      await activate('catalog-levels-06');
      const picker = page.locator('.catalog-campaign-dialog');
      await picker.waitFor();
      assert.deepEqual(
        await picker
          .locator('.campaign-tier')
          .evaluateAll((nodes) =>
            nodes.map((node) => node.querySelectorAll('.levels button').length)
          ),
        [10, 15, 25, 25, 25]
      );
      assert.deepEqual(await picker.locator('.campaign-tier-range').allTextContents(), [
        '1–10',
        '11–25',
        '26–50',
        '51–75',
        '76–100'
      ]);
      assert.ok(
        await picker.locator('.campaign-tier summary').evaluateAll((headers) =>
          headers.every((header) => {
            const label = header.querySelector('.campaign-tier-label').getBoundingClientRect();
            const range = header.querySelector('.campaign-tier-range').getBoundingClientRect();
            return label.right < range.left && header.scrollWidth <= header.clientWidth;
          })
        ),
        'As faixas têm espaço para textos e posições de três dígitos'
      );

      const finalLevel = campaignLevels('06').at(-1).number;
      const finalButton = await revealPlayControl(page, 'l' + finalLevel);
      assert.match(await finalButton.getAttribute('aria-label'), /^Level 100(?: ·|$)/);
      await finalButton.click();
      assert.equal((await saved()).active, '06:' + finalLevel);
      await reloadDocument(page);
      assert.equal((await saved()).active, '06:' + finalLevel);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await activate('menu');
      await activate('catalog-levels-06');
      assert.ok((await shortcut.boundingBox()).width >= 44);
      await page.keyboard.press('Escape');
      await picker.waitFor({ state: 'detached' });
      assert.equal(await shortcut.evaluate((el) => el === document.activeElement), true);
      await activate('catalog-levels-06');
      await activate('l3');
      assert.match(
        await control('levels').textContent(),
        new RegExp('Level ' + campaignPosition('06', 3))
      );
      assert.equal((await saved()).active, '06:3');
      await activate('menu');
      for (const gameId of ['06', '25', '30']) {
        await activate('g' + gameId);
        const round = dailyPuzzle(instant, gameId);
        await page.getByRole('heading', { name: gameFor(gameId).title, exact: true }).waitFor();
        assert.equal((await saved()).active, round.key);
        assert.equal(new URL(page.url()).hash, '#game-' + gameId + '/' + round.date);
        const board = (await saved()).sessions[round.key].board;
        await reloadDocument(page);
        assert.equal((await saved()).active, round.key);
        assert.deepEqual((await saved()).sessions[round.key].board, board);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        await activate('levels');
        const [phase, more] = await Promise.all([
          control('levels').boundingBox(),
          control('options').boundingBox()
        ]);
        assert.equal((await control('levels').textContent()).trim(), 'Levels');
        assert.ok(phase.y - (more.y + more.height) >= 9, 'Fases precisa de respiro abaixo de ⋯');
        assert.equal(await page.locator('#campaign-choices button').count(), 100);
        assert.equal(await page.locator('.campaign-next').count(), 1);
        await activate('l2');
        assert.equal((await saved()).active, gameId + ':2');
        await activate('daily-game');
        assert.deepEqual((await saved()).sessions[round.key].board, board);
        await activate('menu');
      }
      await page.evaluate(
        ({ seed, session }) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, active: seed, sessions: { [seed]: session } })
          ),
        { seed, session }
      );
      await reloadDocument(page);
      await page.locator('.home-menu .catalog').waitFor();
      assert.equal(await control('resume-puzzle').count(), 0);
      assert.equal(await control('open-daily').count(), 0);
      await page.goto(new URL('#game-28', appUrl).href);
      assert.equal((await saved()).active, seed);
      assert.deepEqual((await saved()).sessions[seed].board, newSession(getLevel(seed)).board);
    } finally {
      await context.close();
    }
  }
}

async function checkMenuPresentation() {
  for (const [width, height, columns] of [
    [320, 640, 1],
    [390, 844, 1],
    [1440, 900, 3]
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: width < 500,
      isMobile: width < 500 && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
      colorScheme: 'light'
    });
    const page = await context.newPage();
    const settings = page.locator('[data-action="view-settings"]');
    const menu = page.locator('[data-action="view-menu"]');
    const preferences = page.locator('#settings-page');
    const compact = page.locator('#menu-compact');
    const mainLang = page.locator('#language');
    const panelLang = page.locator('#menu-language');
    try {
      await page.goto(appUrl);
      const catalog = page.locator('.catalog');
      await catalog.waitFor();
      const cards = page.locator('.catalog .catalog-guide-card');
      const total = await cards.count();
      assert.equal(total, 18);
      assert.equal(await page.locator('.catalog--compact').count(), 0);
      assert.equal(
        await catalog
          .locator('.guide-entries')
          .first()
          .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
        columns
      );
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const expectedEmblems = {
        position: ['rgb(165, 47, 27)', paper.light],
        lines: ['rgb(52, 107, 172)', paper.light],
        patterns: ['rgb(235, 189, 67)', 'rgb(48, 36, 8)']
      };
      const checkEmblems = async () => {
        for (const [category, colors] of Object.entries(expectedEmblems)) {
          const emblem = catalog.locator(`[data-category="${category}"] .guide-emblem`).first();
          assert.deepEqual(
            await emblem.evaluate((el) => {
              const style = getComputedStyle(el);
              const surface = el.closest('.catalog--compact')
                ? getComputedStyle(el.closest('.catalog-guide-card'))
                : style;
              return [surface.backgroundColor, style.color];
            }),
            colors,
            category
          );
        }
      };
      await checkEmblems();
      const checkSwap = async () => {
        assert.deepEqual(
          await cards.evaluateAll((entries) =>
            entries.map((card) => card.dataset.action.slice(-2))
          ),
          [
            '28',
            '27',
            '24',
            '01',
            '03',
            '31',
            '25',
            '07',
            '06',
            '13',
            '21',
            '26',
            '30',
            '22',
            '29',
            '08',
            '20',
            '32'
          ]
        );
        for (const [id, category] of [
          ['21', 'lines'],
          ['22', 'patterns']
        ]) {
          const card = catalog.locator('[data-action=g' + id + ']');
          assert.equal(await card.getAttribute('data-category'), category);
          assert.deepEqual(
            await card.locator('.guide-emblem').evaluate((el) => {
              const surface = el.closest('.catalog--compact')
                ? getComputedStyle(el.closest('.catalog-guide-card'))
                : getComputedStyle(el);
              return [surface.backgroundColor, getComputedStyle(el).color];
            }),
            expectedEmblems[category]
          );
        }
      };
      await checkSwap();
      assert.equal(await cards.locator('.guide-emblem svg[aria-hidden="true"]').count(), total);
      assert.equal(await cards.locator('img').count(), 0);
      assert.equal(
        await cards
          .first()
          .evaluate((el) => getComputedStyle(el.closest('.guide-card')).backgroundColor),
        'rgb(255, 250, 240)'
      );
      for (const badge of await cards.locator('.guide-emblem').all()) {
        assert.equal(
          await badge.evaluate((el) => el.getBoundingClientRect().width),
          width >= 1020 ? 58 : 54
        );
      }
      assert.equal(
        await page.locator('.catalog-tagline,.catalog-intro,.catalog-filters').count(),
        0
      );
      assert.deepEqual(
        await page
          .locator('.guide-shelf:visible')
          .evaluateAll((shelves) => shelves.map((shelf) => shelf.dataset.category)),
        ['position', 'lines', 'patterns']
      );
      assert.equal(await cards.first().getAttribute('data-action'), 'g28');
      const mast = await page.locator('.menu-mast').boundingBox();
      const first = await cards.first().boundingBox();
      const second = await cards.nth(1).boundingBox();
      const featured = await page.locator('.oficina-home-hero').boundingBox();
      const featuredCTA = await page.locator('.oficina-hero-cta').boundingBox();
      assert.ok(
        featured.y >= mast.y + mast.height && featured.y - mast.y - mast.height < 24,
        'O convite diário aparece abaixo da marca'
      );
      assert.ok(
        featuredCTA.y + featuredCTA.height < first.y,
        'Convite diário separado do catálogo'
      );
      assert.ok(
        first.y + first.height < height - 55,
        'O primeiro jogo continua visível antes da rolagem'
      );
      if (width >= 390)
        assert.ok(second.y + second.height < height - 65, 'Dois jogos aparecem antes da rolagem');
      if (width >= 1020) {
        const third = await cards.nth(2).boundingBox(),
          nav = await settings.boundingBox();
        assert.equal(first.y, third.y, 'A primeira fileira do desktop tem três jogos');
        assert.ok(nav.y + nav.height <= mast.y + mast.height, 'A navegação cabe no cabeçalho');
      }
      await settings.click();
      await preferences.waitFor();
      assert.equal(await page.locator('dialog[open],[data-action="menu-settings"]').count(), 0);
      assert.equal(await settings.getAttribute('aria-current'), 'page');
      assert.equal(await compact.isChecked(), false);
      await panelLang.selectOption('pt-BR');
      assert.equal(await mainLang.inputValue(), 'pt-BR');
      assert.equal(await preferences.locator('h1').textContent(), 'Configurações');
      const [card, about, selector, light, dark] = await Promise.all(
        [
          preferences.locator('.settings-column').first(),
          preferences.locator('.project-about'),
          panelLang,
          preferences.getByRole('button', { name: 'Modo claro' }),
          preferences.getByRole('button', { name: 'Modo escuro' })
        ].map((locator) => locator.boundingBox())
      );
      assert.ok(selector.height >= 44 && light.height >= 44 && dark.height >= 44);
      assert.ok(light.x + light.width < dark.x, 'Tema claro e escuro têm alvos distintos');
      assert.equal(await preferences.locator('.settings-themes .theme-icon:visible').count(), 2);
      if (width < 760)
        assert.ok(card.y + card.height < about.y, 'Sobre fica abaixo das preferências no celular');
      else assert.ok(card.x + card.width < about.x, 'Sobre fica em outra coluna no computador');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);

      assert.equal(await panelLang.evaluate((el) => el === document.activeElement), true);
      await preferences.getByRole('button', { name: 'Modo escuro' }).click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      await menu.click();
      assert.equal(await page.locator('.catalog--compact').count(), 0);
      assert.equal(
        await page
          .locator('.guide-entries')
          .first()
          .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
        columns
      );
      assert.equal(await cards.locator('.guide-emblem svg[aria-hidden="true"]').count(), total);
      await mainLang.selectOption('fr');
      await page.locator('[data-action="theme"]').click();
      await settings.click();
      assert.equal(await panelLang.inputValue(), 'fr');
      assert.equal(
        await preferences.getByRole('button', { name: 'Mode clair' }).getAttribute('aria-pressed'),
        'true'
      );
      await reloadDocument(page);
      await preferences.waitFor();
      assert.equal(new URL(page.url()).hash, '#settings');
      assert.equal(await compact.isChecked(), false);
      await compact.check();
      await menu.click();
      assert.equal(await page.locator('.catalog--compact').count(), 1);
      assert.equal(
        await catalog
          .locator('.guide-entries')
          .first()
          .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
        width <= 760 ? 2 : width <= 1019 ? 3 : 6
      );
      await checkEmblems();
      await checkSwap();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await cards.first().click();
      await page.locator('.play-layout').waitFor();
      assert.equal(
        await settings.count(),
        0,
        'Configurações só existe como página, fora dos tabuleiros'
      );
      assert.equal(await page.locator('[data-action="menu-settings"]').count(), 0);
    } finally {
      await context.close();
    }
  }
}

async function checkGameOptions() {
  for (const width of [320, 390, 1440]) {
    const touch = width < 500;
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      await page.goto(appUrl.replace(/\/?$/, '/') + '#game-28');
      const menu = page.locator('.play-heading [data-action="menu"]');
      const options = page.locator('.play-heading [data-action="options"]');
      const dialog = page.locator('#game-options');
      const center = (box) => box.y + box.height / 2;
      const bounds = await options.boundingBox();
      assert.ok(
        Math.abs(center(await menu.boundingBox()) - center(bounds)) <= 1,
        'Menu e ⋯ na mesma linha'
      );
      assert.ok(bounds.width >= 44 && bounds.height >= 44);
      const board = page.locator('.field');
      const before = await board.boundingBox();
      const session = () =>
        page.evaluate(() => {
          const save = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
          return save.sessions[save.active].board;
        });
      const initial = await session();
      const open = () => (touch ? options.tap() : options.press('Enter'));
      await open();
      assert.equal(await options.getAttribute('aria-expanded'), 'true');
      assert.equal(await dialog.locator('select,[data-action="theme"]').count(), 0);
      const shade = await dialog.evaluate(
        (el) => getComputedStyle(el, '::backdrop').backgroundColor
      );
      assert.match(shade, /^rgba\(21, 20, 16, 0\.62\d+\)$/, 'Mesmo tom dos outros diálogos');
      assert.deepEqual(
        await board.boundingBox(),
        before,
        'Abrir as opções não desloca o tabuleiro'
      );
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert.equal(await options.evaluate((el) => document.activeElement === el), true);
      // Um toque fora fecha o diálogo sem também jogar na célula abaixo dele.
      await open();
      // Procure uma célula exposta para também verificar que não há clique através do fundo.
      // Em telas pequenas o diálogo pode cobrir a grade inteira; use então um canto do fundo.
      const pos = await board.locator('.cell').evaluateAll((cells) => {
        const bounds = document.querySelector('#game-options').getBoundingClientRect();
        const outside = ({ x, y }) =>
          x > 0 &&
          x < innerWidth &&
          y > 0 &&
          y < innerHeight &&
          (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom);
        const points = cells.map((cell) => {
          const r = cell.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        });
        return (
          points.find(outside) ??
          [
            { x: 6, y: 6 },
            { x: innerWidth - 6, y: 6 },
            { x: 6, y: innerHeight - 6 },
            { x: innerWidth - 6, y: innerHeight - 6 }
          ].find(outside)
        );
      });
      assert.ok(pos, 'Uma área do fundo deve estar visível fora do diálogo');
      const pointer = touch ? page.touchscreen : page.mouse;
      await (touch ? pointer.tap(pos.x, pos.y) : pointer.click(pos.x, pos.y));
      await dialog.waitFor({ state: 'hidden' });
      assert.deepEqual(await session(), initial);
      const levels = page.locator('[data-action="levels"]');
      await levels.click();
      assert.equal(await dialog.count(), 1);
      assert.equal(await dialog.isVisible(), false, 'O seletor é um diálogo independente');
      assert.ok(await page.locator('.catalog-campaign-dialog[open]').isVisible());
      await page.keyboard.press('Escape');
      assert.equal(
        await page.locator('[data-action="view-settings"],[data-action="menu-settings"]').count(),
        0
      );
      await menu.click();
      await page.locator('.home-menu').waitFor();
      if (!touch) {
        await page.locator('[data-action="g30"]').click();
        const geometry = await page.locator('.play-layout').evaluate((layout) => {
          const field = layout.querySelector('.field');
          const sidebar = layout.querySelector('.play-sidebar');
          const board = field.querySelector('.backbeat').getBoundingClientRect();
          return {
            right: board.right,
            left: sidebar.getBoundingClientRect().left,
            parent: sidebar.parentElement.className,
            grid: getComputedStyle(layout).gridTemplateAreas,
            sidebarGrid: getComputedStyle(sidebar).gridArea
          };
        });
        assert.equal(
          geometry.parent,
          'play-layout layout',
          'O painel lateral é filho direto da grade'
        );
        assert.ok(geometry.right <= geometry.left, JSON.stringify(geometry));
      }
    } finally {
      await context.close();
    }
  }
}

async function checkScreenScroll() {
  for (const [width, height, input] of [
    [390, 480, 'touch'],
    [1440, 540, 'mouse'],
    [1440, 540, 'keyboard']
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: input === 'touch',
      isMobile: input === 'touch' && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    const activate = (button) =>
      input === 'touch'
        ? button.tap()
        : input === 'keyboard'
          ? button.press('Enter')
          : button.click();
    const atTop = async (context) => {
      // Aguarda também a restauração de rolagem do próprio histórico.
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      );
      assert.equal(await page.evaluate(() => window.scrollY), 0, context);
      const title = await page.locator('h1').boundingBox();
      assert.ok(
        title && title.y >= 0 && title.y + title.height <= height,
        context + ' · título visível'
      );
    };
    try {
      await page.goto(appUrl);
      const cards = await page
        .locator('.catalog .catalog-guide-card')
        .evaluateAll((buttons) => buttons.map((button) => button.dataset.action));
      assert.equal(cards.length, 18);
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      assert.ok(
        (await page.evaluate(() => window.scrollY)) > 0,
        'Catálogo precisa ter rolagem no teste'
      );
      for (const action of cards.toReversed()) {
        await activate(page.locator('[data-action="' + action + '"]'));
        await atTop(input + ' · abertura ' + action);
        if (input === 'keyboard')
          assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H1');
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        // Aciona Menu sem o Playwright rolar o botão para a tela antes do clique.
        await page.locator('[data-action="menu"]').evaluate((button) => button.click());
        await atTop(input + ' · retorno ao catálogo');
      }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.goBack();
      await page.locator('.play-layout').waitFor();
      await atTop(input + ' · histórico abre o jogo');
      await page.goForward();
      await page.locator('.catalog').waitFor();
      await atTop(input + ' · histórico volta ao catálogo');
    } finally {
      await context.close();
    }
  }
}

async function checkContextualHints() {
  for (const [width, height, touch] of [
    [390, 844, true],
    [1440, 900, false]
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    const act = (button) => (touch ? button.tap() : button.click());
    const press = (action) => revealPlayControl(page, action).then(act);
    const next = page.locator('[data-board-hint="next"]');
    const wrong = page.locator('[data-board-hint="error"]');
    const notice = page.locator('.notice');
    const save = () => page.evaluate(() => localStorage.getItem('dot-and-rule.save.v1'));
    try {
      await page.goto(appUrl.replace(/\/?$/, '/') + '#game-01');
      await page.locator('.field').waitFor();
      const initial = await save();
      await press('hint');
      assert.match(await notice.textContent(), /Place .*R\d+.*C\d+.*printed dot/i);
      assert.equal(await next.count(), 1);
      if (width < 920) {
        const overlapsViewport = (el) => {
          const { top, bottom } = el.getBoundingClientRect();
          return top >= 0 && bottom <= window.innerHeight + 1;
        };
        assert.ok(await notice.evaluate(overlapsViewport), 'Pedir dica torna a explicação visível');
        assert.equal(
          await notice.locator('button').count(),
          0,
          'Não há atalho redundante no cartão'
        );
        assert.ok(await next.evaluate(overlapsViewport), 'A dica já mostra a casa realçada');
      }
      const art = notice.locator('.hint-piece');
      assert.match(await art.getAttribute('aria-label'), /dot/i);
      assert.equal(await art.locator('.symbol.dot').count(), 1);
      assert.ok(await art.evaluate((el) => el.getBoundingClientRect().width > 0));
      const first = await next.getAttribute('data-action');
      // A dica não altera o tabuleiro nem outras sessões; registra apenas a ajuda usada.
      const expectedSessions = JSON.parse(initial).sessions;
      expectedSessions['01:1'].assistanceUsed = true;
      assert.deepEqual(JSON.parse(await save()).sessions, expectedSessions);
      await act(next);
      assert.equal(await notice.count(), 0);
      await press('hint');
      assert.match(await notice.textContent(), /Place .*R\d+.*C\d+/);
      assert.notEqual(await next.getAttribute('data-action'), first);
      const l = getLevel('01:1'),
        proof = completeBoard('01', l, newSession(l).board);
      const bad = Array.from({ length: l.w ** 2 }, (_, i) => i).find(
        (i) => !l.g.includes(i) && !proof.solution.dots.includes(i)
      );
      await act(page.locator('.field [data-action="c' + bad + '"]'));
      await press('hint');
      assert.match(await notice.textContent(), /impossible to finish/);
      assert.equal(await wrong.and(page.locator('[data-action="c' + bad + '"]')).count(), 1);
      assert.ok((await wrong.count()) >= 1);
      await press('undo');
      await press('hint');
      assert.match(await notice.textContent(), /Place .*R\d+.*C\d+/);
      assert.equal(await wrong.count(), 0);
    } finally {
      await context.close();
    }
  }
}

async function checkHintCooldown() {
  for (const [reducedMotion, colorScheme] of [
    ['no-preference', 'light'],
    ['no-preference', 'dark'],
    ['reduce', 'light']
  ]) {
    const context = await browser.newContext({
      reducedMotion,
      colorScheme,
      viewport:
        reducedMotion === 'reduce' ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    const hint = page.locator('[data-action="hint"]');
    const notice = page.locator('.notice');
    try {
      await page.goto(appUrl.replace(/\/?$/, '/') + '#game-01');
      await hint.waitFor();
      await page.clock.install({ time: new Date('2026-01-01') });
      await page.clock.pauseAt(new Date('2026-01-02'));
      const click = (button) => button.evaluate((element) => element.click());
      const ready = await hint.evaluate((button) => getComputedStyle(button).backgroundColor);
      await hint.press('Enter');
      assert.equal(await hint.getAttribute('aria-disabled'), 'true');
      const overlay = await hint.evaluate((button) => {
        const style = getComputedStyle(button, '::after');
        return {
          name: style.animationName,
          duration: style.animationDuration,
          origin: style.transformOrigin,
          fill: style.backgroundColor,
          inset: [style.top, style.right, style.bottom, style.left],
          opacity: getComputedStyle(button).opacity,
          buttonFill: getComputedStyle(button).backgroundColor,
          transform: style.transform
        };
      });
      assert.equal(overlay.fill, 'rgba(128, 128, 128, 0.24)');
      assert.deepEqual(overlay.inset, ['0px', '0px', '0px', '0px']);
      assert.equal(overlay.opacity, '1', 'texto e lâmpada mantêm o contraste');
      assert.equal(overlay.buttonFill, ready);
      assert.equal(overlay.name, reducedMotion === 'reduce' ? 'none' : 'hint-cooldown');
      if (reducedMotion === 'reduce') {
        assert.equal(overlay.transform, 'none');
      } else {
        assert.equal(overlay.duration, '5s');
        assert.match(overlay.origin, /^0px /, 'a borda esquerda fica parada');
        const half = await hint.evaluate((button) => {
          const animation = button
            .getAnimations({ subtree: true })
            .find((a) => a.animationName === 'hint-cooldown');
          animation.pause();
          animation.currentTime = 2500;
          return new DOMMatrix(getComputedStyle(button, '::after').transform).a;
        });
        assert.ok(Math.abs(half - 0.5) < 0.002, 'aos 2,5 s, a máscara tem metade da largura');
      }
      assert.equal(await hint.evaluate((button) => button === document.activeElement), true);
      assert.match(await notice.textContent(), /Place .*R\d+.*C\d+/);
      assert.equal(await page.locator('[data-board-hint="next"]').count(), 1);
      await page.clock.runFor(2500);
      await click(page.locator('[data-board-hint="next"]'));
      assert.equal(await notice.count(), 0);
      assert.equal(
        await hint.getAttribute('aria-disabled'),
        'true',
        'redesenhar não libera nova dica'
      );
      await click(hint);
      assert.equal(await notice.count(), 0, 'o bloqueio também vale para ativação por código');
      await page.clock.runFor(2499);
      assert.equal(await hint.getAttribute('aria-disabled'), 'true');
      await page.clock.runFor(1);
      assert.equal(await hint.getAttribute('aria-disabled'), null);
      assert.equal(
        await hint.evaluate((button) => getComputedStyle(button, '::after').content),
        'none'
      );
      await click(hint);
      assert.match(await notice.textContent(), /Place .*R\d+.*C\d+/);
      assert.equal(await hint.getAttribute('aria-disabled'), 'true');
    } finally {
      await context.close();
    }
  }
}

async function checkProjectCredits() {
  const names = {
    'en': ['About the project', 'Copyright'],
    'pt-BR': ['Sobre o projeto', 'Direitos autorais'],
    'es': ['Sobre el proyecto', 'Derechos de autor'],
    'fr': ['À propos du projet', 'Droits d’auteur']
  };
  for (const [width, height, touch] of [
    [390, 844, true],
    [1440, 900, false]
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      await page.goto(appUrl);
      const footer = page.locator('footer.site-credits');
      const checkCatalogEnd = async () => {
        const gap = await footer.evaluate((el) => {
          const last = document.querySelector('.guide-shelf:last-child .guide-card:last-child');
          return el.getBoundingClientRect().top - last.getBoundingClientRect().bottom;
        });
        assert.ok(gap >= 0 && gap <= 12, 'os créditos devem vir logo após o último jogo: ' + gap);
        if (touch) {
          await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          const [credits, bar] = await Promise.all([
            footer.boundingBox(),
            page.locator('.hub-navigation').boundingBox()
          ]);
          assert.ok(credits.y + credits.height <= bar.y + 1, 'a barra não pode cobrir os créditos');
        }
      };
      for (const [lang, [heading, label]] of Object.entries(names)) {
        assert.equal(await page.locator('.project-about').count(), 0);
        const settings = page.locator('[data-action="view-settings"]');
        await (touch ? settings.tap() : settings.click());
        await page.locator('#menu-language').selectOption(lang);
        const about = page.locator('#settings-page .project-about');
        assert.equal(await about.locator('h2').textContent(), heading);
        assert.match(
          await about.locator('p').first().textContent(),
          /Luigi Scofano de Araujo.*sudoku/i
        );
        assert.equal(await about.locator(':scope > p').count(), 2);
        assert.equal(await about.locator('.settings-install p').count(), 2);
        assert.equal(await about.isVisible(), true);
        assert.equal(await footer.locator('a').textContent(), label);
        assert.match(await footer.locator('a').getAttribute('href'), /COPYRIGHT\.md$/);
        const menu = page.locator('[data-action="view-menu"]');
        await (touch ? menu.tap() : menu.click());
      }
      assert.equal(await page.locator('.project-about').count(), 0);
      await checkCatalogEnd();
      const settings = page.locator('[data-action="view-settings"]');
      await (touch ? settings.tap() : settings.click());
      const compact = page.locator('#menu-compact');
      await (touch ? compact.tap() : compact.click());
      const menu = page.locator('[data-action="view-menu"]');
      await (touch ? menu.tap() : menu.click());
      assert.equal(await page.locator('.catalog--compact').count(), 1);
      const shelf = page.locator('.catalog--compact .guide-entries').first();
      const columns = await shelf.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(' ').length
      );
      assert.equal(columns, touch ? 2 : 6);
      // Os IDs do degradê são únicos por SVG; compare a geometria e o estilo, não os IDs de cada renderização.
      const readIcon = (control) =>
        control
          .locator(':scope > svg')
          .evaluate((svg) =>
            svg.outerHTML.replace(/catalog-control-gradient-\d+/g, 'catalog-control-gradient')
          );
      const compactIcons = [];
      for (const row of await shelf.locator('.guide-card').all()) {
        const [game, calendar, levels] = await row.locator('button').all();
        const [g, c, l] = await Promise.all(
          [game, calendar, levels].map((button) => button.boundingBox())
        );
        assert.ok(c.width >= 44 && c.height >= 44 && l.width >= 44 && l.height >= 44);
        assert.ok(c.x + c.width <= l.x + 1);
        assert.ok(g.y + g.height <= c.y + 1 && Math.abs(c.y - l.y) < 1);
        assert.ok(g.x <= c.x + 1 && g.x + g.width >= l.x + l.width - 1);
        for (const control of [calendar, levels])
          compactIcons.push({
            action: await control.getAttribute('data-action'),
            icon: await readIcon(control),
            width: (await control.locator(':scope > svg').boundingBox()).width,
            label: await control.getAttribute('aria-label')
          });
      }
      await settings.click();
      await compact.uncheck();
      await menu.click();
      for (const { action, icon, width, label } of compactIcons) {
        const control = page.locator(`.guide-card [data-action="${action}"]`);
        assert.equal(await readIcon(control), icon);
        // Firefox pode representar o mesmo tamanho CSS com alguns milionésimos de pixel de diferença.
        assert.ok(
          Math.abs((await control.locator(':scope > svg').boundingBox()).width - width) < 0.05,
          'O tamanho do ícone permanece igual nos dois modos'
        );
        assert.equal(await control.getAttribute('aria-label'), label);
      }
      await settings.click();
      await compact.check();
      await menu.click();
      if (!touch) await settings.hover();
      assert.equal(
        await settings.evaluate((el) => getComputedStyle(el).borderTopColor),
        'rgba(0, 0, 0, 0)'
      );
      await page.locator('[data-action="view-paper"]').focus();
      await page.keyboard.press('Tab');
      assert.equal(await settings.evaluate((el) => el.matches(':focus-visible')), true);
      assert.equal(
        await settings.evaluate((el) => getComputedStyle(el).textDecorationLine),
        'underline'
      );
      await checkCatalogEnd();
      const card = page.locator('.catalog .catalog-guide-card').first();
      await (touch ? card.tap() : card.click());
      assert.equal(await page.locator('.project-about').count(), 0);
      assert.match(await footer.textContent(), /© 2026 Luigi Scofano de Araujo/);
      assert.ok(
        await footer.evaluate(
          (el) =>
            el.getBoundingClientRect().top >=
            document.querySelector('main').getBoundingClientRect().bottom
        )
      );
      assert.notEqual(await footer.evaluate((el) => getComputedStyle(el).position), 'fixed');
    } finally {
      await context.close();
    }
  }
}

try {
  await checkGameOptions();
  await checkStartupPaper();
  await checkMenuPresentation();
  if (browserName === 'chromium') {
    await checkCatalogControls(browser, appUrl);
    await checkOficinaMenu(browser, appUrl);
  }
  await checkDailyMenu();
  await checkDailyPage();
  await checkHubSwipeSurface();
  await checkHubAndVictoryMotion();
  await checkVictoryStamp(browser, appUrl, browserName);
  await checkButtonMotion();
  await checkProjectCredits();
  await checkHintCooldown();
  await checkQuickRulesFit(browser, appUrl, browserName);
  await checkContextualHints();
  await checkScreenScroll();
  if (browserName === 'chromium') {
    for (const [width, height] of [
      [390, 844],
      [1440, 900]
    ]) {
      await checkOpening(await browser.newPage({ viewport: { width, height } }));
    }
  }
  for (const [width, height, touch] of [
    [320, 640, true],
    [390, 844, true],
    [768, 1024, true],
    [844, 390, true],
    [1440, 900, false]
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'reduce'
    });
    const page = await context.newPage();
    // A regressão longa também cobre a vista regular; a compacta é testada acima.
    await page.addInitScript(() => {
      window.__errors = [];
      const key = 'dot-and-rule.save.v1';
      if (!localStorage.getItem(key))
        localStorage.setItem(key, JSON.stringify({ version: 1, compact: false }));
    });
    const errors = [];
    page.on('dialog', async (dialog) => {
      errors.push('Diálogo do navegador: ' + dialog.type());
      await dialog.dismiss();
    });
    page.on('pageerror', (error) => errors.push(String(error)));
    const el = (action) => page.locator(`[data-action="${action}"]`).first();
    const activate = (button) => (touch ? button.tap() : button.press('Enter'));
    const press = async (action) => {
      if (action === 'theme') return togglePlayTheme(page, activate);
      const button = await revealPlayControl(page, action);
      if (action === 'hint')
        await page.locator('[data-action="hint"]:not([aria-disabled=true])').waitFor();
      await activate(button);
      if (/^g\d{2}$/.test(action)) {
        // Os casos abaixo exercitam tabuleiros fixos da campanha, não a rotação diária.
        await activate(el('levels'));
        await activate(await revealPlayControl(page, 'l1'));
      }
    };
    await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
    assert.equal(await page.locator('.catalog .catalog-guide-card').count(), 18);
    assert.equal(await page.locator('.field').count(), 0);
    assert.equal(
      await page
        .locator('.catalog .catalog-guide-card .guide-emblem svg[aria-hidden="true"]')
        .count(),
      18
    );
    assert.equal(await page.locator('.catalog .catalog-guide-card img').count(), 0);
    const catalogFits = () =>
      page.locator('.catalog .catalog-guide-card').evaluateAll((cards) =>
        cards.every((card) => {
          const title = card.querySelector('.catalog-title');
          const emblem = card.querySelector('.guide-emblem');
          const description = card.querySelector('.guide-description');
          return (
            emblem.getBoundingClientRect().right <= title.getBoundingClientRect().left &&
            title.scrollWidth <= title.clientWidth + 1 &&
            description.scrollWidth <= description.clientWidth + 1
          );
        })
      );
    assert.ok(await catalogFits(), 'Emblema, título e frase cabem em cada cartão');

    assert.deepEqual(
      await page
        .locator('.catalog .catalog-guide-card')
        .evaluateAll((cards) => cards.map((card) => card.dataset.catalogIndex)),
      Array.from({ length: 18 }, (_, i) => String(i + 1).padStart(2, '0'))
    );
    assert.deepEqual(
      await page.locator('.menu-mast').evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.borderBottomStyle, style.borderBottomWidth];
      }),
      ['solid', '1px'],
      'A marca mantém um separador fino e visível'
    );
    assert.equal(
      await page
        .locator('.guide-entries')
        .first()
        .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
      width >= 1020 ? 3 : width > 600 ? 2 : 1
    );
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('.theme-icon--moon').waitFor({ state: 'visible' });
    await press('theme');
    await page.locator('.theme-icon--sun').waitFor({ state: 'visible' });
    assert.ok(await catalogFits(), 'O tema escuro mantém os índices e títulos alinhados');
    await press('theme');
    await page.locator('.theme-icon--moon').waitFor({ state: 'visible' });
    await press('g30');
    await page.getByRole('heading', { name: 'Backbeat', exact: true }).waitFor();
    const backbeat = page.locator('.field .backbeat');
    assert.equal(await backbeat.locator('.backbeat-totals span').count(), 7);
    const boardBox = await backbeat.boundingBox();
    const actionBox = await page.locator('.play-actions').boundingBox();
    const rulesBox = await page.locator('.quick-rules').boundingBox();
    const helpBox = await el('tutorial').boundingBox();
    assert.equal(
      await page.locator('.quick-rules h2').evaluate((el) => getComputedStyle(el).fontSize),
      '16px'
    );
    assert.ok(boardBox.width >= Math.min(width - 36, 585), 'Backbeat usa a largura do tabuleiro');
    assert.ok(rulesBox.y >= actionBox.y + actionBox.height, 'As regras ficam abaixo das ações');
    if (width >= 920) {
      assert.ok(
        boardBox.x + boardBox.width <= actionBox.x,
        'O tabuleiro fica à esquerda das ações: ' + JSON.stringify({ boardBox, actionBox })
      );
      assert.ok(
        helpBox.y + helpBox.height <= actionBox.y,
        'O tutorial completo fica acima da coluna direita'
      );
    } else {
      assert.ok(actionBox.y >= boardBox.y + boardBox.height, 'As ações ficam abaixo do tabuleiro');
      assert.ok(
        helpBox.y >= actionBox.y + actionBox.height && rulesBox.y >= helpBox.y + helpBox.height,
        'Ordem no celular: ações, tutorial completo, regras'
      );
    }
    assert.equal(await backbeat.locator('button.cell:disabled').count(), 4);
    const counts = backbeat.locator('.backbeat-row-counts span');
    const checkCountsAligned = async (w) =>
      assert.ok(
        await backbeat.evaluate((board, columns) => {
          const cells = board.querySelectorAll('button.cell');
          return [...board.querySelectorAll('.backbeat-row-counts span')].every((counter, r) => {
            const cell = cells[r * columns + columns - 1].getBoundingClientRect();
            const label = counter.getBoundingClientRect();
            return (
              label.left >= cell.right &&
              Math.abs(label.top + label.height / 2 - cell.top - cell.height / 2) <= 1
            );
          });
        }, w),
        'Cada contador fica à direita e no centro da linha'
      );
    assert.deepEqual(await counts.allTextContents(), ['1/3', '0/3', '1/3', '0/3']);
    await checkCountsAligned(7);
    const beatCell = backbeat.locator('button.cell:not(:disabled)').first();
    await beatCell.click();
    await beatCell.locator('.symbol.dot').waitFor();
    assert.equal(await counts.first().textContent(), '2/3');
    await beatCell.click();
    await beatCell.locator('.exclusion-mark').waitFor();
    assert.equal(await counts.first().textContent(), '1/3');
    await press('undo');
    assert.equal(await counts.first().textContent(), '2/3');
    await beatCell.click();
    assert.equal(await counts.first().textContent(), '1/3');
    await reloadDocument(page);
    await beatCell.locator('.exclusion-mark').waitFor();
    assert.equal(await counts.first().textContent(), '1/3');
    const restartDialog = page.getByRole('dialog', { name: 'Restart this puzzle?' });
    const restartCancel = restartDialog.getByRole('button', { name: 'Keep playing' });
    const restartConfirm = restartDialog.getByRole('button', { name: 'Restart', exact: true });
    const waitForRestartFocus = () =>
      page.waitForFunction(() => document.activeElement?.dataset.action === 'restart');
    const checkNeutralRestartFocus = async () => {
      assert.ok(
        await restartDialog.getByRole('heading').evaluate((el) => document.activeElement === el)
      );
      assert.equal(
        await restartCancel.evaluate((button) => getComputedStyle(button).outlineStyle),
        'none'
      );
      if (touch) return;
      await page.keyboard.press('Tab');
      assert.ok(await restartCancel.evaluate((button) => document.activeElement === button));
      const focus = await restartCancel.evaluate((button) => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--fade)';
        button.append(probe);
        const color = getComputedStyle(probe).color;
        const { outlineColor, outlineStyle, outlineWidth } = getComputedStyle(button);
        probe.remove();
        return { color, outlineColor, outlineStyle, outlineWidth };
      });
      assert.equal(focus.outlineColor, focus.color);
      assert.equal(focus.outlineStyle, 'solid');
      assert.equal(focus.outlineWidth, '2px');
    };
    await press('restart');
    await restartDialog.waitFor();
    assert.equal(
      await restartDialog.evaluate((el) => getComputedStyle(el).backgroundColor),
      paper.light
    );
    await checkNeutralRestartFocus();
    assert.equal(await beatCell.locator('.exclusion-mark').count(), 1, 'Abrir não reinicia');
    if (touch) await restartCancel.tap();
    else await page.keyboard.press('Escape');
    await page.locator('.restart-dialog').waitFor({ state: 'detached' });
    await waitForRestartFocus();
    assert.equal(await beatCell.locator('.exclusion-mark').count(), 1, 'Cancelar mantém a jogada');
    await press('theme');
    await press('restart');
    await restartDialog.waitFor();
    assert.equal(
      await restartDialog.evaluate((el) => getComputedStyle(el).backgroundColor),
      'rgb(48, 46, 40)',
      'O diálogo escuro acompanha a superfície Oficina Viva'
    );
    await checkNeutralRestartFocus();
    if (touch) await restartConfirm.tap();
    else await restartConfirm.press('Enter');
    await page.locator('.restart-dialog').waitFor({ state: 'detached' });
    await waitForRestartFocus();
    assert.equal(
      await beatCell.locator('.symbol,.exclusion-mark').count(),
      0,
      'Só confirmar reinicia'
    );
    await press('theme');
    await beatCell.click();
    await beatCell.click();
    await beatCell.click();
    assert.equal(await beatCell.locator('.symbol,.exclusion-mark').count(), 0);
    await press('l10');
    assert.equal(await backbeat.locator('.backbeat-totals span').count(), 9);
    assert.equal(await counts.count(), 6);
    await checkCountsAligned(9);
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      'Backbeat cabe na largura disponível'
    );
    await press('menu');
    // Exercita regras, dicas e assistência no Tandem, que permanece ativo.
    await press('g28');
    await press('l3');
    const tutorial = el('tutorial'),
      assist = el('assist');
    await press('hint');
    const hintPanel = page.locator('.notice');
    assert.match(await hintPanel.textContent(), /^Reasoning.+/s);
    await hintPanel.locator('.hint-icon[aria-hidden="true"]').waitFor({ state: 'visible' });
    // Em uma tela curta, o cartão pode subir em fluxo para acompanhar a casa alvo.
    const hintPlacement = await hintPanel.evaluate((panel) => ({
      area: getComputedStyle(panel).gridArea,
      near: panel.parentElement.classList.contains('hint-near-board'),
      before: panel.nextElementSibling?.classList.contains('field') ?? false,
      narrow: matchMedia('(max-width: 919px)').matches
    }));
    if (hintPlacement.near)
      assert.deepEqual(hintPlacement, { area: 'hint', near: true, before: true, narrow: true });
    else assert.equal(hintPlacement.area, 'auto');
    await press('l2');
    assert.equal(await hintPanel.count(), 0);
    assert.equal(await tutorial.getAttribute('aria-haspopup'), 'dialog');
    await press('tutorial');
    await page.locator('.tutorial[open]').waitFor();
    await page.locator('.tutorial header button').click();
    assert.equal(await page.locator('.tutorial[open]').count(), 0);
    // O evento close remove o diálogo e restaura o foco depois de close().
    // Aguardar essa transição evita que Enter seja recebido pelo abridor do tutorial.
    await page.locator('.tutorial').waitFor({ state: 'detached' });
    assert.equal(await page.evaluate(() => document.activeElement?.dataset.action), 'tutorial');
    await press('theme');
    await press('assist');
    assert.equal(await assist.getAttribute('aria-pressed'), 'true');
    await revealPlayControl(page, 'assist');
    assert.notEqual(
      await assist.locator('circle').evaluate((node) => getComputedStyle(node).transform),
      'none'
    );
    await press('assist');
    assert.equal(await assist.getAttribute('aria-pressed'), 'false');
    await press('theme');
    await press('l1');
    await press('menu');
    if (width === 390 || width === 1440) {
      const activeGames = await page
        .locator('.catalog .catalog-guide-card')
        .evaluateAll((cards) => cards.map((card) => card.dataset.action));
      for (const cardId of activeGames) {
        await press(cardId);
        assert.match(await page.locator('.eyebrow').textContent(), /^Level [1-9][0-9]*$/, cardId);
        assert.equal(await page.locator('.notice').count(), 0, cardId);
        assert.equal(await page.locator('.field .tools').count(), 0, cardId);
        assert.equal(
          await page.locator('[data-action="redo"], #game-options [data-action="restart"]').count(),
          0,
          cardId
        );
        const restart = page.locator('.play-actions [data-action="restart"]');
        assert.ok(await restart.isVisible(), cardId);
        assert.equal(await restart.getAttribute('aria-label'), 'Restart', cardId);
        const restartBox = await restart.boundingBox();
        assert.ok(restartBox.width >= 44 && restartBox.height >= 44, cardId);
        await press('restart');
        await restartDialog.waitFor();
        await restartCancel.click();
        await page.locator('.restart-dialog').waitFor({ state: 'detached' });
        const card = page.locator('.quick-rules[data-rules-for="' + cardId.slice(1) + '"]');
        assert.equal(await card.count(), 1, cardId);
        assert.equal(await card.locator('button,[data-action]').count(), 0, cardId);
        assert.equal(await card.locator('.quick-example .quick-illustration').count(), 2, cardId);
        assert.ok((await card.locator('.quick-example-before .quick-change').count()) > 0, cardId);
        assert.ok((await card.locator('.quick-example-after .quick-change').count()) > 0, cardId);
        assert.ok(await card.locator('.quick-illustration > *').first().isVisible(), cardId);
        await press('menu');
      }
    }
    for (const removed of [
      '02',
      '04',
      '05',
      '09',
      '10',
      '11',
      '12',
      '14',
      '15',
      '16',
      '17',
      '18',
      '19',
      '23'
    ]) {
      assert.equal(await el('g' + removed).count(), 0, removed);
      await page.goto(appUrl + '#game-' + removed);
      await page.waitForURL((url) => url.hash === '');
      assert.equal(await page.locator('.catalog .catalog-guide-card').count(), 18);
      assert.equal(await page.locator('.field').count(), 0);
    }
    await page.goto(appUrl + '#game-06');
    await page.getByRole('heading', { name: 'Inflow', exact: true }).waitFor();
    await page.goto(appUrl + '#game-27');
    await page.getByRole('heading', { name: 'Sight Line', exact: true }).waitFor();
    await press('menu');
    assert.ok(await el('g27').getAttribute('data-catalog-index'));
    assert.equal(await page.locator('.catalog section').count(), 3);
    await press('g28');
    await page.getByRole('heading', { name: 'Tandem', exact: true }).waitFor();
    // O teste de preferências usa uma fase fixa; os diários têm cobertura de recarga separada.
    await press('l1');
    const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
    assert.equal(await menuButton.count(), 1);
    assert.equal(await menuButton.evaluate((el) => el.nextElementSibling?.tagName), 'H1');
    const menuBox = await menuButton.boundingBox();
    const headingBox = await page.locator('.play-heading h1').boundingBox();
    assert.ok(menuBox.x + menuBox.width <= headingBox.x + 1, 'Menu à esquerda do título');
    assert.ok(menuBox.height >= 44 && menuBox.width >= 44, 'Alvo de toque do Menu');
    const start = await page.locator('.cell:not([disabled])').first().getAttribute('data-action');
    await press(start);
    await press(start);
    await press('theme');
    const selectedTheme = await page.locator('html').getAttribute('data-theme');
    assert.match(selectedTheme, /dark|light/);
    await checkPaper(page, selectedTheme);
    if (!touch) {
      await el('theme').hover();
      assert.equal(
        await el('theme').evaluate((el) => getComputedStyle(el).color),
        ink[selectedTheme]
      );
    }
    if (!touch)
      await page
        .locator(selectedTheme === 'dark' ? '.theme-icon--sun' : '.theme-icon--moon')
        .waitFor({ state: 'visible' });
    assert.equal(await meta(page, selectedTheme).getAttribute('media'), 'all');
    await selectPlayLanguage(page, 'fr');
    await reloadDocument(page);
    assert.equal(await page.locator('html').getAttribute('lang'), 'fr');
    // Consultar Configurações no celular encerra a tentativa; no desktop o idioma fica no jogo.
    assert.equal((await el(start).getAttribute('class')).includes('crossed'), !touch);
    if (!touch) await press('undo');
    await press('random');
    await page.locator('#difficulty').selectOption('hard');
    await press('generate');
    await el('campaign').waitFor({ state: 'attached' });
    assert.equal(await page.evaluate(() => scrollY), 0, 'A fase aleatória abre no topo');
    assert.equal(await page.locator('.phase-toggle .eyebrow').textContent(), 'Difficile');
    const savedRandomKey = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active);
    const randomKey = await savedRandomKey();
    assert.match(randomKey, /:hard:[^:]+$/);
    await reloadDocument(page);
    assert.equal(await page.locator('.phase-toggle .eyebrow').textContent(), 'Difficile');
    assert.equal(await savedRandomKey(), randomKey, 'A semente continua interna e estável');
    await press('campaign');
    assert.equal(await page.evaluate(() => scrollY), 0, 'A campanha reabre no topo');
    assert.equal(await page.locator('[data-action^=tab-]').count(), 0);
    await press('menu');
    await press('g29');
    const open = await page.locator('.cell:not([disabled])').first().getAttribute('data-action');
    await press(open);
    assert.equal(await el(open).locator('.symbol.dot').count(), 1);
    await press(open);
    assert.equal(await el(open).locator('.symbol.triangle').count(), 1);
    await press(open);
    assert.equal(await el(open).locator('.symbol').count(), 0);
    await press('hint');
    assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
    await press('menu');
    await press('g06');
    await press('c0');
    assert.match(await el('c0').getAttribute('aria-label'), /vers la droite/);
    await press('undo');
    assert.match(await el('c0').getAttribute('aria-label'), /sans flèche/);
    await press('c0');
    assert.match(await el('c0').getAttribute('aria-label'), /vers la droite/);
    for (const a of ['l10', 'menu', 'g28', 'l10', 'menu', 'g29', 'l10', 'menu']) {
      await press(a);
      assert.equal(await page.evaluate(() => scrollY), 0, 'A tela de destino abre no topo');
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `Horizontal overflow at ${width} on ${a}`
      );
    }
    await press('g01');
    await page.getByRole('heading', { name: 'Mirror Line', exact: true }).waitFor();
    const editable = await page
      .locator('.cell:not([disabled])')
      .first()
      .getAttribute('data-action');
    await press(editable);
    assert.match(await el(editable).getAttribute('class'), /played/);
    for (const [id, name, actions] of [
      ['03', 'Ripple', ['c4', 'c5']],
      ['08', 'Cascade', ['c3', 'c3', 'c3', 'c4', 'c4', 'c4', 'c5']],
      ['25', 'Slantwise', Array.from({ length: 4 }, (_, i) => 'c' + i)],
      ['27', 'Sight Line', ['c0', 'c1']]
    ]) {
      await press('menu');
      await press('g' + id);
      await page.getByRole('heading', { name, exact: true }).waitFor();
      await press('hint');
      assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
      if (id === '08') {
        await press('assist');
        for (let attempt = 0; attempt < 2; attempt++) {
          await press('c3');
          assert.match(await page.locator('.notice').textContent(), /empêcherait/);
          assert.equal(await el('c3').locator('.symbol').count(), 0);
        }
        await press('c3');
        assert.equal(await el('c3').locator('.symbol.square').count(), 1);
        await press('undo');
        assert.equal(await el('c3').locator('.symbol').count(), 0);
        await press('assist');
      }
      if (id === '25') {
        assert.equal(await page.locator('.field .tools').count(), 0);
        const tip = page.locator('.field .slant-tip');
        const cell = el('c0');
        await selectPlayLanguage(page, 'pt-BR');
        assert.match(await tip.textContent(), /Clique ou toque na casa/);
        await selectPlayLanguage(page, 'fr');
        assert.match(await tip.textContent(), /Cliquez ou touchez la case/);
        await press('c0');
        assert.equal(await cell.locator('.diagonal.descending').count(), 1);
        await press('c0');
        assert.equal(await cell.locator('.diagonal.ascending').count(), 1);
        await press('c0');
        assert.equal(await cell.locator('.diagonal').count(), 0);
      }
      if (id === '27') {
        const open = el('c0');
        await press('c0');
        assert.equal(await open.locator('.symbol.dot').count(), 1);
        await press('c0');
        assert.equal(await open.locator('.exclusion-mark').textContent(), '×');
        assert.match(await open.getAttribute('aria-label'), /Barrer/);
        await reloadDocument(page);
        assert.equal(await open.locator('.exclusion-mark').count(), 1);
        await press('undo');
        assert.equal(await open.locator('.symbol.dot').count(), 1);
        await press('c0');
        assert.equal(await open.locator('.exclusion-mark').count(), 1);
        await press('c0');
        assert.equal(await open.locator('.exclusion-mark').count(), 0);
      }
      for (const a of actions) await press(a);
      await el('advance').waitFor({ state: 'visible' });
      await reloadDocument(page);
      await el('advance').waitFor({ state: 'visible' });
      await press('l10');
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflows at ' + width
      );
    }
    for (const [id, name, moves] of [
      ['21', 'Wave', ['c0', 'c3', 'c3', 'c6', 'c7', 'c8', 'c8']],
      ['26', 'Odd Tracks', ['c0']]
    ]) {
      await press('menu');
      await press('g' + id);
      await page.getByRole('heading', { name, exact: true }).waitFor();
      await press('hint');
      assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
      for (const move of moves) await press(move);
      await el('advance').waitFor({ state: 'visible' });
      await reloadDocument(page);
      await el('advance').waitFor({ state: 'visible' });
      await press('undo');
      assert.equal(await el('advance').count(), 0);
      await press(moves.at(-1));
      await el('advance').waitFor({ state: 'visible' });
      await press('l10');
      for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
        await selectPlayLanguage(page, lang);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
      }
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflows at ' + width
      );
    }
    for (const [id, name, moves] of [
      [
        '24',
        'Halfway',
        solveHalfway(getLevel('24:1'))
          .solutions[0].flat()
          .map((i) => 'c' + i)
      ]
    ]) {
      await press('menu');
      await press('g' + id);
      await page.getByRole('heading', { name, exact: true }).waitFor();
      await press('hint');
      assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
      for (const move of moves) await press(move);
      await el('advance').waitFor({ state: 'visible' });
      await reloadDocument(page);
      await el('advance').waitFor({ state: 'visible' });
      await press('l10');
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflows at ' + width
      );
      if (id === '24') {
        // Usa mapas atuais com centros compartilhados (a recalibração pode
        // alterar a geometria de um ID sem modificar o comportamento visual).
        const sharedDiamonds = (level) =>
          level.c.filter(
            ([x, y]) =>
              x % 2 === 0 &&
              y % 2 === 0 &&
              [...level.solid, ...level.hollow].includes((y / 2) * level.w + x / 2)
          );
        const fixture = (count) =>
          campaignLevels('24')
            .filter(({ data }) => sharedDiamonds(data).length === count)
            .sort((a, b) => a.data.w - b.data.w)[0];
        const double = fixture(2),
          single = fixture(1);
        assert.ok(
          double && single,
          'Halfway ainda possui mapas com um e dois centros compartilhados'
        );
        const pair = solveHalfway(double.data).solutions[0]?.find(([a, b]) =>
          sharedDiamonds(double.data).some(
            ([x, y]) => midpoint(a, b, double.data.w).join(',') === [x, y].join(',')
          )
        );
        assert.ok(pair, 'Halfway: uma ligação válida consome um losango compartilhado');
        await press('l' + double.number);
        const board = page.locator('.field .halfway-board');
        const assertShared = async (symbols) => {
          assert.equal(await board.locator('.pair-diamond.shared').count(), symbols);
          const geometry = await board.evaluate((board) =>
            Array.from(board.querySelectorAll('.pair-diamond.shared'), (diamond) => {
              const box = diamond.getBoundingClientRect(),
                x = box.x + box.width / 2,
                y = box.y + box.height / 2;
              const endpoint = [...board.querySelectorAll('.shared-center')]
                .map((node) => node.querySelector('.symbol.dot,.hollow-dot'))
                .map((node) => node.getBoundingClientRect())
                .find(
                  (p) => Math.abs(p.x + p.width / 2 - x) < 1 && Math.abs(p.y + p.height / 2 - y) < 1
                );
              return (
                endpoint &&
                (box.width * 0.9) / (2 * Math.SQRT2) - endpoint.width / 2 > 2 &&
                getComputedStyle(diamond).pointerEvents === 'none' &&
                getComputedStyle(diamond).fill === 'none'
              );
            })
          );
          assert.deepEqual(
            geometry,
            Array(symbols).fill(true),
            `Halfway: losangos e círculos legíveis em ${width}px`
          );
        };
        await assertShared(2);
        await press('theme');
        await assertShared(2);
        for (const cell of pair) await press('c' + cell);
        const used = board.locator('.pair-diamond.shared.used');
        assert.equal(await used.count(), 1);
        const rim = await used.locator('.diamond-rim').getAttribute('d');
        assert.ok(
          (rim.match(/M/g) ?? []).length > 4 && !rim.includes('Z'),
          'Losango usado: traços separados e cantos sem emenda'
        );
        await assertShared(2);
        await press('undo');
        assert.equal(await used.count(), 0);
        await press('l' + single.number);
        await assertShared(1);
        await press('theme');
      }
    }
    for (const [id, name, moves] of [
      ['07', 'Underpass', ['c1', 'c3', 'c5', 'c7', 'c7']],
      ['13', 'Seams', ['c0', 'c1', 'c2', 'c5', 'c3', 'c4']],
      ['22', 'Perforate', ['c6', 'c0', 'c7', 'c1', 'c2', 'c8']]
    ]) {
      await press('menu');
      await press('g' + id);
      await page.getByRole('heading', { name, exact: true }).waitFor();
      await press('hint');
      assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
      for (const move of moves) await press(move);
      await el('advance').waitFor({ state: 'visible' });
      await reloadDocument(page);
      await el('advance').waitFor({ state: 'visible' });
      await press('l10');
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflows at ' + width
      );
    }
    for (const [id, name, moves] of [['20', 'Dial', ['c0', 'c1', 'c2', 'c3']]]) {
      await press('menu');
      await press('g' + id);
      await page.getByRole('heading', { name, exact: true }).waitFor();
      await press('hint');
      assert.match(await page.locator('.notice').textContent(), /Raisonnement/);
      for (const move of moves) await press(move);
      await el('advance').waitFor({ state: 'visible' });
      await reloadDocument(page);
      await el('advance').waitFor({ state: 'visible' });
      await press('l10');
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflows at ' + width
      );
    }
    assert.deepEqual(errors, []);
    console.log(`Browser: ${width}×${height}, ${touch ? 'touch' : 'keyboard'}, all routes passed`);
    await context.close();
  }
} finally {
  await browser.close();
}

if (browserName === 'chromium') await import('./completion-browser.mjs');

// O estilo Ludo é restrito à partida em todos os navegadores.
await import('./play-ludo-browser.mjs');

// A marca de exclusão do Crownwake permanece proporcional e centralizada.
await import('./crownwake-marks-browser.mjs');

// Verifica contornos e artes com segmentos fechados e interrompidos.
await import('./stroke-outline-browser.mjs');

// Pistas do Crownwake ficam nas arestas, sem colisões com os assentos.
if (browserName === 'chromium') await import('./crownwake-segments-browser.mjs');
