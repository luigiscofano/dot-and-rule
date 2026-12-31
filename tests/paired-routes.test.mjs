import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { chooseCell, newSession, won, undo, redo } from '../src/app/session.mjs';
import { solveRigid, generateRigid } from '../src/logic/rigid-line.mjs';
import {
  solveStride,
  generateStride,
  solveHalfway,
  generateHalfway,
  strideOptions,
  midpoint
} from '../src/logic/paired-routes.mjs';

const source = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
for (const [id, solve, generate] of [
  ['04', solveRigid, generateRigid],
  ['23', solveStride, generateStride],
  ['24', solveHalfway, generateHalfway]
]) {
  test(id + ' valida dez fases fixas e preserva as cinco âncoras', () => {
    const levels = campaign.find((x) => x.id === id).levels;
    const anchors = source.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    for (const { data, originalLevel } of levels) {
      assert.equal(Object.hasOwn(data, 'sol'), false);
      const proof = solve(data);
      assert.equal(proof.solutions.length, 1);
      assert.notEqual(proof.exhaustive, false);
      if (!originalLevel) continue;
      const orig = anchors[originalLevel - 1].data;
      const expected = id === '24' ? [...orig.sol].sort((a, b) => a[0] - b[0]) : orig.sol;
      assert.deepEqual(proof.solutions[0], expected);
    }
  });
  test(id + ' gera e valida 300 sementes variadas em três dificuldades', () => {
    for (const rank of ['easy', 'medium', 'hard']) {
      const samples = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const d = generate(931 * seed + 54, rank).level,
          result = solve(d);
        assert.equal(result.solutions.length, 1);
        assert.notEqual(result.exhaustive, false);
        samples.add(JSON.stringify(d));
      }
      assert.ok(samples.size >= 95);
      assert.deepEqual(generate(177921, rank), generate(177921, rank));
    }
  });
  test(id + ' conclui por ações públicas e mantém desfazer e refazer', () => {
    const l = campaign.find((x) => x.id === id).levels[0].data;
    const moves = solve(l).solutions[0],
      s = newSession(l);
    assert.ok(!won(id, l, s));
    const actions = id === '23' ? moves.slice(1) : moves.flat();
    for (const i of actions) assert.equal(chooseCell(id, l, s, i), null);
    assert.ok(won(id, l, s));
    undo(s);
    assert.ok(!won(id, l, s));
    redo(s);
    assert.ok(won(id, l, s));
  });
}
test('Rigid Line recusa listras e não aceita dois pontos por coluna', () => {
  const l = campaign.find((x) => x.id === '04').levels[0].data,
    s = newSession(l);
  assert.equal(chooseCell('04', l, s, 0), null);
  assert.deepEqual(s.board.dots, []);
  assert.equal(chooseCell('04', l, s, 8), null);
  assert.equal(chooseCell('04', l, s, 4), 'rigid-column');
});
test('Stride não pula pontos usados nem livres; Halfway não arredonda o centro', () => {
  const l = { w: 3, points: [0, 1, 2, 4], start: 0, c: [1, 1, 2] };
  assert.deepEqual(strideOptions(l, [0]), [1]);
  assert.deepEqual(strideOptions(l, [0, 1, 4]), []);
  assert.deepEqual(strideOptions({ ...l, c: [2] }, [0]), []);
  assert.deepEqual(midpoint(0, 5, 3), [2, 1]);
  assert.deepEqual(solveHalfway({ w: 3, solid: [0], hollow: [5], c: [[2, 2]] }).solutions, []);
});
