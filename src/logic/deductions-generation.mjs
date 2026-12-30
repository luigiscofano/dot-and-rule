// Geração determinística de fases e parâmetros de dificuldade.
import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import {
  distance,
  childShape,
  cascadeTrios,
  cornerTerms,
  sightRay,
  solveModel,
  certifyRipple
} from './deductions-core.mjs';

function makeCandidate(id, width, random, rank, dotsCount) {
  const cells = range(width * width),
    order = shuffle(cells, random);
  if (id === '08') {
    const filled = range(width).map(() => random(3));
    for (const [first, second] of cascadeTrios(width))
      filled.push(childShape(filled[first], filled[second]));
    return { w: width, givens: Object.fromEntries(filled.map((value, index) => [index, value])) };
  }
  if (id === '25') {
    const filled = cells.map(() => random(2));
    return {
      w: width,
      c: Object.fromEntries(
        range((width + 1) ** 2).map((index) => [
          index,
          cornerTerms(width, index).filter(([first, second]) => filled[first] === second).length
        ])
      )
    };
  }
  const count = dotsCount ?? [3, 4, 6][rank],
    dots = order.slice(0, count),
    remaining = order.slice(count);
  if (id === '03')
    return {
      w: width,
      count,
      c: Object.fromEntries(
        remaining.map((index) => [
          index,
          Math.min(...dots.map((otherIndex) => distance(index, otherIndex, width)))
        ])
      )
    };
  const c = Object.fromEntries(remaining.map((index) => [index, [0, 0]]));
  for (const index of remaining) {
    const rays = shuffle(range(8), random).map((k) => [k, sightRay(width, index, k, c).length]);
    // Escolhe uma pista que realmente cruza ao menos um ponto, quando existe.
    const [k, count] = rays.find(([, value]) => value > 0) ?? rays[0];
    c[index] = [k, count];
  }
  return { w: width, count, c };
}
export function generateDeduction(id, seed, difficulty, { width, minClues, dotsCount } = {}) {
  seeded(seed);
  const rank = difficultyIndex(difficulty);
  // Mistura sementes vizinhas antes de escolher a primeira casa.
  let x = Math.imul((seed ^ 0x6d2b79f5) >>> 0, 0x7feb352d);
  x = Math.imul(x ^ (x >>> 16), 0x846ca68b);
  const random = seeded((x ^ (x >>> 16)) >>> 0);
  // Só fases fixas especificam ajustes, sem mudar o aleatório por semente.
  const w = width ?? (id === '08' ? [4, 5, 7] : id === '25' ? [3, 4, 5] : [4, 5, 6])[rank];
  for (let attempt = 0; attempt < 6; attempt++) {
    const candidate = makeCandidate(id, w, random, rank, dotsCount),
      key = id === '08' ? 'givens' : 'c';
    const clues = candidate[key],
      indices = shuffle(Object.keys(clues), random);
    const minimum =
      minClues ?? (id === '08' ? [5, 6, 8] : id === '25' ? [7, 11, 16] : [5, 8, 11])[rank];
    let result = solveModel(id, candidate, undefined, undefined, true);
    if (!result.exhaustive || result.solutions.length !== 1) continue;
    let level = candidate;
    for (const index of indices) {
      if (Object.keys(level[key]).length <= minimum) break;
      const next = { ...level, [key]: { ...level[key] } };
      delete next[key][index];
      const tested = solveModel(id, next, undefined, undefined, true);
      if (tested.exhaustive && tested.solutions.length === 1) {
        level = next;
        result = tested;
      }
    }
    if (id === '03') {
      const certified = certifyRipple(level);
      level = certified.level;
      result = certified.proof;
    }
    return {
      level,
      evidence: {
        clues: Object.keys(level[key]).length,
        nodes: result.nodes,
        branches: result.branches,
        unique: result.exhaustive && result.solutions.length === 1
      }
    };
  }
  throw new Error('Não foi possível certificar um tabuleiro único');
}
