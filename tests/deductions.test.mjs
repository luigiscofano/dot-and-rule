import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import {
  deductionIds,
  childShape,
  cornerTerms,
  sightRay,
  solveDeduction,
  generateDeduction,
  deductionStatus,
  dotGames
} from '../src/logic/deductions.mjs';
import { chooseCell, chooseShape, getLevel, newSession, undo, won } from '../src/app/session.mjs';

const data = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
function asBoard(id, solution, level) {
  return dotGames.includes(id)
    ? { dots: solution.flatMap((v, i) => (v ? [i] : [])) }
    : {
        shapes: Object.fromEntries(
          solution.flatMap((v, i) => (Object.hasOwn(level.givens ?? {}, i) ? [] : [[i, v]]))
        )
      };
}
for (const id of deductionIds)
  test(id + ' confere as cinco âncoras e dez fases com regras, sem gabarito serializado', () => {
    const levels = campaign.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    for (const { data: level, originalLevel } of levels) {
      assert.equal(Object.hasOwn(level, 'sol'), false);
      const proof = solveDeduction(id, level);
      assert.ok(proof.exhaustive);
      assert.equal(proof.solutions.length, 1);
      assert.equal(deductionStatus(id, level, asBoard(id, proof.solutions[0], level)), 'complete');
      if (originalLevel) {
        const archived = data.find((g) => g.id === id).levels[originalLevel - 1].data.sol;
        const result = dotGames.includes(id)
          ? proof.solutions[0].flatMap((x, i) => (x ? [i] : []))
          : proof.solutions[0];
        assert.deepEqual(
          result,
          dotGames.includes(id) ? archived.slice().sort((a, b) => a - b) : archived
        );
      }
    }
  });
for (const id of deductionIds)
  test(id + ' gera cem sementes por dificuldade, com unicidade e variedade', () => {
    const sizes = [];
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const { level, evidence } = generateDeduction(id, seed, difficulty);
        const proof = solveDeduction(id, level);
        assert.ok(evidence.unique && proof.exhaustive);
        assert.equal(deductionStatus(id, level, {}), 'pending');
        assert.equal(proof.solutions.length, 1);
        assert.equal(
          deductionStatus(id, level, asBoard(id, proof.solutions[0], level)),
          'complete'
        );
        seen.add(JSON.stringify(level));
        if (seed === 0) sizes.push(level.w);
      }
      assert.ok(seen.size >= 95, 'variedade: ' + seen.size);
    }
    assert.ok(sizes[0] < sizes[1] && sizes[1] < sizes[2]);
    assert.deepEqual(generateDeduction(id, 911, 'hard'), generateDeduction(id, 911, 'hard'));
  });
test('Cascade preserva ciclo e permite corrigir um símbolo com desfazer', () => {
  assert.deepEqual(
    [0, 1, 2, 1, 2, 0].map((v, i) => childShape(v, i < 3 ? v : (v + 1) % 3)),
    [1, 2, 0, 0, 1, 2]
  );
  const l = getLevel('08:1'),
    s = newSession(l);
  chooseCell('08', l, s, 3);
  assert.equal(chooseShape(l, s, 0, '08'), 'reason-08-conflict');
  undo(s);
  chooseCell('08', l, s, 3);
  chooseShape(l, s, 2, '08');
  chooseCell('08', l, s, 4);
  chooseShape(l, s, 2, '08');
  chooseCell('08', l, s, 5);
  chooseShape(l, s, 0, '08');
  assert.equal(won('08', l, s), true);
});
test('Slantwise conta pontas opostas e Sight Line atravessa uma pista', () => {
  assert.deepEqual(cornerTerms(2, 4), [
    [0, 0],
    [1, 1],
    [2, 1],
    [3, 0]
  ]);
  assert.deepEqual(sightRay(4, 0, 1, { 0: [1, 2], 5: [0, 0] }), [10, 15]);
  const l = getLevel('25:1'),
    s = newSession(l);
  chooseCell('25', l, s, 0);
  assert.equal(chooseShape(l, s, 1, '25'), 'reason-25-conflict');
  for (let i = 0; i < 4; i++) {
    chooseCell('25', l, s, i);
    chooseShape(l, s, 0, '25');
  }
  assert.equal(won('25', l, s), true);
});
test('Jogos de pontos ignoram toque em pista e permitem tentativa e desfazer', () => {
  for (const id of dotGames) {
    const l = getLevel(id + ':1'),
      s = newSession(l);
    chooseCell(id, l, s, +Object.keys(l.c)[0]);
    assert.deepEqual(s.board.dots, []);
    const proof = solveDeduction(id, l);
    const { dots } = asBoard(id, proof.solutions[0], l);
    for (const i of dots) chooseCell(id, l, s, i);
    assert.equal(won(id, l, s), true);
    undo(s);
    assert.equal(won(id, l, s), false);
  }
});
