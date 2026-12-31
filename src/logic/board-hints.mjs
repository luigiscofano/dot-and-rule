import { crownwakeHint, crownwakeWon } from './crownwake.mjs';
import { silkMillDeduction, silkMillVictory } from './silkmill.mjs';
import { completeBoard, orderedGame, pairGame } from './completion.mjs';

import { hintEvidence } from './hint-evidence.mjs';
import { planHintRecovery } from './hint-recovery.mjs';

const marks = (board) => [
  ...board.dots.map((cell) => ({ kind: 'dots', cell })),
  ...Object.entries(board.shapes).map(([cell, value]) => ({ kind: 'shapes', cell: +cell, value })),
  ...board.links.flatMap((value, cell) => (value < 0 ? [] : [{ kind: 'links', cell, value }]))
];
const isOn = (board, { kind, cell, value }) =>
  kind === 'dots' ? board.dots.includes(cell) : board[kind][cell] === value;
function without(board, { kind, cell }) {
  if (kind === 'dots') return { ...board, dots: board.dots.filter((i) => i !== cell) };
  if (kind === 'links')
    return { ...board, links: board.links.map((v, i) => (i === cell ? -1 : v)) };
  const shapes = { ...board.shapes };
  delete shapes[cell];
  return { ...board, shapes };
}

function nextMove(id, level, s, solution, evidence) {
  const { board, selected } = s;
  if (solution.dots) {
    const open = solution.dots
      .filter((i) => !board.dots.includes(i))
      .map((cell) => ({ kind: 'dots', cell }));
    if (orderedGame(id)) return open[0] ?? null;
    const unmarked = open.filter(({ cell }) => !board.notes.includes(cell));
    return unmarked.find(evidence) ?? open.find(evidence) ?? unmarked[0] ?? open[0] ?? null;
  }
  if (solution.links) {
    const open = solution.links.flatMap((value, cell) =>
      value >= 0 && board.links[cell] !== value ? [{ kind: 'links', cell, value }] : []
    );
    // Comece com o canal mais claro ou uma seta que já se liga à rota existente.
    return (
      open.find(evidence) ??
      open.find(({ value }) => value === level.root || board.links[value] >= 0) ??
      open[0] ??
      null
    );
  }
  const open = Object.entries(solution.shapes).flatMap(([key, value]) => {
    const cell = +key;
    return board.shapes[cell] === value ? [] : [{ kind: 'shapes', cell, value }];
  });
  if (pairGame(id) && selected !== null)
    return (
      open.find(({ cell, value }) => cell === selected || value === selected) ?? open[0] ?? null
    );
  // Vértices de zero ou totalmente preenchidos são deduções visíveis de
  // um único passo; o movimento continua vindo da solução compatível atual.
  if (id === '25') {
    const direct = open.find((move) => ['slant-zero', 'slant-full'].includes(evidence(move)?.key));
    if (direct) return direct;
  }
  return (
    open.find((move) => evidence(move)?.key === 'backbeat-column') ??
    open.find(evidence) ??
    open[0] ??
    null
  );
}

function impossibleStep(board, prove) {
  // Em caminhos, só um prefixo pode ser desfeito sem trocar a ordem das jogadas.
  // A impossibilidade é monotônica conforme acrescentamos passos.
  let lo = 0,
    hi = board.dots.length;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    const status = prove({ ...board, dots: board.dots.slice(0, mid) }).status;
    if (status === 'possible') lo = mid;
    else if (status === 'impossible') hi = mid;
    else
      return { status: 'blocked-path', step: lo + 1, move: { kind: 'dots', cell: board.dots[lo] } };
  }
  return { status: 'wrong', step: hi, move: { kind: 'dots', cell: board.dots[hi - 1] } };
}

function directConflict(id, l, board) {
  const all = [...new Set([...(Array.isArray(l.g) ? l.g : []), ...board.dots])];
  const adjacent = (a, b) =>
    Math.abs(Math.floor(a / l.w) - Math.floor(b / l.w)) + Math.abs((a % l.w) - (b % l.w)) === 1;
  if (id === '28') {
    for (const a of all) {
      const group = all.filter((b) => l.z[b] === l.z[a]);
      if (group.length > 2 || (group.length === 2 && !adjacent(...group)))
        return { key: 'tandem-region', cells: group };
      const b = all.find((b) => l.z[b] !== l.z[a] && adjacent(a, b));
      if (b !== undefined) return { key: 'tandem-border', cells: [a, b] };
    }
  }
  if (id === '03')
    for (const [key, n] of Object.entries(l.c)) {
      const a = +key,
        b = board.dots.find(
          (b) =>
            Math.abs(Math.floor(a / l.w) - Math.floor(b / l.w)) + Math.abs((a % l.w) - (b % l.w)) <
            n
        );
      if (b !== undefined) return { key: 'ripple-close', cells: [a, b] };
    }
  if (id === '06')
    for (const start of board.links.keys()) {
      let i = start;
      const history = [];
      while (i >= 0 && i !== l.root && board.links[i] >= 0) {
        if (history.includes(i))
          return { key: 'inflow-cycle', cells: history.slice(history.indexOf(i)) };
        history.push(i);
        i = board.links[i];
      }
    }
  return null;
}
function conflictHint(id, l, s, prove) {
  const { board } = s;
  const diagnosis = directConflict(id, l, board);
  if (orderedGame(id) && board.dots.length) return impossibleStep(board, prove);
  const active = marks(board);
  const latest = s.undo?.at(-1);
  active.reverse();
  // Dê preferência à última ação se ela ainda estiver no tabuleiro.
  if (latest) active.sort((a, b) => Number(isOn(latest, a)) - Number(isOn(latest, b)));
  // Se remover uma só marca restaura uma solução, a dica pode ser direta.
  for (const move of active.slice(0, 16)) {
    const proof = prove(without(board, move));
    if (proof.status === 'possible') {
      const replacement = proof.solution[move.kind]?.[move.cell];
      return {
        status: 'wrong',
        move,
        diagnosis,
        conflictMoves: [move],
        replacement:
          move.kind !== 'dots' &&
          !pairGame(id) &&
          replacement !== undefined &&
          replacement !== move.value
            ? replacement
            : undefined
      };
    }
  }
  // Com vários erros, localize uma combinação comprovadamente incompatível.
  // Não atribua o erro a uma marca só porque o solver excedeu seu orçamento.
  let subset = board;
  for (const move of active.slice().reverse().slice(0, 32)) {
    const smaller = without(subset, move);
    if (active.filter((m) => isOn(smaller, m)).length && prove(smaller).status === 'impossible')
      subset = smaller;
  }
  const conflictMoves = active.filter((m) => isOn(subset, m));
  const move = conflictMoves[0];
  // Todas as marcas do subconjunto foram verificadas em conjunto pelo solucionador.
  return move ? { status: 'conflict', move, conflictMoves, diagnosis } : { status: 'unknown' };
}

export function boardHint(id, level, s, { recover = false } = {}) {
  const { board } = s;
  // Crownwake aceita vencer sem marcar todos os assentos vazios com ×.
  if (
    (id === '31' && crownwakeWon(level, board)) ||
    (id === '32' && silkMillVictory(level, board.shapes))
  )
    return { status: 'complete' };
  const prove = (b) => completeBoard(id, level, b, { budget: 60000 });
  let proof = completeBoard(id, level, board, { budget: 60000, compare: true });
  if (proof.status === 'unknown') proof = completeBoard(id, level, board, { budget: 240000 });
  if (proof.status === 'impossible')
    return (recover && planHintRecovery(id, level, s, prove)) || conflictHint(id, level, s, prove);
  if (proof.status === 'unknown') {
    const latest = s.undo?.at(-1);
    const move = latest ? marks(board).find((m) => !isOn(latest, m)) : null;
    return { status: 'unknown', move };
  }
  if (id === '31') {
    const clue = crownwakeHint(level, board);
    if (clue?.kind === 'deduction')
      return {
        status: 'next',
        move: { kind: 'shapes', cell: clue.seat, value: clue.value },
        evidence: {
          key:
            clue.reason === 'crown-count'
              ? 'crown-count'
              : clue.reason === 'clue-contradiction'
                ? 'crown-contradiction'
                : 'crown-clue'
        },
        unique: true,
        first: marks(board).length === 0
      };
  }
  if (id === '32') {
    const clue = silkMillDeduction(level, board.shapes);
    if (Number.isInteger(clue?.cell) && clue?.tile)
      return {
        status: 'next',
        move: { kind: 'shapes', cell: clue.cell, value: clue.tile },
        evidence: { key: clue.code },
        unique: true,
        first: marks(board).length === 0
      };
  }
  const evidence = ['31', '32'].includes(id) ? () => null : hintEvidence(id, level, board);
  const move = nextMove(id, level, s, proof.solution, evidence);
  return move
    ? {
        status: 'next',
        move,
        first: marks(board).length === 0,
        unique: proof.unique,
        evidence: evidence(move)
      }
    : { status: 'complete' };
}
