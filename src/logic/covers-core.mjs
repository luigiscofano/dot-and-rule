// Modelo e operações compartilhadas pelo motor.
import { range } from './generate.mjs';
import { orthogonal } from './search.mjs';

export const coverIds = ['07', '13', '22'];
export const area = (level) => level.w * (level.h ?? level.w);
export const underpassTerms = (level, index) =>
  [index - 1, index + 1, index - level.w, index + level.w]
    .filter(
      (otherIndex) =>
        otherIndex >= 0 &&
        otherIndex < area(level) &&
        orthogonal(index, otherIndex, level.w) &&
        !Object.hasOwn(level.c, otherIndex)
    )
    .map((otherIndex) => [otherIndex, +(Math.abs(otherIndex - index) === level.w)]);
export const underpassClue = (level, shapes, index) => {
  const terms = underpassTerms(level, index);
  return {
    count: terms.filter(([otherIndex, value]) => shapes[otherIndex] === value).length,
    open: terms.filter(([otherIndex]) => shapes[otherIndex] === undefined).length
  };
};
const blank = (level) => range(area(level)).filter((index) => !Object.hasOwn(level.c, index));

function solveUnderpass(level, placed, limit) {
  const cells = blank(level),
    equations = Object.entries(level.c).map(([index, count]) => [
      underpassTerms(level, +index),
      count
    ]);
  if (
    Object.entries(placed).some(
      ([otherIndex, value]) => !cells.includes(+otherIndex) || ![0, 1].includes(value)
    )
  )
    return [];
  const result = [];
  function search(input) {
    if (result.length >= limit) return;
    let changed = true;
    const value = { ...input };
    while (changed) {
      changed = false;
      for (const [terms, count] of equations) {
        const open = terms.filter(([otherIndex]) => value[otherIndex] === undefined);
        const missing = count - terms.filter(([otherIndex, v]) => value[otherIndex] === v).length;
        if (missing < 0 || missing > open.length) return;
        if (open.length && (missing === 0 || missing === open.length)) {
          for (const [otherIndex, v] of open) value[otherIndex] = missing ? v : 1 - v;
          changed = true;
        }
      }
    }
    const otherIndex = cells.find((index) => value[index] === undefined);
    if (otherIndex === undefined) {
      result.push(value);
      return;
    }
    for (const v of [0, 1]) search({ ...value, [otherIndex]: v });
  }
  search(placed);
  return result;
}

export const rect = (width, first, second) => {
  const x = Math.min(first % width, second % width),
    y = Math.min(Math.floor(first / width), Math.floor(second / width));
  return {
    x,
    y,
    w: Math.abs((first % width) - (second % width)) + 1,
    h: Math.abs(Math.floor(first / width) - Math.floor(second / width)) + 1
  };
};
const boxCells = (width, second) =>
  range(second.h).flatMap((y) => range(second.w).map((x) => (second.y + y) * width + second.x + x));
export const seamCells = (width, y, x) => [
  y * width + x,
  y * width + x + 1,
  (y + 1) * width + x,
  (y + 1) * width + x + 1
];
export const seamCount = (width, pairs, y, x) => {
  const cells = seamCells(width, y, x);
  return pairs.filter(([first, second]) => cells.includes(first) && cells.includes(second)).length;
};
export function pieces(id, level) {
  if (id === '13') {
    return range(area(level)).flatMap((first) =>
      [first + 1, first + level.w]
        .filter((second) => second < area(level) && orthogonal(first, second, level.w))
        .map((second) => ({ a: first, b: second, cells: [first, second] }))
    );
  }
  const marks = new Set([...level.solid, ...level.hollow]);
  return level.solid.flatMap((first) =>
    level.hollow.flatMap((second) => {
      const cells = boxCells(level.w, rect(level.w, first, second));
      return cells.filter((index) => marks.has(index)).length === 2
        ? [{ a: first, b: second, cells }]
        : [];
    })
  );
}
function solveCover(id, level, placed, limit) {
  const all = pieces(id, level),
    active = Array(area(level)).fill(false),
    result = [];
  const byCell = active.map((_, index) => all.filter((p) => p.cells.includes(index)));
  const fit = (p) => p.cells.every((index) => !active[index]);
  const add = (p, occupied) =>
    p.cells.forEach((index) => {
      active[index] = occupied;
    });
  const initial = [];
  for (const [first, second] of Object.entries(placed)) {
    const p = all.find((p) => p.a === +first && p.b === second);
    if (!p || !fit(p)) return [];
    add(p, true);
    initial.push(p);
  }
  const blocks =
    id === '13' ? level.c.map(([y, x, count]) => [seamCells(level.w, y, x), count]) : [];
  function search(chosen) {
    if (result.length >= limit) return;
    // Só contam pares completos; casas não ocupadas dão um limite superior seguro.
    for (const [cells, n] of blocks) {
      const count = chosen.filter((p) => cells.includes(p.a) && cells.includes(p.b)).length;
      if (count > n || count + Math.floor(cells.filter((index) => !active[index]).length / 2) < n)
        return;
    }
    let options;
    for (const index of range(active.length)) {
      if (active[index]) continue;
      const available = byCell[index].filter(fit);
      if (!available.length) return;
      if (!options || options.length > available.length) options = available;
    }
    if (!options) {
      result.push(Object.fromEntries(chosen.map(({ a: first, b: second }) => [first, second])));
      return;
    }
    for (const p of options) {
      add(p, true);
      chosen.push(p);
      search(chosen);
      chosen.pop();
      add(p, false);
      if (result.length >= limit) return;
    }
  }
  search(initial);
  return result;
}

export function solveCovers(id, level, { placed = {}, limit = 2 } = {}) {
  return id === '07' ? solveUnderpass(level, placed, limit) : solveCover(id, level, placed, limit);
}
export function coversWon(id, level, shapes) {
  if (id === '07')
    return (
      Object.keys(shapes).length === blank(level).length &&
      solveUnderpass(level, shapes, 1).length === 1
    );
  const covered = Object.entries(shapes).reduce((count, [first, second]) => {
    if (id === '13') return count + 2;
    const bounds = rect(level.w, +first, second);
    return count + bounds.w * bounds.h;
  }, 0);
  return covered === area(level) && solveCover(id, level, shapes, 1).length === 1;
}
export function coversHint(id, level, shapes) {
  if (!solveCovers(id, level, { placed: shapes, limit: 1 }).length) return 'cover-conflict';
  if (id === '07') {
    const open = Object.keys(level.c).map((index) => [
      level.c[index],
      underpassClue(level, shapes, +index)
    ]);
    if (open.some(([target, { count, open }]) => open && target === count)) return 'underpass-full';
    if (open.some(([target, { count, open }]) => open && target === count + open))
      return 'underpass-all';
    return 'underpass-share';
  }
  if (id === '13')
    return level.c.some(([, , count]) => count === 0 || count === 2) ? 'seams-edge' : 'seams-count';
  return 'perforate-edge';
}
export function chooseCoverPair(id, level, selected, index, shapes, { free = false } = {}) {
  const first =
    id === '22' ? (level.solid.includes(selected) ? selected : index) : Math.min(selected, index);
  const second = first === selected ? index : selected;
  const piece = pieces(id, level).find((p) => p.a === first && p.b === second);
  if (!piece) return { error: id === '13' ? 'seams-neighbor' : 'perforate-rect' };
  if (
    Object.entries(shapes).some(([otherIndex, k]) =>
      piece.cells.some((cell) =>
        id === '13'
          ? cell === +otherIndex || cell === k
          : boxCells(level.w, rect(level.w, +otherIndex, k)).includes(cell)
      )
    )
  )
    return { error: 'cover-overlap' };
  const next = { ...shapes, [first]: second };
  return free || solveCovers(id, level, { placed: next, limit: 1 }).length
    ? { next }
    : { error: 'cover-conflict' };
}

// Arrasto só cria peças entre duas marcas livres de tipos opostos. Uma
// soltura inválida não é um toque: não seleciona nem remove uma peça.
export function perforateDragPair(level, shapes, from, to, { free = false } = {}) {
  const opposite =
    (level.solid.includes(from) && level.hollow.includes(to)) ||
    (level.hollow.includes(from) && level.solid.includes(to));
  if (
    !opposite ||
    Object.entries(shapes).some(
      ([first, second]) => [from, to].includes(+first) || [from, to].includes(second)
    )
  )
    return null;
  return chooseCoverPair('22', level, from, to, shapes, { free });
}
