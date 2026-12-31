import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, won } from '../src/app/session.mjs';
import { solveGrid, solveTracks } from '../src/logic/pattern-grids.mjs';
import { patternFingerprint, trackDependencies } from '../tools/pattern-difficulty.mjs';
import { perceptionScore, signals } from '../tools/difficulty-signals.mjs';

for (const id of ['21', '26']) {
  test(id + ' tem dez tabuleiros não equivalentes por simetria e esforço crescente', () => {
    const { levels } = campaign.find((x) => x.id === id);
    const scores = levels.map(({ data }) => perceptionScore[id](signals(id, data)));
    assert.ok(
      scores.every((n, i) => i === 0 || n > scores[i - 1]),
      scores.join(', ')
    );
    assert.deepEqual(
      levels.filter((l) => l.originalLevel).map((l) => l.number),
      [1, 3, 5, 7, 9]
    );
    const keys = levels.map(({ data }) => patternFingerprint(id, data));
    assert.equal(new Set(keys).size, 10);
    for (const { data } of levels) {
      assert.equal(won(id, data, newSession(data)), false);
      if (id === '26') assert.equal(solveTracks(data).count, 1);
      else {
        const result = solveGrid(id, data);
        assert.ok(result.exhaustive);
        assert.equal(result.solutions.length, 1);
      }
    }
  });
}

test('o comparador canônico identifica grades giradas e inversão global em Wave', () => {
  const wave = { w: 2, c: [1, 0, 0, 1], givens: { 0: 1 } };
  const rotated = { w: 2, c: [0, 1, 0, 1], givens: { 1: 1 } };
  const flipped = { ...wave, givens: { 0: 0 } };
  assert.equal(patternFingerprint('21', wave), patternFingerprint('21', rotated));
  assert.equal(patternFingerprint('21', wave), patternFingerprint('21', flipped));
  assert.notEqual(
    patternFingerprint('21', wave),
    patternFingerprint('21', { ...wave, c: [0, 0, 0, 0] })
  );

  const core = { w: 3, c: [[0, 0, 4]], givens: { 0: 1, 4: 1, 7: 2 } };
  const reflected = { w: 3, c: [[0, 1, 4]], givens: { 2: 1, 4: 1, 7: 2 } };
  assert.equal(patternFingerprint('19', core), patternFingerprint('19', reflected));
});

test('Odd Tracks distingue o grafo de incidência e conta camadas de isolamento', () => {
  const vertical = { w: 2, g: [0], v: [0, 1, 0, 1] };
  const horizontal = { w: 2, g: [2], v: [0, 0, 1, 1] };
  assert.equal(patternFingerprint('26', vertical), patternFingerprint('26', horizontal));
  assert.deepEqual(trackDependencies({ w: 2, g: [0, 2] }), {
    tracks: 2,
    intersections: 1,
    triples: 0,
    layers: 1,
    eliminationRemainder: 0
  });
  assert.deepEqual(trackDependencies({ w: 2, g: [0, 1, 2, 3] }), {
    tracks: 4,
    intersections: 4,
    triples: 0,
    layers: 0,
    eliminationRemainder: 4
  });
});
