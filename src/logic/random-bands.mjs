import { boardArea, expertBenchmark, expertPressure, expertSeedPrefix } from './expert-levels.mjs';
import { difficultyIndex } from './generate.mjs';
import { perceptionScore, signals } from './difficulty-signals.mjs';
import { difficultyPressure, puzzleProof } from './expert-profile.mjs';
import { generateInflowSeeded, inflowSeedPrefix } from './inflow-seeded.mjs';
import { expertCuts } from './expert-cuts.mjs';
import { extremeCalibration, extremeSeedPrefix } from './extreme-random.mjs';
import { reserveSeeds } from './random-reserve.mjs';

// Cortes editoriais v1: ponto médio entre as medianas das duas amostras
// de referência para cada par de faixas adjacentes.
export const randomCuts = Object.freeze({
  '31': [95000, 115000],
  '32': [1100000000, 1400000000],
  '01': [45, 85], // Mirror Line
  '02': [60, 133], // Blackout
  '03': [38, 53], // Ripple
  '04': [32, 55], // Rigid Line
  '06': [35, 65], // Inflow
  '07': [29, 45], // Underpass
  '08': [17, 34], // Cascade
  '10': [175, 369], // Misprint
  '11': [24, 36], // Skip Turn
  '12': [31, 44], // Pulse Ring
  '13': [52, 102], // Seams
  '17': [19, 36], // Margin
  '20': [13, 27], // Dial
  '21': [27, 59], // Wave
  '22': [35, 48], // Perforate
  '23': [14, 24], // Stride
  '24': [14, 30], // Halfway
  '25': [19, 29], // Slantwise
  '26': [22, 46], // Odd Tracks
  '27': [97, 144], // Sight Line
  '28': [17, 30], // Tandem
  '29': [17, 34], // Split Vote
  '30': [29, 42] // Backbeat
});

export const randomAttempts = 32;

export function randomScore(id, level) {
  return perceptionScore[id](signals(id, level));
}

export function scoreFits(id, difficulty, score) {
  if (!Number.isFinite(score) || score < 0) return false;
  const [easyMax, mediumMax] = randomCuts[id];
  const tier = difficultyIndex(['expert', 'extreme'].includes(difficulty) ? 'hard' : difficulty);
  if (tier === 0) return score <= easyMax;
  if (tier === 1) return score > easyMax && score <= mediumMax;
  return score > mediumMax;
}

// Difícil mantém o corte antigo. Muito difícil usa a calibração da
// campanha: a pressão nova não é comparável diretamente ao corte antigo.
export function profileFits(id, difficulty, { score, pressure, campaignPressure }) {
  if (['31', '32'].includes(id)) {
    if (!scoreFits(id, difficulty, score) || !Number.isFinite(pressure)) return false;
    return difficulty === 'expert'
      ? campaignPressure > expertCuts[id] && campaignPressure <= extremeCalibration[id].cut
      : difficulty === 'extreme'
        ? campaignPressure > extremeCalibration[id].cut
        : difficulty === 'hard'
          ? campaignPressure === undefined && pressure <= expertCuts[id]
          : true;
  }
  if (!scoreFits(id, difficulty, score)) return false;
  if (difficulty === 'expert') return Number.isFinite(campaignPressure);
  if (difficulty === 'extreme')
    return Number.isFinite(campaignPressure) && campaignPressure > extremeCalibration[id]?.cut;
  if (difficulty === 'hard')
    return (
      campaignPressure === undefined && Number.isFinite(pressure) && pressure <= expertCuts[id]
    );
  return true;
}

// A reserva também passa pela mesma prova e pelo mesmo corte; ela não
// contém respostas nem autoriza cair para outra faixa.
export function evaluateCandidate(game, difficulty, n, isSolved) {
  if (['31', '32'].includes(game.id)) {
    try {
      const { level, evidence } = game.generate(n, difficulty);
      if (isSolved(level) || game.isPublishedLevel(level)) return null;
      const score = evidence.score;
      const prefix =
        difficulty === 'extreme'
          ? extremeSeedPrefix
          : difficulty === 'expert'
            ? expertSeedPrefix
            : '';
      const campaignPressure = ['expert', 'extreme'].includes(difficulty) ? score : undefined;
      const profile = { score, pressure: score, campaignPressure };
      if (!profileFits(game.id, difficulty, profile) || !puzzleProof(game.id, level).unique)
        return null;
      return { level, seed: prefix ? prefix + n : n, ...profile };
    } catch {
      return null;
    }
  }
  let level;
  try {
    ({ level } =
      difficulty === 'extreme'
        ? game.generateExtreme(n)
        : difficulty === 'expert'
          ? game.generateExpert(n)
          : game.id === '06'
            ? generateInflowSeeded(n, difficulty)
            : game.generate(n, difficulty));
  } catch {
    return null;
  }
  if (isSolved(level) || (difficulty === 'extreme' && game.isPublishedLevel?.(level))) return null;
  const score = randomScore(game.id, level);
  if (!scoreFits(game.id, difficulty, score)) return null;
  const proof = puzzleProof(game.id, level);
  if (!proof.unique) return null;
  const pressure = difficultyPressure(game.id, level, proof);
  let campaignPressure;
  if (['expert', 'extreme'].includes(difficulty)) {
    const baseline = expertBenchmark(game.id, game.finalLevel);
    campaignPressure = expertPressure(game.id, level, proof, pressure);
    if (boardArea(game.id, level) < baseline.area || campaignPressure < baseline.pressure)
      return null;
  }
  if (!profileFits(game.id, difficulty, { score, pressure, campaignPressure })) return null;
  const prefix =
    difficulty === 'extreme'
      ? extremeSeedPrefix
      : difficulty === 'expert'
        ? expertSeedPrefix
        : game.id === '06'
          ? inflowSeedPrefix
          : '';
  return {
    seed: prefix ? prefix + n : n,
    level,
    score,
    pressure,
    ...(campaignPressure === undefined ? {} : { campaignPressure })
  };
}

export function pickCalibrated(game, difficulty, start, isSolved) {
  if (!Number.isInteger(start) || start < 0 || start > 0xffffffff)
    throw new RangeError('Semente inicial inválida');
  difficultyIndex(['expert', 'extreme'].includes(difficulty) ? 'hard' : difficulty);
  if (['31', '32'].includes(game.id)) {
    const reserve =
      difficulty === 'extreme'
        ? extremeCalibration[game.id].reserve
        : (reserveSeeds[game.id]?.[difficulty] ?? []);
    const attempts = 32 - reserve.length;
    for (let attempt = 0; attempt < 32; attempt++) {
      const n =
        attempt >= attempts
          ? reserve[((start % reserve.length) + attempt - attempts) % reserve.length]
          : (start + Math.imul(attempt, 277803737)) >>> 0;
      const candidate = evaluateCandidate(game, difficulty, n, isSolved);
      if (candidate)
        return { ...candidate, attempts: attempt + 1, fromReserve: attempt >= attempts };
    }
    return null;
  }
  if (!Object.hasOwn(randomCuts, game.id)) throw new RangeError('Jogo sem faixa calibrada');
  const reserve =
    difficulty === 'extreme'
      ? (extremeCalibration[game.id]?.reserve ?? [])
      : (reserveSeeds[game.id]?.[difficulty] ?? []);
  const limit =
    difficulty === 'extreme'
      ? Math.min(6, randomAttempts - reserve.length)
      : randomAttempts - reserve.length;
  for (let attempt = 0; attempt < limit + reserve.length; attempt++) {
    const fromReserve = attempt >= limit;
    const n = fromReserve
      ? reserve[((start % reserve.length) + attempt - limit) % reserve.length]
      : (start + Math.imul(attempt, 277803737)) >>> 0;
    const result = evaluateCandidate(game, difficulty, n, isSolved);
    if (result) return { ...result, attempts: attempt + 1, fromReserve };
  }
  return null;
}
