import { crosses, pulseTargets } from './rings.mjs';
import { rotate } from './rotation-prints.mjs';

export function pulseMetrics(l) {
  const clues = Object.entries(l.c).map(([i, n]) => [+i, n]);
  const silent = clues.filter(([, n]) => n === 0).map(([i]) => i);
  const remaining = Array.from({ length: 12 }, (_, i) => pulseTargets(i)).filter((targets) =>
    targets.every((i) => !silent.includes(i))
  );
  const contestedClues = clues.filter(
    ([i, n]) => n > 0 && remaining.filter((targets) => targets.includes(i)).length > n
  ).length;
  const candidateLinks = remaining.reduce(
    (total, targets) => total + targets.filter((i) => Object.hasOwn(l.c, i)).length,
    0
  );
  return { availableSources: remaining.length, contestedClues, candidateLinks };
}
export function dialMetrics(l) {
  const sums = new Set(l.c),
    chords = [];
  for (let a = 0; a < l.w; a++)
    for (let b = a + 1; b < l.w; b += 2) {
      const sum = l.v[a] + l.v[b];
      // Um segmento válido deixa número par de extremidades livres nos dois lados.
      if (sums.has(sum)) chords.push([a, b]);
    }
  const crossings = chords.reduce(
    (n, c, i) => n + chords.slice(i + 1).filter((d) => crosses(...c, ...d)).length,
    0
  );
  return { parityChoices: chords.length, crossings };
}
export function quarterMetrics(l) {
  const ambiguousLanes = l.c.filter(([axis, i, n]) => n > 0 && n < 2 * l.w).length;
  return { ambiguousLanes, visibleInk: l.v.flat().length };
}
export function overprintMetrics(l) {
  const printed = new Set(l.c);
  const possible = new Set(l.c.filter((i) => printed.has(rotate(i, l.w))));
  const twoSources = l.c.filter(
    (i) => rotate(i, l.w, -1) !== i && possible.has(i) && possible.has(rotate(i, l.w, -1))
  ).length;
  const quotaChoices = l.v
    .flatMap((totals, axis) =>
      totals.map((quota, index) => {
        const count = [...possible].filter(
          (i) => (axis === 0 ? Math.floor(i / l.w) : i % l.w) === index
        ).length;
        return +(quota > 0 && quota < count);
      })
    )
    .reduce((count, flag) => count + flag, 0);
  return { twoSources, quotaChoices };
}

// Combina volume e interferência; não mede tempo humano.
export const roundProfile = {
  '12': (x) => 6 * x.missingClues + x.availableSources + x.contestedClues,
  '14': (x) => x.comparisons + 3 * x.missingClues + x.asymmetricMarks + x.visibleInk,
  '15': (x) => x.positions + x.overlapCandidates + 2 * x.twoSources + x.quotaChoices,
  '20': (x) => 2 * x.pairs + x.parityChoices + x.crossings
};
