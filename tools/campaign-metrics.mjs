import { randomScore } from '../src/logic/random-bands.mjs';
import { expertBenchmark, boardArea } from '../src/logic/expert-levels.mjs';
import { signals } from '../src/logic/difficulty-signals.mjs';

// Desempata usando a distribuição do trabalho no tabuleiro, não a semente.
function spatialLoad(id, l) {
  const spread = (cells) =>
    cells.reduce(
      (total, a, i) =>
        total +
        cells
          .slice(i + 1)
          .reduce(
            (n, b) =>
              n +
              Math.abs(Math.floor(a / l.w) - Math.floor(b / l.w)) +
              Math.abs((a % l.w) - (b % l.w)),
            0
          ),
      0
    );
  if (id === '02') return spread([...new Set(l.v.flat())]);
  if (id === '20') return l.v.reduce((n, a, i) => n + Math.abs(a - l.v[(i + 1) % l.w]), 0);
  if (id === '23') return spread(l.points);
  if (id === '24') return spread(l.solid) + spread(l.hollow);
  if (id === '03') return spread(Object.keys(l.c).map(Number));
  if (id === '29' || id === '30') return spread(Object.keys(l.givens).map(Number));
  return 0;
}
export const measure = (
  id,
  level,
  score = randomScore(id, level),
  pressure = expertBenchmark(id, level).pressure
) => [
  score,
  pressure,
  boardArea(id, level),
  ...Object.values(signals(id, level)),
  spatialLoad(id, level)
];
export function compare(a, b) {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}
