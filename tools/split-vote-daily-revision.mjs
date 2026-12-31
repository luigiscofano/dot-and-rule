import { campaignLevels } from '../src/app/campaign-order.mjs';
import { dailyArchiveStart, dailyV3Start, legacyDailyPuzzle } from '../src/app/daily-menu.mjs';
import { gameFor, getLevel, newSession, won } from '../src/app/session.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';
import { evaluateCandidate } from '../src/logic/random-bands.mjs';
import { expertBenchmark, expertPressure } from '../src/logic/expert-levels.mjs';
import { puzzleProof } from '../src/logic/expert-profile.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { isExtremePressure, scheduleSeed } from './daily-schedule.mjs';

const id = '29',
  key = (level) => dailyFingerprint(id, level);
const certified = (level) => {
  const p = solveSplitVote(level, {}, { budget: 1 });
  return p.exhaustive && p.solutions.length === 1;
};

// O acervo independente do GitHub Pages pode ultrapassar o bootstrap.
// Verificamos as pistas de todas as datas e preservamos mapas já dedutíveis.
export function migrateSplitVoteDailyLedger(ledger) {
  if (!ledger.games?.[id]) return ledger;
  const entries = Object.entries(ledger.games[id]).sort(([a], [b]) => a.localeCompare(b));
  const game = gameFor(id),
    isSolved = (l) => won(id, l, newSession(l));
  const benchmark = expertBenchmark(id, game.finalLevel).pressure;
  const strengths = Array.from({ length: 64 }, (_, i) =>
    evaluateCandidate(game, 'expert', scheduleSeed('faixa-referencia/' + id + '/' + i), isSolved)
  )
    .filter(Boolean)
    .map((c) => c.campaignPressure)
    .sort((a, b) => a - b);
  if (strengths.length < 4) throw Error('Split Vote: amostra Muito difícil insuficiente.');
  const upperExpert = strengths[Math.floor(strengths.length * 0.75)];
  const seen = new Set(campaignLevels(id).map((e) => key(e.data)));
  for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86400000) {
    seen.add(key(getLevel(legacyDailyPuzzle(new Date(t), id).key)));
  }
  const retained = new Set();
  for (const [date, e] of entries) {
    if (!certified(e.level) || seen.has(key(e.level))) continue;
    const pressure =
      e.difficulty === 'extreme'
        ? expertPressure(id, e.level, puzzleProof(id, e.level))
        : undefined;
    if (e.difficulty === 'extreme' && !isExtremePressure(pressure, benchmark, upperExpert))
      continue;
    retained.add(date);
    seen.add(key(e.level));
  }
  const stock = {};
  for (const [date, e] of entries) {
    const { difficulty } = e;
    if (retained.has(date)) {
      stock[date] =
        difficulty === 'extreme'
          ? {
              ...e,
              pressure: expertPressure(id, e.level, puzzleProof(id, e.level)),
              benchmark,
              upperExpert
            }
          : e;
      continue;
    }
    let candidate, attempt;
    for (attempt = 0; attempt < 512; attempt++) {
      const next = evaluateCandidate(
        game,
        difficulty,
        scheduleSeed('split-vote-majority/' + date + '/' + attempt),
        isSolved
      );
      if (!next || seen.has(key(next.level))) continue;
      if (
        difficulty === 'extreme' &&
        !isExtremePressure(next.campaignPressure, benchmark, upperExpert)
      )
        continue;
      candidate = next;
      break;
    }
    if (!candidate) throw Error('Diário Split Vote sem mapa dedutível: ' + date);
    stock[date] = {
      difficulty,
      level: candidate.level,
      seed: candidate.seed,
      attempts: attempt + 1,
      ...(difficulty === 'extreme'
        ? { pressure: candidate.campaignPressure, benchmark, upperExpert }
        : {})
    };
    seen.add(key(candidate.level));
  }
  return { ...ledger, games: { ...ledger.games, [id]: stock } };
}
