import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';

// Fixture exclusiva do teste: conclusões e datas nunca entram no armazenamento real.
const completed = {};
for (const id of ['28', '27'])
  for (const [index, entry] of campaignLevels(id).entries())
    completed[id + ':' + entry.number] = id === '28' || index % 5 ? 'unassisted' : 'assisted';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark', 'auto'])
      for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
        const page = await browser.newPage({
          viewport: { width, height: 844 },
          colorScheme: theme === 'light' ? 'light' : 'dark',
          hasTouch: width < 500,
          reducedMotion: 'reduce',
          serviceWorkers: 'block'
        });
        await page.clock.setFixedTime(new Date('2026-12-25T20:00:00Z'));
        await page.addInitScript(
          ({ theme, lang, completed }) => {
            if (!localStorage.getItem('dot-and-rule.save.v1'))
              localStorage.setItem(
                'dot-and-rule.save.v1',
                JSON.stringify({
                  version: 1,
                  theme,
                  lang,
                  completed,
                  activityDays: ['2026-12-24', '2026-12-25']
                })
              );
          },
          { theme, lang, completed }
        );
        await page.goto(url);
        await page.locator('[data-action=view-progress]').click();
        const progress = page.locator('.progress-editorial');
        await progress.waitFor();
        assert.equal(await progress.locator('.progress-next-card,.progress-suggestion').count(), 0);
        const details = progress.locator('#game-progress-details');
        assert.equal(await details.evaluate((e) => e.open), false);
        assert.equal(
          await progress.locator('.progress-overall progress').getAttribute('max'),
          '1800'
        );
        assert.equal(
          await progress.locator('.progress-overall progress').getAttribute('value'),
          '200'
        );
        await details.locator('summary').click();
        assert.equal(await details.locator('.extra-progress-card').count(), 18);
        const badges = details.locator('.campaign-badge');
        assert.equal(await badges.count(), 2);
        assert.equal(await details.locator('.campaign-badge--solo').count(), 1);
        assert.equal(await details.locator('.campaign-badge--help').count(), 1);
        assert.ok(
          await badges.evaluateAll((list) =>
            list.every((b) => {
              const badge = b.getBoundingClientRect(),
                card = b.closest('.extra-progress-card').getBoundingClientRect();
              return (
                Math.abs(badge.left + badge.width / 2 - card.right) < 2 &&
                Math.abs(badge.top + badge.height / 2 - card.top) < 2 &&
                badge.left >= 0 &&
                badge.right <= innerWidth + 1 &&
                badge.height >= 34
              );
            })
          )
        );
        await details.locator('.extra-progress-card').first().click();
        await page.locator('.catalog-campaign-dialog').waitFor();
        await page.locator('[data-campaign-close]').click();
        await details.locator('summary').click();
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        if (lang === 'pt-BR' && width !== 320 && theme !== 'auto' && process.env.SCREENSHOTS)
          await page.screenshot({
            path: process.env.SCREENSHOTS + '/progress-' + width + '-' + theme + '.png',
            fullPage: true
          });
        await page.locator('[data-action=view-paper]').click();
        const mine = page.locator('.paper-tabs [data-action=paper-tab-mine]'),
          ready = page.locator('.paper-tabs [data-action=paper-tab-ready]');
        const checkTabs = async (active) => {
          assert.ok((await mine.isVisible()) && (await ready.isVisible()));
          assert.equal(await mine.getAttribute('aria-pressed'), String(active === 'mine'));
          assert.equal(await ready.getAttribute('aria-pressed'), String(active === 'ready'));
        };
        await checkTabs('mine');
        const tabBox = await page.locator('.paper-tabs').boundingBox();
        assert.ok(await page.locator('.paper-create-hero').isVisible());
        assert.equal(await page.locator('.paper-editor').isVisible(), false);
        assert.ok(await page.locator('.paper-ready-link').isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        if (lang === 'pt-BR' && width !== 320 && theme !== 'auto' && process.env.SCREENSHOTS)
          await page.screenshot({
            path: process.env.SCREENSHOTS + '/paper-' + width + '-' + theme + '.png',
            fullPage: true
          });
        await page.locator('[data-action=paper-new]').click();
        assert.ok(await page.locator('.paper-editor').isVisible());
        await checkTabs('mine');
        await page.locator('#paper-name').fill('Caderno de teste');
        await page.locator('#paper-name').press('Tab');
        assert.equal(await page.locator('#paper-add-game option').count(), 18);
        await page.locator('[data-action=paper-add]').click();
        await page.locator('[data-action=preview-paper]').click();
        await page.locator('.paper-preview-dialog').waitFor();
        assert.equal(await page.locator('.paper-preview-dialog article').count(), 1);
        await page.locator('.paper-preview-dialog form button').click();
        await ready.click();
        await checkTabs('ready');
        assert.equal(await ready.evaluate((e) => e === document.activeElement), true);
        const readyBox = await page.locator('.paper-tabs').boundingBox();
        assert.ok(
          Math.abs(tabBox.x - readyBox.x) < 1 &&
            Math.abs(tabBox.y - readyBox.y) < 1 &&
            Math.abs(tabBox.width - readyBox.width) < 1
        );
        await mine.click();
        await checkTabs('mine');
        assert.equal(await mine.evaluate((e) => e === document.activeElement), true);
        assert.ok(await page.locator('.paper-create-hero').isVisible());
        await page.locator('.paper-library-open').filter({ hasText: 'Caderno de teste' }).click();
        assert.equal(await page.locator('#paper-name').inputValue(), 'Caderno de teste');
        assert.equal(await page.locator('.extra-paper-row').count(), 1);
        await page.locator('[data-action=paper-back]').click();
        await page.locator('.paper-ready-link').click();
        await checkTabs('ready');
        assert.equal(await ready.evaluate((e) => e === document.activeElement), true);
        assert.equal(await page.locator('.paper-magazine-grid .paper-magazine-card').count(), 18);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.close();
      }
  console.log(
    'Oficina Viva: 36 contextos (3 larguras, 3 temas, 4 idiomas); progressão, selos e estante reais.'
  );
} finally {
  await browser.close();
}
