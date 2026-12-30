import { search } from './search.mjs';

// O valor guardado continua sendo 1 (●), 2 (=) ou 3 (△).
// Uma maioria admite unanimidade; somente o empate é uma cota exata.
const triangleRange = (count) => [count === 1 ? 0 : count, count === 3 ? 4 : count];
export function splitClueMet(count, shapes) {
  if (shapes.length !== 4 || !shapes.every((v) => v === 0 || v === 1)) return false;
  const [min, max] = triangleRange(count),
    total = shapes.filter((v) => v === 1).length;
  return total >= min && total <= max;
}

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

function remaining(clue, domains) {
  const [min, max] = triangleRange(clue.count);
  const fixed = clue.cells.filter((i) => domains[i].length === 1 && domains[i][0] === 1).length;
  const open = clue.cells.filter((i) => domains[i].length > 1);
  return { open, low: Math.max(0, min - fixed), high: Math.min(open.length, max - fixed) };
}

// Propagação de cotas mínimas e máximas: cada marca é consequência
// necessária de uma pista, sem consultar uma solução guardada.
function propagate(clues, domains) {
  if (domains.some((d) => !d.length || d.some((n) => n !== 0 && n !== 1))) return false;
  let changed;
  do {
    changed = false;
    for (const clue of clues) {
      const { open, low, high } = remaining(clue, domains);
      if (low > high) return false;
      if (open.length && (high === 0 || low === open.length)) {
        open.forEach((i) => {
          domains[i] = [high === 0 ? 0 : 1];
        });
        changed = true;
      }
    }
  } while (changed);
  return true;
}

export function solveSplitVote(level, moves = {}, options) {
  const clues = cluesOf(level);
  return search(initial(level, moves), (domains) => propagate(clues, domains), options);
}

export function splitVoteHint(level, moves = {}, { localOnly = false } = {}) {
  const domains = initial(level, moves);
  if (domains.some((domain) => !domain.length)) return 'split-fixed-conflict';
  const clues = cluesOf(level).map((clue) => remaining(clue, domains));
  if (clues.some(({ low, high }) => low > high)) return 'split-count-conflict';
  const capacity = clues.some(
    ({ open, low, high }) => open.length && (high === 0 || low === open.length)
  );
  if (localOnly) return capacity ? 'split-capacity' : 'split-count-shapes';
  let overlap = false;
  for (let i = 0; i < clues.length; i++)
    for (const b of clues.slice(i + 1)) {
      const a = clues[i],
        shared = a.open.filter((cell) => b.open.includes(cell)).length;
      if (!shared) continue;
      // A contribuição compartilhada precisa caber nos intervalos das duas pistas.
      const aMin = Math.max(0, a.low - (a.open.length - shared)),
        aMax = Math.min(shared, a.high);
      const bMin = Math.max(0, b.low - (b.open.length - shared)),
        bMax = Math.min(shared, b.high);
      const low = Math.max(aMin, bMin),
        high = Math.min(aMax, bMax);
      if (low > high) return 'split-overlap-conflict';
      if (low > aMin || low > bMin || high < aMax || high < bMax) overlap = true;
    }
  const proof = solveSplitVote(level, moves, { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'split-chain-conflict';
  if (capacity) return 'split-capacity';
  if (overlap) return 'split-overlap';
  return 'split-count-shapes';
}

export function splitVoteVictory(level, moves) {
  const domains = initial(level, moves);
  return (
    domains.every((domain) => domain.length === 1) &&
    cluesOf(level).every(({ cells, count }) =>
      splitClueMet(
        count,
        cells.map((i) => domains[i][0])
      )
    )
  );
}
