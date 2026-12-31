import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { chooseCell, getLevel, newSession, undo, won } from '../src/app/session.mjs';
import {
  placementIds,
  solvePlacement,
  generatePlacement,
  placementStatus
} from '../src/logic/placement.mjs';

const ref = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const sorted = (xs) => xs.slice().sort((a, b) => a - b);
for (const { id } of campaign.filter((g) => placementIds.includes(g.id)))
  test(id + ' preserva as cinco âncoras e valida os dez candidatos por regras', () => {
    const levels = campaign.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    for (const { data, originalLevel } of levels) {
      assert.equal(Object.hasOwn(data, 'sol'), false);
      const proof = solvePlacement(id, data);
      assert.ok(proof.exhaustive);
      assert.equal(proof.solutions.length, 1);
      const s = newSession(data);
      for (const i of proof.solutions[0]) chooseCell(id, data, s, i);
      assert.equal(won(id, data, s), true);
      undo(s);
      assert.equal(won(id, data, s), false);
      if (originalLevel) {
        const archived = ref.find((g) => g.id === id).levels[originalLevel - 1].data.sol;
        assert.deepEqual(sorted(proof.solutions[0]), sorted(archived));
      }
    }
  });
for (const id of placementIds)
  test(id + ' gera 100 sementes por faixa sem mapas vazios, ambíguos ou prontos', () => {
    let earlier = 0;
    for (const diff of ['easy', 'medium', 'hard']) {
      const distinct = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const { level, evidence } = generatePlacement(id, seed, diff),
          proof = solvePlacement(id, level);
        assert.ok(evidence.unique && proof.exhaustive);
        assert.equal(proof.solutions.length, 1);
        assert.equal(placementStatus(id, level, []), 'pending');
        assert.equal(
          placementStatus(
            id,
            level,
            proof.solutions[0].filter((i) => !(level.g ?? []).includes(i))
          ),
          'complete'
        );
        if (!seed) {
          assert.ok(level.w > earlier);
          earlier = level.w;
        }
        distinct.add(JSON.stringify(level));
      }
      assert.ok(distinct.size >= 95, diff + ' ' + distinct.size);
    }
    assert.deepEqual(generatePlacement(id, 6641, 'hard'), generatePlacement(id, 6641, 'hard'));
  });
test('Fold permite pontos na mesma linha em metades distintas e múltiplas soluções quando a regra permite', () => {
  const l = { w: 4, c: [0, 0], g: [] };
  const result = solvePlacement('16', l);
  assert.equal(result.solutions.length, 2);
  for (const resultDots of result.solutions)
    assert.equal(placementStatus('16', l, resultDots), 'complete');
  assert.equal(placementStatus('16', l, [0, 1]), 'conflict');
});
test('Margin não aceita sobrepor pista, mas conta pistas intermediárias e permite corrigir', () => {
  const level = getLevel('17:1'),
    s = newSession(level);
  const firstClue = +Object.keys(level.c)[0];
  chooseCell('17', level, s, firstClue);
  assert.deepEqual(s.board.dots, []);
  chooseCell('17', level, s, 1);
  assert.equal(chooseCell('17', level, s, 2), 'placement-17-conflict');
  undo(s);
  chooseCell('17', level, s, 1);
  for (const i of [0, 4, 8]) chooseCell('17', level, s, i);
  assert.ok(won('17', level, s));
});
