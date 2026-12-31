import { range } from './generate.mjs';
import { crosses, pulseTargets } from './rings.mjs';
import { inkTotals, rotate, tileCounts, unionInk } from './rotation-prints.mjs';

export function pulseReason(level, dots) {
  const active = new Set(dots);
  const targets = Object.entries(level.c).map(([i, need]) => {
    const sources = range(12).filter((j) => pulseTargets(j).includes(+i));
    return {
      need: need - sources.filter((j) => active.has(j)).length,
      sources: sources.filter((j) => !active.has(j))
    };
  });
  if (targets.some((t) => t.need < 0)) return 'pulse-over';
  const excluded = new Set(targets.filter((t) => !t.need).flatMap((t) => t.sources));
  for (const { need, sources } of targets) {
    const capacity = Math.min(4 - active.size, sources.filter((j) => !excluded.has(j)).length);
    if (need > capacity) return 'pulse-capacity-blocked';
  }
  if (targets.some((t) => t.need > 0 && t.sources.some((j) => excluded.has(j))))
    return 'pulse-closed-source';
  if (
    targets.some(
      (a, i) =>
        a.need > 0 &&
        targets.slice(i + 1).some((b) => b.need > 0 && a.sources.some((j) => b.sources.includes(j)))
    )
  )
    return 'pulse-shared-source';
  return 'pulse-sources';
}

export function quarterReason(level, shapes) {
  const turns = range(4).map((i) => shapes[i] ?? 0);
  const current = tileCounts(level, turns);
  const mismatches = level.c.filter(([axis, i, target]) => current[axis][i] !== target);
  if (!mismatches.length && new Set(turns).size < 4) return 'quarter-balanced-repeat';
  const repeated = turns.some((angle, i) => turns.indexOf(angle) !== i);
  if (mismatches.length && repeated) return 'quarter-repeat';
  if (mismatches.some(([axis, i, target]) => current[axis][i] > target)) return 'quarter-rim-over';
  if (mismatches.length) return 'quarter-rim-under';
  return 'quarter-count';
}

export function overprintReason(level, dots) {
  const { w, c, v } = level;
  const printed = unionInk(w, dots),
    target = new Set(c);
  if (printed.some((i) => !target.has(i))) return 'overprint-ink-outside';
  const totals = inkTotals(w, dots);
  if (v.some((values, axis) => values.some((target, i) => totals[axis][i] > target)))
    return 'overprint-total-over';
  const available = (i) =>
    target.has(i) &&
    target.has(rotate(i, w)) &&
    totals[0][Math.floor(i / w)] < v[0][Math.floor(i / w)] &&
    totals[1][i % w] < v[1][i % w];
  const remaining = c
    .filter((i) => !printed.includes(i))
    .map((i) => [...new Set([i, rotate(i, w, -1)])].filter(available));
  if (remaining.some((origin) => !origin.length)) return 'overprint-origin-blocked';
  if (remaining.some((origin) => origin.length === 1)) return 'overprint-origin-tight';
  // Duas marcas podem sobrepor-se na impressão, sem aumentar seu total.
  if (printed.length < 2 * dots.length) return 'overprint-ink-overlap';
  return 'overprint-support';
}

export function dialReason(level, shapes, selected) {
  const pairs = Object.entries(shapes).map(([a, b]) => [+a, b]);
  const used = new Set(pairs.flat());
  const free = range(level.w).filter((i) => !used.has(i));
  const remaining = level.c.slice();
  for (const [a, b] of pairs) {
    const slot = remaining.indexOf(level.v[a] + level.v[b]);
    if (slot >= 0) remaining.splice(slot, 1);
  }
  const hasSum = (a, b) => remaining.includes(level.v[a] + level.v[b]);
  const crossesExisting = (a, b) => pairs.some(([c, d]) => crosses(a, b, c, d));
  const parity = (a, b) =>
    free.filter((j) => j > Math.min(a, b) && j < Math.max(a, b)).length % 2 === 0;
  if (free.includes(selected)) {
    const numeric = free.filter((i) => i !== selected && hasSum(i, selected));
    if (!numeric.length) return 'dial-selection-sum';
    const nonCrossing = numeric.filter((i) => !crossesExisting(i, selected));
    if (nonCrossing.length < numeric.length) return 'dial-selection-cross';
    if (nonCrossing.some((i) => !parity(i, selected))) return 'dial-selection-parity';
    return 'dial-selection-compare';
  }
  if (
    free.some((a, i) =>
      free.slice(i + 1).some((b) => hasSum(a, b) && !crossesExisting(a, b) && !parity(a, b))
    )
  )
    return 'dial-sum-parity';
  return pairs.length ? 'dial-divide' : 'dial-compare';
}
