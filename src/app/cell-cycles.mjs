import { chooseCell, chooseShape, setDotMark } from './session.mjs';
import { silkMillTiles } from '../logic/silkmill.mjs';

const binary = [0, 1];
// O X representa uma casa descartada apenas onde se pode deixar a posição sem peça.
const optionalDots = new Set(['01', '02', '03', '04', '09', '12', '15', '16', '17', '27', '28']);
export const usesExclusionMark = (id) => optionalDots.has(id);
const options = {
  '31': [1, 2],
  '32': [1, 2, 3],
  '07': binary,
  '08': [0, 1, 2],
  '19': null,
  '21': binary,
  '25': binary,
  '28': binary,
  '29': binary,
  '30': binary
};
export const usesCellCycle = (id) => usesExclusionMark(id) || Object.hasOwn(options, id);
const values = (id, level) =>
  id === '32'
    ? silkMillTiles(level)
    : usesExclusionMark(id)
      ? binary
      : (options[id] ?? Array.from({ length: level.w }, (_, i) => i + 1));

export function cellMark(id, s, i) {
  if (usesExclusionMark(id))
    return s.board.dots.includes(i) ? 0 : s.board.notes.includes(i) ? 1 : null;
  return s.board.shapes[i] ?? null;
}

export function nextCellMark(id, level, s, i, lastAttempt) {
  const cycle = [null, ...values(id, level)];
  const previous = lastAttempt === undefined ? cellMark(id, s, i) : lastAttempt;
  return cycle[(cycle.indexOf(previous) + 1) % cycle.length];
}

// Reutiliza a seleção nativa para aplicar os mesmos limites e pistas fixas
// do motor original, mas nunca guarda seleção para uma jogada de um toque.
export function setCellMark(id, level, s, i, mark) {
  if (
    !usesCellCycle(id) ||
    !Number.isInteger(i) ||
    i < 0 ||
    i >= level.w * (level.h ?? level.w) ||
    (mark !== null && !values(id, level).includes(mark))
  )
    return null;
  if (usesExclusionMark(id)) return setDotMark(id, level, s, i, mark);
  if (['31', '32'].includes(id)) {
    if (Object.hasOwn(level.givens ?? {}, i)) return null;
    s.selected = i;
    return chooseShape(level, s, mark, id, { free: true });
  }
  const previous = s.selected;
  s.selected = null;
  chooseCell(id, level, s, i, { free: true });
  if (s.selected !== i) {
    s.selected = previous;
    return null;
  }
  return chooseShape(level, s, mark, id, { free: true });
}

// O atalho vale para uma única casa; as teclas visuais não redefinem o ciclo.
export function shortcutMark(id, key) {
  if (key === 'erase') return null;
  if (id === '19') return /^digit-[1-9]\d*$/.test(key) ? Number(key.slice(6)) : undefined;
  if (id === '07') return { horizontal: 0, vertical: 1 }[key];
  return {
    dot: 0,
    cross: 1,
    triangle: 1,
    square: 2,
    downward: 0,
    upward: 1,
    vertical: 0,
    horizontal: 1
  }[key];
}
