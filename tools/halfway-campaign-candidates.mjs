// Geometria e prova compartilhadas pelas duas revisões da campanha Halfway.
import { halfwayCrossings, midpoint, solveHalfway } from '../src/logic/paired-routes.mjs';
import { seeded, range, shuffle } from '../src/logic/generate.mjs';
import { measure } from './campaign-metrics.mjs';
import { halfwayDeductionProfile } from './halfway-deduction-profile.mjs';

const id = '24';
// A assinatura canônica descarta rotações, espelhos e troca de pontas.
export function symmetryKey(level) {
  const { w } = level,
    signatures = [];
  for (const flip of [false, true])
    for (let spin = 0; spin < 4; spin++) {
      const xy = (x, y, max) => {
        if (flip) x = max - x;
        for (let i = 0; i < spin; i++) [x, y] = [max - y, x];
        return [x, y];
      };
      const cells = (xs) =>
        xs
          .map((i) => {
            const [x, y] = xy(i % w, Math.floor(i / w), w - 1);
            return y * w + x;
          })
          .sort((a, b) => a - b);
      const diamonds = level.c
        .map(([x, y]) => xy(x, y, 2 * w - 2))
        .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      const a = cells(level.solid),
        b = cells(level.hollow);
      signatures.push(JSON.stringify([w, a, b, diamonds]), JSON.stringify([w, b, a, diamonds]));
    }
  return signatures.sort()[0];
}
const distance = (a, b, w) =>
  Math.max(Math.abs((a % w) - (b % w)), Math.abs(Math.floor(a / w) - Math.floor(b / w)));
export const sharedCenters = (l) =>
  l.c.filter(
    ([x, y]) =>
      x % 2 === 0 && y % 2 === 0 && [...l.solid, ...l.hollow].includes((y / 2) * l.w + x / 2)
  ).length;

// A construção parte de pares curtos, não de pontos espalhados aleatoriamente
// pelo tabuleiro. Primeiro escolhe a geometria; depois prova unicidade
// e resolve por ligações forçadas, descartando todo candidato mais confuso.
export function candidate(w, n, maxGap, maxCross, allowShared, seed, noCrossings) {
  const rng = seeded(seed),
    pairs = [],
    ends = new Set(),
    middles = new Set();
  const edges = range(w * w).flatMap((a) =>
    range(w * w)
      .filter((b) => b !== a && distance(a, b, w) <= maxGap)
      .map((b) => [a, b])
  );
  for (const [a, b] of shuffle(edges, rng)) {
    if (ends.has(a) || ends.has(b)) continue;
    const middle = midpoint(a, b, w).join(',');
    if (middles.has(middle)) continue;
    const trial = [...pairs, [a, b]];
    if (halfwayCrossings(trial, w) > maxCross) continue;
    // Antes do fim da campanha, nenhum losango coincide com uma ponta.
    const level = {
      w,
      solid: trial.map((p) => p[0]),
      hollow: trial.map((p) => p[1]),
      c: trial.map((p) => midpoint(...p, w))
    };
    if (!allowShared && sharedCenters(level)) continue;
    pairs.push([a, b]);
    ends.add(a);
    ends.add(b);
    middles.add(middle);
    if (pairs.length === n) break;
  }
  if (pairs.length !== n) return null;
  const data = {
    w,
    solid: pairs.map((p) => p[0]).sort((a, b) => a - b),
    hollow: pairs.map((p) => p[1]).sort((a, b) => a - b),
    c: pairs.map((p) => midpoint(...p, w)).sort((a, b) => a[1] - b[1] || a[0] - b[0]),
    ...(noCrossings ? { noCrossings: true } : {})
  };
  const proof = solveHalfway(data);
  const logic = halfwayDeductionProfile(data);
  if (!proof.exhaustive || proof.solutions.length !== 1 || !logic.solved || logic.comparisons !== 0)
    return null;
  return {
    data,
    logic,
    metric: measure(id, data),
    cross: halfwayCrossings(proof.solutions[0], w),
    shared: sharedCenters(data),
    gap: Math.max(...proof.solutions[0].map((p) => distance(...p, w)))
  };
}
