import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, won } from '../src/app/session.mjs';
import { signals } from '../tools/difficulty-signals.mjs';
import { roundProfile } from '../tools/round-difficulty.mjs';

const seq = (n) => Array.from({ length: n }, (_, i) => i);
const byLine = ([a, b], [c, d]) => a - c || b - d;
const sorted = (values) => values.sort((a, b) => a - b);
const mod = (i, n) => ((i % n) + n) % n;
function square(x, y, w, turns, mirror) {
  if (mirror) x = w - 1 - x;
  for (let k = 0; k < turns; k++) [x, y] = [w - 1 - y, x];
  return [x, y];
}

function canonical(id, l) {
  const variants = [];
  if (id === '12' || id === '20') {
    for (const offset of seq(l.w))
      for (const direction of id === '12' ? [1] : [1, -1]) {
        const index = (i) => mod(offset + direction * i, l.w);
        variants.push(
          JSON.stringify(
            id === '12'
              ? Object.entries(l.c)
                  .map(([i, n]) => [index(+i), n])
                  .sort(byLine)
              : [seq(l.w).map((i) => l.v[index(i)]), sorted([...l.c])]
          )
        );
      }
  } else
    for (const turns of seq(4))
      for (const mirror of id === '15' ? [false] : [false, true]) {
        const transform = (x, y, w) => square(x, y, w, turns, mirror);
        const cell = (i, w) => {
          const [x, y] = transform(i % w, Math.floor(i / w), w);
          return y * w + x;
        };
        const clues = (w, list) =>
          list
            .map(([axis, i, n]) => {
              const [a, b] = transform(axis ? i : 0, axis ? 0 : i, w);
              const [c] = transform(axis ? i : w - 1, axis ? w - 1 : i, w);
              return a === c ? [1, a, n] : [0, b, n];
            })
            .sort(byLine);
        if (id === '14') {
          const tiles = [];
          for (const [j, tile] of l.v.entries())
            tiles[cell(j, 2)] = sorted(tile.map((i) => cell(i, l.w)));
          variants.push(JSON.stringify([l.w, tiles, clues(2 * l.w, l.c)]));
        } else {
          const quotas = l.v.flatMap((row, a) => row.map((n, i) => [a, i, n]));
          variants.push(
            JSON.stringify([l.w, sorted(l.c.map((i) => cell(i, l.w))), clues(l.w, quotas)])
          );
        }
      }
  return variants.sort()[0];
}

for (const [id, score] of Object.entries(roundProfile)) {
  if (!campaign.some((game) => game.id === id)) continue;
  test(id + ' progride em todas as etapas sem duplicar por simetria', () => {
    const { levels } = campaign.find((g) => g.id === id);
    assert.equal(new Set(levels.map(({ data }) => canonical(id, data))).size, 10, id);
    assert.deepEqual(
      levels.filter((l) => l.originalLevel).map((l) => l.number),
      [1, 3, 5, 7, 9],
      id
    );
    const scores = levels.map(({ data }) => score(signals(id, data)));
    assert.ok(
      scores.every((n, i) => i === 0 || n > scores[i - 1]),
      scores.join(', ')
    );
    assert.ok(
      levels.every(({ data }) => !won(id, data, newSession(data))),
      id
    );
  });
}
