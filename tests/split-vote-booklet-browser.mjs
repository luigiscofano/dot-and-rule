import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { getLevel } from '../src/app/session.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';
import { printGrids } from '../src/app/print-grids.mjs';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const origin = process.env.APP_URL ?? 'http://127.0.0.1:8765';
const previous = process.env.DAR_PREVIOUS_URL;
const changed = campaignLevels('29').find((e) => e.rebalance);
const preserved = campaignLevels('29').find((e) => !e.rebalance);
const keys = ['29:' + changed.number, '25:1', '29:' + preserved.number];
const names = ['Caderno de revisão', 'Outro caderno'];
const storage = 'dot-and-rule:paper-booklets:v1';
const oldBooks = {
  active: 2,
  books: [
    { id: 1, name: names[1], layout: 1, filter: '', keys: ['28:1'] },
    { id: 2, name: names[0], layout: 2, filter: '', keys }
  ]
};
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    // Uma origem e armazenamento descartável; quando a versão antiga está
    // disponível, montamos e imprimimos o caderno pelo app antigo de verdade.
    let usePrevious = Boolean(previous);
    if (previous) {
      await page.route(origin + '/**', async (route) => {
        const url = new URL(route.request().url());
        const response = await route.fetch({
          url: (usePrevious ? previous : origin) + url.pathname + url.search
        });
        await route.fulfill({ response });
      });
    }
    await page.addInitScript(
      ({ storage, oldBooks, previous }) => {
        window.print = () => {};
        if (!localStorage.getItem('dot-and-rule.save.v1'))
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, lang: 'pt-BR', theme: 'light' })
          );
        if (!previous && !localStorage.getItem(storage))
          localStorage.setItem(storage, JSON.stringify(oldBooks));
      },
      { storage, oldBooks, previous }
    );
    const stored = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), storage);
    const shelf = async () => {
      if (await page.locator('[data-action=paper-back]').isVisible())
        await page.locator('[data-action=paper-back]').click();
    };
    const open = async (id) => {
      await shelf();
      await page.locator('[data-action=paper-open-' + id + ']').click();
    };
    const add = async (key) => {
      const [id, n] = key.split(':');
      await page.locator('#paper-add-game').selectOption(id);
      await page.locator('#paper-add-level').selectOption(n);
      await page.locator('[data-action=paper-add]').click();
    };
    const capture = async () => {
      const dialog = page.locator('.paper-preview-dialog');
      await page.locator('[data-action=preview-paper]').click();
      await dialog.waitFor();
      const read = (locator) =>
        locator.evaluateAll((items) =>
          items.map((el) => ({
            title: el.querySelector('h1').textContent,
            svg: el.querySelector('svg').outerHTML
          }))
        );
      const puzzles = await read(dialog.locator('.magazine-puzzles article'));
      const rules = await dialog.locator('[data-print-rule="29"] p').textContent();
      await dialog.locator('[data-print-booklet]').click();
      const print = page.locator('body > .paper-print');
      const printed = await read(print.locator('.magazine-puzzles article'));
      const answers = await read(print.locator('.magazine-answers article'));
      const headings = print.locator('.magazine-cover h1');
      assert.equal(await headings.textContent(), names[0]);
      assert.deepEqual(printed, puzzles);
      assert.deepEqual(
        answers.map((x) => x.title),
        puzzles.map((x) => x.title)
      );
      if (width === 1440) {
        const pdf = await page.pdf({ format: 'A4' });
        assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, 6);
      }
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      await dialog.locator('form button').click();
      return { puzzles, answers, rules };
    };
    let before, saved;
    // A biblioteca criada na versão anterior pode conter chaves de uma fase
    // substituída; a atualização não deve alterar as referências armazenadas.
    await page.goto(origin + '/#paper');
    if (previous) {
      await open(1);
      await page.locator('#paper-name').fill(names[1]);
      await page.locator('#paper-name').blur();
      await shelf();
      await page.locator('[data-action=paper-new]').click();
      await page.locator('#paper-name').fill(names[0]);
      await page.locator('#paper-name').blur();
      for (const key of keys) await add(key);
      await page.locator('[data-action=paper-layout-2]').click();
      await page.locator('#paper-filter').selectOption('');
      saved = await stored();
      assert.deepEqual(saved.books.find((b) => b.id === 2).keys, keys);
      before = await capture();
      usePrevious = false;
      await page.goto(origin + '/?updated=1#paper');
    } else saved = oldBooks;
    assert.deepEqual(await stored(), saved);
    await open(2);
    assert.equal(await page.locator('#paper-name').inputValue(), names[0]);
    const after = await capture();
    assert.match(after.rules, /3 ou 4/);
    assert.equal(after.puzzles.length, keys.length);
    const expected = await page.evaluate(
      async ({ keys }) => {
        const [{ getLevel }, { printGrids }, { solutionForPrint }] = await Promise.all([
          import('/src/app/session.mjs'),
          import('/src/app/print-grids.mjs'),
          import('/src/app/print-phase.mjs')
        ]);
        // Compara o documento impresso com o modelo atual de cada chave estável.
        // O SVG de Slantwise é verificado pela comparação antes/depois.
        const render = (markup) => {
          const node = document.createElement('template');
          node.innerHTML = markup;
          return node.content.firstElementChild.outerHTML;
        };
        return keys.map((key) => {
          const id = key.split(':')[0];
          if (id !== '29') return null;
          const level = getLevel(key);
          return {
            puzzle: render(printGrids[id].draw(level, null)),
            answer: render(printGrids[id].draw(level, solutionForPrint(id, level)))
          };
        });
      },
      { keys }
    );
    for (const [i, e] of expected.entries())
      if (e) {
        assert.equal(after.puzzles[i].svg, e.puzzle);
        assert.equal(after.answers[i].svg, e.answer);
        const level = getLevel(keys[i]),
          answer = solveSplitVote(level).solutions[0];
        for (const [a, q] of Object.entries(level.q)) {
          const n = [+a, +a + 1, +a + level.w, +a + level.w + 1].reduce(
            (sum, j) => sum + answer[j],
            0
          );
          assert.equal(n < 2 ? 1 : n > 2 ? 3 : 2, q);
        }
        assert.ok(printGrids['29'].draw(level, answer).includes('<svg'));
      }
    if (before) {
      assert.notEqual(after.puzzles[0].svg, before.puzzles[0].svg);
      assert.notEqual(after.answers[0].svg, before.answers[0].svg);
      for (const i of [1, 2]) {
        assert.deepEqual(after.puzzles[i], before.puzzles[i]);
        assert.deepEqual(after.answers[i], before.answers[i]);
      }
      assert.deepEqual(
        after.puzzles.map((x) => x.title),
        before.puzzles.map((x) => x.title)
      );
    }
    assert.deepEqual(await stored(), saved);
    await page.close();
    console.log(
      'Caderno armazenado, fases e gabaritos pareados:',
      width,
      'OK',
      previous ? 'atualização real' : 'fixture pré-atualização'
    );
  }
} finally {
  await browser.close();
}
