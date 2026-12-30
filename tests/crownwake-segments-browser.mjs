import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { crownwakeCampaign } from '../src/app/campaign-crownwake.mjs';
import { revealPlayControl } from './play-controls.mjs';

const sample = crownwakeCampaign.find((e) => e.seed === 0);
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        hasTouch: width < 920,
        colorScheme: theme,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      await page.addInitScript(
        (theme) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, theme, lang: 'pt-BR' })
          ),
        theme
      );
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto((process.env.APP_URL ?? 'http://127.0.0.1:8765') + '#game-31');
      await page.locator('.crownwake-board').waitFor();
      for (const phase of [sample.number, 100]) {
        await (await revealPlayControl(page, 'l' + phase)).click();
        const board = page.locator('.crownwake-board');
        await board.waitFor();
        const geometry = await board.evaluate((board) => {
          const bb = board.getBoundingClientRect();
          const bounds = [...board.querySelectorAll('.crown-clue,.crown-seat')].map((e) =>
            e.getBoundingClientRect()
          );
          const overlaps = bounds.flatMap((a, i) =>
            bounds
              .slice(i + 1)
              .filter(
                (b) =>
                  Math.hypot(
                    a.x + a.width / 2 - b.x - b.width / 2,
                    a.y + a.height / 2 - b.y - b.height / 2
                  ) <
                  (a.width + b.width) / 2 - 0.75
              )
          );
          return {
            inside: bounds.every(
              (b) =>
                b.left >= bb.left - 1 &&
                b.right <= bb.right + 1 &&
                b.top >= bb.top - 1 &&
                b.bottom <= bb.bottom + 1
            ),
            overlaps: overlaps.length
          };
        });
        assert.ok(
          geometry.inside && !geometry.overlaps,
          JSON.stringify({ width, theme, phase, geometry })
        );
        const badge = board.locator('.crown-clue').first();
        assert.match(await badge.getAttribute('aria-label'), /aresta entre assentos/);
        if (phase === sample.number) {
          assert.equal(await board.locator('.crown-clue').count(), 2);
          if (process.env.CROWN_PREVIEW && width === 390 && theme === 'light')
            await page.screenshot({
              path: process.env.CROWN_PREVIEW + '-mobile.png',
              fullPage: true
            });
          if (process.env.CROWN_PREVIEW && width === 1440 && theme === 'light')
            await page.screenshot({
              path: process.env.CROWN_PREVIEW + '-desktop.png',
              fullPage: true
            });
          for (const i of [0, 2, 5]) await board.locator('[data-action="c' + i + '"]').click();
          assert.equal(await board.locator('.crown-clue.clue-met').count(), 2);
          assert.equal(await board.locator('.crown-center.clue-met').count(), 1);
          if (process.env.CROWN_PREVIEW && width === 390 && theme === 'light')
            await page.screenshot({
              path: process.env.CROWN_PREVIEW + '-solved.png',
              fullPage: true
            });
        }
        assert.deepEqual(errors, []);
      }
      await page.close();
      console.log('Crownwake trechos, UI:', width, theme, 'OK');
    }
} finally {
  await browser.close();
}
