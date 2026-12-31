import { orthogonal } from './search.mjs';
import { solveTandem, tandemDomains } from './tandem.mjs';
import { solveSplitVote } from './split-vote.mjs';

export function tandemMetrics(level) {
  const domains = tandemDomains(level, []);
  let conflictingBorders = 0;
  for (const [i, domain] of domains.entries()) {
    for (const other of domains.slice(i + 1)) {
      // Uma fronteira só tem escolha concorrente se os pares das duas regiões não são locais fixos.
      if (domain.length < 2 || other.length < 2) continue;
      if (
        domain.some((pair) =>
          other.some((second) => pair.some((a) => second.some((b) => orthogonal(a, b, level.w))))
        )
      )
        conflictingBorders++;
    }
  }
  return {
    undecided: domains.filter((d) => d.length > 1).length,
    options: domains.reduce((n, d) => n + d.length, 0),
    missingDots: 2 * domains.length - level.g.length,
    conflictingBorders,
    searchNodes: solveTandem(level, [], { limit: 1 }).nodes
  };
}

export function splitMetrics(level) {
  const { w, q, givens } = level;
  const clues = Object.keys(q).map(Number);
  const use = Array(w * w).fill(0);
  for (const a of clues)
    for (const i of [a, a + 1, a + w, a + w + 1]) {
      if (!Object.hasOwn(givens, i)) use[i]++;
    }
  const { nodes, deductions } = solveSplitVote(level);
  return {
    open: use.length - Object.keys(givens).length,
    clues: clues.length,
    shared: use.filter((count) => count > 1).length,
    deductions,
    searchNodes: nodes
  };
}

export const voteProfile = {
  '28': (x) => 2 * x.missingDots + x.options + 2 * x.conflictingBorders,
  '29': (x) => 2 * x.open + x.shared
};
