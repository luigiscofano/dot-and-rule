import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { getLevel } from '../src/app/session.mjs';
import { solveSilkMill, silkMillVictory } from '../src/logic/silkmill.mjs';
import { silkGlyph } from '../src/app/new-game-boards.mjs';
import { revealPlayControl } from './play-controls.mjs';

const engineName = process.env.DAR_BROWSER ?? 'chromium',
  engine = { chromium, firefox, webkit }[engineName];
const browser = await engine.launch({
  headless: true,
  executablePath: engineName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const url = (process.env.APP_URL ?? 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const labels = {
  en: 'mirrored curves',
  'pt-BR': 'curvas espelhadas',
  es: 'curvas reflejadas',
  fr: 'courbes miroir'
};
const glyph = (tile) => silkGlyph(tile).match(/<path d="([^"]+)"/)[1];

try {
  for (const [width, theme, lang] of [
    [320, 'light', 'pt-BR'],
    [390, 'light', 'en'],
    [390, 'dark', 'es'],
    [1440, 'dark', 'fr']
  ]) {
    const mobile = width < 500,
      context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
        hasTouch: mobile,
        isMobile: mobile && engineName !== 'firefox',
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
    const page = await context.newPage(),
      errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(
      ({ theme, lang }) =>
        localStorage.setItem('dot-and-rule.save.v1', JSON.stringify({ version: 1, theme, lang })),
      { theme, lang }
    );
    try {
      await page.goto(url + '#game-32');
      const board = page.locator('.play-layout .field > .silk-board');
      const cell = (i) => board.locator('[data-action="c' + i + '"]');
      const activate = (locator) => (mobile ? locator.tap() : locator.click());
      const session = () =>
        page.evaluate(() => {
          const s = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
          return s.sessions[s.active];
        });
      for (const phase of [1, 11, 100]) {
        await (await revealPlayControl(page, 'l' + phase)).click();
        await board.waitFor();
        const l = getLevel('32:' + phase),
          easy = phase === 1;
        assert.equal(await board.getAttribute('data-piece-count'), String(easy ? 2 : 3));
        assert.equal(
          await board.locator('.silk-tile.fixed[disabled]').count(),
          Object.keys(l.givens).length
        );
        assert.equal(await board.locator('.silk-symbol').count(), 2 * (l.w + l.h));
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)
        );
        const geometry = await board.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return [...el.querySelectorAll('.silk-symbol')].every((n) => {
            const b = n.getBoundingClientRect();
            return (
              b.left >= r.left - 1 &&
              b.right <= r.right + 1 &&
              b.top >= r.top - 1 &&
              b.bottom <= r.bottom + 1
            );
          });
        });
        assert.equal(geometry, true, 'As quatro margens cabem na grade');
        const rule = page.locator('.quick-rules .quick-goal');
        assert.equal((await rule.textContent()).includes(labels[lang]), !easy);
        const fixed = board.locator('.silk-tile.fixed').first(),
          vacant = board.locator('.silk-tile.vacant').first();
        assert.notEqual(
          await fixed.evaluate((el) => getComputedStyle(el).backgroundColor),
          await vacant.evaluate((el) => getComputedStyle(el).backgroundColor)
        );
        if (process.env.SILK_PREVIEW && width === 320 && theme === 'light')
          await page.screenshot({
            path: process.env.SILK_PREVIEW + '-fase-' + phase + '.png',
            fullPage: true
          });

        if (phase !== 100) {
          const i = Array.from({ length: l.w * l.h }, (_, i) => i).find(
            (i) => !Object.hasOwn(l.givens, i)
          );
          const old = await session();
          for (const tile of l.tiles) {
            await activate(cell(i));
            assert.equal(await cell(i).locator('svg path').getAttribute('d'), glyph(tile));
            assert.equal((await session()).board.shapes[i], tile);
            assert.equal(
              await cell(i).evaluate((el) => getComputedStyle(el).backgroundColor),
              theme === 'light' ? 'rgb(250, 237, 193)' : 'rgb(71, 59, 32)'
            );
          }
          await activate(cell(i));
          assert.equal((await session()).board.shapes[i], undefined);
          assert.equal((await session()).undo.length, old.undo.length + l.tiles.length + 1);
          if (easy) {
            await cell(i).focus();
            await page.keyboard.press('3');
            assert.equal((await session()).board.shapes[i], undefined);
          } else {
            await cell(i).focus();
            await page.keyboard.press('3');
            assert.equal(await cell(i).locator('svg path').getAttribute('d'), glyph(3));
            await page.locator('[data-action="undo"]').click();
            assert.equal((await session()).board.shapes[i], undefined);
          }
          await page.locator('[data-action="tutorial"]').click();
          const tutorial = page.locator('.tutorial[open]');
          assert.equal(await tutorial.locator('.silk-piece-key > span').count(), easy ? 2 : 3);
          assert.equal((await tutorial.textContent()).includes(labels[lang]), !easy);
          if (process.env.SILK_PREVIEW && width === 320 && theme === 'light' && !easy)
            await tutorial.screenshot({ path: process.env.SILK_PREVIEW + '-tutorial.png' });
          await page.keyboard.press('Escape');
          await tutorial.waitFor({ state: 'detached' });
          await page.locator('[data-action="hint"]').click();
          assert.equal(await page.locator('[data-active-hint]').count(), 1);
        }
        // Resolve as três fases por gestos reais; a solução do motor não
        // altera a sessão diretamente, nem dispara vitória por contagem.
        const proof = solveSilkMill(l);
        assert.equal(proof.solutions.length, 1);
        for (const [i, tile] of proof.solutions[0].entries())
          if (!Object.hasOwn(l.givens, i)) {
            for (let k = 0; k < tile; k++) await activate(cell(i));
          }
        await page.locator('.victory').waitFor();
        assert.ok(silkMillVictory(l, (await session()).board.shapes));
        assert.equal(await board.locator('.silk-symbol.clue-met').count(), 2 * (l.w + l.h));
        if (process.env.SILK_PREVIEW && width === 320 && theme === 'light')
          await board.screenshot({
            path: process.env.SILK_PREVIEW + '-resolvida-' + phase + '.png'
          });
      }
      assert.deepEqual(errors, []);
      console.log(
        'Silk Mill: fases 1, 11 e 100 concluídas, margens, peças, dicas e tutorial',
        engineName,
        width,
        theme,
        lang
      );
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
