import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export function reflect(i, w, axis) {
  const r = Math.floor(i / w),
    c = i % w;
  if (axis === 'v') return r * w + w - 1 - c;
  if (axis === 'h') return (w - 1 - r) * w + c;
  if (axis === 'd') return c * w + r;
  if (axis === 'a') return (w - 1 - c) * w + w - 1 - r;
  throw new RangeError('Unknown mirror axis');
}
export function solveMirror({ w, g, axis }) {
  return g.map((i) => reflect(i, w, axis)).sort((a, b) => a - b);
}
export function solveBlackout({ v: [left, right] }) {
  const a = new Set(left),
    b = new Set(right);
  return [...left.filter((i) => !b.has(i)), ...right.filter((i) => !a.has(i))].sort(
    (x, y) => x - y
  );
}
function assess(needed, marks) {
  const set = new Set(needed);
  return marks.some((i) => !set.has(i))
    ? 'conflict'
    : needed.every((i) => marks.includes(i))
      ? 'complete'
      : 'pending';
}
export const mirrorStatus = (level, marks) => assess(solveMirror(level), marks);
export const blackoutStatus = (level, marks) => assess(solveBlackout(level), marks);

const axisOffset = (i, w, axis) => {
  const row = Math.floor(i / w),
    col = i % w;
  return axis === 'v'
    ? 2 * col - (w - 1)
    : axis === 'h'
      ? 2 * row - (w - 1)
      : axis === 'd'
        ? row - col
        : row + col - (w - 1);
};

export function mirrorHint({ w, g, axis }, marks) {
  const ink = new Set(g),
    marksSet = new Set(marks);
  if (marks.some((i) => ink.has(i) && !ink.has(reflect(i, w, axis))))
    return 'mirror-same-side-conflict';
  if (marks.some((i) => !ink.has(reflect(i, w, axis)))) return 'mirror-conflict';
  // Compara as distâncias das pistas ainda sem par; não devolve casas ou lados.
  const missing = g
    .filter((i) => !marksSet.has(reflect(i, w, axis)))
    .map((i) => axisOffset(i, w, axis));
  if (missing.some((d) => d < 0) && missing.some((d) => d > 0)) return 'mirror-both-sides';
  if (missing.some((d) => Math.abs(d) <= 2) && missing.some((d) => Math.abs(d) > 2))
    return 'mirror-distance';
  if (marks.length && missing.length) return 'mirror-unpaired';
  return 'mirror-' + axis;
}

export function blackoutHint({ w, v: [a, b] }, marks) {
  const left = new Set(a),
    right = new Set(b),
    marked = new Set(marks);
  if (marks.some((i) => left.has(i) && right.has(i))) return 'blackout-cancelled-conflict';
  if (marks.some((i) => !left.has(i) && !right.has(i))) return 'blackout-unprinted-conflict';
  // O progresso por linha distingue uma revisão parcial do primeiro exame.
  let twoWays = false;
  for (let y = 0; y < w; y++) {
    let checked = 0,
      leftOnly = false,
      rightOnly = false,
      rest = 0;
    for (let x = 0; x < w; x++) {
      const cell = y * w + x,
        l = left.has(cell),
        r = right.has(cell);
      if (l === r) continue;
      if (marked.has(cell)) checked++;
      else {
        rest++;
        leftOnly ||= l;
        rightOnly ||= r;
      }
    }
    if (checked && rest) return 'blackout-partial-line';
    twoWays ||= leftOnly && rightOnly;
  }
  return twoWays ? 'blackout-two-ways' : 'blackout-compare';
}

function printRandom(seed) {
  // Mistura sementes próximas para que a primeira escolha não prenda uma sequência no mesmo eixo.
  seeded(seed);
  let x = (seed ^ 0x6d2b79f5) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
  return seeded((x ^ (x >>> 16)) >>> 0);
}

export function generateMirror(seed, difficulty, { width, count: fixedCount } = {}) {
  const rank = difficultyIndex(difficulty),
    random = printRandom(seed);
  const w = width ?? [4, 6, 8][rank],
    axes = [
      ['v', 'h'],
      ['v', 'h', 'd', 'a'],
      ['d', 'a']
    ][rank];
  const axis = axes[random(axes.length)];
  // Escolhe cada órbita de reflexão uma vez, sem criar pistas sobre o eixo.
  const pairs = range(w * w)
    .map((i) => [i, reflect(i, w, axis)])
    .filter(([a, b]) => a < b);
  const count = fixedCount ?? [4, 9, 16][rank] + random(2);
  if (!Number.isInteger(count) || count < 1 || count > pairs.length)
    throw new RangeError('Invalid mirror mark count');
  const g = shuffle(pairs, random)
    .slice(0, count)
    .map((pair) => pair[random(2)])
    .sort((a, b) => a - b);
  const level = { w, axis, g };
  if (solveMirror(level).some((i) => g.includes(i))) throw new Error('Mirror has a colliding clue');
  return { level, evidence: { count, diagonal: ['a', 'd'].includes(axis) } };
}
export function generateBlackout(seed, difficulty, options = {}) {
  const rank = difficultyIndex(difficulty),
    random = printRandom(seed);
  const w = options.width ?? [4, 6, 8][rank];
  const shared = (options.shared ?? [2, 9, 23][rank]) + random(3),
    unique = (options.unique ?? [4, 10, 18][rank]) + random(3);
  const cells = shuffle(range(w * w), random),
    common = cells.slice(0, shared);
  const lone = cells.slice(shared, shared + unique);
  const left = common.slice(),
    right = common.slice();
  lone.forEach((i, j) => (j === 0 ? left : j === 1 ? right : random(2) ? left : right).push(i));
  const level = { w, v: [left.sort((a, b) => a - b), right.sort((a, b) => a - b)] };
  if (solveBlackout(level).length !== unique) throw new Error('Blackout counts are inconsistent');
  return { level, evidence: { overlap: shared, unique } };
}
