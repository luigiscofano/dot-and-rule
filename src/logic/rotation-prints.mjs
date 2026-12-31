import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export const rotationIds = ['10', '14', '15'];
export function rotate(i, w, turns = 1) {
  for (let n = 0; n < (turns + 4) % 4; n++) i = (i % w) * w + w - 1 - Math.floor(i / w);
  return i;
}
const sorted = (values) => [...new Set(values)].sort((a, b) => a - b);
export const unionInk = (w, marks) => sorted(marks.flatMap((i) => [i, rotate(i, w)]));

export function misprintLevel({ w, v, c }) {
  return {
    w,
    prints: c.map((error, j) =>
      sorted(
        range(w * w)
          .filter((i) => v.includes(i) !== (i === error))
          .map((i) => rotate(i, w, j))
      )
    )
  };
}

function solveMisprint({ w, prints }) {
  // Três impressões preservam o original naquela posição; empate viola a regra.
  const errors = Array(4).fill(-1),
    normal = prints.map((p, j) => new Set(p.map((i) => rotate(i, w, -j))));
  for (const i of range(w * w)) {
    const bits = normal.map((p) => +p.has(i)),
      total = bits.reduce((a, b) => a + b, 0);
    if (total === 2) return [];
    if (total === 1 || total === 3) {
      const j = bits.indexOf(+(total === 1));
      if (errors[j] >= 0) return [];
      errors[j] = i;
    }
  }
  return errors.every((i) => i >= 0) ? [errors] : [];
}
export function tileCounts({ w, v }, angles) {
  const totals = [Array(2 * w).fill(0), Array(2 * w).fill(0)];
  v.forEach((tile, j) =>
    tile.forEach((i) => {
      const at = rotate(i, w, angles[j] ?? 0);
      totals[0][Math.floor(at / w) + Math.floor(j / 2) * w]++;
      totals[1][(at % w) + (j % 2) * w]++;
    })
  );
  return totals;
}
const matches = (l, angles) => {
  const totals = tileCounts(l, angles);
  return l.c.every(([a, i, n]) => totals[a][i] === n);
};
function permutations(prefix = []) {
  if (prefix.length === 4) return [prefix];
  return range(4)
    .filter((i) => !prefix.includes(i))
    .flatMap((i) => permutations([...prefix, i]));
}
const angles = permutations();
export function inkTotals(w, dots) {
  const totals = [Array(w).fill(0), Array(w).fill(0)];
  dots.forEach((i) => {
    totals[0][Math.floor(i / w)]++;
    totals[1][i % w]++;
  });
  return totals;
}
function solveOverprint(l, fixed = [], limit = 2) {
  const { w, c, v } = l,
    printed = new Set(c),
    cells = range(w * w),
    solutions = [];
  const initial = cells.map((i) => (printed.has(i) && printed.has(rotate(i, w)) ? -1 : 0));
  for (const i of fixed) {
    if (initial[i] !== -1) return [];
    initial[i] = 1;
  }
  const quota = v.flatMap((totals, a) =>
    totals.map((n, j) => [cells.filter((i) => (a ? i % w : Math.floor(i / w)) === j), n])
  );
  const supports = c.map((i) => sorted([i, rotate(i, w, -1)]));
  function search(input) {
    if (solutions.length >= limit) return;
    const bits = input.slice();
    let changed = true;
    while (changed) {
      changed = false;
      for (const [line, n] of quota) {
        const open = line.filter((i) => bits[i] < 0),
          used = line.filter((i) => bits[i] === 1).length;
        if (used > n || used + open.length < n) return;
        if (open.length && (used === n || used + open.length === n)) {
          open.forEach((i) => {
            bits[i] = +(used < n);
          });
          changed = true;
        }
      }
      // Cada marca impressa tem até duas causas: original e origem do giro.
      for (const pair of supports) {
        if (pair.some((i) => bits[i] === 1)) continue;
        const open = pair.filter((i) => bits[i] < 0);
        if (!open.length) return;
        if (open.length === 1) {
          bits[open[0]] = 1;
          changed = true;
        }
      }
    }
    const i = bits.indexOf(-1);
    if (i < 0) {
      solutions.push(cells.filter((j) => bits[j] === 1));
      return;
    }
    bits[i] = 0;
    search(bits);
    bits[i] = 1;
    search(bits);
  }
  search(initial);
  return solutions;
}
export function solveRotation(id, l, { fixed = id === '15' ? [] : {}, limit = 2 } = {}) {
  if (id === '10')
    return solveMisprint(l)
      .filter((a) => Object.entries(fixed).every(([i, v]) => a[i] === v))
      .slice(0, limit);
  if (id === '14')
    return angles
      .filter((a) => Object.entries(fixed).every(([i, v]) => a[i] === v) && matches(l, a))
      .slice(0, limit);
  return solveOverprint(l, fixed, limit);
}
export function rotationHint(id, l, board) {
  if (id === '10') {
    const wrong = Object.entries(board.shapes).some(([j, i]) => solveMisprint(l)[0]?.[+j] !== i);
    return wrong ? 'misprint-recheck' : 'misprint-majority';
  }
  if (id === '14')
    return new Set(range(4).map((i) => board.shapes[i] ?? 0)).size < 4
      ? 'quarter-repeat'
      : 'quarter-count';
  return solveOverprint(l, board.dots, 1).length ? 'overprint-support' : 'overprint-conflict';
}
export function rotationWon(id, l, board) {
  if (id === '10')
    return solveMisprint(l).some((errors) => errors.every((i, j) => board.shapes[j] === i));
  if (id === '14') {
    const turns = range(4).map((j) => board.shapes[j] ?? 0);
    return new Set(turns).size === 4 && matches(l, turns);
  }
  return (
    unionInk(l.w, board.dots).join() === sorted(l.c).join() &&
    JSON.stringify(inkTotals(l.w, board.dots)) === JSON.stringify(l.v)
  );
}

export function generateRotation(id, seed, difficulty, { width, clues, marks } = {}) {
  const r = difficultyIndex(difficulty),
    random = seeded(seed),
    w = width ?? (id === '10' ? [3, 5, 7] : id === '14' ? [3, 4, 5] : [4, 5, 6])[r],
    cells = range(w * w);
  for (let attempt = 0; attempt < 180; attempt++) {
    let level;
    if (id === '10') {
      const mask = shuffle(cells, random),
        v = mask.slice(0, Math.floor(mask.length / 3) + random(2));
      level = misprintLevel({ w, v, c: shuffle(cells, random).slice(0, 4) });
    } else if (id === '14') {
      const v = range(4).map(() => sorted(shuffle(cells, random).slice(0, 2 + r + random(w))));
      const totals = tileCounts({ w, v }, shuffle(range(4), random));
      const all = totals.flatMap((line, a) => line.map((n, i) => [a, i, n]));
      const c = shuffle(all, random).slice(0, clues ?? [9, 7, 6][r]);
      level = { w, v, c };
    } else {
      const dots = shuffle(cells, random).slice(0, marks ?? [5, 10, 16][r] + random(3));
      level = { w, c: unionInk(w, dots), v: inkTotals(w, dots) };
    }
    if (solveRotation(id, level).length === 1)
      return { level, evidence: { width: w, clues: level.c?.length ?? 4, unique: true } };
  }
  throw new Error('Could not generate a unique rotated print');
}
