import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hint, languages, newSession } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { misprintLevel } from '../src/logic/rotation-prints.mjs';

function check(id, level, s, key) {
  const before = structuredClone(s);
  assert.equal(hint(id, level, s), key);
  assert.equal(hint(id, level, s), key);
  assert.deepEqual(s, before);
  assert.equal(copy[key]?.length, languages.length);
  assert.ok(copy[key].every((text) => text.trim() && !/\d/.test(text)));
}

test('Underpass distingue contagens locais, conflito de vizinhas e estratégia sem interseção', () => {
  const shared = { w: 2, c: { 0: 1, 3: 1 } },
    s = newSession(shared);
  check('07', shared, s, 'underpass-trade-off');
  s.board.shapes = { 1: 0 };
  check('07', shared, s, 'underpass-full');
  s.board.shapes = { 1: 1, 2: 0 };
  check('07', shared, s, 'underpass-capacity-conflict');
  const cross = { w: 2, c: { 0: 1, 3: 0 } };
  check('07', cross, newSession(cross), 'underpass-shared-conflict');
  const narrowed = { w: 3, c: { 0: 1, 4: 1 } };
  check('07', narrowed, newSession(narrowed), 'underpass-shared-narrowed');
  const separate = { w: 3, c: { 4: 2 } },
    single = newSession(separate);
  check('07', separate, single, 'underpass-separate');
  single.board.shapes = { 1: 0, 3: 1 };
  check('07', separate, single, 'underpass-all');
});

test('Misprint compara apenas casas marcadas e orienta pelo alinhamento', () => {
  const l = misprintLevel({ w: 3, v: [4, 5], c: [0, 1, 2, 3] }),
    s = newSession(l);
  check('10', l, s, 'misprint-align-first');
  s.aligned = true;
  check('10', l, s, 'misprint-majority');
  s.board.shapes = { 0: 8 };
  check('10', l, s, 'misprint-mark-unanimous');
  s.board.shapes = { 0: 1 };
  check('10', l, s, 'misprint-mark-majority');
  s.board.shapes = { 0: 0 };
  s.aligned = false;
  check('10', l, s, 'misprint-unchecked-copy');
});

const graph = {
  w: 3,
  h: 2,
  root: 0,
  channels: [
    [0, 1],
    [0, 3],
    [1, 2],
    [1, 4],
    [2, 5],
    [3, 4],
    [4, 5]
  ]
};
test('Inflow detecta exigências incompatíveis antes de as rotas encontrarem o zero', () => {
  const merge = { ...graph, clues: { 2: 4, 4: 2 } },
    s = newSession(merge);
  check('06', merge, s, 'flow-count-edges');
  s.board.links[2] = 1;
  s.board.links[4] = 1;
  check('06', merge, s, 'flow-join-conflict');
  const overrun = { ...graph, clues: { 2: 1 } },
    t = newSession(overrun);
  t.board.links[2] = 5;
  check('06', overrun, t, 'flow-prefix-too-long');
});
