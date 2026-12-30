import assert from 'node:assert/strict';
import test from 'node:test';
import {
  cellMark,
  shortcutMark,
  usesCellCycle,
  usesExclusionMark
} from '../src/app/cell-cycles.mjs';
import { playMove, redoMove } from '../src/app/assist.mjs';
import { flowChannels } from '../src/logic/inflow.mjs';
import { games, getLevel, newSession, undo, won } from '../src/app/session.mjs';

const input = {
  '01': [1, [0, 1, null]],
  '02': [0, [0, 1, null]],
  '03': [4, [0, 1, null]],
  '04': [8, [0, 1, null]],
  '12': [0, [0, 1, null]],
  '17': [0, [0, 1, null]],
  '27': [0, [0, 1, null]],
  '07': [1, [0, 1, null]],
  '08': [3, [0, 1, 2, null]],
  '21': [0, [0, 1, null]],
  '25': [0, [0, 1, null]],
  '28': [null, [0, 1, null]],
  '29': [null, [0, 1, null]],
  '30': [null, [0, 1, null]],
  '31': [0, [1, 2, null]],
  '32': [null, [1, 2, null]]
};

function editable(id, l, preferred) {
  return (
    preferred ??
    Array.from({ length: l.w * (l.h ?? l.w) }, (_, i) => i).find(
      (i) => !(id === '28' ? l.g.includes(i) : Object.hasOwn(l.givens, i))
    )
  );
}

test('os jogos continuam classificados e os jogos com ciclo direto retornam ao vazio', () => {
  assert.deepEqual(
    games.map((g) => g.id).filter(usesCellCycle),
    Object.keys(input)
      .filter((id) => games.some((game) => game.id === id))
      .sort()
  );
  for (const [id, [preferred, marks]] of Object.entries(input)) {
    const l = getLevel(id + ':1'),
      s = newSession(l),
      i = editable(id, l, preferred);
    assert.ok(Number.isInteger(i), id);
    assert.equal(cellMark(id, s, i), null, id);
    for (const [step, mark] of marks.entries()) {
      assert.deepEqual(playMove(id, l, s, 'cycle', i), { reason: null }, id);
      assert.equal(cellMark(id, s, i), mark, id);
      assert.equal(s.undo.length, step + 1, id + ' saves exactly one state');
      assert.equal(s.selected, null, id);
    }
    undo(s);
    assert.equal(cellMark(id, s, i), marks.at(-2), id);
    redoMove(id, l, s, false);
    assert.equal(cellMark(id, s, i), null, id);
  }
});

test('atalhos não editam pistas, são validados e usam o mesmo histórico das casas', () => {
  for (const [id, clues] of [
    ['07', 'c'],
    ['08', 'givens'],
    ['21', 'givens'],
    ['29', 'givens'],
    ['30', 'givens']
  ]) {
    const l = getLevel(id + ':1'),
      s = newSession(l),
      [fixed] = Object.keys(l[clues]);
    if (fixed === undefined) continue;
    const before = structuredClone(s);
    playMove(id, l, s, 'cycle', +fixed);
    playMove(id, l, s, 'direct', +fixed, { mark: shortcutMark(id, 'erase') });
    assert.deepEqual(s, before, id);
  }
  const l = getLevel('08:1'),
    s = newSession(l);
  playMove('08', l, s, 'direct', 3, { mark: shortcutMark('08', 'square') });
  assert.equal(cellMark('08', s, 3), 2);
  assert.equal(s.undo.length, 1);
  playMove('08', l, s, 'cycle', 3);
  assert.equal(cellMark('08', s, 3), null);
  assert.equal(s.undo.length, 2);
});

test('a assistência percorre cada tentativa recusada sem congelar a célula nem gravar respostas', () => {
  const id = '08',
    l = getLevel('08:1'),
    s = newSession(l);
  const before = structuredClone(s);
  const a = playMove(id, l, s, 'cycle', 3, { assisted: true });
  assert.deepEqual(a, { reason: 'assistBlocked', cycle: 0 });
  assert.deepEqual(s, before);
  const b = playMove(id, l, s, 'cycle', 3, { assisted: true, priorCycle: a.cycle });
  assert.deepEqual(b, { reason: 'assistBlocked', cycle: 1 });
  assert.deepEqual(s, before);
  const done = playMove(id, l, s, 'cycle', 3, { assisted: true, priorCycle: b.cycle });
  assert.equal(done.reason, null);
  assert.equal(cellMark(id, s, 3), 2);
  assert.equal(s.undo.length, 1);
  playMove(id, l, s, 'cycle', 3, { assisted: true });
  assert.equal(cellMark(id, s, 3), null);
  assert.equal(s.undo.length, 2);
});

test('Inflow percorre os canais e a ausência de seta; Quarter Turn preserva o giro módulo 360°', () => {
  const l = getLevel('06:1'),
    s = newSession(l),
    i = 0;
  for (const edge of [...flowChannels(l)[i], -1]) {
    assert.equal(playMove('06', l, s, 'cell', i).reason, null);
    assert.equal(s.board.links[i], edge);
  }
  const q = getLevel('14:1'),
    rotation = newSession(q);
  for (const angle of [1, 2, 3, 0]) {
    assert.equal(playMove('14', q, rotation, 'cell', 0).reason, null);
    assert.equal(rotation.board.shapes[0], angle);
  }
});

test('X no Sight Line e nas demais casas livres é uma nota, sem interferir no assistido nem na vitória', () => {
  for (const id of Object.keys(input).filter(usesExclusionMark)) {
    const [preferred] = input[id],
      l = getLevel(id + ':1'),
      s = newSession(l),
      i = editable(id, l, preferred);
    const initial = won(id, l, s);
    assert.equal(playMove(id, l, s, 'direct', i, { mark: 1, assisted: true }).reason, null, id);
    assert.deepEqual(s.board.notes, [i], id);
    assert.deepEqual(s.board.dots, [], id);
    assert.equal(won(id, l, s), initial, id);
    undo(s);
    assert.deepEqual(s.board.notes, [], id);
    assert.equal(redoMove(id, l, s, true), null, id);
    assert.deepEqual(s.board.notes, [i], id);
  }
});

test('Pulse Ring deixa riscar uma posição depois de recusar um quinto emissor', () => {
  const id = '12',
    l = getLevel(id + ':1');
  for (const assisted of [true, false]) {
    const s = newSession(l);
    s.board.dots = [0, 1, 2, 3];
    const rejected = playMove(id, l, s, 'cycle', 4, { assisted });
    assert.deepEqual(rejected, { reason: 'pulse-four', cycle: 0 });
    assert.equal(s.undo.length, 0);
    playMove(id, l, s, 'cycle', 4, { assisted, priorCycle: rejected.cycle });
    assert.deepEqual(s.board.dots, [0, 1, 2, 3]);
    assert.deepEqual(s.board.notes, [4]);
    assert.equal(s.undo.length, 1);
  }
});

test('pistas fixas e bloqueios não recebem notas', () => {
  for (const [id, i] of [
    ['01', 0],
    ['03', 0],
    ['04', null],
    ['17', null],
    ['27', null],
    ['28', 2]
  ]) {
    const l = getLevel(id + ':1'),
      fixed = i ?? (l.blocks ?? Object.keys(l.c).map(Number))[0];
    const s = newSession(l);
    assert.equal(playMove(id, l, s, 'direct', fixed, { mark: 1 }).reason, null);
    assert.deepEqual(s.board.notes, [], id);
  }
});

test('Misprint alterna escolha, × e vazio sem misturar coordenadas entre impressões', () => {
  const id = '10',
    level = getLevel(id + ':1'),
    s = newSession(level),
    n = level.w ** 2;
  const target = n + 1;
  playMove(id, level, s, 'cell', target);
  const canonical = s.board.shapes[1];
  assert.ok(Number.isInteger(canonical));
  playMove(id, level, s, 'cell', target);
  assert.equal(s.board.shapes[1], undefined);
  assert.deepEqual(s.board.notes, [n + canonical]);
  s.aligned = true;
  playMove(id, level, s, 'cell', n + canonical);
  assert.deepEqual(s.board.notes, []);
  assert.deepEqual(s.board.shapes, {});
});
