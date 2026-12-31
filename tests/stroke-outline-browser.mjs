import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { games } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { solveHalfway } from '../src/logic/paired-routes.mjs';
import { revealPlayControl } from './play-controls.mjs';

const name = process.env.DAR_BROWSER ?? 'chromium';
const engine = { chromium, firefox, webkit }[name];
const browser = await engine.launch({
  headless: true,
  executablePath: name === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const url = (process.env.APP_URL ?? 'http://127.0.0.1:8765').replace(/\/?$/, '/');

try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark']) {
      const touch = width < 920,
        context = await browser.newContext({
          viewport: { width, height: 900 },
          colorScheme: theme,
          hasTouch: touch,
          isMobile: touch && name !== 'firefox',
          reducedMotion: 'reduce',
          serviceWorkers: 'block'
        });
      const page = await context.newPage(),
        errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.addInitScript(
        (theme) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({
              version: 1,
              lang: 'pt-BR',
              assisted: false,
              theme,
              quickRulesOpen: true
            })
          ),
        theme
      );
      try {
        for (const game of games) {
          await page.goto(url + '#game-' + game.id);
          await page.locator('.field').waitFor();
          const phase = await revealPlayControl(page, 'l' + campaignLevels(game.id)[0].number);
          await phase.click();
          // Qualquer forma fechada com dash nativo pode ter sua emenda em um
          // vértice: os contornos interrompidos devem ter segmentos explícitos.
          const invalid = await page
            .locator(
              '.field svg :is(rect,circle,path,polygon),.quick-rules svg :is(rect,circle,path,polygon)'
            )
            .evaluateAll((nodes) =>
              nodes
                .filter((el) => {
                  const closed =
                    el.tagName.toLowerCase() !== 'path' ||
                    /z\s*$/i.test(el.getAttribute('d') ?? '');
                  const style = getComputedStyle(el);
                  return (
                    closed &&
                    style.strokeDasharray !== 'none' &&
                    style.display !== 'none' &&
                    style.stroke !== 'none'
                  );
                })
                .map((el) => el.outerHTML)
            );
          assert.deepEqual(
            invalid,
            [],
            game.title + ' sem traço fechado cuja junção dependa do navegador'
          );
          await page.locator('[data-action="hint"]').click();
          await page.locator('[data-active-hint]').waitFor();
          const bounds = await page.locator('[data-board-hint]').evaluateAll((marks) =>
            marks.every((el) => {
              const box = el.getBoundingClientRect(),
                s = getComputedStyle(el, '::after');
              if (
                el.querySelector('.mirror-axis-mark') &&
                getComputedStyle(el.querySelector('.mirror-axis-mark')).display !== 'none'
              )
                return true;
              const inset = ['top', 'left', 'right', 'bottom'].map((key) => parseFloat(s[key]));
              return (
                inset.every((n) => n >= 1) &&
                box.width > inset[1] + inset[2] &&
                box.height > inset[0] + inset[3]
              );
            })
          );
          assert.ok(bounds, game.title + ' contorno preserva a folga da célula');
        }
        for (const axis of ['d', 'a']) {
          const entry = campaignLevels('01').find(
            (e) =>
              e.data.axis === axis &&
              Array.from({ length: e.data.w ** 2 }, (_, i) => i).some(
                (i) =>
                  !e.data.g.includes(i) &&
                  (axis === 'd'
                    ? i % e.data.w === Math.floor(i / e.data.w)
                    : (i % e.data.w) + Math.floor(i / e.data.w) === e.data.w - 1)
              )
          );
          assert.ok(entry);
          await page.goto(url + '#game-01');
          await page.locator('.field').waitFor();
          await (await revealPlayControl(page, 'l' + entry.number)).click();
          const cell = page.locator('.field .on-mirror-axis:not(:disabled)').first();
          await (touch ? cell.tap() : cell.click());
          await page.locator('[data-action="hint"]').click();
          await page.locator('[data-active-hint]').waitFor();
          const svg = cell.locator('.mirror-axis-mark'),
            path = svg.locator('.mirror-outline-dashed');
          assert.equal(await svg.evaluate((el) => getComputedStyle(el).display), 'block');
          const shape = await path.getAttribute('d');
          assert.ok((shape.match(/M/g) ?? []).length >= 6 && !shape.includes('Z'));
          assert.equal(await path.evaluate((el) => getComputedStyle(el).strokeDasharray), 'none');
          assert.ok(
            await path.evaluate((el) => {
              const b = el.getBBox();
              return b.x >= 14 && b.y >= 14 && b.x + b.width <= 86 && b.y + b.height <= 86;
            })
          );
          if (process.env.DAR_STROKE_PREVIEW && width === 390 && theme === 'light' && axis === 'd')
            await cell.screenshot({ path: process.env.DAR_STROKE_PREVIEW });
        }
        await page.goto(url + '#game-24');
        await page.locator('.field').waitFor();
        const e = campaignLevels('24').find((e) =>
          e.data.c.some(
            ([x, y]) =>
              x % 2 === 0 &&
              y % 2 === 0 &&
              [...e.data.solid, ...e.data.hollow].includes((y / 2) * e.data.w + x / 2)
          )
        );
        await (await revealPlayControl(page, 'l' + e.number)).click();
        const pair = solveHalfway(e.data).solutions[0][0];
        for (const i of pair) {
          const button = page.locator('.field [data-action="c' + i + '"]');
          await (touch ? button.tap() : button.click());
        }
        const rim = page.locator('.pair-diamond.used .diamond-rim').first(),
          d = await rim.getAttribute('d');
        assert.ok((d.match(/M/g) ?? []).length > 4 && !d.includes('Z'));
        assert.equal(await rim.evaluate((el) => getComputedStyle(el).strokeDasharray), 'none');
        assert.deepEqual(errors, []);
        console.log('Artes e contornos dos 18 jogos:', name, width, theme);
      } finally {
        await context.close();
      }
    }
} finally {
  await browser.close();
}
