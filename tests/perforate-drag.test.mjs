import assert from 'node:assert/strict';
import test from 'node:test';
import { newSession, getLevel, chooseCell, undo, redo, won } from '../src/app/session.mjs';
import { playMove } from '../src/app/assist.mjs';
import { solveCovers, perforateDragPair } from '../src/logic/covers.mjs';

const level = getLevel('22:1');
const drag = (s, a, b, assisted = false) =>
  playMove('22', level, s, 'perforate-pair', a, { mark: b, assisted });

test('Perforate arrasta nos dois sentidos com uma única jogada e a mesma vitória', () => {
  for (const assisted of [false, true]) {
    const s = newSession(level);
    chooseCell('22', level, s, 7);
    assert.equal(s.selected, 7);
    assert.equal(drag(s, 6, 0, assisted).reason, null);
    assert.deepEqual(s.board.shapes, { 0: 6 });
    assert.equal(s.selected, null);
    assert.equal(s.undo.length, 1);
    undo(s);
    assert.deepEqual(s.board.shapes, {});
    redo(s);
    assert.deepEqual(s.board.shapes, { 0: 6 });
    assert.equal(drag(s, 2, 8, assisted).reason, null);
    assert.equal(drag(s, 1, 7, assisted).reason, null);
    assert.deepEqual(s.board.shapes, solveCovers('22', level)[0]);
    assert.ok(won('22', level, s));
    assert.equal(s.undo.length, 3);
  }
});

test('soltar em marca do mesmo tipo, vazia, ausente ou já ligada não altera nada', () => {
  for (const assisted of [false, true]) {
    const s = newSession(level);
    assert.equal(drag(s, 0, 6, assisted).reason, null);
    chooseCell('22', level, s, 2);
    const before = structuredClone(s);
    for (const [a, b] of [
      [0, 1],
      [7, 6],
      [2, 0],
      [2, 7],
      [8, 1],
      [2, 2],
      [2, 3],
      [2, -1],
      [99, 8]
    ]) {
      assert.equal(perforateDragPair(level, s.board.shapes, a, b, { free: true }), null);
      assert.equal(drag(s, a, b, assisted).reason, null);
      assert.deepEqual(s, before);
    }
    // O toque simples na marca ligada, ao contrário do arrasto, apaga.
    assert.equal(chooseCell('22', level, s, 6), null);
    assert.deepEqual(s.board.shapes, {});
  }
});

test('arrasto reaproveita a rejeição geométrica e a política de ajuda dos dois toques', () => {
  for (const assisted of [false, true]) {
    const s = newSession(level);
    chooseCell('22', level, s, 7);
    const before = structuredClone(s);
    assert.equal(drag(s, 0, 8, assisted).reason, 'perforate-rect');
    assert.deepEqual(s, before);
  }
  const s = newSession(level);
  assert.equal(drag(s, 0, 1, true).reason, 'assistBlocked');
  assert.deepEqual(s, newSession(level));
  assert.equal(drag(s, 0, 1, false).reason, null);
  assert.deepEqual(s.board.shapes, { 0: 1 });
  // Peça geometricamente válida, mas sobreposta à anterior.
  // As casas intermediárias podem ser ocupadas sem ter marcas impressas:
  // este caso cruza duas faixas com quatro pontas distintas.
  const overlap = { w: 3, solid: [1, 3], hollow: [7, 5] };
  const board = newSession(overlap);
  assert.deepEqual(playMove('22', overlap, board, 'perforate-pair', 1, { mark: 7 }), {
    reason: null
  });
  assert.equal(
    playMove('22', overlap, board, 'perforate-pair', 3, { mark: 5 }).reason,
    'cover-overlap'
  );
  assert.deepEqual(board.board.shapes, { 1: 7 });
});
