import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

const row = (i, w) => Math.floor(i / w),
  col = (i, w) => i % w;
const distance = (a, b, w) => Math.abs(row(a, w) - row(b, w)) + Math.abs(col(a, w) - col(b, w));

export function strideOptions(l, path) {
  const a = path.at(-1),
    step = l.c[path.length - 1],
    { w, points } = l;
  if (step === undefined) return [];
  return points.filter(
    (b) =>
      !path.includes(b) &&
      (row(a, w) === row(b, w) || col(a, w) === col(b, w)) &&
      distance(a, b, w) === step &&
      !points.some((c) => c !== a && c !== b && distance(a, c, w) + distance(c, b, w) === step)
  );
}

export function solveStride(l, prefix = [], { limit = 2, budget = 60000 } = {}) {
  const solutions = [],
    path = [l.start];
  let nodes = 0,
    exhaustive = true;
  for (const x of prefix) {
    if (!strideOptions(l, path).includes(x)) return { solutions, nodes, exhaustive };
    path.push(x);
  }
  function visit() {
    if (solutions.length >= limit || !exhaustive) return;
    if (++nodes > budget) {
      exhaustive = false;
      return;
    }
    if (path.length === l.points.length && path.length === l.c.length + 1) {
      solutions.push([...path]);
      return;
    }
    for (const x of strideOptions(l, path)) {
      path.push(x);
      visit();
      path.pop();
    }
  }
  visit();
  return { solutions, nodes, exhaustive: exhaustive && solutions.length < limit };
}

// Trabalha em coordenadas dobradas para representar meios de casas sem arredondar.
export function midpoint(a, b, w) {
  return [col(a, w) + col(b, w), row(a, w) + row(b, w)];
}
// Uma interseção inclui toque ou sobreposição colinear. Coordenadas inteiras
// evitam arredondar cruzamentos diagonais ou confundir retas quase paralelas.
export function halfwayLinksCross(first, second, w) {
  const xy = (i) => [col(i, w), row(i, w)];
  const [a, b] = first.map(xy),
    [c, d] = second.map(xy);
  const orientation = ([x, y], [u, v], [s, t]) => (u - x) * (t - y) - (v - y) * (s - x);
  const between = (p, q, r) =>
    r[0] >= Math.min(p[0], q[0]) &&
    r[0] <= Math.max(p[0], q[0]) &&
    r[1] >= Math.min(p[1], q[1]) &&
    r[1] <= Math.max(p[1], q[1]);
  const o1 = orientation(a, b, c),
    o2 = orientation(a, b, d),
    o3 = orientation(c, d, a),
    o4 = orientation(c, d, b);
  if (
    (o1 === 0 && between(a, b, c)) ||
    (o2 === 0 && between(a, b, d)) ||
    (o3 === 0 && between(c, d, a)) ||
    (o4 === 0 && between(c, d, b))
  )
    return true;
  return o1 * o2 < 0 && o3 * o4 < 0;
}
export const halfwayCrossings = (pairs, w) =>
  pairs.reduce(
    (n, p, i) => n + pairs.slice(i + 1).filter((q) => halfwayLinksCross(p, q, w)).length,
    0
  );
export const halfwayCanAddLink = (level, pairs, pair) =>
  !level.noCrossings || pairs.every((existing) => !halfwayLinksCross(existing, pair, level.w));
export function halfwayOptions(l, a) {
  return l.hollow.flatMap((b) => {
    const [x, y] = midpoint(a, b, l.w);
    const diamond = l.c.findIndex(([dx, dy]) => x === dx && y === dy);
    return diamond < 0 ? [] : [{ b, diamond }];
  });
}

export function solveHalfway(l, pairs = [], { limit = 2, budget = 60000 } = {}) {
  const solutions = [],
    assignments = new Map(),
    ends = new Set(),
    diamonds = new Set();
  const domains = new Map(l.solid.map((a) => [a, halfwayOptions(l, a)]));
  let nodes = 0,
    exhaustive = true;
  for (const [a, b] of pairs) {
    const found = domains.get(a)?.find((x) => x.b === b);
    if (
      !found ||
      assignments.has(a) ||
      ends.has(b) ||
      diamonds.has(found.diamond) ||
      !halfwayCanAddLink(l, [...assignments], [a, b])
    )
      return { solutions, nodes, exhaustive };
    assignments.set(a, b);
    ends.add(b);
    diamonds.add(found.diamond);
  }
  function visit() {
    if (solutions.length >= limit || !exhaustive) return;
    if (++nodes > budget) {
      exhaustive = false;
      return;
    }
    if (assignments.size === l.solid.length) {
      if (ends.size === l.hollow.length && diamonds.size === l.c.length)
        solutions.push(l.solid.map((a) => [a, assignments.get(a)]));
      return;
    }
    const remaining = l.solid
      .filter((x) => !assignments.has(x))
      .map((a) => [
        a,
        domains
          .get(a)
          .filter(
            (x) =>
              !ends.has(x.b) &&
              !diamonds.has(x.diamond) &&
              halfwayCanAddLink(l, [...assignments], [a, x.b])
          )
      ]);
    remaining.sort((a, b) => a[1].length - b[1].length);
    const [a, choices] = remaining[0];
    for (const { b, diamond } of choices) {
      assignments.set(a, b);
      ends.add(b);
      diamonds.add(diamond);
      visit();
      assignments.delete(a);
      ends.delete(b);
      diamonds.delete(diamond);
    }
  }
  visit();
  return { solutions, nodes, exhaustive: exhaustive && solutions.length < limit };
}

export function generateStride(seed, difficulty, { width, points } = {}) {
  const random = seeded(seed),
    rank = difficultyIndex(difficulty),
    w = width ?? [4, 5, 7][rank],
    length = points ?? [5, 8, 13][rank];
  for (let attempt = 0; attempt < 140; attempt++) {
    const start = random(w * w),
      path = [start],
      tiles = range(w * w);
    while (path.length < length) {
      const a = path.at(-1);
      const choices = tiles.filter((b) => {
        if (path.includes(b) || (row(a, w) !== row(b, w) && col(a, w) !== col(b, w))) return false;
        if (
          path.some((c) => c !== a && distance(a, c, w) + distance(c, b, w) === distance(a, b, w))
        )
          return false;
        return !path
          .slice(1)
          .some((d, i) => distance(path[i], b, w) + distance(b, d, w) === distance(path[i], d, w));
      });
      if (!choices.length) break;
      path.push(choices[random(choices.length)]);
    }
    if (path.length < length) continue;
    const c = path.slice(1).map((b, i) => distance(path[i], b, w));
    if (!c.some((x) => x > 1)) continue;
    const level = { w, start, points: [...path].sort((a, b) => a - b), c };
    const proof = solveStride(level);
    if (proof.exhaustive && proof.solutions.length === 1)
      return { level, assessment: { unique: true, nodes: proof.nodes, points: length } };
  }
  throw new Error('No validated Stride board for this seed');
}

export function generateHalfway(seed, difficulty, { width, pairs } = {}) {
  const random = seeded(seed),
    rank = difficultyIndex(difficulty),
    w = width ?? [4, 6, 7][rank],
    length = pairs ?? [3, 6, 10][rank];
  for (let attempt = 0; attempt < 100; attempt++) {
    const cells = shuffle(range(w * w), random);
    const solid = cells.slice(0, length).sort((a, b) => a - b),
      partner = cells.slice(length, 2 * length),
      c = solid.map((a, i) => midpoint(a, partner[i], w));
    if (new Set(c.map((x) => x.join(','))).size !== length) continue;
    if (
      rank > 0 &&
      !solid.some((a, i) => row(a, w) !== row(partner[i], w) && col(a, w) !== col(partner[i], w))
    )
      continue;
    const level = {
      w,
      solid,
      hollow: partner.sort((a, b) => a - b),
      c: c.sort((a, b) => a[1] - b[1] || a[0] - b[0])
    };
    const proof = solveHalfway(level);
    if (proof.exhaustive && proof.solutions.length === 1)
      return { level, assessment: { unique: true, nodes: proof.nodes, pairs: length } };
  }
  throw new Error('No validated Halfway board for this seed');
}
