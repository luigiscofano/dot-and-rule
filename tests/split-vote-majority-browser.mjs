import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';
import { revealPlayControl } from './play-controls.mjs';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
try {
  for (const width of [320, 390, 1440])
    for (const theme of ['light', 'dark']) {
      const page = await browser.newPage({
        viewport: { width, height: 844 },
        hasTouch: width < 920,
        colorScheme: theme,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      await page.addInitScript(
        (theme) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, lang: 'pt-BR', theme })
          ),
        theme
      );
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(url + '#game-29');
      await page.locator('.split-board').waitFor();
      for (const majority of [0, 1]) {
        let unanimous;
        const sample = campaignLevels('29').find(({ data: l }) => {
          const answer = solveSplitVote(l).solutions[0];
          unanimous = Object.entries(l.q)
            .map(([i, q]) => ({ q, index: +i, cells: [+i, +i + 1, +i + l.w, +i + l.w + 1] }))
            .find(
              ({ q, cells }) =>
                q === (majority === 0 ? 1 : 3) &&
                cells.every((j) => answer[j] === majority) &&
                cells.some((j) => !Object.hasOwn(l.givens, j))
            );
          return Boolean(unanimous);
        });
        assert.ok(sample && unanimous);
        await (await revealPlayControl(page, 'l' + sample.number)).click();
        const board = page.locator('.split-board');
        await board.waitFor();
        const { data: l } = sample,
          answer = solveSplitVote(l).solutions[0],
          last = unanimous.cells.find((j) => !Object.hasOwn(l.givens, j));
        const clues = Object.keys(l.q).map(Number);
        const indicator = board.locator('.vote').nth(clues.indexOf(unanimous.index));
        assert.ok(!(await indicator.getAttribute('class')).includes('clue-met'));
        const order = answer
          .map((_, i) => i)
          .filter((i) => !Object.hasOwn(l.givens, i) && i !== last)
          .concat(last);
        for (const i of order) {
          const cell = board.locator('[data-action=c' + i + ']');
          await cell.click();
          if (answer[i] === 1) await cell.click();
        }
        assert.equal(await board.locator('.vote.clue-met').count(), clues.length);
        assert.match(await indicator.getAttribute('aria-label'), /Maioria.*3 ou 4/);
        assert.equal(await page.locator('.victory').count(), 1);
        const mode = await page.evaluate(
          (k) => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).completed[k],
          '29:' + sample.number
        );
        assert.equal(mode, 'unassisted');
      }
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Split Vote unanimidade, UI:', width, theme, 'OK');
    }
} finally {
  await browser.close();
}
