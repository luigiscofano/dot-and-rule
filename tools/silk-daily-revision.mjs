import { silkMillCampaign } from '../src/app/campaign-silkmill.mjs';
import { silkMillDaily } from '../src/app/daily-silkmill.mjs';
import {
  generateSilkMill,
  silkMillEvidence,
  silkMillFingerprint,
  silkMillSolutionFingerprint
} from '../src/logic/silkmill.mjs';
import { isExtremePressure, scheduleSeed, scheduledTier } from './daily-schedule.mjs';

const begin = Date.UTC(2026, 11, 25),
  dayMs = 86400000;
const revised = (level) => Array.isArray(level?.tiles) && level.kind === 'silkmill';
const benchmark = silkMillCampaign[9].evidence.score;
let upperExpert;
function upper() {
  if (upperExpert === undefined) {
    const scores = Array.from(
      { length: 64 },
      (_, i) =>
        silkMillEvidence(generateSilkMill(scheduleSeed('faixa-referencia/32/' + i), 'expert')).score
    ).sort((a, b) => a - b);
    upperExpert = scores[Math.floor(scores.length * 0.75)];
  }
  return upperExpert;
}

// A branch de calendário prevalece sobre o bootstrap. A primeira
// publicação da revisão 2 deve portanto migrar também esse acervo, sem
// trocar a data ou a dificuldade, nem mexer nas entradas já revistas.
export function migrateSilkDailyLedger(ledger) {
  if (ledger.version !== 1 || !ledger.games) return ledger;
  const ongoing = ledger.games['32'] ?? {};
  const last = Object.values(ledger.games)
    .flatMap((entries) => Object.keys(entries))
    .sort()
    .at(-1);
  const end = Date.parse((last ?? '') + 'T00:00:00Z');
  if (!Number.isFinite(end) || end < begin) return ledger;
  const dates = Array.from({ length: Math.round((end - begin) / dayMs) + 1 }, (_, i) =>
    new Date(begin + i * dayMs).toISOString().slice(0, 10)
  );
  if (dates.every((date) => revised(ongoing[date]?.level))) return ledger;
  const boards = new Set(),
    solutions = new Set(),
    stock = { ...ongoing };
  const register = (l) => {
    boards.add(silkMillFingerprint(l));
    const s = silkMillSolutionFingerprint(l);
    if (s) solutions.add(s);
  };
  const novel = (l) =>
    !boards.has(silkMillFingerprint(l)) && !solutions.has(silkMillSolutionFingerprint(l));
  for (const { data } of silkMillCampaign) register(data);
  for (const { level } of Object.values(ongoing)) if (revised(level)) register(level);
  for (const date of dates) {
    if (revised(stock[date]?.level)) continue;
    const difficulty = scheduledTier(date, '32'),
      previous = stock[date];
    if (previous && previous.difficulty !== difficulty)
      throw Error('Faixa diária de Silk Mill incompatível com ' + date);
    let selected;
    const reserved = silkMillDaily[date];
    if (reserved?.[0] === difficulty && novel(reserved[1])) {
      const evidence = silkMillEvidence(reserved[1]);
      if (evidence.unique && evidence.solved)
        selected = { level: reserved[1], seed: reserved[2], attempts: reserved[3], evidence };
    }
    if (!selected)
      for (let attempt = 0; attempt < 1000; attempt++) {
        const seed = scheduleSeed('silkmill-v2/' + date + '/' + attempt);
        let level;
        try {
          level = generateSilkMill(seed, difficulty);
        } catch {
          continue;
        }
        if (!novel(level)) continue;
        const evidence = silkMillEvidence(level);
        if (
          !evidence.unique ||
          !evidence.solved ||
          (difficulty === 'extreme' && !isExtremePressure(evidence.score, benchmark, upper()))
        )
          continue;
        selected = { level, seed, attempts: attempt + 1, evidence };
        break;
      }
    if (!selected) throw Error('Diário Silk Mill sem mapa revisto: ' + date);
    const { level, seed, attempts, evidence } = selected;
    const prefix = difficulty === 'expert' ? 'v3-' : difficulty === 'extreme' ? 'vx1-' : '';
    if (difficulty === 'extreme' && !isExtremePressure(evidence.score, benchmark, upper()))
      throw Error('Pressão insuficiente após revisão: ' + date);
    stock[date] = {
      difficulty,
      level,
      seed: prefix ? prefix + seed : seed,
      attempts,
      ...(difficulty === 'extreme'
        ? { pressure: evidence.score, benchmark, upperExpert: upper() }
        : {})
    };
    register(level);
  }
  return { ...ledger, games: { ...ledger.games, '32': stock } };
}
