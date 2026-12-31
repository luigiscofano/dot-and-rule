import { test } from 'node:test';
import assert from 'node:assert/strict';
import { games } from '../src/app/session.mjs';
import { measureBands, quantiles } from '../tools/difficulty-bands.mjs';

test('percentis discretos não arredondam nem inventam medidas', () => {
  assert.deepEqual(quantiles([11, 2, 1, 9, 4, 7, 8, 3, 5, 6]), [1, 5, 9]);
  assert.throws(() => quantiles([1, NaN]));
});

test('distribuições reproduzíveis, com três faixas para cada um dos 18 jogos', () => {
  const result = measureBands(3, games, 1000);
  assert.equal(result.length, 18);
  assert.deepEqual(result, measureBands(3, games, 1000));
  for (const entry of result) {
    assert.equal(entry.adjacent.length, 2);
    assert.deepEqual(
      entry.bands.map((b) => b.difficulty),
      ['easy', 'medium', 'hard']
    );
    for (const b of entry.bands) {
      assert.ok(b.metrics[entry.primary].length === 3);
      assert.ok(Object.values(b.metrics).every((v) => v[0] <= v[1] && v[1] <= v[2]));
    }
  }
});
