import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  acceptNovelDaily,
  isExtremePressure,
  scheduleTiers,
  scheduledTier
} from '../tools/daily-schedule.mjs';

test('datas usam as cinco dificuldades uma vez por bloco, com ordem própria por jogo', () => {
  const day = (i) => new Date(Date.UTC(2026, 11, 22 + i)).toISOString().slice(0, 10);
  const read = (id) => Array.from({ length: 15 }, (_, i) => scheduledTier(day(i), id));
  const tandem = read('28');
  for (let i = 0; i < 15; i += 5)
    assert.deepEqual(new Set(tandem.slice(i, i + 5)), new Set(scheduleTiers));
  assert.deepEqual(read('28'), tandem);
  assert.notDeepEqual(read('25'), tandem);
});
test('tira repetidos sem trocar a ordem das pistas visíveis', () => {
  const seen = new Set();
  assert.equal(acceptNovelDaily(seen, '01', { w: 4, g: [1, 8], axis: 'h' }), true);
  assert.equal(acceptNovelDaily(seen, '01', { w: 4, g: [8, 1], axis: 'h' }), false);
});
test('Extremamente difícil exige pressão acima do nível 10 e dos exemplos Muito difíceis', () => {
  assert.equal(isExtremePressure(120, 100, 125), false);
  assert.equal(isExtremePressure(109, 100, 106), false);
  assert.equal(isExtremePressure(126, 100, 125), true);
  assert.equal(isExtremePressure(Infinity, 100, 125), false);
});
