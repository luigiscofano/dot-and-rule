import { solveInflow, checkInflow } from './inflow.mjs';
import { solveTandem } from './tandem.mjs';
import { solveSplitVote } from './split-vote.mjs';
import { orthogonal } from './search.mjs';

export const range = (n) => Array.from({ length: n }, (_, i) => i);
const neighbors = (i, w, h = w) =>
  [i - w, i + 1, i + w, i - 1].filter((j) => j >= 0 && j < w * h && orthogonal(i, j, w));
export const difficultyIndex = (difficulty) => {
  const index = ['easy', 'medium', 'hard'].indexOf(difficulty);
  if (index < 0) throw new RangeError('Invalid difficulty');
  return index;
};

// A semente se repete em qualquer navegador; não depende de horário nem idioma.
export function seeded(seed) {
  if (!(Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff))
    throw new RangeError('Seed must be an unsigned 32-bit integer');
  let state = seed >>> 0;
  return (max) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 0x100000000) * max);
  };
}

export function shuffle(values, random) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = random(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function inflowCandidate(rank, random, options) {
  const w = options.width ?? [3, 4, 5][rank],
    h = options.height ?? [3, 4, 5][rank],
    n = w * h;
  const root = random(n),
    depth = Array(n).fill(-1),
    links = Array(n).fill(-1);
  depth[root] = 0;
  const frontier = neighbors(root, w, h).map((j) => [root, j]);
  while (frontier.length) {
    const [from, to] = frontier.splice(random(frontier.length), 1)[0];
    if (depth[to] >= 0) continue;
    links[to] = from;
    depth[to] = depth[from] + 1;
    for (const next of neighbors(to, w, h)) if (depth[next] < 0) frontier.push([to, next]);
  }
  const extra = range(n).flatMap((i) =>
    neighbors(i, w, h)
      .filter((j) => i < j && links[i] !== j && links[j] !== i)
      .map((j) => [i, j])
  );
  const channels = links
    .flatMap((from, i) => (from < 0 ? [] : [[Math.min(i, from), Math.max(i, from)]]))
    .concat(shuffle(extra, random).slice(0, options.extra ?? [1, 4, 9][rank]))
    .sort(([a, b], [c, d]) => a - c || b - d);
  const candidates = shuffle(
    range(n).filter((i) => i !== root),
    random
  ).sort((a, b) => depth[b] - depth[a]);
  const clues = Object.fromEntries(
    candidates.slice(0, options.clues ?? [4, 5, 6][rank]).map((i) => [i, depth[i]])
  );
  const level = { w, h, root, channels, clues };
  if (!checkInflow(level, links).valid)
    throw new Error('Generated routing did not satisfy the clues');
  return {
    level,
    evidence: {
      openNodes: n - 1,
      redundantChannels: channels.length - n + 1,
      maxDepth: Math.max(...depth)
    }
  };
}

export function generateInflow(seed, difficulty, options = {}) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed);
  for (let attempt = 0; attempt < 30; attempt++) {
    const result = inflowCandidate(rank, random, options);
    const proof = solveInflow(result.level, { budget: 3500 });
    if (proof.links && checkInflow(result.level, proof.links).valid)
      return { ...result, evidence: { ...result.evidence, nodes: proof.nodes } };
  }
  throw new Error('Could not prove an Inflow routing within the generation limit');
}

const unique = (result) => result.exhaustive && result.solutions.length === 1;

export function generateSplitVote(seed, difficulty, options = {}) {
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
      q[i] = sum < 2 ? 1 : sum > 2 ? 3 : 2;
    }
    const level = { w, q, givens: Object.fromEntries(cells.map((i) => [i, target[i]])) };
    const minimumOpen = options.minimumOpen ?? [4, 8, 14][rank],
      targetOpen = options.targetOpen ?? minimumOpen + rank;
    for (const i of shuffle(cells, random)) {
      if (cells.length - Object.keys(level.givens).length >= targetOpen) break;
      delete level.givens[i];
      // Só retire uma pista fixa se as cotas ainda determinarem todas as casas.
      if (!unique(solveSplitVote(level, {}, { budget: 1 }))) level.givens[i] = target[i];
    }
    const open = cells.length - Object.keys(level.givens).length;
    if (open < minimumOpen) continue;
    const proof = solveSplitVote(level);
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

function regionMap(w, pairs, random) {
  const z = Array(w * w).fill(-1);
  pairs.forEach((pair, region) =>
    pair.forEach((i) => {
      z[i] = region;
    })
  );
  const frontier = pairs.flatMap((pair, region) =>
    pair.flatMap((i) => neighbors(i, w).map((j) => [region, j]))
  );
  while (frontier.length) {
    const [region, i] = frontier.splice(random(frontier.length), 1)[0];
    if (z[i] >= 0) continue;
    z[i] = region;
    frontier.push(
      ...neighbors(i, w)
        .filter((j) => z[j] < 0)
        .map((j) => [region, j])
    );
  }
  return z;
}

// Semente de alta densidade: pares em faixas alternadas, sem contato
// ortogonal entre pares. Sorteio de orientação e expansão de regiões
// mantêm mapas distintos; o mesmo solucionador prova a remoção de pistas.
function denseTandemPairs(w, random) {
  const offset = random(4),
    orientation = random(8);
  const transform = (i) => {
    let r = Math.floor(i / w),
      c = i % w;
    if (orientation & 1) [r, c] = [c, r];
    if (orientation & 2) r = w - 1 - r;
    if (orientation & 4) c = w - 1 - c;
    return r * w + c;
  };
  const pairs = range(w).flatMap((r) =>
    range(w - 1)
      .filter((c) => (c + 2 * r) % 4 === offset)
      .map((c) => [transform(r * w + c), transform(r * w + c + 1)])
  );
  return shuffle(pairs, random);
}

export function generateTandem(seed, difficulty, options = {}) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed),
    w = options.width ?? [4, 5, 7][rank];
  const cells = range(w * w),
    count = options.regions ?? [3, 4, 7][rank];
  const targetOpen = options.targetOpen ?? [4, 7, 11][rank],
    minimumOpen = options.minimumOpen ?? [3, 5, 8][rank];
  const allPairs = cells.flatMap((a) =>
    neighbors(a, w)
      .filter((b) => b > a)
      .map((b) => [a, b])
  );
  for (let attempt = 0; attempt < 240; attempt++) {
    const pairs = [];
    for (const pair of options.dense ? denseTandemPairs(w, random) : shuffle(allPairs, random)) {
      if (
        pairs.some((prior) => prior.some((a) => pair.some((b) => a === b || orthogonal(a, b, w))))
      )
        continue;
      pairs.push(pair);
      if (pairs.length === count) break;
    }
    if (pairs.length < count) continue;
    const z = regionMap(w, pairs, random);
    const level = { w, z, g: pairs.flat() };
    for (const cell of shuffle(level.g, random)) {
      if (count * 2 - level.g.length >= targetOpen) break;
      const remaining = level.g.filter((i) => i !== cell);
      if (unique(solveTandem({ ...level, g: remaining }))) level.g = remaining;
    }
    const open = count * 2 - level.g.length;
    if (open < minimumOpen) continue;
    const proof = solveTandem(level);
    if (unique(proof))
      return { level, evidence: { open, count, nodes: proof.nodes, deductions: proof.deductions } };
  }
  throw new Error('Could not generate a unique Tandem within the attempt limit');
}
