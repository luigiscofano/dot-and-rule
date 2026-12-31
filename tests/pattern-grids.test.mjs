import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import {
  chooseCell,
  chooseShape,
  hint,
  newSession,
  won,
  undo,
  redo,
  games
} from '../src/app/session.mjs';
import {
  patternIds,
  changes,
  singletonSum,
  trackCells,
  trackDots,
  solveTracks,
  solveGrid,
  generatePattern
} from '../src/logic/pattern-grids.mjs';

const source = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const board = (id, d) => (id === '26' ? solveTracks(d).solution : solveGrid(id, d).solutions[0]);
for (const { id } of campaign.filter((g) => patternIds.includes(g.id))) {
  test(id + ' preserva cinco âncoras e prova a unicidade de dez candidatos', () => {
    const levels = campaign.find((g) => g.id === id).levels;
    const originals = source.find((g) => g.id === id).levels;
    assert.equal(levels.length, 10);
    for (const { data, originalLevel } of levels) {
      assert.equal('sol' in data, false);
      const solved = id === '26' ? solveTracks(data) : solveGrid(id, data);
      if (id === '26') assert.equal(solved.count, 1);
      else assert.ok(solved.exhaustive && solved.solutions.length === 1);
      if (!originalLevel) continue;
      const d = originals[originalLevel - 1].data;
      assert.deepEqual(board(id, data), d.sol);
      if (id === '26') {
        assert.deepEqual(
          data.g.map((n) => trackCells(data.w, n)),
          d.c
        );
        assert.deepEqual(data.v, d.v);
      } else {
        assert.deepEqual(data.c, d.c);
        assert.deepEqual(data.givens, Object.fromEntries(d.g.map((i) => [i, d.sol[i]])));
      }
    }
  });
  test(id + ' valida 300 sementes e mantém as três faixas distintas', () => {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const { level: d } = generatePattern(id, seed * 193 + 7681, difficulty);
        seen.add(JSON.stringify(d));
        assert.equal(
          d.w,
          (id === '19' ? [3, 4, 5] : [3, 5, 7])[['easy', 'medium', 'hard'].indexOf(difficulty)]
        );
        const proof = id === '26' ? solveTracks(d) : solveGrid(id, d);
        assert.equal(id === '26' ? proof.count : proof.exhaustive && proof.solutions.length, 1);
      }
      assert.ok(seen.size >= 95, String(seen.size));
      assert.deepEqual(generatePattern(id, 938, difficulty), generatePattern(id, 938, difficulty));
    }
  });
  test(id + ' permite jogar, desfazer e refazer sem revelar a solução na dica', () => {
    const d = campaign.find((g) => g.id === id).levels[0].data;
    const s = newSession(d),
      moves = board(id, d);
    assert.ok(games.some((g) => g.id === id));
    assert.equal(won(id, d, s), false);
    assert.match(hint(id, d, s), new RegExp('^pattern-' + id + '-'));
    for (const [i, x] of moves.entries()) {
      if (id === '26') chooseCell(id, d, s, x);
      else if (!Object.hasOwn(d.givens, i)) {
        chooseCell(id, d, s, i);
        chooseShape(d, s, x, id);
      }
    }
    assert.ok(won(id, d, s));
    undo(s);
    assert.equal(won(id, d, s), false);
    redo(s);
    assert.ok(won(id, d, s));
  });
}
test('soma só ocorrências únicas e conta trocas entre vizinhos', () => {
  assert.equal(singletonSum([4, 2, 3, 4]), 5);
  assert.equal(singletonSum([4, 2, 2, 4]), 0);
  assert.equal(changes([1, 0, 0, 1]), 2);
  assert.equal(solveGrid('21', { w: 2, c: [1, 0, 0, 0], givens: {} }).solutions.length, 0);
});
test('duas inversões em uma interseção se cancelam; soluções equivalentes são aceitas', () => {
  const d = { w: 2, g: [0, 2], v: [1, 1, 1, 1] };
  assert.deepEqual(trackDots(d, [0, 1]), [1, 0, 0, 1]);
  assert.equal(solveTracks({ ...d, v: [0, 1, 1, 1] }).count, 0);
  const ambiguous = { w: 2, g: [0, 1, 2, 3], v: [0, 0, 0, 0] };
  assert.equal(solveTracks(ambiguous).count, 2);
  for (const dots of [
    [0, 1],
    [2, 3]
  ])
    assert.ok(trackDots(ambiguous, dots).every(Boolean));
});
