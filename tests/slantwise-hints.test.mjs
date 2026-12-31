import assert from 'node:assert/strict';
import test from 'node:test';
import { hintEvidence } from '../src/logic/hint-evidence.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { completeBoard } from '../src/logic/completion.mjs';
import { describeBoardHint } from '../src/app/board-hint-copy.mjs';
import { copy } from '../src/app/strings.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { games, newSession, won } from '../src/app/session.mjs';
import { playMove } from '../src/app/assist.mjs';

const id = '25';
function verifyLocal(level, board, hint) {
  const e = hint.evidence,
    move = hint.move,
    w = level.w;
  assert.match(e.key, /^slant-(zero|full|saturated|last|fill)$/);
  const x = e.vertex % (w + 1),
    y = Math.floor(e.vertex / (w + 1));
  // Conferência independente do motor: os extremos de \\ e / no desenho.
  const matches = (cell, value) => {
    const r = Math.floor(cell / w),
      c = cell % w;
    return value === 0
      ? (x === c && y === r) || (x === c + 1 && y === r + 1)
      : (x === c + 1 && y === r) || (x === c && y === r + 1);
  };
  const cells = Array.from({ length: w * w }, (_, i) => i).filter(
    (i) => matches(i, 0) || matches(i, 1)
  );
  const placed = cells.filter(
    (i) => Object.hasOwn(board.shapes, i) && matches(i, board.shapes[i])
  ).length;
  const free = cells.filter((i) => !Object.hasOwn(board.shapes, i));
  const n = level.c[e.vertex],
    missing = n - placed;
  assert.deepEqual([e.n, e.placed, e.missing, e.available], [n, placed, missing, free.length]);
  assert.ok(free.includes(move.cell));
  assert.ok(missing === 0 || missing === free.length);
  assert.equal(matches(move.cell, move.value), missing > 0);
  assert.equal(
    hintEvidence(id, level, board)({ cell: move.cell, value: 1 - move.value })?.vertex === e.vertex,
    false,
    'a orientação oposta jamais herda a prova deste vértice'
  );
  for (let language = 0; language < 4; language++) {
    const t = (k) => copy[k]?.[language] ?? '';
    const view = describeBoardHint(id, level, { board }, hint, t);
    assert.deepEqual(view.cells, [move.cell]);
    assert.deepEqual(view.vertices, [e.vertex]);
    assert.equal(view.illustration.name, move.value === 0 ? 'downward' : 'upward');
    assert.equal(
      (view.text.match(/[.!?](?=\s|$)/g) || []).length,
      2,
      'ação breve + explicação local'
    );
    assert.ok(view.text.split(/\s+/).length <= 27, view.text);
    assert.doesNotMatch(view.text, /undefined|NaN|\{\w+\}/);
    assert.match(view.accessibleText, new RegExp(t('row') + ' \\d+, ' + t('col') + ' \\d+'));
  }
}
const cases = [
  ['zero interior', { w: 2, c: { 4: 0 } }, {}, 'slant-zero', 0],
  ['quatro interior', { w: 2, c: { 4: 4 } }, {}, 'slant-full', 4],
  ['dois na borda', { w: 3, c: { 1: 2 } }, {}, 'slant-full', 2],
  ['um no canto', { w: 2, c: { 0: 1 } }, {}, 'slant-full', 1],
  ['cota já satisfeita', { w: 2, c: { 4: 2 } }, { 0: 0, 1: 1 }, 'slant-saturated', 2],
  ['todas as casas restantes', { w: 2, c: { 4: 3 } }, { 0: 0, 1: 0 }, 'slant-fill', 3],
  ['única casa restante', { w: 2, c: { 4: 2 } }, { 0: 0, 1: 0, 2: 0 }, 'slant-last', 2]
];
for (const [name, level, shapes, key, n] of cases)
  test(name + ' fornece a diagonal forçada e destaca seu vértice', () => {
    const s = newSession(level);
    s.board.shapes = { ...shapes };
    const before = structuredClone(s);
    const h = boardHint(id, level, s);
    assert.equal(h.status, 'next');
    assert.equal(h.evidence.key, key);
    assert.equal(h.evidence.n, n);
    verifyLocal(level, s.board, h);
    assert.deepEqual(s, before, 'a dica não modifica a partida');
    assert.equal(
      completeBoard(id, level, {
        ...s.board,
        shapes: { ...s.board.shapes, [h.move.cell]: h.move.value }
      }).status,
      'possible'
    );
  });

test('uma dedução de vértice tem prioridade mesmo quando a solução começa por outra casa', () => {
  const level = { w: 3, c: { 15: 0 } },
    s = newSession(level),
    h = boardHint(id, level, s);
  assert.equal(h.move.cell, 8);
  assert.equal(h.move.value, 1);
  assert.equal(h.evidence.vertex, 15);
  verifyLocal(level, s.board, h);
});

test('sem cota justa não atribui a escolha a uma dedução local; posição impossível não produz próximo passo', () => {
  const level = { w: 2, c: { 4: 2 } },
    s = newSession(level),
    h = boardHint(id, level, s);
  assert.equal(h.status, 'next');
  assert.equal(h.evidence, undefined);
  assert.match(
    describeBoardHint(id, level, s, h, (k) => copy[k]?.[1] ?? '').text,
    /opção verificada/i
  );
  const contradiction = { w: 2, c: { 4: 0 } },
    bad = newSession(contradiction);
  bad.board.shapes[0] = 0;
  assert.equal(hintEvidence(id, contradiction, bad.board)({ cell: 1, value: 0 }), undefined);
  const review = boardHint(id, contradiction, bad);
  assert.notEqual(review.status, 'next');
  assert.equal(
    describeBoardHint(id, contradiction, bad, review, (k) => copy[k]?.[1] ?? '').vertices.length,
    0
  );
});

test('as 100 fases começam com dedução local válida e a caminhada respeita as regras reais', () => {
  const opening = new Set();
  for (const entry of campaignLevels(id)) {
    const level = entry.data,
      s = newSession(level);
    const first = boardHint(id, level, s);
    assert.equal(first.status, 'next');
    verifyLocal(level, s.board, first);
    opening.add(`${first.evidence.key}:${first.evidence.n}`);
    // Cada fase é percorrida até a vitória usando movimentos efetivamente
    // disponíveis, sem saltar casas nem reescrever o histórico.
    let moves = 0;
    while (!won(id, level, s)) {
      const h = boardHint(id, level, s);
      assert.equal(h.status, 'next');
      assert.ok(!Object.hasOwn(s.board.shapes, h.move.cell));
      if (h.evidence) verifyLocal(level, s.board, h);
      const { reason } = playMove(id, level, s, 'direct', h.move.cell, { mark: h.move.value });
      assert.equal(reason, null);
      assert.ok(++moves <= level.w ** 2, 'a dica avança sem entrar em um ciclo de repetição');
    }
    assert.equal(moves, level.w ** 2);
    assert.equal(boardHint(id, level, s).status, 'complete');
  }
  for (const key of ['slant-zero:0', 'slant-full:1', 'slant-full:2', 'slant-full:4'])
    assert.ok(opening.has(key));
});

test('tabuleiros inéditos gerados usam somente orientações que preservam solução', () => {
  const game = games.find((game) => game.id === id);
  for (const [i, difficulty] of ['easy', 'medium', 'hard', 'expert', 'extreme'].entries()) {
    const seed = 123456 + i,
      result =
        difficulty === 'extreme'
          ? game.generateExtreme(seed)
          : difficulty === 'expert'
            ? game.generateExpert(seed)
            : game.generate(seed, difficulty);
    const level = result.level,
      s = newSession(level),
      h = boardHint(id, level, s);
    assert.equal(h.status, 'next');
    if (h.evidence) verifyLocal(level, s.board, h);
    assert.equal(
      completeBoard(id, level, { ...s.board, shapes: { [h.move.cell]: h.move.value } }).status,
      'possible'
    );
  }
});
