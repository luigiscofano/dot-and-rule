import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { chooseCell, chooseShape, hint, newSession, redo, undo, won } from '../src/app/session.mjs';
import {
  chooseCoverPair,
  coverIds,
  coversWon,
  generateCovers,
  rect,
  seamCount,
  solveCovers
} from '../src/logic/covers.mjs';

const reference = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
for (const id of coverIds) {
  test(id + ' preserva as cinco âncoras e resolve dez fases distintas', () => {
    const levels = campaign.find((x) => x.id === id).levels,
      source = reference.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    assert.equal(new Set(levels.map((x) => JSON.stringify(x.data))).size, 10);
    for (const { data, originalLevel } of levels) {
      assert.ok(!Object.hasOwn(data, 'sol'));
      const solutions = solveCovers(id, data);
      assert.equal(solutions.length, 1);
      if (originalLevel) {
        const { sol } = source[originalLevel - 1].data;
        const original =
          id === '07'
            ? sol
            : Object.fromEntries(sol.map(([a, b]) => (id === '13' && a > b ? [b, a] : [a, b])));
        assert.deepEqual(solutions[0], original);
      }
    }
  });
  test(id + ' gera e valida 100 sementes por faixa', () => {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let i = 0; i < 100; i++) {
        const { level } = generateCovers(id, Math.imul(i + 1, 2654435761) >>> 0, difficulty);
        assert.equal(solveCovers(id, level).length, 1);
        seen.add(JSON.stringify(level));
      }
      assert.ok(seen.size >= 95);
      assert.deepEqual(
        generateCovers(id, 428714, difficulty),
        generateCovers(id, 428714, difficulty)
      );
    }
  });
  test(id + ' dá dica estável e preserva cancelar, desfazer e refazer', () => {
    const l = campaign.find((x) => x.id === id).levels[0].data,
      s = newSession(l);
    assert.equal(won(id, l, s), false);
    const first = hint(id, l, s);
    assert.equal(first, hint(id, l, s));
    const [solution] = solveCovers(id, l);
    const entries = Object.entries(solution);
    chooseCell(id, l, s, +entries[0][0]);
    chooseCell(id, l, s, +entries[0][0]);
    assert.equal(s.selected, null);
    for (const [a, b] of entries) {
      assert.equal(chooseCell(id, l, s, +a), null);
      const err = id === '07' ? chooseShape(l, s, b, id) : chooseCell(id, l, s, b);
      assert.equal(err, null);
    }
    assert.ok(won(id, l, s));
    undo(s);
    assert.equal(won(id, l, s), false);
    redo(s);
    assert.ok(won(id, l, s));
  });
}
test('Seams ignora pares com uma ponta fora do bloco', () => {
  assert.equal(
    seamCount(
      3,
      [
        [0, 1],
        [2, 5],
        [3, 4]
      ],
      0,
      1
    ),
    1
  );
  assert.equal(chooseCoverPair('13', { w: 3, h: 2, c: [] }, 0, 4, {}).error, 'seams-neighbor');
});
test('Perforate aceita retângulos com uma casa de largura e rejeita uma terceira marca', () => {
  assert.deepEqual(rect(3, 6, 0), { x: 0, y: 0, w: 1, h: 3 });
  const l = { w: 3, solid: [0, 2, 7], hollow: [1, 6, 8] };
  assert.ok(coversWon('22', l, { 0: 6, 2: 8, 7: 1 }));
  assert.equal(chooseCoverPair('22', l, 0, 8, {}).error, 'perforate-rect');
});
test('Underpass distingue sobra de pontas de uma escolha incompleta', () => {
  const l = { w: 2, h: 2, c: { 0: 0, 3: 0 } };
  assert.equal(solveCovers('07', l).length, 0);
  assert.equal(solveCovers('07', { ...l, c: { 0: 0, 3: 2 } }).length, 1);
});
