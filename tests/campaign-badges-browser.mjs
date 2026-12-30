import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { campaignKey, campaignRevision, getLevel, newSession } from '../src/app/session.mjs';

// O progresso fictício fica apenas no contexto isolado do teste, jamais no dispositivo real.
const state = { version: 1, lang: 'pt-BR', active: '28:1', sessions: {}, completed: {} };
for (const [id, kind] of [
  ['28', 'solo'],
  ['25', 'help'],
  ['26', 'legacy'],
  ['07', 'incomplete']
]) {
  const levels = campaignLevels(id);
  for (const [i, { number }] of levels.entries()) {
    const key = campaignKey(id, number);
    state.sessions[key] = { ...newSession(getLevel(key)), campaignRevision: campaignRevision(key) };
    if (kind === 'incomplete' && i === levels.length - 1) continue;
    state.completed[key] =
      i === 0 && kind === 'help' ? 'assisted' : i === 0 && kind === 'legacy' ? true : 'unassisted';
  }
}
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [320, 390, 844, 1440]) {
    const page = await b.newPage({
      viewport: { width, height: 844 },
      isMobile: width < 500,
      hasTouch: width < 500,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    await page.addInitScript((state) => {
      if (!localStorage.getItem('dot-and-rule.save.v1'))
        localStorage.setItem('dot-and-rule.save.v1', JSON.stringify(state));
    }, state);
    await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765');
    await page.locator('.home-menu').waitFor();
    for (const theme of ['light', 'dark'])
      for (const compact of [false, true]) {
        await page.locator('[data-action="view-settings"]').click();
        await page.locator('[data-action="preference-theme-' + theme + '"]').click();
        await page.locator('#menu-compact').setChecked(compact);
        await page.locator('[data-action="view-menu"]').click();
        assert.equal(await page.locator('.campaign-badge').count(), 3);
        assert.equal(await page.locator('.guide-progress').count(), 18);
        assert.equal(
          await page.locator('[data-action="g28"] .guide-progress').textContent(),
          '100/100'
        );
        assert.equal(
          await page.locator('[data-action="g07"] .guide-progress').textContent(),
          '99/100'
        );
        assert.equal(
          await page.locator('[data-action="g01"] .guide-progress').textContent(),
          '0/100'
        );
        for (const [game, kind] of [
          ['28', 'solo'],
          ['25', 'help'],
          ['26', 'legacy']
        ]) {
          const button = page.locator('[data-action="g' + game + '"]');
          const card = button.locator('..');
          const badge = card.locator('.campaign-badge--' + kind);
          assert.equal(await badge.count(), 1);
          assert.match(await button.getAttribute('aria-label'), /Campanha concluída/);
          assert.ok(await badge.isVisible());
          const geometry = await card.evaluate((el) => {
            const box = el.getBoundingClientRect(),
              mark = el.querySelector('.campaign-badge').getBoundingClientRect();
            const gap = Array.from(
              el.querySelectorAll(':scope > button:not(.catalog-guide-card) > svg')
            ).map((svg) => {
              const r = svg.getBoundingClientRect();
              return Math.max(
                r.top - mark.bottom,
                mark.top - r.bottom,
                r.left - mark.right,
                mark.left - r.right
              );
            });
            return {
              outside: mark.right > box.right && mark.top < box.top,
              insideViewport: mark.right <= innerWidth,
              overlap: gap.some((g) => g < 0),
              pointer: getComputedStyle(el.querySelector('.campaign-badge')).pointerEvents
            };
          });
          assert.ok(
            geometry.outside &&
              geometry.insideViewport &&
              !geometry.overlap &&
              geometry.pointer === 'none',
            JSON.stringify({ width, compact, theme, game, geometry })
          );
        }
        assert.equal(
          await page
            .locator('[data-action="g07"]')
            .locator('..')
            .locator('.campaign-badge')
            .count(),
          0
        );
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        // Os botões continuam abrindo o calendário e a lista de fases sem cobertura do selo.
        await page.locator('[data-action="catalog-levels-28"]').click();
        await page.locator('.catalog-campaign-dialog').waitFor();
        await page.locator('[data-campaign-close]').click();
      }
    await page.close();
  }
  console.log('Selos: 16 jogos por regra e geometria em 4 larguras, 2 temas, 2 modos.');
} finally {
  await b.close();
}
