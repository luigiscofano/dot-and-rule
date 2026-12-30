import { readFileSync, writeFileSync } from 'node:fs';
import { campaign } from '../src/app/campaign.mjs';
import { campaignExpansion } from '../src/app/campaign-expansion.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { getLevel, newSession, won, hint } from '../src/app/session.mjs';
import { generateHalfway, solveHalfway } from '../src/logic/paired-routes.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { measure, compare } from './campaign-metrics.mjs';
import { scheduleSeed } from './daily-schedule.mjs';
import { halfwayDeductionProfile } from './halfway-deduction-profile.mjs';
const id = '24',
  old = campaignExpansion[id].map((e) => ({
    ...e,
    data: e.data ?? campaign.find((g) => g.id === id).levels.find((x) => x.number === e.number).data
  }));
const ledger = JSON.parse(readFileSync('data/daily-bootstrap.json'));
const occupied = new Set(Object.values(ledger.games[id]).map((x) => dailyFingerprint(id, x.level)));
for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86400000)
  occupied.add(dailyFingerprint(id, getLevel(legacyDailyPuzzle(new Date(t), id).key)));
// Preserva a introdução já acessível; os outros mapas são inéditos.
const anchors = old.slice(0, 10).map((e) => ({ ...e, measure: measure(id, e.data) }));
for (const e of old) occupied.add(dailyFingerprint(id, e.data));
const candidates = [];
const seenMeasure = new Set(anchors.map((e) => e.measure.join(',')));
for (const [w, pairs, sample] of [
  [4, 3, 100],
  [5, 4, 160],
  [5, 5, 200],
  [6, 5, 200],
  [6, 6, 250],
  [6, 7, 300],
  [7, 7, 300],
  [7, 8, 300],
  [7, 9, 300],
  [8, 9, 300],
  [8, 10, 400],
  [8, 11, 400],
  [8, 12, 500]
]) {
  for (let n = 0; n < sample; n++) {
    let data;
    try {
      data = generateHalfway(
        scheduleSeed('halfway-rebalance-v1/' + w + '/' + pairs + '/' + n),
        'hard',
        { width: w, pairs }
      ).level;
    } catch {
      continue;
    }
    const sig = dailyFingerprint(id, data);
    if (occupied.has(sig)) continue;
    const proof = solveHalfway(data),
      logical = halfwayDeductionProfile(data);
    if (
      !proof.exhaustive ||
      proof.solutions.length !== 1 ||
      !logical.solved ||
      logical.comparisons > 4 ||
      proof.nodes > 35
    )
      continue;
    const m = measure(id, data);
    if (compare(m, anchors.at(-1).measure) <= 0 || seenMeasure.has(m.join(',')) || m[0] > 64)
      continue;
    occupied.add(sig);
    seenMeasure.add(m.join(','));
    candidates.push({ data, measure: m, logical });
  }
}
candidates.sort((a, b) => compare(a.measure, b.measure));
const selected = [...anchors];
for (const [count, min, max] of [
  [15, 12, 18],
  [25, 19, 31],
  [25, 32, 44],
  [25, 45, 64]
]) {
  const eligible = candidates.filter((e) => e.measure[0] >= min && e.measure[0] <= max);
  if (eligible.length < count) throw new Error('Candidatos insuficientes');
  selected.push(
    ...Array.from(
      { length: count },
      (_, i) => eligible[Math.round((i * (eligible.length - 1)) / (count - 1))]
    )
  );
}
const result = Object.fromEntries(selected.slice(10).map((e, i) => [old[i + 10].number, e.data]));
for (const [i, e] of selected.entries())
  if (
    (i && compare(selected[i - 1].measure, e.measure) >= 0) ||
    won(id, e.data, newSession(e.data)) ||
    !hint(id, e.data, newSession(e.data))
  )
    throw new Error('Fase inválida ' + i);
writeFileSync(
  process.argv[2] ?? 'src/app/campaign-halfway-calibration.mjs',
  '// Gerado por tools/build-halfway-calibration.mjs. Os números estáveis continuam iguais.\nexport const halfwayCalibration=Object.freeze(' +
    JSON.stringify(result) +
    ');\n'
);
