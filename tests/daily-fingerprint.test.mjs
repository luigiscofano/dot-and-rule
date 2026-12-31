import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dailyFingerprint as signature } from '../tools/daily-fingerprint.mjs';

test('marcas em ordem diferente não contam como mapas novos', () => {
  assert.equal(
    signature('01', { w: 4, axis: 'h', g: [9, 1] }),
    signature('01', { axis: 'h', g: [1, 9], w: 4 })
  );
  assert.notEqual(
    signature('01', { w: 4, axis: 'v', g: [1, 9] }),
    signature('01', { axis: 'h', g: [1, 9], w: 4 })
  );
  assert.equal(
    signature('02', {
      w: 4,
      v: [
        [4, 2],
        [3, 1]
      ]
    }),
    signature('02', {
      w: 4,
      v: [
        [1, 3],
        [2, 4]
      ]
    })
  );
  assert.equal(
    signature('28', { w: 2, z: [0, 0, 1, 1], g: [1] }),
    signature('28', { w: 2, z: [8, 8, 5, 5], g: [1] })
  );
  assert.notEqual(
    signature('28', { w: 2, z: [0, 1, 0, 1], g: [1] }),
    signature('28', { w: 2, z: [8, 8, 5, 5], g: [1] })
  );
});

test('a assinatura não embaralha movimentos, pistas ou cópias em ordem fixa', () => {
  assert.notEqual(
    signature('23', { w: 4, c: [1, 2, 1], start: 1, points: [2, 8] }),
    signature('23', { w: 4, c: [2, 1, 1], start: 1, points: [2, 8] })
  );
  assert.notEqual(
    signature('10', { w: 2, prints: [[0, 1], [3], [2], [1]] }),
    signature('10', { w: 2, prints: [[1], [3], [2], [0, 1]] })
  );
});
