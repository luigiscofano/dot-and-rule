import { range } from './generate.mjs';
import { layoutSize, placementStatus } from './placement.mjs';
import { solveRigid } from './rigid-line.mjs';

const known = (xs) => xs.length === 1;
const distances = (left, right, gap) =>
  left.flatMap((a) => right.filter((b) => a !== b && Math.abs(a - b) === gap).map((b) => [a, b]));
const foldLane = (x, h) => (x < h ? h - 1 - x : x - h);
const onePerLane = (slots, domain) =>
  slots.map((fixed) => (fixed === undefined ? domain : [fixed]));
const pairs = (left, right, valid) =>
  left.reduce((n, a) => n + right.filter((b) => valid(a, b)).length, 0);

function rigidPositionHint(l, dots) {
  if (!solveRigid(l, dots, { limit: 1 }).solutions.length) return 'rigid-conflict';
  const { w, h, count, d, blocks } = l;
  const heights = Array.from({ length: w }),
    needs = [...count];
  for (const i of dots) {
    heights[i % w] = Math.floor(i / w);
    needs[Math.floor(i / w)]--;
  }
  const free = (x, y) => needs[y] > 0 && !blocks.includes(y * w + x);
  for (let y = 0; y < h; y++) {
    if (needs[y] > 0 && heights.filter((v, x) => v === undefined && free(x, y)).length === needs[y])
      return 'position-04-quota';
  }
  const choices = Array.from(heights, (y, x) =>
    y === undefined ? range(h).filter((r) => free(x, r)) : [y]
  );
  for (const [x, gap] of d.entries()) {
    if (heights[x] === undefined && heights[x + 1] === undefined && gap === 0) {
      const possible = choices[x].filter((y) => choices[x + 1].includes(y) && needs[y] >= 2);
      if (possible.length === 1) return 'position-04-flat';
    }
    if ((heights[x] === undefined) === (heights[x + 1] === undefined)) continue;
    const n = pairs(choices[x], choices[x + 1], (a, b) => Math.abs(a - b) === gap);
    if (n === 1 && choices[x].length * choices[x + 1].length > 1) return 'position-04-gap';
  }
  return choices.some((choice, x) => heights[x] === undefined && known(choice))
    ? 'rigid-height'
    : 'rigid-gap';
}

function foldHint(l, dots) {
  const [, h] = layoutSize('16', l);
  const used = new Set(),
    slots = Array.from({ length: h }, () => [undefined, undefined]);
  for (const i of dots) {
    const x = i % l.w;
    used.add(x);
    slots[Math.floor(i / l.w)][Number(x >= h)] = x;
  }
  const left = range(h).filter((x) => !used.has(x)),
    right = range(h)
      .map((x) => h + x)
      .filter((x) => !used.has(x));
  for (const [r, [a, b]] of slots.entries()) {
    if ((a === undefined) === (b === undefined)) continue;
    const options = pairs(
      a === undefined ? left : [a],
      b === undefined ? right : [b],
      (c, d) => Math.abs(foldLane(c, h) - foldLane(d, h)) === l.c[r]
    );
    if (options === 1) return 'position-16-one-half';
  }
  for (const [r, [a, b]] of slots.entries()) {
    if (a !== undefined || b !== undefined) continue;
    const options = pairs(
      left,
      right,
      (c, d) => Math.abs(foldLane(c, h) - foldLane(d, h)) === l.c[r]
    );
    if (options === 1) return 'position-16-both-halves';
  }
  return 'placement-16-lanes';
}

function offsetHint(l, dots) {
  const rows = Array.from({ length: l.w }),
    cols = Array.from({ length: l.w });
  for (const i of dots) {
    const x = i % l.w,
      y = Math.floor(i / l.w);
    rows[y] = x;
    cols[x] = y;
  }
  const rowDomains = onePerLane(
    rows,
    range(l.w).filter((i) => cols[i] === undefined)
  );
  const colDomains = onePerLane(
    cols,
    range(l.w).filter((i) => rows[i] === undefined)
  );
  for (const [axis, domains] of [rowDomains, colDomains].entries()) {
    const fixed = axis === 0 ? rows : cols;
    for (const [i, gap] of l.c[axis].entries()) {
      if (
        gap === null ||
        gap === undefined ||
        (fixed[i] !== undefined && fixed[i + 1] !== undefined)
      )
        continue;
      const candidates = distances(domains[i], domains[i + 1], gap);
      if (fixed[i] !== undefined || fixed[i + 1] !== undefined) {
        if (candidates.length === 1 && domains[i].length * domains[i + 1].length > 1)
          return 'position-09-one-gap';
        // Sem ponto fixo, as duas orientações de um mesmo salto continuam possíveis.
      } else if (candidates.length === 2 && domains[i].length > 2) {
        return 'position-09-crossed-gap';
      }
    }
  }
  return 'placement-09-cross';
}

function marginHint(l, dots) {
  const { w, c } = l,
    rows = Array.from({ length: w }),
    columns = Array.from({ length: w });
  for (const i of dots) {
    const x = i % w,
      y = Math.floor(i / w);
    rows[y] = x;
    columns[x] = y;
  }
  const empty = (x, y) => !Object.hasOwn(c, y * w + x);
  const freeRows = range(w).filter((i) => rows[i] === undefined),
    freeCols = range(w).filter((i) => columns[i] === undefined);
  for (const [key, total] of Object.entries(c)) {
    const q = +key,
      x = q % w,
      y = Math.floor(q / w);
    const row = rows[y],
      col = columns[x];
    if ((row === undefined) === (col === undefined)) continue;
    const rest =
      row !== undefined ? total - (Math.abs(row - x) - 1) : total - (Math.abs(col - y) - 1);
    const matching =
      row !== undefined
        ? freeRows.filter((r) => empty(x, r) && Math.abs(r - y) - 1 === rest)
        : freeCols.filter((u) => empty(u, y) && Math.abs(u - x) - 1 === rest);
    if (matching.length === 1) return 'position-17-one-arm';
  }
  for (const [key, total] of Object.entries(c)) {
    const q = +key,
      x = q % w,
      y = Math.floor(q / w);
    if (rows[y] !== undefined || columns[x] !== undefined) continue;
    const useRow = freeCols.filter((u) => empty(u, y)),
      useCol = freeRows.filter((r) => empty(x, r));
    const combinations = pairs(
      useRow,
      useCol,
      (u, r) => Math.abs(u - x) + Math.abs(r - y) - 2 === total
    );
    if (combinations === 1) return 'position-17-both-arms';
  }
  return 'placement-17-between';
}

export function positionHint(id, level, dots) {
  if (id === '04') return rigidPositionHint(level, dots);
  if (placementStatus(id, level, dots) === 'conflict') return 'placement-' + id + '-conflict';
  const marks = [...dots, ...(level.g ?? [])];
  if (id === '09') return offsetHint(level, marks);
  if (id === '16') return foldHint(level, marks);
  return marginHint(level, marks);
}
