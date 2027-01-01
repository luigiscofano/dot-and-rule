import test from 'node:test';
import assert from 'node:assert/strict';
import { getLevel, games, newSession, undo } from '../src/app/session.mjs';
import { playMove } from '../src/app/assist.mjs';
import { usesCellCycle } from '../src/app/cell-cycles.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { completeBoard, pairGame } from '../src/logic/completion.mjs';
import {
  planHintRecovery,
  applyHintRecovery,
  recoveryThreshold
} from '../src/logic/hint-recovery.mjs';
import { hintRecoveryCopy } from '../src/app/hint-recovery-copy.mjs';

const count = (b) =>
  b.dots.length + Object.keys(b.shapes).length + b.links.filter((x) => x >= 0).length;
const proof = (id, l, b) => completeBoard(id, l, b, { budget: 60000 }).status;
function play(id, l, s, { kind, cell, value }) {
  const draft = structuredClone(s);
  const move = (type, at, options) => !playMove(id, l, draft, type, at, options).reason;
  if (kind === 'links') {
    for (let i = 0; i < 6 && draft.board.links[cell] !== value; i++)
      if (!move('cell', cell)) return null;
    if (draft.board.links[cell] !== value) return null;
  } else if (kind === 'dots') {
    if (
      !move(usesCellCycle(id) ? 'direct' : 'cell', cell, { mark: 0 }) ||
      !draft.board.dots.includes(cell)
    )
      return null;
  } else if (pairGame(id)) {
    if (!move('cell', cell) || !move('cell', value) || draft.board.shapes[cell] !== value)
      return null;
  } else if (!move('direct', cell, { mark: value }) || draft.board.shapes[cell] !== value)
    return null;
  return count(draft.board) === count(s.board) + 1 ? draft : null;
}
function candidateMoves(id, l, solution) {
  const n = l.w * (l.h ?? l.w),
    result = [];
  if (solution.dots) {
    for (let cell = 0; cell < (id === '26' ? l.g.length : n); cell++)
      if (!solution.dots.includes(cell)) result.push({ kind: 'dots', cell });
  } else if (solution.links) {
    for (const [a, b] of l.channels)
      for (const [cell, value] of [
        [a, b],
        [b, a]
      ])
        if (cell !== l.root && solution.links[cell] !== value)
          result.push({ kind: 'links', cell, value });
  } else if (pairGame(id)) {
    const from = ['22', '24'].includes(id)
      ? l.solid
      : Array.from({ length: id === '20' ? l.w : n }, (_, i) => i);
    const to = ['22', '24'].includes(id) ? l.hollow : from;
    for (const cell of from)
      for (const value of to) {
        if ((!['22', '24'].includes(id) && cell >= value) || solution.shapes[cell] === value)
          continue;
        result.push({ kind: 'shapes', cell, value });
      }
  } else
    for (const [cell, actual] of Object.entries(solution.shapes)) {
      for (const value of id === '08' ? [0, 1, 2] : [0, 1])
        if (actual !== value) result.push({ kind: 'shapes', cell: +cell, value });
    }
  return result;
}

function wrongSequence(id, l, s, candidates, start = 0, left = recoveryThreshold) {
  if (left === 0) return s;
  for (let i = start; i < candidates.length; i++) {
    const next = play(id, l, s, candidates[i]);
    if (!next) continue;
    const end = wrongSequence(id, l, next, candidates, i + 1, left - 1);
    if (end) return end;
  }
  return null;
}
function setup(id) {
  // Halfway foi simplificado na campanha: use partidas aleatórias reais
  // com sementes fixas para construir três contradições independentes.
  const keys = [5, 6, 7, 8, 9, 10].map((number) =>
    id === '24' ? id + ':hard:' + number : id + ':' + number
  );
  for (const key of keys) {
    const l = getLevel(key),
      empty = newSession(l);
    const opening = completeBoard(id, l, empty.board);
    if (opening.status !== 'possible') continue;
    const first = play(id, l, empty, boardHint(id, l, empty).move);
    if (!first) continue;
    const bad = candidateMoves(id, l, opening.solution).filter((move) => {
      const solo = play(id, l, empty, move);
      return solo && proof(id, l, solo.board) === 'impossible';
    });
    const s = wrongSequence(id, l, first, bad);
    if (s) return { l, s, first, empty, bad };
  }
  throw new Error('Não encontrei três escolhas incompatíveis jogáveis em ' + id);
}

for (const { id, title } of games)
  test('restaura somente a última posição comprovada: ' + title, () => {
    const { l, s } = setup(id),
      previous = structuredClone(s),
      latest = s.undo.findLast((b) => proof(id, l, b) === 'possible');
    assert.ok(latest, id);
    assert.equal(proof(id, l, s.board), 'impossible');
    const hint = boardHint(id, l, s, { recover: true });
    assert.equal(hint.status, 'restored', id);
    assert.deepEqual(hint.board, latest, id);
    assert.deepEqual(s, previous, 'A consulta de dica não altera o histórico');
    // O ato de recuperar preserva dados da tentativa além do tabuleiro.
    s.elapsedMs = 15000;
    s.attemptToken = 'test';
    s.personalBestRecorded = true;
    s.timedAttempt = true;
    s.selected = 3;
    assert.ok(applyHintRecovery(s, hint));
    assert.equal(proof(id, l, s.board), 'possible');
    assert.equal(s.elapsedMs, 15000);
    assert.equal(s.attemptToken, 'test');
    assert.equal(s.personalBestRecorded, true);
    assert.equal(s.timedAttempt, true);
    assert.equal(s.selected, null);
    assert.equal(s.assistanceUsed, true);
    assert.deepEqual(s.undo, [...previous.undo, previous.board]);
    undo(s);
    assert.deepEqual(s.board, previous.board, 'A recuperação é reversível');
    assert.equal(s.assistanceUsed, true);
  });

test('uma ou duas escolhas erradas não restauram, mesmo após várias escolhas certas', () => {
  const id = '01',
    l = getLevel('01:5'),
    empty = newSession(l),
    p = completeBoard(id, l, empty.board);
  const bad = candidateMoves(id, l, p.solution).filter((move) => play(id, l, empty, move));
  for (let n = 1; n <= 2; n++) {
    let s = wrongSequence(id, l, empty, bad, 0, n);
    for (const cell of p.solution.dots.slice(0, 3)) s = play(id, l, s, { kind: 'dots', cell });
    assert.ok(s.undo.length >= recoveryThreshold);
    const before = structuredClone(s),
      hint = boardHint(id, l, s, { recover: true });
    assert.notEqual(hint.status, 'restored');
    assert.deepEqual(s, before);
  }
});

test('recupera o tabuleiro em branco e ignora uma escolha correta posterior como erro', () => {
  const id = '01',
    l = getLevel('01:5'),
    empty = newSession(l),
    solution = completeBoard(id, l, empty.board).solution;
  const wrong = candidateMoves(id, l, solution).filter((m) => play(id, l, empty, m));
  let s = wrongSequence(id, l, empty, wrong);
  s = play(id, l, s, { kind: 'dots', cell: solution.dots[0] });
  const hint = boardHint(id, l, s, { recover: true });
  assert.equal(hint.status, 'restored');
  assert.deepEqual(hint.board, empty.board, 'A última posição viável era a posição original');
  assert.notEqual(
    boardHint(id, l, s).status,
    'restored',
    'As consultas puras não aplicam recuperação implicitamente'
  );
});

test('uma nova combinação válida após apagar um erro é a última candidata, sem busca binária', () => {
  const id = '01',
    l = getLevel('01:5'),
    empty = newSession(l),
    solution = completeBoard(id, l, empty.board).solution;
  const wrong = candidateMoves(id, l, solution).filter((m) => play(id, l, empty, m));
  let s = play(id, l, empty, wrong[0]);
  s = play(id, l, s, { kind: 'dots', cell: solution.dots[0] });
  playMove(id, l, s, 'direct', wrong[0].cell, { mark: null });
  const latest = structuredClone(s.board);
  s = wrongSequence(id, l, s, wrong);
  const hint = boardHint(id, l, s, { recover: true });
  assert.equal(hint.status, 'restored');
  assert.deepEqual(hint.board, latest);
});

test('se uma posição histórica mais recente é desconhecida, não afirma uma recuperação anterior', () => {
  const id = '01',
    { l, s } = setup(id);
  // A prova real funciona, mas simule o orçamento esgotado somente na última
  // posição que não contém nenhuma das marcas individualmente impossíveis.
  const latest = s.undo.findLast((b) => proof(id, l, b) === 'possible');
  const fake = (board) => (board === latest ? { status: 'unknown' } : completeBoard(id, l, board));
  assert.equal(planHintRecovery(id, l, s, fake), null);
});

test('a mensagem de recuperação é curta e localizada', () => {
  assert.equal(hintRecoveryCopy.length, 4);
  assert.equal(new Set(hintRecoveryCopy).size, 4);
  assert.ok(hintRecoveryCopy.every((s) => s.length < 95 && s.endsWith('.')));
});

// Em tabuleiros com múltiplas soluções, não basta divergir de um gabarito.
test('aceita rotas alternativas e só recupera três conflitos disjuntos comprovados', () => {
  const id = '06',
    l = { w: 4, h: 4, root: 0, channels: [], clues: {} };
  for (let i = 0; i < 16; i++) {
    if (i % 4 !== 3) l.channels.push([i, i + 1]);
    if (i < 12) l.channels.push([i, i + 4]);
  }
  const empty = newSession(l),
    routes = [
      [4, 8],
      [5, 9],
      [6, 10],
      [8, 4],
      [9, 5],
      [10, 6]
    ];
  let s = empty;
  for (const [cell, value] of routes) {
    const move = { kind: 'links', cell, value },
      single = play(id, l, empty, move);
    assert.equal(
      proof(id, l, single.board),
      'possible',
      'Uma seta isolada é válida em alguma solução'
    );
    s = play(id, l, s, move);
    assert.ok(s);
    if (cell === 6) assert.equal(boardHint(id, l, s, { recover: true }).status, 'next');
    if (cell === 8) assert.notEqual(boardHint(id, l, s, { recover: true }).status, 'restored');
  }
  assert.equal(proof(id, l, s.board), 'impossible');
  const hint = boardHint(id, l, s, { recover: true });
  assert.equal(hint.status, 'restored');
  assert.deepEqual(
    hint.board,
    s.undo.findLast((b) => proof(id, l, b) === 'possible')
  );
});
