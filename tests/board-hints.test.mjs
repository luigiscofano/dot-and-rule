import assert from 'node:assert/strict';
import test from 'node:test';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { playMove } from '../src/app/assist.mjs';
import { usesCellCycle } from '../src/app/cell-cycles.mjs';
import { renderHintPiece } from '../src/app/boards.mjs';
import { describeBoardHint } from '../src/app/board-hint-copy.mjs';
import { games, getLevel, newSession, undo, won } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { completeBoard, pairGame } from '../src/logic/completion.mjs';
import { rotate } from '../src/logic/rotation-prints.mjs';
import { pickCalibrated } from '../src/logic/random-bands.mjs';

function playHint(id, level, s, { kind, cell, value }) {
  const input = (kind, cell, opts) =>
    assert.equal(playMove(id, level, s, kind, cell, opts).reason, null, `${id} · ${cell}`);
  if (kind === 'links') {
    for (let i = 0; i < 5 && s.board.links[cell] !== value; i++) input('cell', cell);
    assert.equal(s.board.links[cell], value);
  } else if (kind === 'dots') {
    input(usesCellCycle(id) ? 'direct' : 'cell', cell, { mark: 0 });
    assert.ok(s.board.dots.includes(cell));
  } else if (pairGame(id)) {
    if (s.selected === null) input('cell', cell);
    input('cell', s.selected === value ? cell : value);
    assert.equal(s.board.shapes[cell], value);
  } else if (id === '10') {
    const c = cell * level.w ** 2 + rotate(value, level.w, cell);
    input('cell', c);
    assert.equal(s.board.shapes[cell], value);
  } else {
    input('direct', cell, { mark: value });
    assert.equal(s.board.shapes[cell], value);
  }
}

function walk(id, level, max = 250) {
  const s = newSession(level);
  for (let turn = 0; turn < max && !won(id, level, s); turn++) {
    const before = JSON.stringify(s);
    const h = boardHint(id, level, s);
    assert.equal(h.status, 'next', `${id} · jogada ${turn + 1}`);
    assert.equal(h.first, turn === 0);
    assert.equal(JSON.stringify(s), before, 'Dica não altera estado nem histórico');
    const views = [0, 1, 2, 3].map((i) =>
      describeBoardHint(id, level, s, h, (k) => copy[k]?.[i] ?? '')
    );
    for (const { text, cells } of views) {
      assert.doesNotMatch(text, /undefined|NaN|\{\w+\}/);
      assert.ok(text.length > 15 && cells.every(Number.isInteger) && cells.length > 0);
      assert.ok((text.match(/[.!?](?=\s|$)/g) || []).length <= 2, `${id}: ${text}`);
    }
    playHint(id, level, s, h.move);
    assert.equal(completeBoard(id, level, s.board).status, 'possible');
  }
  assert.ok(won(id, level, s), id + ' · os passos da dica são jogáveis até a vitória');
  assert.equal(boardHint(id, level, s).status, 'complete');
}

test('dicas executáveis do primeiro ao último movimento nas 1800 fases da campanha', () => {
  for (const { id } of games) for (const { data } of campaignLevels(id)) walk(id, data);
});

test('dicas executáveis em fases aleatórias sem depender de gabarito da campanha', () => {
  for (const game of games) {
    for (const difficulty of ['easy', 'medium', 'hard'])
      walk(game.id, game.generate(24680, difficulty).level);
    const expert = pickCalibrated(game, 'expert', 24680, (l) => won(game.id, l, newSession(l)));
    assert.ok(expert, game.id);
    walk(game.id, expert.level);
  }
});

test('aponta a marcação errada sem culpar o movimento correto mais recente', () => {
  const l = getLevel('01:1'),
    s = newSession(l);
  const proof = completeBoard('01', l, s.board);
  const right = proof.solution.dots[0];
  const wrong = Array.from({ length: l.w ** 2 }, (_, i) => i).find(
    (i) => !l.g.includes(i) && !proof.solution.dots.includes(i)
  );
  playMove('01', l, s, 'direct', wrong, { mark: 0 });
  playMove('01', l, s, 'direct', right, { mark: 0 });
  const before = structuredClone(s);
  const h = boardHint('01', l, s);
  assert.equal(h.status, 'wrong');
  assert.equal(h.move.cell, wrong);
  assert.deepEqual(s, before);
  undo(s);
  undo(s);
  assert.equal(boardHint('01', l, s).move.cell, right);
});

test('corrige a orientação errada de uma barra já colocada', () => {
  const l = getLevel('07:1'),
    s = newSession(l),
    next = boardHint('07', l, s);
  const { cell, value } = next.move;
  // Use uma casa cuja orientação oposta é realmente impossível neste tabuleiro.
  playMove('07', l, s, 'direct', cell, { mark: 1 - value });
  const h = boardHint('07', l, s);
  assert.equal(h.status, 'wrong');
  assert.equal(h.move.cell, cell);
  assert.equal(h.replacement, value);
  const copyPt = (k) => copy[k]?.[1] ?? '';
  assert.match(describeBoardHint('07', l, s, h, copyPt).text, /troque por: (Horizontal|Vertical)/);
});

test('considera uma ponta selecionada, alternativas válidas e restrições do Inflow', () => {
  const pair = getLevel('24:1'),
    p = newSession(pair),
    move = boardHint('24', pair, p).move;
  playMove('24', pair, p, 'cell', move.value);
  const selected = boardHint('24', pair, p);
  assert.equal(selected.move.value, move.value);
  assert.match(
    describeBoardHint('24', pair, p, selected, (k) => copy[k]?.[1] ?? '').text,
    /Complete a ligação/
  );

  const l = {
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
  for (const other of [1, 2]) {
    const s = newSession(l);
    s.tool = 'link';
    playMove('06', l, s, 'cell', 3);
    playMove('06', l, s, 'cell', other);
    const h = boardHint('06', l, s);
    assert.equal(h.status, 'next');
    assert.notEqual(h.move.cell, 3);
    assert.equal(h.move.value, 0);
  }
  const s = newSession(l);
  s.undo = [{ ...s.board, links: [-1, -1, 0, 1] }];
  s.board.links = [-1, 3, 0, 1];
  const h = boardHint('06', l, s);
  assert.equal(h.status, 'wrong');
  assert.equal(h.move.cell, 1);
  assert.equal(h.replacement, 0);
});

test('num trajeto aponta o primeiro passo que realmente eliminou todas as continuações', () => {
  const id = '23';
  const l = { w: 3, points: [0, 1, 3, 4], start: 0, c: [1, 1, 1] };
  const s = newSession(l);
  s.board.dots = [1, 4, 3, 7];
  const h = boardHint(id, l, s);
  assert.equal(h.status, 'wrong');
  assert.equal(h.step, 4);
  assert.equal(h.move.cell, 7);
});

test('as peças das dicas usam o desenho do jogo e têm nome nos quatro idiomas', () => {
  for (const [id, value, name, match] of [
    ['29', 0, 'dot', /symbol dot/],
    ['29', 1, 'triangle', /symbol triangle/],
    ['08', 2, 'square', /symbol square/],
    ['30', 1, 'cross', /exclusion-mark/],
    ['07', 1, 'vertical', /cover-stroke vertical/],
    ['21', 1, 'horizontal', /━/],
    ['25', 0, 'downward', /diagonal descending/]
  ]) {
    const l = getLevel(id + ':1'),
      s = newSession(l);
    for (let language = 0; language < 4; language++) {
      const t = (k) => copy[k]?.[language] ?? '';
      const { text, cells, illustration } = describeBoardHint(
        id,
        l,
        s,
        { status: 'next', first: true, move: { kind: 'shapes', cell: 0, value } },
        t
      );
      assert.equal(illustration.name, name);
      assert.equal(illustration.label, t(name));
      assert.equal(text, illustration.before + illustration.label + illustration.after);
      assert.deepEqual(cells, [0]);
      assert.match(renderHintPiece(name, id), match);
    }
  }
  const l = getLevel('06:1'),
    s = newSession(l),
    h = boardHint('06', l, s);
  const { illustration } = describeBoardHint('06', l, s, h, (k) => copy[k]?.[0] ?? '');
  assert.match(renderHintPiece(illustration.name, '06'), /[←↑→↓]/);
});

test('prefere uma dedução curta ligada à cota que o jogador já preencheu', () => {
  const level = { w: 7, h: 3, givens: {}, quotas: [1, 1, 2, 1, 2, 1, 1] };
  const s = newSession(level);
  s.board.shapes = { 0: 0 };
  const h = boardHint('30', level, s);
  assert.equal(h.first, false);
  assert.deepEqual(h.move, { kind: 'shapes', cell: 7, value: 1 });
  assert.deepEqual(h.evidence, { key: 'backbeat-column', col: 1, n: 1 });
  const view = describeBoardHint('30', level, s, h, (k) => copy[k]?.[1] ?? '');
  assert.match(view.text, /coluna 1 já tem o total de batidas \(1\)/);
  assert.equal(view.illustration.name, 'cross');
  assert.deepEqual(view.cells, [7]);
});

test('uma alternativa válida não é anunciada como jogada obrigatória', () => {
  const level = {
    w: 3,
    h: 3,
    root: 0,
    channels: [
      [0, 1],
      [0, 3],
      [1, 2],
      [1, 4],
      [2, 5],
      [3, 4],
      [3, 6],
      [4, 5],
      [4, 7],
      [5, 8],
      [6, 7],
      [7, 8]
    ],
    clues: {}
  };
  const s = newSession(level);
  const h = boardHint('06', level, s);
  assert.equal(h.status, 'next');
  assert.notEqual(h.unique, true);
  assert.match(
    describeBoardHint('06', level, s, h, (k) => copy[k]?.[1] ?? '').text,
    /opção verificada, não necessariamente a única/i
  );
});

// As regras suplementares cobrem os 16 jogos e mantêm as quatro traduções.
test('como jogar inclui permissões, proibições e conclusão em quatro idiomas', async () => {
  const { tutorialCases } = await import('../src/app/tutorial-detail.mjs');
  for (const { id } of games) {
    assert.equal(tutorialCases[id].length, 4);
    for (const copy of tutorialCases[id]) assert.ok(copy.length > 100);
  }
});
test('dica comprovada identifica explicitamente erro sem apagar jogadas', () => {
  const l = getLevel('01:1'),
    s = newSession(l),
    proof = completeBoard('01', l, s.board);
  const wrong = Array.from({ length: l.w ** 2 }, (_, i) => i).find(
    (i) => !l.g.includes(i) && !proof.solution.dots.includes(i)
  );
  playMove('01', l, s, 'direct', wrong, { mark: 0 });
  const h = boardHint('01', l, s),
    view = describeBoardHint('01', l, s, h, (k) => copy[k]?.[1] ?? '');
  assert.equal(view.wrong, true);
  assert.ok(view.cells.includes(wrong));
  assert.match(view.text, /Retire a marca em L\d+, C\d+.*impede a conclusão/);
  assert.match(view.accessibleText, /Linha \d+, Coluna \d+/);
  assert.deepEqual(h.conflictMoves, [h.move]);
});

// O cartão não repete o manual: uma ação acompanhada de uma causa curta.
test('dicas breves mantêm a ação e a prova nos 16 jogos e nos quatro idiomas', () => {
  for (const { id } of games) {
    for (const { data } of [campaignLevels(id)[0], campaignLevels(id).at(-1)]) {
      const s = newSession(data),
        hint = boardHint(id, data, s);
      assert.equal(hint.status, 'next');
      for (let language = 0; language < 4; language++) {
        const t = (k) => copy[k]?.[language] ?? '';
        const { text, cells, illustration } = describeBoardHint(id, data, s, hint, t);
        assert.equal((text.match(/[.!?](?=\s|$)/g) || []).length, 2, `${id}: ${text}`);
        assert.ok(text.split(/\s+/).length <= 38, `${id}: ${text}`);
        assert.doesNotMatch(text, /undefined|NaN|\{\w+\}/);
        assert.ok(cells.length > 0);
        if (illustration)
          assert.equal(text, illustration.before + illustration.label + illustration.after);
      }
    }
  }
});

test('conjunto incompatível não culpa marca isolada e não repete a regra geral', () => {
  const id = '28',
    level = getLevel(id + ':1'),
    s = newSession(level);
  const group = level.z.map((z, i) => (z === level.z[0] ? i : null)).filter((i) => i !== null);
  const marks = [
    { kind: 'dots', cell: group[0] },
    { kind: 'dots', cell: group[1] ?? group[0] + 1 }
  ];
  const hint = {
    status: 'conflict',
    move: marks[0],
    conflictMoves: marks,
    diagnosis: { key: 'tandem-region', cells: marks.map((x) => x.cell) }
  };
  for (let language = 0; language < 4; language++) {
    const t = (k) => copy[k]?.[language] ?? '';
    const { text, cells, wrong } = describeBoardHint(id, level, s, hint, t);
    assert.ok(wrong && marks.every((m) => cells.includes(m.cell)));
    assert.equal((text.match(/[.!?](?=\s|$)/g) || []).length, 2);
    assert.ok(text.length < 190 && !text.includes(t('rule-28')));
    assert.ok(text.includes(t('bh-review-together')));
  }
});

test('Crownwake encerra as dicas assim que as coroas satisfazem todas as pistas', () => {
  const level = getLevel('31:1'),
    s = newSession(level);
  const solution = completeBoard('31', level, s.board).solution.shapes;
  for (const [cell, value] of Object.entries(solution))
    if (value === 1) s.board.shapes[cell] = value;
  assert.equal(won('31', level, s), true);
  assert.equal(boardHint('31', level, s).status, 'complete');
  assert.ok(Object.keys(s.board.shapes).length < level.size);
});
