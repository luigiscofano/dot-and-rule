import { games, difficulties, getLevel, newSession, won } from '../src/app/session.mjs';
import { pickCalibrated, randomCuts, profileFits } from '../src/logic/random-bands.mjs';
import { puzzleProof } from '../src/logic/expert-profile.mjs';
import { boardArea, expertBenchmark } from '../src/logic/expert-levels.mjs';
import { expertCuts } from '../src/logic/expert-cuts.mjs';
import { quantiles } from './difficulty-bands.mjs';

const seeds = Number(process.argv.find((x) => x.startsWith('--seeds='))?.split('=')[1] ?? 100);
if (!Number.isInteger(seeds) || seeds < 2 || seeds > 1000)
  throw new Error('Use entre 2 e 1000 sementes por faixa');
const offsets = [0, 170003];
const experiments = offsets.map((offset) => {
  const rows = games.map((game) => {
    const tiers = difficulties.map((difficulty) => {
      let attempts = 0,
        maxAttempts = 0,
        misses = 0,
        reserve = 0;
      const outcomes = [],
        pressures = [],
        campaignPressures = [];
      const chosen = new Set();
      for (let i = 0; i < seeds; i++) {
        const initial = Math.imul(i + 1 + offset, 2654435761) >>> 0;
        const result = pickCalibrated(game, difficulty, initial, (l) =>
          won(game.id, l, newSession(l))
        );
        if (!result) {
          misses++;
          continue;
        }
        const {
          seed,
          level,
          score,
          pressure,
          campaignPressure,
          fromReserve,
          attempts: used
        } = result;
        const restored = getLevel(game.id + ':' + difficulty + ':' + seed);
        if (JSON.stringify(restored) !== JSON.stringify(level))
          throw new Error('Semente não reabriu o mesmo tabuleiro');
        if (!profileFits(game.id, difficulty, { score, pressure, campaignPressure }))
          throw new Error('Fase fora da faixa');
        if (!puzzleProof(game.id, level).unique)
          throw new Error('Fase sem prova de unicidade: ' + game.id);
        if (difficulty === 'expert') {
          const baseline = expertBenchmark(game.id, game.finalLevel);
          if (boardArea(game.id, level) < baseline.area || campaignPressure < baseline.pressure)
            throw new Error('Fase abaixo do nível 10: ' + game.id);
          campaignPressures.push(campaignPressure);
        }
        chosen.add(JSON.stringify(level));
        attempts += used;
        reserve += Number(fromReserve);
        maxAttempts = Math.max(maxAttempts, used);
        outcomes.push(score);
        pressures.push(pressure);
      }
      return {
        difficulty,
        misses,
        reserve,
        unique: chosen.size,
        maxAttempts,
        averageAttempts: outcomes.length ? attempts / outcomes.length : null,
        baseline: difficulty === 'expert' ? expertBenchmark(game.id, game.finalLevel) : null,
        campaignPressures: campaignPressures.length ? quantiles(campaignPressures) : null,
        scores: outcomes.length ? quantiles(outcomes) : null,
        pressures: pressures.length ? quantiles(pressures) : null
      };
    });
    return {
      id: game.id,
      name: game.title,
      cuts: randomCuts[game.id],
      expertCut: expertCuts[game.id],
      tiers
    };
  });
  return { offset, rows };
});
const tiers = experiments.flatMap((e) => e.rows.flatMap((r) => r.tiers));
const misses = tiers.reduce((n, r) => n + r.misses, 0);
console.log(
  JSON.stringify(
    {
      batches: offsets.length,
      seedsPerTier: seeds,
      requests: tiers.length * seeds,
      misses,
      maximumAttempts: Math.max(...tiers.map((r) => r.maxAttempts)),
      experiments
    },
    null,
    2
  )
);
if (misses) process.exitCode = 1;
