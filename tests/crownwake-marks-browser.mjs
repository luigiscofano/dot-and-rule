import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { revealPlayControl } from './play-controls.mjs';

const engineName = process.env.DAR_BROWSER ?? 'chromium';
const browser = await { chromium, firefox, webkit }[engineName].launch({
  headless: true,
  executablePath: engineName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';

try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark']) {
      const touch = width < 920;
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        hasTouch: touch,
        isMobile: touch && engineName !== 'firefox',
        colorScheme: theme,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.addInitScript(
        (theme) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, theme, assisted: false, lang: 'pt-BR' })
          ),
        theme
      );
      try {
        await page.goto(url + '#game-31');
        await page.locator('.crownwake-board').waitFor();
        for (const n of [1, 100]) {
          const phase = await revealPlayControl(page, 'l' + n);
          await phase.click();
          const seat = page.locator('.crown-seat [data-action="c3"]');
          const mark = seat.locator('.crown-exclusion');
          const activate = () => (touch ? seat.tap() : seat.click());
          await seat.waitFor();
          assert.equal(await mark.count(), 0);
          await activate();
          assert.equal(await seat.locator('svg').count(), 1);
          await activate();
          await mark.waitFor();
          const geometry = await mark.evaluate((svg) => {
            const seat = svg.closest('button').getBoundingClientRect(),
              box = svg.getBoundingClientRect();
            const path = svg.querySelector('path').getBoundingClientRect();
            return {
              dx: Math.abs(box.x + box.width / 2 - seat.x - seat.width / 2),
              dy: Math.abs(box.y + box.height / 2 - seat.y - seat.height / 2),
              span: path.width / seat.width,
              clip:
                box.left < seat.left ||
                box.right > seat.right ||
                box.top < seat.top ||
                box.bottom > seat.bottom,
              stroke: getComputedStyle(svg).stroke,
              visibility: getComputedStyle(svg).visibility
            };
          });
          assert.ok(
            geometry.dx < 1 && geometry.dy < 1,
            `${width}px ${theme} fase ${n}: ${JSON.stringify(geometry)}`
          );
          assert.ok(
            geometry.span >= 0.32 && geometry.span <= 0.75 && !geometry.clip,
            'X legível e contido no assento'
          );
          assert.ok(geometry.stroke !== 'none' && geometry.visibility === 'visible');
          assert.equal(await mark.getAttribute('aria-hidden'), 'true');
          if (process.env.CROWN_PREVIEW && width === 390 && theme === 'light' && n === 1)
            await page
              .locator('.crownwake-board')
              .screenshot({ path: process.env.CROWN_PREVIEW, animations: 'disabled' });
          await activate();
          assert.equal(await mark.count(), 0, 'terceiro toque limpa o assento');
          await page.locator('[data-action="undo"]').click();
          await mark.waitFor();
          assert.deepEqual(errors, []);
        }
        console.log('Crownwake: X centralizado em fases 1/100', engineName, width, theme);
      } finally {
        await context.close();
      }
    }
} finally {
  await browser.close();
}
