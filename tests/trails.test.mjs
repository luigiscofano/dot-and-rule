import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, chooseCell, hint, won, undo, redo } from '../src/app/session.mjs';
import { trailIds, generateTrail, solveTrail, trailNext } from '../src/logic/trails.mjs';

const source = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
for (const { id } of campaign.filter((g) => trailIds.includes(g.id))) {
  test(id + ' resolve dez fases fixas e reproduz as cinco âncoras', () => {
    const levels = campaign.find((g) => g.id === id).levels,
      originals = source.find((g) => g.id === id).levels;
    assert.equal(levels.length, 10);
    for (const { data, originalLevel } of levels) {
      assert.equal('sol' in data, false);
      const result = solveTrail(id, data);
      assert.ok(result.exhaustive && result.solutions.length === 1);
      if (originalLevel)
        assert.deepEqual(result.solutions[0], originals[originalLevel - 1].data.sol);
    }
  });
  test(id + ' verifica 100 sementes em cada faixa de dificuldade', () => {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const seen = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const { level } = generateTrail(id, 931 * seed + 54, difficulty);
        const result = solveTrail(id, level);
        assert.ok(result.exhaustive && result.solutions.length === 1);
        seen.add(JSON.stringify(level));
      }
      assert.ok(seen.size >= 95);
      assert.deepEqual(generateTrail(id, 18423, difficulty), generateTrail(id, 18423, difficulty));
    }
  });
  test(id + ' permite vitória por gestos, desfazer, refazer e dicas sem coordenadas', () => {
    const l = campaign.find((g) => g.id === id).levels[0].data;
    const s = newSession(l);
    assert.ok(typeof hint(id, l, s) === 'string');
    assert.ok(!won(id, l, s));
    const [solution] = solveTrail(id, l).solutions;
    for (const i of solution.slice(1)) assert.equal(chooseCell(id, l, s, i), null);
    assert.ok(won(id, l, s));
    undo(s);
    assert.ok(!won(id, l, s));
    redo(s);
    assert.ok(won(id, l, s));
  });
}
test('Skip Turn não pula losangos nem revisita um ponto', () => {
  assert.ok(!trailNext('11', { w: 3, stars: [4, 7] }, [0, 3]).includes(5));
  const l = { w: 5, stars: [5, 7], end: 24 };
  assert.ok(!trailNext('11', l, [0, 5, 7, 12, 14, 9]).includes(7));
});
test('Reverse não permite retornar pelo mesmo eixo e Beacon Run conta as duas pontas', () => {
  assert.deepEqual(trailNext('18', { w: 3, v: Array(9).fill(0) }, [0, 3]), [6]);
  assert.equal(solveTrail('05', { w: 2, h: 2, c: { 1: 1 } }).solutions.length, 0);
});
