import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLevel, hint, languages, newSession } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { originalCampaignEntry } from '../src/app/campaign-order.mjs';

function check(id, l, key, board = {}) {
  const s = newSession(l);
  Object.assign(s.board, board);
  const before = structuredClone(s);
  assert.equal(hint(id, l, s), key);
  assert.equal(hint(id, l, s), key);
  assert.deepEqual(s, before);
  assert.equal(copy[key]?.length, languages.length);
  assert.ok(copy[key].every((text) => text.trim() && !/\d/.test(text)));
}

test('Seams recalcula a contagem sobre os pares presentes e identifica conflitos locais', () => {
  const l = { w: 3, h: 2, c: [[0, 1, 1]] };
  check('13', l, 'seams-count');
  check('13', l, 'seams-quota-tight', { shapes: { 0: 1 } });
  check('13', l, 'seams-only-edge', { shapes: { 0: 1, 2: 5 } });
  check('13', l, 'seams-inconsistent', { shapes: { 0: 5 } });
  check('13', { w: 2, h: 2, c: [[0, 0, 0]] }, 'seams-quota-conflict', { shapes: { 0: 1 } });
  check('13', { w: 2, h: 2, c: [[0, 0, 1]] }, 'seams-isolated', { shapes: { 0: 1 } });
  check('13', { w: 4, h: 2, c: [[0, 0, 1]] }, 'seams-quota-met', { shapes: { 0: 4 } });
});

test('Perforate separa cobertura única, escolhas incompatíveis e fallback', () => {
  const l = { w: 2, solid: [0, 3], hollow: [1, 2] };
  check('22', l, 'perforate-edge');
  check('22', l, 'perforate-single-cover', { shapes: { 0: 1 } });
  check('22', l, 'perforate-inconsistent', { shapes: { 0: 3 } });
  check('22', { w: 3, solid: [4, 2, 8], hollow: [5, 0, 6] }, 'perforate-compare');
  check('22', { w: 3, solid: [0, 2], hollow: [1, 3] }, 'perforate-uncovered');
});

test('Stride usa horizonte curto, distingue dois tipos de bloqueio e não executa o passo', () => {
  const fallback = { w: 4, start: 0, points: [0, 1, 4], c: [1, 2] };
  check('23', fallback, 'stride-local-blocked');
  check('23', getLevel('23:3'), 'stride-future');
  check('23', getLevel('23:3'), 'stride-local-choice', { dots: [13] });
  check(
    '23',
    { w: 4, start: 8, points: [0, 3, 4, 5, 8, 9, 11], c: [1, 1, 1, 2, 2, 3] },
    'route-23-blocked',
    { dots: [4, 0] }
  );
  check('23', getLevel('23:1'), 'stride-single');
  check('23', getLevel('23:1'), 'stride-complete', { dots: [6, 8, 5] });
});

test('Halfway usa círculos e pontos médios livres e não revela pares', () => {
  const l = {
    w: 4,
    solid: [0, 1],
    hollow: [2, 3],
    c: [
      [2, 0],
      [4, 0]
    ]
  };
  check('24', l, 'halfway-single-free');
  check('24', l, 'halfway-conflict', { shapes: { 0: 3 } });
  check(
    '24',
    {
      w: 4,
      solid: [4, 10, 13],
      hollow: [2, 9, 11],
      c: [
        [1, 3],
        [3, 3],
        [5, 4]
      ]
    },
    'halfway-no-domain',
    { shapes: { 4: 11 } }
  );
  check('24', l, 'halfway-single-free', { shapes: { 0: 2 } });
  check('24', originalCampaignEntry('24', 7).data, 'halfway-single-midpoint', {
    shapes: { 13: 18 }
  });
  check(
    '24',
    {
      w: 4,
      solid: [15, 0, 4, 7],
      hollow: [2, 6, 10, 14],
      c: [
        [5, 3],
        [2, 1],
        [2, 3],
        [5, 4]
      ]
    },
    'halfway-center'
  );
  check(
    '24',
    {
      w: 4,
      solid: [2, 8, 0, 4],
      hollow: [13, 9, 11, 15],
      c: [
        [3, 3],
        [1, 4],
        [3, 2],
        [3, 4]
      ]
    },
    'halfway-compare'
  );
});
