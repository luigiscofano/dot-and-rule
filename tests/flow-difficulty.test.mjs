import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, won } from '../src/app/session.mjs';
import { signals } from '../tools/difficulty-signals.mjs';

// Compara pistas e arestas independentemente da orientação da página.
function canonical(id, l) {
  const signatures = [];
  for (const transpose of [false, true])
    for (const flipX of [false, true])
      for (const flipY of [false, true]) {
        const [w, h] = transpose ? [l.h, l.w] : [l.w, l.h];
        const pos = (n) => {
          let x = n % l.w,
            y = Math.floor(n / l.w);
          if (transpose) [x, y] = [y, x];
          return (flipY ? h - y - 1 : y) * w + (flipX ? w - x - 1 : x);
        };
        const clues = Object.entries(id === '06' ? l.clues : l.c)
          .map(([i, v]) => [pos(+i), v])
          .sort((a, b) => a[0] - b[0]);
        const channels = l.channels
          ?.map((pair) => pair.map(pos).sort((a, b) => a - b))
          .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        signatures.push(
          JSON.stringify([w, h, clues, l.root === undefined ? null : pos(l.root), channels])
        );
      }
  return signatures.sort()[0];
}

for (const id of ['06', '07']) {
  test(id + ' progride sem repetir geometrias nem substituir âncoras', () => {
    const { levels } = campaign.find((g) => g.id === id);
    assert.deepEqual(
      levels.filter((l) => l.originalLevel).map((l) => l.number),
      [1, 3, 5, 7, 9]
    );
    assert.equal(new Set(levels.map(({ data }) => canonical(id, data))).size, 10);
    const scores = levels.map(({ data }) => {
      assert.equal(won(id, data, newSession(data)), false);
      const s = signals(id, data);
      return id === '06'
        ? s.open + 2 * s.unclued + s.branches + s.depth
        : 2 * s.open + s.overlappingConstraints;
    });
    assert.ok(
      scores.every((s, i) => i === 0 || s > scores[i - 1]),
      scores.join(', ')
    );
  });
}
