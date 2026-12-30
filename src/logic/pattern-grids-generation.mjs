// Geração determinística de fases e parâmetros de dificuldade.
import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import {
  patternIds,
  keyOf,
  changes,
  singletonSum,
  lineCells,
  digits,
  solveGrid,
  trackDots,
  solveTracks
} from './pattern-grids-core.mjs';

function makeGrid(id, rank, random, options) {
  const width = options.width ?? (id === '19' ? [3, 4, 5] : [3, 5, 7])[rank];
  let values, c;
  if (id === '19') {
    const rows = shuffle(range(width), random),
      cols = shuffle(range(width), random),
      numbers = shuffle(digits(width), random);
    values = rows.flatMap((y) => cols.map((x) => numbers[(y + x) % width]));
    const windows = range(width - 1).flatMap((y) => range(width - 1).map((x) => [y, x]));
    c = shuffle(windows, random)
      .slice(0, options.clues ?? [2, 5, 10][rank])
      .map(([y, x]) => {
        const first = keyOf(x, y, width);
        return [
          y,
          x,
          singletonSum(
            [first, first + 1, first + width, first + width + 1].map((index) => values[index])
          )
        ];
      });
  } else {
    values = range(width * width).map(() => random(2));
    c = lineCells(width).map((line) => changes(line.map((index) => values[index])));
  }
  const givens = Object.fromEntries(values.map((x, index) => [index, x])),
    level = { w: width, c, givens };
  let removed = 0;
  const required = options.open ?? (id === '19' ? [4, 8, 15] : [4, 12, 23])[rank];
  for (const index of shuffle(range(width * width), random)) {
    delete givens[index];
    const r = solveGrid(id, level, {}, { budget: 18000 });
    if (!r.exhaustive || r.solutions.length !== 1) givens[index] = values[index];
    else if (++removed === required) break;
  }
  const final = solveGrid(id, level);
  return removed < required
    ? null
    : {
        level: level,
        assessment: {
          unique: true,
          open: removed,
          nodes: final.nodes,
          deductions: final.deductions
        }
      };
}

function makeTracks(rank, random, options) {
  const width = options.width ?? [3, 5, 7][rank],
    desired = options.tracks ?? [4, 8, 13][rank],
    g = [];
  const value = Array(width * width).fill(1);
  for (const d of shuffle(range(3 * width), random)) {
    const candidate = [...g, d];
    if (solveTracks({ w: width, g: candidate, v: value }).rank === candidate.length) g.push(d);
    if (g.length === desired) break;
  }
  if (g.length !== desired) return null;
  g.sort((first, second) => first - second);
  const active = shuffle(range(g.length), random).slice(0, Math.max(2, 1 + random(g.length)));
  const level = { w: width, g, v: trackDots({ w: width, g, v: value }, active) };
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
