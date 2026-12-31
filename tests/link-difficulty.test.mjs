import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, won } from '../src/app/session.mjs';
import { signals } from '../tools/difficulty-signals.mjs';
import { linkProfile } from '../tools/link-difficulty.mjs';

const sort = (values) => values.sort((a, b) => a - b);
const byPosition = (a, b) => a[0] - b[0] || a[1] - b[1];

// A identidade não muda ao refletir ou girar a folha inteira.
function canonical(id, l) {
  const h = l.h ?? l.w;
  const variants = [];
  for (const transpose of [false, true])
    for (const flipX of [false, true])
      for (const flipY of [false, true]) {
        const [w1, h1] = transpose ? [h, l.w] : [l.w, h];
        const coord = (x, y, scale = 1) => {
          if (transpose) [x, y] = [y, x];
          return [flipX ? scale * (w1 - 1) - x : x, flipY ? scale * (h1 - 1) - y : y];
        };
        const pos = (i) => coord(i % l.w, Math.floor(i / l.w));
        const cell = (i) => {
          const [x, y] = pos(i);
          return y * w1 + x;
        };
        if (id === '13') {
          const c = l.c
            .map(([y, x, v]) => {
              const [a, b] = coord(x, y),
                [c, d] = coord(x + 1, y + 1);
              return [Math.min(b, d), Math.min(a, c), v];
            })
            .sort(byPosition);
          variants.push(JSON.stringify([w1, h1, c]));
        } else if (id === '23') {
          variants.push(JSON.stringify([w1, cell(l.start), sort(l.points.map(cell)), l.c]));
        } else {
          const c = l.c?.map(([x, y]) => coord(x, y, 2)).sort(byPosition);
          const a = sort(l.solid.map(cell)),
            b = sort(l.hollow.map(cell));
          variants.push(JSON.stringify([w1, a, b, c]), JSON.stringify([w1, b, a, c]));
        }
      }
  return variants.sort()[0];
}

for (const [id, score] of Object.entries(linkProfile)) {
  test(id + ' cresce em todas as etapas e não usa simetrias para contar dez fases', () => {
    const { levels } = campaign.find((g) => g.id === id);
    const keys = levels.map((l) => canonical(id, l.data));
    assert.equal(new Set(keys).size, 10, id);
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
