import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { newSession } from '../src/app/session.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { describeBoardHint } from '../src/app/board-hint-copy.mjs';
import { copy } from '../src/app/strings.mjs';
import { revealPlayControl } from './play-controls.mjs';
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const fixtures = campaignLevels('25').map((entry) => ({
  ...entry,
  hint: boardHint('25', entry.data, newSession(entry.data))
}));
const zero = fixtures.find(({ data, hint }) => {
  const e = hint.evidence,
    x = e.vertex % (data.w + 1),
    y = Math.floor(e.vertex / (data.w + 1));
  return e.key === 'slant-zero' && x > 0 && x < data.w && y > 0 && y < data.w;
});
const four = fixtures.find(
  ({ hint }) => hint.evidence?.key === 'slant-full' && hint.evidence.n === 4
);
const edge = fixtures.find(
  ({ hint }) => hint.evidence?.key === 'slant-full' && hint.evidence.n === 2
);
const cases = [zero, four, edge];
assert.ok(cases.every(Boolean), 'a campanha contém os três exemplos solicitados');
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  for (const viewport of [
    { width: 320, height: 640 },
    { width: 1440, height: 900 }
  ]) {
    for (const [language, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
      const mobile = viewport.width < 600,
        theme = language % 2 ? 'dark' : 'light';
      const page = await browser.newPage({
        viewport,
        hasTouch: mobile,
        isMobile: mobile,
        reducedMotion: 'reduce',
        colorScheme: theme,
        serviceWorkers: 'block'
      });
      const act = (locator) => (mobile ? locator.tap() : locator.click());
      const store = () =>
        page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
      await page.goto(url);
      await act(page.locator('[data-action="view-settings"]'));
      await page.locator('#menu-language').selectOption(lang);
      await page.goto(url + '#game-25');
      await page.getByRole('heading', { name: 'Slantwise', exact: true }).waitFor();
      for (const { number, data, hint } of cases) {
        await act(await revealPlayControl(page, 'l' + number));
        const key = '25:' + number,
          before = (await store()).sessions[key].board;
        await act(page.locator('[data-action="hint"]'));
        const panel = page.locator('[data-active-hint]'),
          target = page.locator('[data-board-hint-primary]'),
          vertex = page.locator('[data-vertex-hint]');
        await panel.waitFor();
        await target.waitFor();
        await vertex.waitFor();
        assert.equal(await target.getAttribute('data-action'), 'c' + hint.move.cell);
        assert.equal(await vertex.getAttribute('data-slant-vertex'), String(hint.evidence.vertex));
        assert.equal(await vertex.textContent(), String(hint.evidence.n));
        assert.equal(await page.locator('.field [data-board-hint]').count(), 1);
        assert.equal(await vertex.count(), 1);
        assert.equal(await vertex.getAttribute('aria-describedby'), 'active-hint-description');
        assert.equal(await target.getAttribute('aria-describedby'), 'active-hint-description');
        const expected = theme === 'dark' ? 'rgb(168, 198, 221)' : 'rgb(65, 103, 130)';
        assert.equal(await vertex.evaluate((el) => getComputedStyle(el).outlineColor), expected);
        assert.ok(
          await vertex.evaluate((el) => parseFloat(getComputedStyle(el).outlineOffset) < 0),
          'A marca do vértice permanece dentro da pista'
        );
        assert.equal(
          await target.evaluate((el) => getComputedStyle(el, '::after').borderTopColor),
          expected
        );
        const t = (k) => copy[k]?.[language] ?? '',
          view = describeBoardHint('25', data, newSession(data), hint, t);
        assert.ok(
          (await panel.textContent()).includes(view.illustration.after.trim()),
          'explicação local na língua selecionada'
        );
        assert.equal(
          await panel
            .locator(
              '.hint-piece .diagonal.' + (hint.move.value === 0 ? 'descending' : 'ascending')
            )
            .count(),
          1
        );
        assert.deepEqual(
          (await store()).sessions[key].board,
          before,
          'pedir uma dica não preenche a barra'
        );
        if (mobile) {
          const visible = (el) => {
            const r = el.getBoundingClientRect();
            return r.top >= -1 && r.bottom <= innerHeight + 1;
          };
          for (const part of [panel, target, vertex])
            assert.ok(await part.evaluate(visible), 'texto, casa e vértice em vista');
        }
        // Jogador escolhe a orientação por seus próprios cliques; o realce some.
        const cell = page.locator(`.field [data-action="c${hint.move.cell}"]`);
        for (
          let i = 0;
          i < 2 && (await store()).sessions[key].board.shapes[hint.move.cell] !== hint.move.value;
          i++
        )
          await act(cell);
        assert.deepEqual((await store()).sessions[key].board.shapes, {
          [hint.move.cell]: hint.move.value
        });
        assert.equal(await page.locator('[data-vertex-hint]').count(), 0);
      }
      await page.close();
      console.log(`Slantwise 0, 4 e 2 na borda: ${viewport.width}px · ${lang} · ${theme} OK`);
    }
  }
} finally {
  await browser.close();
}
