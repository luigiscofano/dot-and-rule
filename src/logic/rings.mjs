import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export const ringIds = ['12', '20'];
export const pulseTargets = (i) => [1, 2, 6].map((step) => (i + step) % 12);
export const pulses = (marks, i) => marks.filter((j) => pulseTargets(j).includes(i)).length;
const pulseChoices = [];
for (let a = 0; a < 9; a++)
  for (let b = a + 1; b < 10; b++)
    for (let c = b + 1; c < 11; c++)
      for (let d = c + 1; d < 12; d++) pulseChoices.push([a, b, c, d]);
const prepared = pulseChoices.map((marks) => ({
  marks,
  counts: range(12).map((i) => pulses(marks, i))
}));

function solvePulse(l, placed, limit) {
  return prepared
    .filter(
      ({ marks, counts }) =>
        placed.every((i) => marks.includes(i)) &&
        Object.entries(l.c).every(([i, n]) => counts[i] === n)
    )
    .slice(0, limit)
    .map((x) => x.marks);
}
export function crosses(a, b, c, d) {
  const separates = (x, y, z) => z > Math.min(x, y) && z < Math.max(x, y);
  return new Set([a, b, c, d]).size === 4 && separates(a, b, c) !== separates(a, b, d);
}
const allowedSums = (l) => new Map(l.c.map((v) => [v, l.c.filter((x) => x === v).length]));
const pairsOf = (shapes) => Object.entries(shapes).map(([a, b]) => [+a, b]);
export function dialPair(l, shapes, x, y, { free = false } = {}) {
  const a = Math.min(x, y),
    b = Math.max(x, y),
    pairs = pairsOf(shapes);
  if (free) return { next: { ...shapes, [a]: b } };
  if (pairs.some((p) => crosses(a, b, ...p))) return { error: 'dial-cross' };
  const sum = l.v[a] + l.v[b];
  if (pairs.filter(([i, j]) => l.v[i] + l.v[j] === sum).length >= (allowedSums(l).get(sum) ?? 0))
    return { error: 'dial-sum' };
  const next = { ...shapes, [a]: b };
  if (!solveDial(l, next, 1).length) return { error: 'dial-parity' };
  return { next };
}
function solveDial(l, placed, limit) {
  const all = range(l.w),
    result = [],
    targets = allowedSums(l),
    prior = pairsOf(placed);
  const pairSum = (a, b) => l.v[a] + l.v[b],
    used = prior.flat();
  if (!used.every((i) => all.includes(i)) || used.length !== new Set(used).size) return [];
  for (const [i, [a, b]] of prior.entries()) {
    const total = pairSum(a, b),
      count = targets.get(total) ?? 0;
    if (!count || prior.slice(0, i).some((p) => crosses(a, b, ...p))) return [];
    targets.set(total, count - 1);
  }
  function search(free, pairs) {
    if (result.length >= limit) return;
    if (!free.length) {
      if ([...targets.values()].every((n) => n === 0)) result.push(Object.fromEntries(pairs));
      return;
    }
    const [a, ...rest] = free;
    for (let i = 0; i < rest.length; i += 2) {
      // As extremidades do segmento separam pontos livres em dois grupos pares.
      const b = rest[i],
        sum = pairSum(a, b),
        count = targets.get(sum) ?? 0;
      if (!count || pairs.some((p) => crosses(a, b, ...p))) continue;
      targets.set(sum, count - 1);
      search(
        rest.filter((j) => j !== b),
        [...pairs, [a, b]]
      );
      targets.set(sum, count);
    }
  }
  search(
    all.filter((i) => !used.includes(i)),
    prior
  );
  return result;
}
export function solveRings(id, l, { placed = id === '12' ? [] : {}, limit = 2 } = {}) {
  return id === '12' ? solvePulse(l, placed, limit) : solveDial(l, placed, limit);
}
export function ringsWon(id, l, board) {
  if (id === '12') return board.dots.length === 4 && solvePulse(l, board.dots, 1).length === 1;
  return Object.keys(board.shapes).length * 2 === l.w && solveDial(l, board.shapes, 1).length === 1;
}
export function ringHint(id, l, board) {
  if (id === '20')
    return board.shapes && Object.keys(board.shapes).length ? 'dial-divide' : 'dial-compare';
  if (Object.entries(l.c).some(([i, n]) => pulses(board.dots, +i) > n)) return 'pulse-over';
  if (Object.values(l.c).some((x) => x === 0 || x === 3)) return 'pulse-limits';
  return 'pulse-sources';
}

function buildPulse(random, r, clues) {
  const { counts } = prepared[random(prepared.length)],
    c = Object.fromEntries(counts.entries()),
    min = clues ?? [10, 7, 5][r];
  // Uma contagem completa também pode coincidir para dois conjuntos de emissores.
  if (solvePulse({ c }, [], 2).length !== 1) return null;
  for (const i of shuffle(range(12), random)) {
    if (Object.keys(c).length <= min) break;
    delete c[i];
    if (solvePulse({ c }, [], 2).length !== 1) c[i] = counts[i];
  }
  const level = { w: 12, c };
  return { level, evidence: { clues: Object.keys(c).length, unique: true } };
}
function randomPairs(cells, random) {
  if (!cells.length) return [];
  const i = 1 + 2 * random(cells.length / 2);
  return [
    [cells[0], cells[i]],
    ...randomPairs(cells.slice(1, i), random),
    ...randomPairs(cells.slice(i + 1), random)
  ];
}
export function generateRings(id, seed, difficulty, { width, clues } = {}) {
  const r = difficultyIndex(difficulty),
    random = seeded(seed);
  if (id === '12') {
    for (let i = 0; i < 150; i++) {
      const candidate = buildPulse(random, r, clues);
      if (candidate) return candidate;
    }
    throw new Error('Could not generate a unique pulse pattern');
  }
  const w = width ?? [6, 8, 12][r],
    cells = range(w);
  for (let i = 0; i < 150; i++) {
    const v = shuffle(
      cells.map((j) => j + 1),
      random
    );
    const c = randomPairs(cells, random)
      .map(([a, b]) => v[a] + v[b])
      .sort((a, b) => a - b);
    if (new Set(c).size !== c.length) continue;
    const level = { w, v, c };
    if (solveDial(level, {}, 2).length === 1)
      return { level, evidence: { positions: w, targets: c.length, unique: true } };
  }
  throw new Error('Could not generate a unique dial');
}
