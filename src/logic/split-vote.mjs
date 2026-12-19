import { search } from './search.mjs';

const cluesOf = ({ w, q }) => Object.entries(q).map(([index, count]) => {
  const i = Number(index);
  return { cells: [i, i + 1, i + w, i + w + 1], count };
});

function initial({ w, givens }, moves) {
  return Array.from({ length: w * w }, (_, cell) => {
    const fixed = givens[cell], move = moves[cell];
    if (fixed !== undefined && move !== undefined && fixed !== move) return [];
    const value = fixed ?? move;
    return value === undefined ? [0, 1] : [value];
  });
}

export function solveSplitVote(level, moves = {}, options) {
  const clues = cluesOf(level);
  return search(initial(level, moves), domains => {
    if (domains.some(d => !d.length || d.some(n => n !== 0 && n !== 1))) return false;
    let changed;
    do {
      changed = false;
      for (const { cells, count } of clues) {
        const fixed = cells.filter(i => domains[i].length === 1 && domains[i][0] === 1).length;
        const open = cells.filter(i => domains[i].length > 1);
        if (fixed > count || fixed + open.length < count) return false;
        if (open.length && (fixed === count || fixed + open.length === count)) {
          open.forEach(i => { domains[i] = [fixed === count ? 0 : 1]; });
          changed = true;
        }
      }
    } while (changed);
    return true;
  }, options);
}

export function splitVoteHint(level, moves = {}) {
  const domains = initial(level, moves);
  if (domains.some(domain => !domain.length)) return 'split-fixed-conflict';
  const clues = cluesOf(level).map(({ cells, count }) => ({
    open: cells.filter(i => domains[i].length > 1),
    need: count - cells.filter(i => domains[i].length === 1 && domains[i][0] === 1).length,
  }));
  if (clues.some(({ open, need }) => need < 0 || need > open.length)) return 'split-count-conflict';
  if (clues.some(({ open, need }) => open.length && (!need || need === open.length))) return 'split-capacity';
  if (clues.some((a, i) => clues.slice(i + 1).some(b => a.open.some(cell => b.open.includes(cell)))))
    return 'split-overlap';
  return 'split-count-shapes';
}

export function splitVoteVictory(level, moves) {
  return initial(level, moves).every(domain => domain.length === 1) &&
    solveSplitVote(level, moves, { limit: 1 }).solutions.length === 1;
}
