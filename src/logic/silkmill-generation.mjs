// Geração determinística de fases e parâmetros de dificuldade.
import { VALUES, geometry, paths } from './silkmill-core.mjs';
import { solveSilkMill } from './silkmill-solver.mjs';

function rng(seed) {
  let s = Number(seed) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const randomInt = (random, count) => Math.floor(random() * count);
function shuffled(random, array) {
  const copy = array.slice();
  for (let index = copy.length - 1; index > 0; index--) {
    const otherIndex = randomInt(random, index + 1);
    [copy[index], copy[otherIndex]] = [copy[otherIndex], copy[index]];
  }
  return copy;
}
export const SILK_SIZES = {
  easy: [3, 3],
  medium: [4, 3],
  hard: [4, 4],
  expert: [5, 4],
  extreme: [5, 5]
};
const mirrorRange = {
  easy: [0, 0],
  medium: [1, 3],
  hard: [4, 6],
  expert: [6, 9],
  extreme: [9, 12]
};
const minOpenMirror = { easy: 0, medium: 1, hard: 2, expert: 3, extreme: 4 };
const minOpen = { easy: 4, medium: 6, hard: 8, expert: 10, extreme: 12 };

function layout(width, height, mirrorCount, random) {
  const count = width * height,
    graph = geometry(width, height),
    indices = Array.from({ length: count }, (_, index) => index);
  for (let attempt = 0; attempt < 100; attempt++) {
    const mirror = new Set(shuffled(random, indices).slice(0, mirrorCount));
    const solution = indices.map((index) => (mirror.has(index) ? 3 : randomInt(random, 2) + 1));
    if (!solution.includes(1) || !solution.includes(2)) continue;
    const network = paths(graph);
    if (!solution.every((tile, index) => network.tile(graph.cells[index], tile))) continue;
    const roots = [...new Set(graph.margin.map(network.root))];
    const labels = shuffled(
        random,
        roots.map((_, index) => 1 + (index % 3))
      ),
      byRoot = new Map(roots.map((rowIndex, index) => [rowIndex, labels[index]]));
    const boundary = graph.margin.map((edge) => byRoot.get(network.root(edge)));
    return {
      solution,
      inp: boundary.slice(0, width + height),
      out: boundary.slice(width + height)
    };
  }
  return null;
}

export function generateSilkMill(seed, difficulty = 'medium') {
  const [width, height] = SILK_SIZES[difficulty] ?? SILK_SIZES.medium,
    random = rng(seed),
    count = width * height;
  const tier = Object.hasOwn(mirrorRange, difficulty) ? difficulty : 'medium',
    range = mirrorRange[tier],
    minimum = minOpenMirror[tier];
  const indices = Array.from({ length: count }, (_, index) => index);
  // A proporção de curvas espelhadas orienta a geração, não a validação.
  // As peças abertas obrigatórias surgem da unicidade das pistas.
  for (let round = 0; round < 100; round++) {
    const mirrors = range[0] + randomInt(random, range[1] - range[0] + 1);
    const design = layout(width, height, mirrors, random);
    if (!design) continue;
    const { solution, inp: inputSymbols, out: outputSymbols } = design,
      tiles = tier === 'easy' ? [1, 2] : VALUES;
    const level = {
      w: width,
      h: height,
      inp: inputSymbols,
      out: outputSymbols,
      givens: {},
      solution,
      kind: 'silkmill',
      tiles: tiles.slice()
    };
    const order = shuffled(random, indices),
      protectedMirrors = new Set(order.filter((index) => solution[index] === 3).slice(0, minimum));
    const canFix = (index) => !Object.hasOwn(level.givens, index) && !protectedMirrors.has(index);
    const initial =
      tier === 'easy'
        ? randomInt(random, 4) + 1
        : Math.max(1, Math.floor(count * 0.2) + randomInt(random, 3));
    for (const index of order.filter(canFix).slice(0, initial))
      level.givens[index] = solution[index];
    for (let add = 0; add < count; add++) {
      const proof = solveSilkMill(level, {}, { limit: 2, budget: 5000 });
      if (proof.exhaustive && proof.solutions.length === 1) {
        // Reduz pistas redundantes até um limite adequado à faixa.
        for (const index of order.filter((index) => Object.hasOwn(level.givens, index))) {
          if (tier === 'easy' && Object.keys(level.givens).length <= initial) break;
          const value = level.givens[index];
          delete level.givens[index];
          const reduced = solveSilkMill(level, {}, { limit: 2, budget: 5000 });
          if (!reduced.exhaustive || reduced.solutions.length !== 1) level.givens[index] = value;
        }
        if (count - Object.keys(level.givens).length < minOpen[tier]) break;
        return level;
      }
      const alt = proof.solutions.find((s) => s.some((value, index) => value !== solution[index]));
      const next = order.find((index) => canFix(index) && (!alt || alt[index] !== solution[index]));
      if (next === undefined) break;
      level.givens[next] = solution[next];
    }
  }
  throw new Error('Não foi possível certificar um tear nesta semente.');
}
