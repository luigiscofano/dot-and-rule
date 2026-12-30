// Modelo e operações compartilhadas pelo motor.
import { range } from './generate.mjs';
import { search } from './search.mjs';

export const patternIds = ['19', '21', '26'];
export const keyOf = (x, y, width) => y * width + x;
export const changes = (row) => row.slice(1).filter((count, index) => count !== row[index]).length;
export const singletonSum = (values) =>
  values
    .filter((x) => values.indexOf(x) === values.lastIndexOf(x))
    .reduce((first, second) => first + second, 0);
export const lineCells = (width) =>
  range(2 * width).map((t) =>
    range(width).map((index) =>
      t < width ? keyOf(index, t, width) : keyOf(t - width, index, width)
    )
  );
export const digits = (width) => range(width).map((index) => index + 1);
const permutations = (xs) =>
  xs.length
    ? xs.flatMap((x, index) =>
        permutations(xs.filter((_, otherIndex) => index !== otherIndex)).map((t) => [x, ...t])
      )
    : [[]];
const tupletCache = new Map();
const waveCasesCache = new Map();

function relations(id, level) {
  const { w: width, c } = level;
  if (id === '21') {
    // As tabelas são imutáveis durante a resolução e independem das
    // marcações. Reaproveitá-las evita reconstruir 2^w linhas a cada dica.
    if (!waveCasesCache.has(width)) {
      const casesByClue = Array.from({ length: width }, () => []);
      for (const mask of range(2 ** width)) {
        const row = range(width).map((index) => (mask >> index) & 1);
        casesByClue[changes(row)].push(row);
      }
      waveCasesCache.set(width, casesByClue);
    }
    const casesByClue = waveCasesCache.get(width);
    return lineCells(width).map((cells, index) => [cells, casesByClue[c[index]] ?? [], 'line']);
  }
  if (!tupletCache.has(width)) {
    const parts = digits(width),
      blocks = new Map();
    for (const first of parts)
      for (const second of parts)
        for (const c of parts)
          for (const d of parts) {
            if (first === second || first === c || d === second || d === c) continue;
            const tuple = [first, second, c, d],
              total = singletonSum(tuple);
            if (!blocks.has(total)) blocks.set(total, []);
            blocks.get(total).push(tuple);
          }
    tupletCache.set(width, { lanes: permutations(parts), blocks });
  }
  const { lanes, blocks } = tupletCache.get(width);
  return [
    ...lineCells(width).map((cells) => [cells, lanes, 'line']),
    ...c.map(([y, x, count]) => [
      [
        keyOf(x, y, width),
        keyOf(x + 1, y, width),
        keyOf(x, y + 1, width),
        keyOf(x + 1, y + 1, width)
      ],
      blocks.get(count) ?? [],
      'block'
    ])
  ];
}

function gridDomains(id, level, marks) {
  const allowed = id === '19' ? digits(level.w) : [0, 1];
  return range(level.w * level.w).map((index) => {
    if (
      Object.hasOwn(marks, index) &&
      Object.hasOwn(level.givens, index) &&
      marks[index] !== level.givens[index]
    )
      return [];
    const value = level.givens[index] ?? marks[index];
    return value === undefined ? allowed : allowed.includes(value) ? [value] : [];
  });
}

const supported = (cells, tuples, domains) =>
  tuples.filter((xs) => cells.every((cell, index) => domains[cell].includes(xs[index])));

// Mantém só valores apoiados por pelo menos uma configuração de cada pista.
export function solveGrid(id, level, marks = {}, opts = {}) {
  const rules = relations(id, level);
  return search(
    gridDomains(id, level, marks),
    (ds) => {
      if (ds.some((d) => !d.length)) return false;
      let changed;
      do {
        changed = false;
        for (const [cells, tuples] of rules) {
          const possible = supported(cells, tuples, ds);
          if (!possible.length) return false;
          for (let index = 0; index < cells.length; index++) {
            const cell = cells[index],
              keep = ds[cell].filter((x) => possible.some((xs) => xs[index] === x));
            if (keep.length < ds[cell].length) {
              ds[cell] = keep;
              changed = true;
            }
          }
        }
      } while (changed);
      return true;
    },
    opts
  );
}

export function trackCells(width, direction) {
  if (!Number.isInteger(direction) || direction < 0 || direction >= 3 * width) return [];
  if (direction < width) return range(width).map((y) => keyOf(direction, y, width));
  if (direction < 2 * width) return range(width).map((x) => keyOf(x, direction - width, width));
  const start = direction - 2 * width;
  return range(width - start).map((index) => keyOf(start + index, width - 1 - index, width));
}

export function trackDots(level, active) {
  const values = [...level.v];
  for (const index of new Set(active))
    for (const cell of trackCells(level.w, level.g[index])) values[cell] ^= 1;
  return values;
}

export function solveTracks(level, active = []) {
  const paths = level.g.map((direction) => trackCells(level.w, direction));
  const mask = level.g.length,
    base = 2 ** mask;
  const equations = level.v.map(
    (value, index) =>
      paths.reduce((sum, p, otherIndex) => sum + (p.includes(index) ? 2 ** otherIndex : 0), 0) +
      (1 - value) * base
  );
  for (const index of new Set(active)) equations.push(2 ** index + base);
  const pivots = [];
  // Eliminar uma equação de outra equivale a cancelar inversões em comum.
  for (let col = 0; col < mask; col++) {
    const pivot = equations.findIndex((x, index) => index >= pivots.length && x & (1 << col));
    if (pivot < 0) continue;
    const dest = pivots.length;
    [equations[pivot], equations[dest]] = [equations[dest], equations[pivot]];
    for (let index = 0; index < equations.length; index++)
      if (index !== dest && equations[index] & (1 << col)) equations[index] ^= equations[dest];
    pivots.push(col);
  }
  const consistent = !equations.some((count) => count === base);
  return {
    consistent,
    rank: pivots.length,
    count: consistent ? 2 ** (mask - pivots.length) : 0,
    solution: consistent ? pivots.filter((_, index) => Boolean(equations[index] & base)) : null
  };
}

export function patternStatus(id, level, board) {
  if (id === '26') return trackDots(level, board.dots).every(Boolean) ? 'complete' : 'pending';
  const solved = solveGrid(id, level, board.shapes, { limit: 1, budget: 6000 });
  if (!solved.solutions.length) return solved.exhaustive ? 'conflict' : 'pending';
  const filled = range(level.w * level.w).every(
    (index) => Object.hasOwn(level.givens, index) || Object.hasOwn(board.shapes, index)
  );
  return filled ? 'complete' : 'pending';
}

function trackHint(level, active) {
  const values = trackDots(level, active);
  const paths = level.g.map((d) => trackCells(level.w, d));
  const incidence = values.map((_, index) =>
    paths.reduce((sum, path, otherIndex) => sum + (path.includes(index) ? 2 ** otherIndex : 0), 0)
  );
  const single = (mask) => mask !== 0 && (mask & (mask - 1)) === 0;
  if (values.some((value, index) => !value && single(incidence[index]))) return 'pattern-26-single';
  // Células com o mesmo conjunto exceto uma faixa: as demais somem na comparação.
  if (
    incidence.some((first, index) =>
      incidence
        .slice(index + 1)
        .some(
          (second, d) =>
            (first & second) !== 0 &&
            values[index] !== values[index + d + 1] &&
            single(first ^ second)
        )
    )
  )
    return 'pattern-26-cancel-shared';
  if (values.some((value, index) => !value && incidence[index] !== 0)) return 'pattern-26-parity';
  return 'pattern-26-review';
}

function gridHint(id, level, marks) {
  const domains = gridDomains(id, level, marks);
  if (domains.some((d) => !d.length)) return 'pattern-' + id + '-conflict';
  const tables = relations(id, level).map(([cells, tuples, type]) => ({
    cells,
    type,
    possible: supported(cells, tuples, domains)
  }));
  // Uma linha/bloco que isoladamente falha dá a explicação mais imediata.
  for (const { type, possible } of tables)
    if (!possible.length)
      return id === '19' ? 'pattern-19-' + type + '-conflict' : 'pattern-21-conflict';
  const proof = solveGrid(id, level, marks, { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'pattern-' + id + '-conflict';
  const prune = (cells, possible) =>
    cells.some((cell, index) =>
      domains[cell].some((value) => !possible.some((xs) => xs[index] === value))
    );
  if (id === '19') {
    if (tables.some((t) => t.type === 'block' && prune(t.cells, t.possible)))
      return 'pattern-19-compare-totals';
    const lanes = tables.filter((t) => t.type === 'line');
    if (lanes.some((t) => t.cells.filter((index) => domains[index].length > 1).length === 1))
      return 'pattern-19-only-gap';
    if (lanes.some((t) => prune(t.cells, t.possible))) return 'pattern-19-line';
    return 'pattern-19-single';
  }
  for (const [index, { cells, possible }] of tables.entries()) {
    const isOpen = cells.some((otherIndex) => domains[otherIndex].length > 1);
    if (!isOpen) continue;
    const pairs = cells
      .slice(1)
      .map((second, otherIndex) => [domains[cells[otherIndex]], domains[second]]);
    const unknown = pairs.filter((pair) => pair.some((ds) => ds.length > 1)).length;
    const known = pairs.filter(
      ([first, second]) => first.length === 1 && second.length === 1 && first[0] !== second[0]
    ).length;
    if (known === level.c[index]) return 'pattern-21-no-changes-left';
    if (known + unknown === level.c[index]) return 'pattern-21-all-change';
    if (prune(cells, possible)) return 'pattern-21-narrow-line';
  }
  return 'pattern-21-parity';
}

export function patternHint(id, level, board) {
  return id === '26' ? trackHint(level, board.dots) : gridHint(id, level, board.shapes);
}
