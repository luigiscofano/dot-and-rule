import assert from 'node:assert/strict';
import { games } from '../src/app/session.mjs';
import { dailyPuzzleForStamp } from '../src/app/daily-menu.mjs';

const colors = {
  light: {
    position: ['rgb(165, 47, 27)', 'rgb(204, 104, 69)'],
    lines: ['rgb(52, 107, 172)', 'rgb(106, 157, 208)'],
    patterns: ['rgb(149, 104, 21)', 'rgb(213, 165, 47)']
  },
  dark: {
    position: ['rgb(229, 118, 85)', 'rgb(255, 184, 135)'],
    lines: ['rgb(112, 168, 237)', 'rgb(169, 210, 250)'],
    patterns: ['rgb(216, 167, 45)', 'rgb(255, 223, 131)']
  }
};
const luminance = (rgb) =>
  rgb
    .match(/\d+/g)
    .map(Number)
    .map((n) => n / 255)
    .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
    .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) =>
  (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);

export async function checkCatalogControls(browser, origin) {
  const dates = ['2026-12-26', '2026-12-25'],
    completed = {};
  for (const date of dates) completed[dailyPuzzleForStamp(date, '28').key] = 'unassisted';
  completed[dailyPuzzleForStamp(dates[0], '06').key] = 'unassisted';
  // Alterna as três condições em todas as categorias, sem usar o progresso real.
  for (const [index, game] of games.entries()) {
    if (['28', '06'].includes(game.id)) continue;
    if (index % 3 !== 0) completed[dailyPuzzleForStamp(dates[0], game.id).key] = 'unassisted';
    if (index % 3 === 2) completed[dailyPuzzleForStamp(dates[1], game.id).key] = 'unassisted';
  }
  for (const width of [320, 390, 920, 1440])
    for (const mode of ['light', 'dark'])
      for (const compact of [false, true]) {
        const page = await browser.newPage({
          viewport: { width, height: 844 },
          reducedMotion: 'reduce',
          serviceWorkers: 'block',
          colorScheme: mode
        });
        try {
          await page.clock.install({ time: new Date('2026-12-26T20:00:00Z') });
          await page.addInitScript(
            ({ mode, compact, completed }) =>
              localStorage.setItem(
                'dot-and-rule.save.v1',
                JSON.stringify({ version: 1, lang: 'pt-BR', theme: mode, compact, completed })
              ),
            { mode, compact, completed }
          );
          await page.goto(origin);
          await page.locator('.catalog').waitFor();
          assert.equal(await page.locator('.catalog--compact').count(), Number(compact));
          const observed = await page.locator('.catalog-control-icon').evaluateAll((icons) =>
            icons.map((el) => {
              const box = el.getBoundingClientRect(),
                button = el.parentElement,
                buttonBox = button.getBoundingClientRect();
              const gradient = el.querySelector('linearGradient'),
                v = el.viewBox.baseVal,
                s = el.getBBox();
              return {
                id: gradient.id,
                category: el.dataset.controlCategory,
                stops: [...gradient.querySelectorAll('stop')].map(
                  (e) => getComputedStyle(e).stopColor
                ),
                action: button.dataset.action,
                hasLabel: button.hasAttribute('aria-label'),
                width: box.width,
                height: box.height,
                buttonW: buttonBox.width,
                buttonH: buttonBox.height,
                background: getComputedStyle(el.closest('.guide-card')).backgroundColor,
                clipped:
                  s.x < v.x ||
                  s.y < v.y ||
                  s.x + s.width > v.width ||
                  s.y + s.height > v.height ||
                  box.left < buttonBox.left - 1 ||
                  box.right > buttonBox.right + 1 ||
                  box.top < buttonBox.top - 1 ||
                  box.bottom > buttonBox.bottom + 1
              };
            })
          );
          assert.equal(observed.length, 36);
          assert.equal(new Set(observed.map((icon) => icon.id)).size, 36);
          for (const icon of observed) {
            const game = games.find((g) => g.id === icon.action.slice(-2));
            assert.equal(icon.category, game.group);
            assert.deepEqual(icon.stops, colors[mode][icon.category]);
            assert.ok(icon.hasLabel);
            assert.equal(icon.width, 20);
            assert.equal(icon.height, 20);
            assert.ok(icon.buttonW >= 43.9 && icon.buttonH >= 43.9);
            assert.ok(!icon.clipped, JSON.stringify(icon));
            if (mode === 'dark')
              assert.ok(
                icon.stops.every((color) => contrast(color, icon.background) >= 3),
                icon.action
              );
          }
          const badges = await page.locator('.catalog-daily-mark').evaluateAll((els) =>
            els.map((el) => ({
              mark: el.dataset.marker,
              button: el.parentElement.dataset.action,
              svg: el.querySelector('svg').getBoundingClientRect().width,
              box: el.getBoundingClientRect().width
            }))
          );
          assert.ok(
            badges.some(
              (b) =>
                b.button === 'daily-calendar-28' &&
                b.mark === 'streak' &&
                b.svg === 11 &&
                b.box === 15
            )
          );
          assert.ok(badges.some((b) => b.button === 'daily-calendar-06' && b.mark === 'solved'));
          // Cada elemento tem área independente: não basta que o botão inteiro caiba no cartão.
          for (const lang of ['pt-BR', 'en', 'es', 'fr']) {
            await page.locator('#language').selectOption(lang);
            const geometry = await page
              .locator(
                '.catalog .guide-card > :is(.daily-calendar-trigger,.catalog-levels-trigger)'
              )
              .evaluateAll((buttons) =>
                buttons.map((button) => {
                  const bounds = button.getBoundingClientRect(),
                    icon = button.querySelector('.catalog-control-icon').getBoundingClientRect();
                  const label = button
                    .querySelector('.catalog-control-label')
                    .getBoundingClientRect();
                  const badge = button
                    .querySelector('.catalog-daily-mark')
                    ?.getBoundingClientRect();
                  const contains = (b) =>
                    b.left >= bounds.left - 0.1 &&
                    b.right <= bounds.right + 0.1 &&
                    b.top >= bounds.top - 0.1 &&
                    b.bottom <= bounds.bottom + 0.1;
                  return {
                    action: button.dataset.action,
                    ok:
                      contains(icon) &&
                      contains(label) &&
                      label.top >= icon.bottom + 2 &&
                      (!badge ||
                        (contains(badge) &&
                          badge.left >= icon.right + 2 &&
                          label.top >= badge.bottom + 2))
                  };
                })
              );
            assert.ok(
              geometry.every((entry) => entry.ok),
              JSON.stringify({
                width,
                mode,
                compact,
                lang,
                geometry: geometry.filter((entry) => !entry.ok)
              })
            );
          }
          // Os destinos e foco permanecem acessíveis pelo teclado.
          for (const [action, dialog] of [
            ['daily-calendar-28', '.daily-calendar-dialog'],
            ['catalog-levels-28', '.catalog-campaign-dialog']
          ]) {
            const button = page.locator('[data-action=' + action + ']');
            await button.focus();
            assert.ok(await button.evaluate((el) => el === document.activeElement));
            await page.keyboard.press('Enter');
            await page.locator(dialog + '[open]').waitFor();
            await page.keyboard.press('Escape');
            await page.locator(dialog).waitFor({ state: 'detached' });
          }
        } finally {
          await page.close();
        }
      }
  const forced = await browser.newPage({
    viewport: { width: 390, height: 844 },
    forcedColors: 'active',
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  try {
    await forced.goto(origin);
    const stroke = await forced
      .locator('.catalog-control-icon')
      .first()
      .evaluate((el) => getComputedStyle(el).stroke);
    assert.ok(!stroke.includes('url('), 'Cores forçadas devem usar o traço do botão');
  } finally {
    await forced.close();
  }
}
