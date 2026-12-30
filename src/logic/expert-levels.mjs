import { signals } from './difficulty-signals.mjs';
import { difficultyPressure, puzzleProof } from './expert-profile.mjs';

export const expertSeedPrefix = 'v3-';

// Cada configuração usa os parâmetros da própria mecânica, não um
// multiplicador de tamanho aplicado a todos os tabuleiros.
export const expertOptions = Object.freeze({
  '01': { width: 10, count: 27 },
  '02': { width: 10, shared: 40, unique: 29 },
  '03': { width: 7, minClues: 7, dotsCount: 6 },
  '04': { width: 10, height: 7, stripes: 13 },
  '06': { width: 7, height: 6 },
  '07': { width: 9 },
  '08': { width: 9, minClues: 11 },
  '10': { width: 9 },
  '11': { width: 9, steps: 26, expert: true },
  '12': { clues: 4 },
  '13': { width: 8, height: 8, removalTrials: 28 },
  '14': { width: 6, clues: 4 },
  '17': { size: 9, clues: 14 },
  '20': { width: 16 },
  '21': { width: 9, open: 58 },
  '22': { width: 9, rectangles: 18 },
  '23': { width: 9, points: 21 },
  '24': { width: 9, pairs: 20 },
  '25': { width: 9, minClues: 18 },
  '26': { width: 8, tracks: 20 },
  '27': { width: 7, minClues: 11, dotsCount: 9 },
  '28': { width: 9, regions: 16, minimumOpen: 24, targetOpen: 30 },
  '29': { width: 8, minimumOpen: 46, targetOpen: 50 },
  '30': { expert: true }
});

export function boardArea(id, { w, h }) {
  return ['12', '20'].includes(id) ? w : w * (h ?? w);
}

// A escala anterior usa médias para separar tabuleiros do mesmo tamanho.
// Agora também contamos quantas vezes as dependências ocorrem na fase toda.
export function expertPressure(id, level, proof, pressure = difficultyPressure(id, level, proof)) {
  if (['05', '11', '18', '23'].includes(id)) return pressure * ((proof.solution?.length ?? 1) - 1);
  if (['03', '07', '13', '22', '25'].includes(id)) {
    const x = signals(id, level);
    if (id === '07') return x.overlappingConstraints;
    if (id === '13') return x.candidateEdges + 2 * x.clueGaps;
    if (id === '22') return x.overlaps + x.candidates;
    return 4 * x.remaining + x.rounds * x.open + 2 * x.branches;
  }
  return pressure;
}

// Cache em memória: a fase 10 não muda entre pedidos no mesmo worker.
const benchmarks = new WeakMap();
export function expertBenchmark(id, level) {
  if (!benchmarks.has(level)) {
    benchmarks.set(level, {
      area: boardArea(id, level),
      pressure: expertPressure(id, level, puzzleProof(id, level))
    });
  }
  return benchmarks.get(level);
}
