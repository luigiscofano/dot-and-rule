import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { revealPlayControl } from './play-controls.mjs';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
const today = '2026-12-23',
  yesterday = '2026-12-22';
try {
  for (const phone of [true, false])
    for (const theme of ['light', 'dark'])
      for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
        const page = await browser.newPage({
          viewport: phone ? { width: 320, height: 640 } : { width: 1440, height: 900 },
          hasTouch: phone,
          isMobile: phone,
          serviceWorkers: 'block',
          reducedMotion: 'reduce'
        });
        await page.clock.setFixedTime(new Date(today + 'T15:00:00Z'));
        await page.addInitScript(
          ({ theme, lang, yesterday }) => {
            if (!localStorage.getItem('dot-and-rule.save.v1'))
              localStorage.setItem(
                'dot-and-rule.save.v1',
                JSON.stringify({
                  version: 1,
                  theme,
                  lang,
                  timer: false,
                  activityDays: [yesterday, '2026-12-21'],
                  completed: {
                    '28:1': 'unassisted',
                    '25:1': 'assisted',
                    '03:1': true,
                    '28:daily-v3:2026-12-22': 'unassisted'
                  }
                })
              );
          },
          { theme, lang, yesterday }
        );
        await page.goto(url + '/#progress');
        // O total é da campanha; o desafio diário antigo não é contado nele.
        const details = page.locator('#game-progress-details'),
          grid = details.locator('.extra-progress-grid');
        const total = page.locator('.progress-overall progress');
        await total.waitFor({ state: 'attached' });
        assert.equal(await total.getAttribute('max'), '1800');
        assert.equal(await total.getAttribute('value'), '3');
        assert.equal(await details.evaluate((el) => el.open), false);
        assert.equal(await grid.isVisible(), false);
        assert.match(await page.locator('.progress-app-streak strong').textContent(), /^2 /);
        const week = page.locator('.progress-week');
        assert.equal(await week.locator('li').count(), 7);
        assert.equal(await week.locator('[data-played=true]').count(), 2);
        assert.equal(
          await week.locator('[aria-current=date]').getAttribute('data-played'),
          'false'
        );
        assert.equal(
          await page.locator('.progress-daily-track progress').getAttribute('value'),
          '0'
        );
        assert.equal(
          await week
            .locator('[data-played=true] .progress-week-mark')
            .first()
            .evaluate((el) => getComputedStyle(el).animationName),
          'none'
        );
        // O teclado abre o mesmo acordeão nativo, mantém o foco e expõe o filtro.
        const summary = details.locator('summary');
        await summary.focus();
        await summary.press('Enter');
        await grid.waitFor();
        assert.equal(await summary.evaluate((el) => document.activeElement === el), true);
        assert.equal(await grid.locator('.extra-progress-card').count(), 18);
        await page.locator('#progress-tier').selectOption('extreme');
        assert.equal(await details.evaluate((el) => el.open), true);
        assert.equal(await total.getAttribute('max'), '1800');
        assert.equal(await total.getAttribute('value'), '3');
        assert.equal(await grid.locator('progress').first().getAttribute('max'), '25');
        await page.locator('#progress-tier').selectOption('all');
        await details.locator('summary').click();
        assert.equal(await grid.isVisible(), false);
        // Vitória real sem cronômetro em uma fase que não é diária.
        await page.goto(url + '/#game-01');
        const click = async (id) => {
          const el = await revealPlayControl(page, id);
          return phone ? el.tap() : el.click();
        };
        await click('l1');
        for (const i of [3, 6, 11]) await click('c' + i);
        await page.locator('.victory').waitFor();
        const days = () =>
          page.evaluate(
            () => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).activityDays
          );
        assert.deepEqual(await days(), ['2026-12-21', yesterday, today]);
        await click('menu');
        await page.locator('[data-action="view-progress"]').click();
        assert.match(await page.locator('.progress-app-streak strong').textContent(), /^3 /);
        assert.equal(await page.locator('.app-streak-status').getAttribute('data-solved'), 'true');
        assert.equal(await total.getAttribute('value'), '4');
        assert.equal(await week.locator('[data-played=true]').count(), 3);
        assert.equal(await week.locator('[aria-current=date]').getAttribute('data-played'), 'true');
        assert.equal(
          await page
            .locator('.progress-overall')
            .evaluate((el) => getComputedStyle(el, '::after').display),
          'none'
        );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          true
        );
        // Não há IDs de gradientes repetidos e a chama tem forma íntegra.
        await details.locator('summary').click();
        const ids = await page
          .locator('linearGradient[id^="brasa-gradient-"]')
          .evaluateAll((elements) => elements.map((el) => el.id));
        assert.equal(new Set(ids).size, ids.length);
        await page.screenshot({
          path:
            '/tmp/dar-progress-' +
            (phone ? 'phone' : 'desktop') +
            '-' +
            theme +
            '-' +
            lang +
            '.png',
          fullPage: true
        });
        assert.equal(await page.locator('.progress-suggestion,.progress-next-card').count(), 0);
        if (!(await details.evaluate((el) => el.open))) await details.locator('summary').click();
        await grid.locator('.extra-progress-card').first().click();
        await page.locator('.catalog-campaign-dialog').waitFor();
        await page.locator('[data-campaign-close]').click();
        await page.close();
      }
  console.log(
    'Sequência e progresso geral: 16 contextos reais, quatro idiomas, dois temas e tamanhos.'
  );
} finally {
  await browser.close();
}
