import assert from 'node:assert/strict';
import test from 'node:test';
import { renderBoard } from '../src/app/boards.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { newSession, won } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { completeBoard } from '../src/logic/completion.mjs';

const t = (key) => copy[key]?.[1] ?? key;
const countMet = (html) => (html.match(/\bclue-met\b/g) ?? []).length;
function render(id, level, board) {
  const s = newSession(level);
  Object.assign(s.board, board);
  const before = structuredClone(s);
  const html = renderBoard(id, level, s, t, false);
  assert.deepEqual(s, before, 'O realce não altera a partida');
  return html;
}

const clueCount = (id, l) =>
  id === '30'
    ? l.w + l.h
    : id === '31'
      ? l.clues.length + 1
      : id === '32'
        ? 2 * (l.w + l.h)
        : Object.keys(l.c ?? l.clues ?? l.q ?? l.out).length;
export const clueGames = ['03', '06', '07', '13', '20', '21', '25', '27', '29', '30', '31', '32'];

test('todas as pistas de uma solução válida recebem o marcador visual e o estado acessível', () => {
  for (const id of clueGames)
    for (const position of [0, 24, 49, 99]) {
      const { data: level } = campaignLevels(id)[position],
        s = newSession(level);
      const complete = completeBoard(id, level, s.board);
      assert.equal(complete.status, 'possible', id);
      Object.assign(s.board, complete.solution);
      assert.equal(won(id, level, s), true, id);
      const html = render(id, level, s.board);
      assert.equal(countMet(html), clueCount(id, level), id + ':' + position);
      assert.ok((html.match(/pista satisfeita/g) ?? []).length >= clueCount(id, level), id);
    }
});

test('Ripple acompanha a menor distância atual e desfaz o destaque quando ela muda', () => {
  const level = { w: 3, count: 1, c: { 0: 2 } };
  assert.equal(countMet(render('03', level, { dots: [] })), 0);
  assert.equal(countMet(render('03', level, { dots: [2] })), 1);
  assert.equal(countMet(render('03', level, { dots: [1, 2] })), 0);
});

test('Inflow não destaca percurso incompleto, cíclico ou de comprimento errado', () => {
  const level = {
    w: 2,
    h: 2,
    root: 0,
    channels: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3]
    ],
    clues: { 3: 2 }
  };
  for (const links of [
    [-1, -1, 0, 1],
    [-1, 3, 0, 1],
    [-1, 0, 0, -1]
  ]) {
    assert.equal(countMet(render('06', level, { links })), 0);
  }
  assert.equal(countMet(render('06', level, { links: [-1, 0, 0, 1] })), 1);
  assert.equal(countMet(render('06', { ...level, clues: { 3: 1 } }, { links: [-1, 0, 0, 1] })), 0);
});

test('Wave exige preencher toda a linha; Split Vote exige as quatro figuras', () => {
  const wave = { w: 3, givens: { 0: 0 }, c: [1, 2, 2, 2, 2, 2] };
  assert.equal(countMet(render('21', wave, { shapes: { 1: 1 } })), 0);
  assert.equal(countMet(render('21', wave, { shapes: { 1: 0, 2: 1 } })), 1);
  assert.equal(countMet(render('21', wave, { shapes: { 1: 0, 2: 0 } })), 0);
  const split = { w: 3, givens: { 0: 0 }, q: { 0: 2 } };
  assert.equal(countMet(render('29', split, { shapes: { 1: 1, 3: 1 } })), 0);
  assert.equal(countMet(render('29', split, { shapes: { 1: 1, 3: 1, 4: 0 } })), 1);
  assert.equal(countMet(render('29', split, { shapes: { 1: 1, 3: 1, 4: 1 } })), 0);
  assert.equal(
    countMet(render('29', { ...split, q: { 0: 1 } }, { shapes: { 1: 0, 3: 0, 4: 0 } })),
    1
  );
  assert.equal(
    countMet(
      render('29', { ...split, q: { 0: 3 }, givens: { 0: 1 } }, { shapes: { 1: 1, 3: 1, 4: 1 } })
    ),
    1
  );
  assert.equal(countMet(render('29', { ...split, q: { 0: 1 } }, { shapes: { 1: 0, 3: 0 } })), 0);
});

test('Crownwake exige os extremos e o trecho definido ou o total de coroas', () => {
  const level = { size: 8, w: 8, h: 1, crowns: 3, clues: [{ edge: 1, value: 2 }] };
  assert.equal(countMet(render('31', level, { shapes: { 0: 1 } })), 0);
  assert.equal(countMet(render('31', level, { shapes: { 0: 1, 2: 1 } })), 0);
  assert.equal(countMet(render('31', level, { shapes: { 0: 1, 1: 2, 2: 1 } })), 1);
  assert.equal(countMet(render('31', level, { shapes: { 0: 1, 1: 1, 2: 1, 3: 1 } })), 0);
  // O × é opcional com o número total de coroas colocado.
  assert.equal(countMet(render('31', level, { shapes: { 0: 1, 2: 1, 5: 1 } })), 2);
});
