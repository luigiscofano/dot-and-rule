import { chooseCell, choosePerforateDrag, chooseShape, redo } from './session.mjs';
import { nextCellMark, setCellMark } from './cell-cycles.mjs';
import { completeBoard } from '../logic/completion.mjs';

export const completionStatus = (id, level, board) => completeBoard(id, level, board).status;

function relaxes(before, after) {
  return (
    after.dots.every((i) => before.dots.includes(i)) &&
    Object.entries(after.shapes).every(([i, v]) => before.shapes[i] === v) &&
    after.links.every((to, i) => to === -1 || before.links[i] === to)
  );
}

// A rejeição não altera seleção, tabuleiro, histórico ou marcas do jogador. A
// próxima pressão cíclica pode experimentar a opção seguinte sem gravar a anterior.
export function playMove(id, level, s, kind, value, { assisted = false, priorCycle, mark } = {}) {
  const opts = { free: true, priorCycle };
  const chosen = kind === 'cycle' ? nextCellMark(id, level, s, value, priorCycle) : mark;
  const attempt = (target) =>
    kind === 'shape'
      ? chooseShape(level, target, value, id, opts)
      : kind === 'perforate-pair'
        ? id === '22'
          ? choosePerforateDrag(level, target, value, mark, opts)
          : null
        : kind === 'cycle' || kind === 'direct'
          ? setCellMark(id, level, target, value, chosen)
          : chooseCell(id, level, target, value, opts);
  // Quando já há quatro emissores, o próximo toque ainda pode marcar o X.
  const limitRejection = (reason) =>
    kind === 'cycle' && reason === 'pulse-four' ? { reason, cycle: chosen } : { reason };
  if (!assisted) return limitRejection(attempt(s));
  const draft = { ...s, undo: [], redo: [] };
  const reason = attempt(draft);
  // A geometria da entrada vem antes da prova de completude.
  if (reason) return limitRejection(reason);
  const next = draft.board;
  if (next !== s.board) {
    if (!relaxes(s.board, next)) {
      const proof = completionStatus(id, level, next);
      if (proof !== 'possible') {
        const cycle =
          kind === 'cycle'
            ? chosen
            : kind === 'direct'
              ? undefined
              : id === '14'
                ? next.shapes[value]
                : id === '10'
                  ? value
                  : id === '06' && !['link', 'erase'].includes(s.tool)
                    ? next.links[value]
                    : undefined;
        return { reason: proof === 'impossible' ? 'assistBlocked' : 'assistUnverified', cycle };
      }
    }
    s.undo.push(s.board);
    s.board = next;
    s.redo = [];
  }
  s.selected = draft.selected;
  return { reason: null };
}

export function redoMove(id, level, s, assisted) {
  const next = s.redo.at(-1);
  if (assisted && next && !relaxes(s.board, next)) {
    const proof = completionStatus(id, level, next);
    if (proof !== 'possible') return proof === 'impossible' ? 'assistBlocked' : 'assistUnverified';
  }
  redo(s);
  return null;
}
