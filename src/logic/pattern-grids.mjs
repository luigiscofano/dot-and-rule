import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import { search } from './search.mjs';

export const patternIds = ['19', '21', '26'];
const keyOf = (x, y, w) => y * w + x;
export const changes = (row) => row.slice(1).filter((n, i) => n !== row[i]).length;
export const singletonSum = (values) =>
  values.filter((x) => values.indexOf(x) === values.lastIndexOf(x)).reduce((a, b) => a + b, 0);
const lineCells = (w) =>
  range(2 * w).map((t) => range(w).map((i) => (t < w ? keyOf(i, t, w) : keyOf(t - w, i, w))));
const digits = (w) => range(w).map((i) => i + 1);
const permutations = (xs) =>
  xs.length
    ? xs.flatMap((x, i) => permutations(xs.filter((_, j) => i !== j)).map((t) => [x, ...t]))
    : [[]];
const tupletCache = new Map();
const waveCasesCache = new Map();

function relations(id, l) {
  const { w, c } = l;
  if (id === '21') {
    // As tabelas são imutáveis durante a resolução e independem das
    // marcações. Reaproveitá-las evita reconstruir 2^w linhas a cada dica.
    if (!waveCasesCache.has(w)) {
      const casesByClue = Array.from({ length: w }, () => []);
      for (const mask of range(2 ** w)) {
        const row = range(w).map((i) => (mask >> i) & 1);
        casesByClue[changes(row)].push(row);
      }
      waveCasesCache.set(w, casesByClue);
    }
    const casesByClue = waveCasesCache.get(w);
    return lineCells(w).map((cells, i) => [cells, casesByClue[c[i]] ?? [], 'line']);
  }
  if (!tupletCache.has(w)) {
    const parts = digits(w),
      blocks = new Map();
    for (const a of parts)
      for (const b of parts)
        for (const c of parts)
          for (const d of parts) {
            if (a === b || a === c || d === b || d === c) continue;
            const tuple = [a, b, c, d],
              total = singletonSum(tuple);
            if (!blocks.has(total)) blocks.set(total, []);
            blocks.get(total).push(tuple);
          }
    tupletCache.set(w, { lanes: permutations(parts), blocks });
  }
  const { lanes, blocks } = tupletCache.get(w);
  return [
    ...lineCells(w).map((cells) => [cells, lanes, 'line']),
    ...c.map(([y, x, n]) => [
      [keyOf(x, y, w), keyOf(x + 1, y, w), keyOf(x, y + 1, w), keyOf(x + 1, y + 1, w)],
      blocks.get(n) ?? [],
      'block'
    ])
  ];
}

function gridDomains(id, l, marks) {
  const allowed = id === '19' ? digits(l.w) : [0, 1];
  return range(l.w * l.w).map((i) => {
    if (Object.hasOwn(marks, i) && Object.hasOwn(l.givens, i) && marks[i] !== l.givens[i])
      return [];
    const value = l.givens[i] ?? marks[i];
    return value === undefined ? allowed : allowed.includes(value) ? [value] : [];
  });
}

const supported = (cells, tuples, domains) =>
  tuples.filter((xs) => cells.every((cell, i) => domains[cell].includes(xs[i])));

// Mantém só valores apoiados por pelo menos uma configuração de cada pista.
export function solveGrid(id, l, marks = {}, opts = {}) {
  const rules = relations(id, l);
  return search(
    gridDomains(id, l, marks),
    (ds) => {
      if (ds.some((d) => !d.length)) return false;
      let changed;
      do {
        changed = false;
        for (const [cells, tuples] of rules) {
          const possible = supported(cells, tuples, ds);
          if (!possible.length) return false;
          for (let i = 0; i < cells.length; i++) {
            const cell = cells[i],
              keep = ds[cell].filter((x) => possible.some((xs) => xs[i] === x));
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

export function trackCells(w, direction) {
  if (!Number.isInteger(direction) || direction < 0 || direction >= 3 * w) return [];
  if (direction < w) return range(w).map((y) => keyOf(direction, y, w));
  if (direction < 2 * w) return range(w).map((x) => keyOf(x, direction - w, w));
  const start = direction - 2 * w;
  return range(w - start).map((i) => keyOf(start + i, w - 1 - i, w));
}

export function trackDots(l, active) {
  const values = [...l.v];
  for (const i of new Set(active)) for (const cell of trackCells(l.w, l.g[i])) values[cell] ^= 1;
  return values;
}

export function solveTracks(l, active = []) {
  const paths = l.g.map((direction) => trackCells(l.w, direction));
  const mask = l.g.length,
    base = 2 ** mask;
  const equations = l.v.map(
    (v, i) => paths.reduce((sum, p, j) => sum + (p.includes(i) ? 2 ** j : 0), 0) + (1 - v) * base
  );
  for (const i of new Set(active)) equations.push(2 ** i + base);
  const pivots = [];
  // Eliminar uma equação de outra equivale a cancelar inversões em comum.
  for (let col = 0; col < mask; col++) {
    const pivot = equations.findIndex((x, i) => i >= pivots.length && x & (1 << col));
    if (pivot < 0) continue;
    const dest = pivots.length;
    [equations[pivot], equations[dest]] = [equations[dest], equations[pivot]];
    for (let i = 0; i < equations.length; i++)
      if (i !== dest && equations[i] & (1 << col)) equations[i] ^= equations[dest];
    pivots.push(col);
  }
  const consistent = !equations.some((n) => n === base);
  return {
    consistent,
    rank: pivots.length,
    count: consistent ? 2 ** (mask - pivots.length) : 0,
    solution: consistent ? pivots.filter((_, i) => Boolean(equations[i] & base)) : null
  };
}

export function patternStatus(id, l, board) {
  if (id === '26') return trackDots(l, board.dots).every(Boolean) ? 'complete' : 'pending';
  const solved = solveGrid(id, l, board.shapes, { limit: 1, budget: 6000 });
  if (!solved.solutions.length) return solved.exhaustive ? 'conflict' : 'pending';
  const filled = range(l.w * l.w).every(
    (i) => Object.hasOwn(l.givens, i) || Object.hasOwn(board.shapes, i)
  );
  return filled ? 'complete' : 'pending';
}

function trackHint(l, active) {
  const values = trackDots(l, active);
  const paths = l.g.map((d) => trackCells(l.w, d));
  const incidence = values.map((_, i) =>
    paths.reduce((sum, path, j) => sum + (path.includes(i) ? 2 ** j : 0), 0)
  );
  const single = (mask) => mask !== 0 && (mask & (mask - 1)) === 0;
  if (values.some((v, i) => !v && single(incidence[i]))) return 'pattern-26-single';
  // Células com o mesmo conjunto exceto uma faixa: as demais somem na comparação.
  if (
    incidence.some((a, i) =>
      incidence
        .slice(i + 1)
        .some((b, d) => (a & b) !== 0 && values[i] !== values[i + d + 1] && single(a ^ b))
    )
  )
    return 'pattern-26-cancel-shared';
  if (values.some((v, i) => !v && incidence[i] !== 0)) return 'pattern-26-parity';
  return 'pattern-26-review';
}

function gridHint(id, l, marks) {
  const domains = gridDomains(id, l, marks);
  if (domains.some((d) => !d.length)) return 'pattern-' + id + '-conflict';
  const tables = relations(id, l).map(([cells, tuples, type]) => ({
    cells,
    type,
    possible: supported(cells, tuples, domains)
  }));
  // Uma linha/bloco que isoladamente falha dá a explicação mais imediata.
  for (const { type, possible } of tables)
    if (!possible.length)
      return id === '19' ? 'pattern-19-' + type + '-conflict' : 'pattern-21-conflict';
  const proof = solveGrid(id, l, marks, { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'pattern-' + id + '-conflict';
  const prune = (cells, possible) =>
    cells.some((cell, i) => domains[cell].some((v) => !possible.some((xs) => xs[i] === v)));
  if (id === '19') {
    if (tables.some((t) => t.type === 'block' && prune(t.cells, t.possible)))
      return 'pattern-19-compare-totals';
    const lanes = tables.filter((t) => t.type === 'line');
    if (lanes.some((t) => t.cells.filter((i) => domains[i].length > 1).length === 1))
      return 'pattern-19-only-gap';
    if (lanes.some((t) => prune(t.cells, t.possible))) return 'pattern-19-line';
    return 'pattern-19-single';
  }
  for (const [i, { cells, possible }] of tables.entries()) {
    const isOpen = cells.some((j) => domains[j].length > 1);
    if (!isOpen) continue;
    const pairs = cells.slice(1).map((b, j) => [domains[cells[j]], domains[b]]);
    const unknown = pairs.filter((pair) => pair.some((ds) => ds.length > 1)).length;
    const known = pairs.filter(
      ([a, b]) => a.length === 1 && b.length === 1 && a[0] !== b[0]
    ).length;
    if (known === l.c[i]) return 'pattern-21-no-changes-left';
    if (known + unknown === l.c[i]) return 'pattern-21-all-change';
    if (prune(cells, possible)) return 'pattern-21-narrow-line';
  }
  return 'pattern-21-parity';
}

export function patternHint(id, l, board) {
  return id === '26' ? trackHint(l, board.dots) : gridHint(id, l, board.shapes);
}

function makeGrid(id, rank, random, options) {
  const w = options.width ?? (id === '19' ? [3, 4, 5] : [3, 5, 7])[rank];
  let values, c;
  if (id === '19') {
    const rows = shuffle(range(w), random),
      cols = shuffle(range(w), random),
      numbers = shuffle(digits(w), random);
    values = rows.flatMap((y) => cols.map((x) => numbers[(y + x) % w]));
    const windows = range(w - 1).flatMap((y) => range(w - 1).map((x) => [y, x]));
    c = shuffle(windows, random)
      .slice(0, options.clues ?? [2, 5, 10][rank])
      .map(([y, x]) => {
        const a = keyOf(x, y, w);
        return [y, x, singletonSum([a, a + 1, a + w, a + w + 1].map((i) => values[i]))];
      });
  } else {
    values = range(w * w).map(() => random(2));
    c = lineCells(w).map((line) => changes(line.map((i) => values[i])));
  }
  const givens = Object.fromEntries(values.map((x, i) => [i, x])),
    l = { w, c, givens };
  let removed = 0;
  const required = options.open ?? (id === '19' ? [4, 8, 15] : [4, 12, 23])[rank];
  for (const i of shuffle(range(w * w), random)) {
    delete givens[i];
    const r = solveGrid(id, l, {}, { budget: 18000 });
    if (!r.exhaustive || r.solutions.length !== 1) givens[i] = values[i];
    else if (++removed === required) break;
  }
  const final = solveGrid(id, l);
  return removed < required
    ? null
    : {
        level: l,
        assessment: {
          unique: true,
          open: removed,
          nodes: final.nodes,
          deductions: final.deductions
        }
      };
}

function makeTracks(rank, random, options) {
  const w = options.width ?? [3, 5, 7][rank],
    desired = options.tracks ?? [4, 8, 13][rank],
    g = [];
  const v = Array(w * w).fill(1);
  for (const d of shuffle(range(3 * w), random)) {
    const candidate = [...g, d];
    if (solveTracks({ w, g: candidate, v }).rank === candidate.length) g.push(d);
    if (g.length === desired) break;
  }
  if (g.length !== desired) return null;
  g.sort((a, b) => a - b);
  const active = shuffle(range(g.length), random).slice(0, Math.max(2, 1 + random(g.length)));
  const level = { w, g, v: trackDots({ w, g, v }, active) };
  return { level, assessment: { unique: true, switches: g.length, rank: solveTracks(level).rank } };
}

export function generatePattern(id, seed, difficulty, options = {}) {
  if (!patternIds.includes(id)) throw new RangeError('Unknown pattern');
  const rank = difficultyIndex(difficulty),
    random = seeded(seed);
  for (let trial = 0; trial < 30; trial++) {
    const result =
      id === '26' ? makeTracks(rank, random, options) : makeGrid(id, rank, random, options);
    if (result) return result;
  }
  throw new Error('No validated board for this seed');
}
