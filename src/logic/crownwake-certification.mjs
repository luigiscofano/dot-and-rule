// Identidade canônica das fases e evidências para certificação.
import { solveCrownwake } from './crownwake-core.mjs';

const rotations = (first) =>
  first.map((_, index) => first.slice(index).concat(first.slice(0, index)).join(','));
export function crownwakeFingerprint(level) {
  const clues = Array(level.size).fill(0);
  level.clues.forEach((clue) => (clues[clue.edge] = clue.value));
  return [
    level.size,
    level.crowns,
    rotations(clues)
      .concat(rotations([...clues].reverse()))
      .sort()[0]
  ].join(':');
}
export function crownwakeSolutionFingerprint(level) {
  const solution = level.solution ?? solveCrownwake(level, { limit: 1 })[0];
  return solution
    ? [
        level.size,
        level.crowns,
        rotations(solution)
          .concat(rotations([...solution].reverse()))
          .sort()[0]
      ].join(':')
    : null;
}
