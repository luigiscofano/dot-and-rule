import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { chooseCell, hint, newSession, redo, undo, won } from '../src/app/session.mjs';
import {
  generateRotation,
  rotate,
  rotationIds,
  solveRotation,
  unionInk
} from '../src/logic/rotation-prints.mjs';

const original = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
for (const id of rotationIds.filter((id) => campaign.some((game) => game.id === id))) {
  test(id + ' resolve dez níveis e preserva as respostas das cinco âncoras', () => {
    const levels = campaign.find((x) => x.id === id).levels;
    const anchors = original.find((x) => x.id === id).levels;
    assert.equal(levels.length, 10);
    assert.equal(new Set(levels.map((x) => JSON.stringify(x.data))).size, 10);
    for (const { data, originalLevel } of levels) {
      assert.ok(!Object.hasOwn(data, 'sol'));
      if (id === '10') assert.ok(!Object.hasOwn(data, 'v') && !Object.hasOwn(data, 'c'));
      const solutions = solveRotation(id, data);
      assert.equal(solutions.length, 1);
      if (originalLevel) {
        const a = anchors[originalLevel - 1].data;
        assert.deepEqual(
          solutions[0],
          id === '10' ? a.c : id === '14' ? a.sol : [...a.sol].sort((x, y) => x - y)
        );
      }
    }
  });
  test(id + ' testa cem sementes em cada faixa e rejeita duplicação excessiva', () => {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let i = 0; i < 100; i++) {
        const { level } = generateRotation(id, Math.imul(i + 1, 2654435761) >>> 0, difficulty);
        assert.equal(solveRotation(id, level).length, 1);
        seen.add(JSON.stringify(level));
      }
      assert.ok(seen.size >= 95);
      assert.deepEqual(
        generateRotation(id, 94742, difficulty),
        generateRotation(id, 94742, difficulty)
      );
    }
  });
  test(id + ' preserva vitória, desfazer e refazer e dá dica de raciocínio estável', () => {
    const l = campaign.find((x) => x.id === id).levels[0].data,
      s = newSession(l);
    const [answer] = solveRotation(id, l);
    assert.equal(hint(id, l, s), hint(id, l, s));
    assert.equal(won(id, l, s), false);
    if (id === '10') {
      answer.forEach((i, j) => {
        s.aligned = j % 2 === 0;
        assert.equal(chooseCell(id, l, s, j * l.w * l.w + rotate(i, l.w, s.aligned ? 0 : j)), null);
      });
    } else if (id === '14') {
      answer.forEach((n, j) => {
        for (let i = 0; i < n; i++) chooseCell(id, l, s, j);
      });
    } else answer.forEach((i) => assert.equal(chooseCell(id, l, s, i), null));
    assert.ok(won(id, l, s));
    undo(s);
    assert.equal(won(id, l, s), false);
    redo(s);
    assert.ok(won(id, l, s));
  });
}
test('A posição central sobreposta recebe uma só impressão', () =>
  assert.deepEqual(unionInk(3, [4]), [4]));
test('Misprint rejeita padrões com empate de impressões na mesma posição', () => {
  const w = 2,
    prints = [[], [], [rotate(0, w, 2)], [rotate(0, w, 3)]];
  assert.deepEqual(solveRotation('10', { w, prints }), []);
});
