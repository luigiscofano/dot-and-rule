import { search } from '../src/logic/search.mjs';
import { range, difficultyIndex, seeded, shuffle } from '../src/logic/generate.mjs';

// Reprodução apenas do catálogo original, anterior à regra de maioria.

const cluesOf = ({ w, q }) =>
  Object.entries(q).map(([index, count]) => {
    const i = Number(index);
    return { cells: [i, i + 1, i + w, i + w + 1], count };
  });

function initial({ w, givens }, moves) {
  return Array.from({ length: w * w }, (_, cell) => {
    const fixed = givens[cell],
      move = moves[cell];
    if (fixed !== undefined && move !== undefined && fixed !== move) return [];
    const value = fixed ?? move;
    return value === undefined ? [0, 1] : [value];
  });
}

export function solveHistoricalSplitVote(level, moves = {}, options) {
  const clues = cluesOf(level);
  return search(
    initial(level, moves),
    (domains) => {
      if (domains.some((d) => !d.length || d.some((n) => n !== 0 && n !== 1))) return false;
      let changed;
      do {
        changed = false;
        for (const { cells, count } of clues) {
          const fixed = cells.filter((i) => domains[i].length === 1 && domains[i][0] === 1).length;
          const open = cells.filter((i) => domains[i].length > 1);
          if (fixed > count || fixed + open.length < count) return false;
          if (open.length && (fixed === count || fixed + open.length === count)) {
            open.forEach((i) => {
              domains[i] = [fixed === count ? 0 : 1];
            });
            changed = true;
          }
        }
      } while (changed);
      return true;
    },
    options
  );
}

const unique = (result) => result.exhaustive && result.solutions.length === 1;

export function generateHistoricalSplitVote(seed, difficulty, options = {}) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed),
    w = options.width ?? [3, 4, 5][rank];
  const cells = range(w * w);
  for (let attempt = 0; attempt < 40; attempt++) {
    const target = cells.map(() => random(2));
    const q = {};
    for (const i of cells) {
      if (i % w === w - 1 || i >= w * (w - 1)) continue;
      const sum = target[i] + target[i + 1] + target[i + w] + target[i + w + 1];
      if (sum > 0 && sum < 4) q[i] = sum;
    }
    const level = { w, q, givens: Object.fromEntries(cells.map((i) => [i, target[i]])) };
    const minimumOpen = options.minimumOpen ?? [4, 8, 14][rank],
      targetOpen = options.targetOpen ?? minimumOpen + rank;
    for (const i of shuffle(cells, random)) {
      if (cells.length - Object.keys(level.givens).length >= targetOpen) break;
      delete level.givens[i];
      if (!unique(solveHistoricalSplitVote(level))) level.givens[i] = target[i];
    }
    const open = cells.length - Object.keys(level.givens).length;
    if (open < minimumOpen) continue;
    const proof = solveHistoricalSplitVote(level);
    if (unique(proof))
      return {
        level,
        evidence: {
          open,
          clueCount: Object.keys(q).length,
          nodes: proof.nodes,
          deductions: proof.deductions
        }
      };
  }
  throw new Error('Could not generate a unique Split Vote within the attempt limit');
}
