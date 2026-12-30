// Geração determinística de fases e parâmetros de dificuldade.
import { seeded, shuffle, range } from './generate.mjs';
import { crownwakeDistance, solveCrownwake, crownwakeDeduction } from './crownwake-core.mjs';
import { crownwakeFingerprint, crownwakeSolutionFingerprint } from './crownwake-certification.mjs';

const ranks = ['easy', 'medium', 'hard', 'expert', 'extreme'];
const profile = [
  { sizes: [8, 9], crowns: [3, 4], density: 0.72 },
  { sizes: [10, 11], crowns: [4, 5], density: 0.61 },
  { sizes: [12, 13, 14], crowns: [5, 6], density: 0.52 },
  { sizes: [15, 16, 17], crowns: [6, 7], density: 0.46 },
  { sizes: [18, 19, 20], crowns: [7, 8], density: 0.4 }
];
export function generateCrownwake(
  seed,
  difficulty,
  { exclude = [], size, crowns, minClues, excludeSolutions = [] } = {}
) {
  const rank = ranks.indexOf(difficulty);
  if (rank < 0) throw new RangeError('Dificuldade inválida para Crownwake');
  const random = seeded(seed),
    p = profile[rank],
    excluded = new Set(exclude),
    blockedSolutions = new Set(excludeSolutions);
  for (let attempt = 0; attempt < 250; attempt++) {
    const count = size ?? p.sizes[random(p.sizes.length)],
      k = crowns ?? p.crowns[random(p.crowns.length)];
    const solution = Array(count).fill(2);
    shuffle(range(count), random)
      .slice(0, k)
      .forEach((index) => (solution[index] = 1));
    const full = range(count).map((edge) => ({ edge, value: crownwakeDistance(solution, edge) }));
    const level = {
      type: 'crownwake',
      size: count,
      w: count,
      h: 1,
      crowns: k,
      clues: [...full],
      solution
    };
    if (blockedSolutions.has(crownwakeSolutionFingerprint(level))) continue;
    if (solveCrownwake(level).length !== 1) continue;
    const target = minClues ?? Math.max(2, Math.ceil(count * p.density) + (random(3) - 1));
    for (const clue of shuffle(full, random)) {
      if (level.clues.length <= target) break;
      const previous = level.clues;
      level.clues = previous.filter((c) => c.edge !== clue.edge);
      if (solveCrownwake(level).length !== 1 || !crownwakeDeduction(level).solved)
        level.clues = previous;
    }
    const proof = crownwakeDeduction(level);
    if (!proof.solved || excluded.has(crownwakeFingerprint(level))) continue;
    return {
      level,
      evidence: {
        unique: true,
        deducible: true,
        seats: count,
        clues: level.clues.length,
        contradictions: proof.contradictions,
        trials: proof.trials,
        rounds: proof.rounds,
        score: proof.score
      }
    };
  }
  throw new Error('Não foi possível certificar um Crownwake novo');
}
