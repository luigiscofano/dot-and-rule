import { crownwakeCampaign } from '../src/app/campaign-crownwake.mjs';
import { crownwakeDaily } from '../src/app/daily-crownwake.mjs';
import {
  crownwakeDeduction,
  crownwakeFingerprint,
  crownwakeSolutionFingerprint,
  generateCrownwake
} from '../src/logic/crownwake.mjs';
import { scheduledTier, scheduleSeed, isExtremePressure } from './daily-schedule.mjs';

// O acervo persistente pode anteceder a revisão do motor. Conservamos cada
// data e faixa; trocamos apenas mapas da regra antiga (pistas nos assentos).
const legacy = (entry) =>
  Array.isArray(entry?.level?.clues) &&
  entry.level.clues.length > 0 &&
  entry.level.clues.every((c) => Number.isInteger(c.seat) && !Object.hasOwn(c, 'edge'));

export function migrateCrownwakeDailyLedger(ledger) {
  const entries = ledger.games?.['31'];
  if (!entries || !Object.values(entries).some(legacy)) return ledger;
  const migrated = { ...ledger, games: { ...ledger.games, '31': { ...entries } } };
  const dated = Object.entries(entries).sort(([a], [b]) => a.localeCompare(b));
  const published = crownwakeCampaign
    .map((e) => e.data)
    .concat(dated.filter(([, entry]) => !legacy(entry)).map(([, entry]) => entry.level));
  const keys = new Set(published.map(crownwakeFingerprint)),
    solutions = new Set(published.map(crownwakeSolutionFingerprint));
  const benchmark = crownwakeCampaign[9].evidence.score;
  const upperExpert = Math.max(
    ...crownwakeCampaign.filter((e) => e.difficulty === 'expert').map((e) => e.evidence.score)
  );
  for (const [date, entry] of dated) {
    if (!legacy(entry)) continue;
    const difficulty = entry.difficulty;
    if (difficulty !== scheduledTier(date, '31'))
      throw new Error('Faixa histórica incorreta no Crownwake: ' + date);
    // A reserva da revisão nova já foi certificada; usamos o mapa da data
    // se estiver livre. Para um acervo mais longo, geramos deterministicamente.
    const reserved = crownwakeDaily[date];
    let level = reserved?.[0] === difficulty ? reserved[1] : null;
    const available = (l) =>
      l && !keys.has(crownwakeFingerprint(l)) && !solutions.has(crownwakeSolutionFingerprint(l));
    if (!available(level)) {
      let generated = null;
      for (let attempt = 0; attempt < 16 && !generated; attempt++) {
        try {
          generated = generateCrownwake(
            scheduleSeed('crownwake-daily-v2/' + date + '/' + attempt),
            difficulty,
            { exclude: [...keys], excludeSolutions: [...solutions] }
          ).level;
        } catch {}
      }
      // Acervos muito antigos podem esgotar soluções circulares inéditas
      // em anéis pequenos; as pistas visíveis ainda têm de ser distintas.
      if (!generated)
        generated = generateCrownwake(
          scheduleSeed('crownwake-daily-v2-board/' + date),
          difficulty,
          { exclude: [...keys] }
        ).level;
      level = generated;
    }
    const proof = crownwakeDeduction(level);
    if (!proof.solved || keys.has(crownwakeFingerprint(level)))
      throw new Error('Mapa substituto não certificado: ' + date);
    if (difficulty === 'extreme' && !isExtremePressure(proof.score, benchmark, upperExpert))
      throw new Error('Pressão insuficiente na revisão do Crownwake: ' + date);
    keys.add(crownwakeFingerprint(level));
    solutions.add(crownwakeSolutionFingerprint(level));
    migrated.games['31'][date] = {
      ...entry,
      level,
      seed: 'certified-v2-' + date,
      attempts: 1,
      ...(difficulty === 'extreme' ? { pressure: proof.score, benchmark, upperExpert } : {})
    };
  }
  return migrated;
}
