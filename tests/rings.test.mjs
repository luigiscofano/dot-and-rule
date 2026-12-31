import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { chooseCell, hint, newSession, redo, undo, won } from '../src/app/session.mjs';
import {
  crosses,
  dialPair,
  generateRings,
  pulseTargets,
  ringIds,
  solveRings
} from '../src/logic/rings.mjs';

const source = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
for (const id of ringIds) {
  test(id + ' confirma dez níveis e as cinco respostas da prévia', () => {
    const levels = campaign.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    assert.equal(new Set(levels.map((x) => JSON.stringify(x.data))).size, 10);
    for (const { data, originalLevel } of levels) {
      assert.equal(Object.hasOwn(data, 'sol'), false);
      const solutions = solveRings(id, data);
      assert.equal(solutions.length, 1);
      if (originalLevel) {
        const { sol } = source.find((x) => x.id === id).levels[originalLevel - 1].data;
        assert.deepEqual(solutions[0], id === '12' ? sol : Object.fromEntries(sol));
      }
    }
  });
  test(id + ' gera cem tabuleiros reproduzíveis por dificuldade', () => {
    for (const d of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let i = 0; i < 100; i++) {
        const { level } = generateRings(id, Math.imul(i + 1, 2654435761) >>> 0, d);
        assert.equal(solveRings(id, level).length, 1);
        seen.add(JSON.stringify(level));
      }
      assert.ok(seen.size >= 95);
      assert.deepEqual(generateRings(id, 129995, d), generateRings(id, 129995, d));
    }
  });
  test(id + ' permite vitória, desfazer, refazer e dica estável', () => {
    const l = campaign.find((x) => x.id === id).levels[0].data,
      s = newSession(l);
    const [answer] = solveRings(id, l);
    assert.equal(hint(id, l, s), hint(id, l, s));
    assert.ok(!won(id, l, s));
    if (id === '12') {
      assert.equal(chooseCell(id, l, s, 0), null);
      assert.equal(chooseCell(id, l, s, 0), null);
      for (const i of answer) assert.equal(chooseCell(id, l, s, i), null);
      assert.equal(chooseCell(id, l, s, 3), 'pulse-four');
    } else {
      chooseCell(id, l, s, 0);
      chooseCell(id, l, s, 0);
      assert.equal(s.selected, null);
      for (const [a, b] of Object.entries(answer)) {
        assert.equal(chooseCell(id, l, s, b), null);
        assert.equal(chooseCell(id, l, s, +a), null);
      }
    }
    assert.ok(won(id, l, s));
    undo(s);
    assert.ok(!won(id, l, s));
    redo(s);
    assert.ok(won(id, l, s));
  });
}
test('Pulse Ring preserva o sentido horário na passagem pelo 12', () => {
  assert.deepEqual(pulseTargets(11), [0, 1, 5]);
  assert.deepEqual(pulseTargets(0), [1, 2, 6]);
});
test('Dial rejeita extremos alternados e usa a multiplicidade das somas se necessário', () => {
  assert.ok(crosses(0, 3, 1, 4));
  assert.ok(!crosses(0, 4, 1, 3));
  assert.equal(
    dialPair({ w: 6, v: [1, 2, 3, 4, 5, 6], c: [5, 7, 9] }, { 0: 3 }, 1, 4).error,
    'dial-cross'
  );
  const result = solveRings('20', { w: 4, v: [1, 4, 1, 4], c: [5, 5] });
  assert.equal(result.length, 2);
});
