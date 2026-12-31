import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export const placementIds = ['09', '16', '17'];
const lane = (c, half) => (c < half ? half - 1 - c : c - half);
const rowOf = (i, w) => Math.floor(i / w);

export function layoutSize(id, l) {
  return [l.w, id === '16' ? l.w / 2 : l.w];
}
function edgeCompatible(rule, a, b) {
  return rule === undefined || rule === null || Math.abs(a - b) === rule;
}
function marginGap(q, rowColumn, columnRow, w) {
  // A pista e os dois pontos não fazem parte dos intervalos contados.
  return Math.abs((q % w) - rowColumn) + Math.abs(rowOf(q, w) - columnRow) - 2;
}

export function solvePlacement(id, l, dots = [], { limit = 2, budget = 90000 } = {}) {
  const [w, h] = layoutSize(id, l),
    fixed = l.g ?? [],
    positions = [...fixed, ...dots];
  const fold = id === '16',
    margin = id === '17';
  const expected = fold ? 2 * h : h,
    slots = Array(expected).fill(-1),
    taken = new Set();
  const solutions = [];
  let nodes = 0,
    exhausted = false;
  const result = () => ({ solutions, nodes, exhaustive: !exhausted && solutions.length < limit });
  if (new Set(positions).size !== positions.length) return result();
  for (const i of positions) {
    if (!Number.isInteger(i) || i < 0 || i >= w * h || (margin && Object.hasOwn(l.c, i)))
      return result();
    const col = i % w,
      row = rowOf(i, w),
      slot = fold ? row * 2 + Number(col >= h) : row;
    if (slots[slot] !== -1 || taken.has(col)) return result();
    slots[slot] = col;
    taken.add(col);
  }

  const inverse = Array(w).fill(-1);
  for (let s = 0; s < slots.length; s++)
    if (slots[s] !== -1) inverse[slots[s]] = fold ? Math.floor(s / 2) : s;
  const constraints = margin ? Object.entries(l.c).map(([q, n]) => [+q, n]) : [];
  const domain = (r, c) => !margin || !Object.hasOwn(l.c, r * w + c);
  function valid() {
    if (fold) {
      for (let r = 0; r < h; r++) {
        const a = slots[2 * r],
          b = slots[2 * r + 1];
        if (a !== -1 && b !== -1 && !edgeCompatible(l.c[r], lane(a, h), lane(b, h))) return false;
      }
      return true;
    }
    if (!margin) {
      for (let r = 1; r < h; r++)
        if (
          slots[r - 1] !== -1 &&
          slots[r] !== -1 &&
          !edgeCompatible(l.c[0][r - 1], slots[r - 1], slots[r])
        )
          return false;
      for (let c = 1; c < w; c++)
        if (
          inverse[c - 1] !== -1 &&
          inverse[c] !== -1 &&
          !edgeCompatible(l.c[1][c - 1], inverse[c - 1], inverse[c])
        )
          return false;
      return true;
    }
    for (const [q, n] of constraints) {
      const r = rowOf(q, w),
        c = q % w,
        a = slots[r],
        b = inverse[c];
      if (a !== -1 && b !== -1 && marginGap(q, a, b, w) !== n) return false;
      if (
        a !== -1 &&
        b === -1 &&
        !inverse.some((_, s) => slots[s] === -1 && domain(s, c) && marginGap(q, a, s, w) === n)
      )
        return false;
      if (
        a === -1 &&
        b !== -1 &&
        !inverse.some((_, t) => inverse[t] === -1 && domain(r, t) && marginGap(q, t, b, w) === n)
      )
        return false;
    }
    return true;
  }
  function visit() {
    if (exhausted || solutions.length >= limit) return;
    if (++nodes > budget) {
      exhausted = true;
      return;
    }
    const next = slots.indexOf(-1);
    if (next < 0) {
      solutions.push(slots.map((c, s) => (fold ? Math.floor(s / 2) : s) * w + c));
      return;
    }
    const start = fold && next % 2 ? h : 0,
      end = fold ? start + h : w,
      row = fold ? Math.floor(next / 2) : next;
    for (let c = start; c < end; c++)
      if (inverse[c] === -1 && domain(row, c)) {
        slots[next] = c;
        inverse[c] = row;
        if (valid()) visit();
        slots[next] = -1;
        inverse[c] = -1;
        if (exhausted || solutions.length >= limit) break;
      }
  }
  if (valid()) visit();
  return result();
}
export function placementStatus(id, l, dots) {
  const done = dots.length + (l.g?.length ?? 0) === l.w;
  const proof = solvePlacement(id, l, dots, { limit: 1, budget: done ? 1 : 12000 });
  return proof.solutions.length
    ? done
      ? 'complete'
      : 'pending'
    : proof.exhaustive
      ? 'conflict'
      : 'pending';
}
export function placementHint(id, l, dots) {
  if (placementStatus(id, l, dots) === 'conflict') return 'placement-' + id + '-conflict';
  const marked = [...dots, ...(l.g ?? [])];
  if (id === '09')
    return l.c[0].some((n, r) => n === l.w - 1 && !marked.some((i) => rowOf(i, l.w) === r))
      ? 'placement-09-extreme'
      : 'placement-09-cross';
  if (id === '16')
    return l.c.some((n, r) => n === 0 && marked.filter((i) => rowOf(i, l.w) === r).length < 2)
      ? 'placement-16-overlap'
      : 'placement-16-lanes';
  return Object.values(l.c).includes(0) ? 'placement-17-neighbour' : 'placement-17-between';
}

function makeLevel(id, n, rank, random, options) {
  const fold = id === '16',
    margin = id === '17',
    w = fold ? 2 * n : n;
  const a = shuffle(range(n), random),
    b = fold ? shuffle(range(n), random) : [];
  const cells = fold
    ? a.flatMap((j, r) => [r * w + j, r * w + n + b[r]])
    : a.map((j, r) => r * w + j);
  const sampled = shuffle(cells, random);
  if (fold)
    return {
      w,
      c: a.map((c, r) => Math.abs(lane(c, n) - lane(n + b[r], n))),
      g: sampled.slice(0, options.fixed ?? [2, 3, 4][rank])
    };
  const inv = a.map((_, c) => a.indexOf(c));
  if (margin) {
    const candidates = shuffle(
      range(w * w).filter((i) => !cells.includes(i)),
      random
    );
    const clues = candidates.slice(0, options.clues ?? [5, 8, 11][rank] + random(3));
    return {
      w,
      c: Object.fromEntries(clues.map((q) => [q, marginGap(q, a[rowOf(q, w)], inv[q % w], w)]))
    };
  }
  const gaps = (v) => v.slice(1).map((x, i) => Math.abs(x - v[i]));
  const c = [gaps(a), gaps(inv)];
  // Algumas distâncias ficam sem pista, desde que o solucionador prove a unicidade.
  const omit = shuffle(range(2 * (n - 1)), random).slice(0, options.missing ?? [1, 2, 3][rank]);
  omit.forEach((i) => {
    c[Number(i >= n - 1)][i % (n - 1)] = null;
  });
  return { w, c, g: sampled.slice(0, options.fixed ?? [2, 2, 1][rank]) };
}
export function generatePlacement(id, seed, difficulty, options = {}) {
  seeded(seed);
  const rank = difficultyIndex(difficulty);
  const n = options.size ?? (id === '16' ? [4, 5, 6] : [4, 5, 7])[rank];
  let z = Math.imul(seed ^ 0x6d2b79f5, 0x7feb352d);
  z = Math.imul(z ^ (z >>> 16), 0x846ca68b);
  const random = seeded((z ^ (z >>> 16)) >>> 0);
  for (let attempt = 0; attempt < 120; attempt++) {
    const level = makeLevel(id, n, rank, random, options),
      proof = solvePlacement(id, level);
    if (proof.exhaustive && proof.solutions.length === 1)
      return { level, evidence: { unique: true, nodes: proof.nodes, attempts: attempt + 1 } };
  }
  throw new Error('Não foi possível provar a unicidade das pistas');
}
