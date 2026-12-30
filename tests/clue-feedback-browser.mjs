import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { campaignRevision, games, newSession } from '../src/app/session.mjs';
import { completeBoard } from '../src/logic/completion.mjs';

const engineName = process.env.DAR_BROWSER ?? 'chromium';
const browser = await { chromium, firefox, webkit }[engineName].launch({
  headless: true,
  executablePath: engineName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const appUrl = (process.env.APP_URL ?? 'http://127.0.0.1:8765').replace(/\/?$/, '/');
const ids = ['03', '06', '07', '13', '20', '21', '25', '27', '29', '30', '31', '32'];
const palette = {
  light: {
    position: 'rgb(165, 47, 27)',
    lines: 'rgb(52, 107, 172)',
    patterns: 'rgb(166, 120, 25)'
  },
  dark: {
    position: 'rgb(255, 171, 145)',
    lines: 'rgb(141, 185, 244)',
    patterns: 'rgb(235, 189, 67)'
  }
};
const fixture = (id, index) => {
  const { data: level, number } = campaignLevels(id)[index],
    key = id + ':' + number,
    session = newSession(level);
  const proof = completeBoard(id, level, session.board);
  assert.equal(proof.status, 'possible', key);
  session.campaignRevision = campaignRevision(key);
  Object.assign(session.board, proof.solution);
  const count =
    id === '30'
      ? level.w + level.h
      : id === '31'
        ? level.clues.length + 1
        : id === '32'
          ? 2 * (level.w + level.h)
          : Object.keys(level.c ?? level.clues ?? level.q ?? level.out).length;
  return { id, key, number, session, count };
};

async function loadFixture(page, fixture, theme, contrast = false) {
  await page.goto(appUrl + '#game-' + fixture.id);
  await page.locator('.play-layout .field').waitFor();
  await page.evaluate(
    ({ fixture, theme, contrast }) => {
      const save = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
      save.active = fixture.key;
      save.lastCampaign[fixture.id] = fixture.number;
      save.sessions[fixture.key] = fixture.session;
      save.theme = theme;
      save.lang = 'pt-BR';
      save.boardContrast = contrast;
      localStorage.setItem('dot-and-rule.save.v1', JSON.stringify(save));
    },
    { fixture, theme, contrast }
  );
  await page.reload();
  await page.locator('.play-layout .field').waitFor();
}

function ratio(a, b) {
  const lum = (c) =>
    c
      .match(/\d+/g)
      .slice(0, 3)
      .map(Number)
      .map((v) => v / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const [l, m] = [lum(a), lum(b)].sort((a, b) => b - a);
  return (l + 0.05) / (m + 0.05);
}

try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
        hasTouch: width < 500,
        isMobile: width < 500 && engineName !== 'firefox',
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      try {
        for (const id of ids)
          for (const index of [0, 99]) {
            const f = fixture(id, index),
              group = games.find((g) => g.id === id).group;
            // Usa o estado real do jogo recarregado, inclusive os tabuleiros extremos.
            await loadFixture(page, f, theme, index === 99);
            const field = page.locator('.play-layout .field'),
              marks = field.locator('.clue-met');
            assert.equal(
              await marks.count(),
              f.count,
              id + ':' + index + ' ' + width + ' ' + theme
            );
            const report = await marks.evaluateAll((nodes) =>
              nodes.map((el) => {
                const s = getComputedStyle(el),
                  box = el.getBoundingClientRect();
                const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                const range = document.createRange(),
                  text = [];
                for (let node; (node = walk.nextNode()); ) {
                  if (!node.textContent.trim()) continue;
                  range.selectNodeContents(node);
                  text.push(
                    ...[...range.getClientRects()].map((b) => ({
                      x: b.x,
                      y: b.y,
                      right: b.right,
                      bottom: b.bottom
                    }))
                  );
                }
                return {
                  label: el.textContent.trim(),
                  border: s.borderTopColor,
                  fill: s.backgroundColor,
                  ink: s.color,
                  weight: s.fontWeight,
                  decoration: s.textDecorationLine,
                  radius: s.borderTopLeftRadius,
                  shadow: s.boxShadow,
                  x: box.x,
                  y: box.y,
                  right: box.right,
                  bottom: box.bottom,
                  width: box.width,
                  height: box.height,
                  text
                };
              })
            );
            for (const m of report) {
              const name = id + ':' + index + ' ' + width + ' ' + theme + ' ' + m.label;
              assert.equal(m.border, palette[theme][group], name);
              assert.ok(ratio(m.ink, m.fill) >= 4.5, name + ' contraste de texto');
              assert.ok(ratio(m.border, m.fill) >= 3, name + ' contraste do aro');
              assert.equal(m.decoration, 'none', name + ' sem sublinhado/riscado');
              assert.ok(m.shadow !== 'none' && parseFloat(m.radius) > 0, name + ' aro e formato');
              assert.ok(
                m.x >= -1 && m.right <= width + 1 && m.width > 0 && m.height > 0,
                name + ' dentro da tela'
              );
              assert.ok(
                m.text.every(
                  (b) =>
                    b.x >= m.x - 2 &&
                    b.right <= m.right + 2 &&
                    b.y >= m.y - 2 &&
                    b.bottom <= m.bottom + 2
                ),
                name + ' texto dentro do realce'
              );
            }
            assert.ok(
              await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
              id + ' sem rolagem horizontal'
            );
          }
        // No primeiro tabuleiro Ripple, a marca nasce por toque/clique e
        // desaparece após Desfazer, sem depender da assistência.
        const r = fixture('03', 0),
          dots = [...r.session.board.dots];
        r.session.board.dots = [];
        r.session.undo = [];
        await loadFixture(page, r, theme);
        assert.equal(await page.locator('.field .clue-met').count(), 0);
        const first = page.locator('.field [data-action="c' + dots[0] + '"]');
        if (width < 500) await first.tap();
        else await first.click();
        assert.ok((await page.locator('.field .clue-met').count()) > 0);
        await page.locator('[data-action="undo"]').click();
        assert.equal(await page.locator('.field .clue-met').count(), 0);
        assert.deepEqual(errors, []);
        console.log('Pistas atendidas: 24 tabuleiros, ' + width + ' px, tema ' + theme);
      } finally {
        await context.close();
      }
    }
} finally {
  await browser.close();
}
