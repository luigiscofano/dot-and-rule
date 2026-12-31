import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { getLevel, newSession, won } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { revealPlayControl } from './play-controls.mjs';
import { flowChannels } from '../src/logic/inflow.mjs';
import { usesCellCycle, cellMark } from '../src/app/cell-cycles.mjs';
import { playMove } from '../src/app/assist.mjs';
import { solveCovers } from '../src/logic/covers.mjs';
import { solveRings } from '../src/logic/rings.mjs';
import { solveHalfway } from '../src/logic/paired-routes.mjs';

const pairs = ['13', '20', '22', '24'];
const singles = [
  '01',
  '03',
  '06',
  '07',
  '08',
  '21',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32'
];
const engine = { chromium, firefox, webkit }[process.env.DAR_BROWSER ?? 'chromium'];
const browser = await engine.launch({ headless: true });
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
function solution(id, level) {
  if (id === '24') return solveHalfway(level).solutions[0];
  const answer = id === '20' ? solveRings(id, level)[0] : solveCovers(id, level)[0];
  return Object.entries(answer).map(([a, b]) => [+a, b]);
}
try {
  for (const phone of [false, true]) {
    const page = await browser.newPage({
      viewport: { width: phone ? 390 : 1440, height: 900 },
      hasTouch: phone,
      isMobile: phone && engine !== firefox,
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const cell = (i) => page.locator(`[data-action="c${i}"]`).first();
    const click = (i) => (phone ? cell(i).tap() : cell(i).click());
    const session = () =>
      page.evaluate(() => {
        const save = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
        return save.sessions[save.active];
      });
    try {
      for (const id of [...singles, ...pairs]) {
        // O Halfway começa com um único par. Para desfazer sem bloquear o
        // tabuleiro pela vitória, use uma fase com pelo menos três pares.
        const fixture =
          id === '24' ? campaignLevels(id).find(({ data }) => data.solid.length >= 3) : null;
        if (id === '24') assert.ok(fixture, 'Halfway precisa de uma fase com três pares');
        const level = fixture?.data ?? getLevel(id + ':1');
        await page.goto(url + '#game-' + id);
        await page.locator('.field').waitFor();
        if (fixture) {
          const control = await revealPlayControl(page, 'l' + fixture.number);
          await (phone ? control.tap() : control.click());
          await page.locator('.catalog-campaign-dialog').waitFor({ state: 'detached' });
        }
        console.log('Auditando', id, phone ? 'toque' : 'mouse');
        const initial = await session();
        if (pairs.includes(id)) {
          const answer = solution(id, level),
            [first, second] = answer;
          await click(first[0]);
          assert.equal((await session()).selected, first[0], id);
          await click(first[0]);
          assert.equal((await session()).selected, null, id);
          if (answer.length > 2) for (const i of second) await click(i);
          const partial = (await session()).board;
          for (const endpoint of first) {
            for (const i of first) await click(i);
            assert.ok(await cell(endpoint).isEnabled(), id);
            await click(endpoint);
            assert.deepEqual((await session()).board, partial, id);
          }
        } else {
          let i, steps;
          if (usesCellCycle(id)) {
            i = Array.from({ length: level.w * (level.h ?? level.w) }, (_, i) => i).find((i) => {
              const s = newSession(level);
              return (
                playMove(id, level, s, 'cycle', i).reason === null && cellMark(id, s, i) !== null
              );
            });
            steps = id === '32' ? level.tiles.length + 1 : id === '08' ? 4 : 3;
          } else if (id === '06') {
            const graph = flowChannels(level);
            i = graph.findIndex((options, i) => i !== level.root && options.length);
            steps = graph[i].length + 1;
          } else {
            i = Array.from({ length: level.g.length }, (_, i) => i).find((i) => {
              const s = newSession(level);
              playMove(id, level, s, 'cell', i);
              return !won(id, level, s);
            });
            steps = 2;
          }
          for (let step = 0; step < steps; step++) await click(i);
          assert.deepEqual((await session()).board, initial.board, id);
        }
      }
      console.log('Cliques reversíveis: 18 jogos, ' + (phone ? 'toque' : 'mouse'));
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
