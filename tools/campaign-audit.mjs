import { campaign } from '../src/app/campaign.mjs';
import { gameFor, newSession, won } from '../src/app/session.mjs';
import { signals } from './difficulty-signals.mjs';

// A auditoria da edição jogável ignora as fases mantidas apenas no acervo.
const result = campaign
  .filter(({ id }) => gameFor(id))
  .map(({ id, levels }) => {
    const records = levels.map(({ number, originalLevel, seed, data }) => ({
      number,
      anchor: originalLevel ?? null,
      seed: seed ?? null,
      signals: signals(id, data),
      completeAtStart: won(id, data, newSession(data))
    }));
    const primary = Object.keys(records[0].signals)[0];
    const inversions = records
      .slice(1)
      .filter((r, i) => r.signals[primary] < records[i].signals[primary])
      .map((r) => [r.number - 1, r.number]);
    return { id, game: gameFor(id).title, primary, inversions, records };
  });
console.log(JSON.stringify(result, null, 2));
if (
  result.some((g) =>
    g.records.some(
      (r) => r.completeAtStart || Object.values(r.signals).some((n) => !Number.isFinite(n))
    )
  )
)
  process.exitCode = 1;
