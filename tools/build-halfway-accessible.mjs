import { readFileSync, writeFileSync } from 'node:fs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { halfwayCalibration } from '../src/app/campaign-halfway-calibration.mjs';
import { halfwayRelaxed } from '../src/app/campaign-halfway-relaxed.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { getLevel } from '../src/app/session.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { compare } from './campaign-metrics.mjs';
import { scheduleSeed } from './daily-schedule.mjs';
import { candidate, symmetryKey } from './halfway-campaign-candidates.mjs';

const gameId = '24';
const levels = campaignLevels(gameId);
const ledger = JSON.parse(readFileSync('data/daily-bootstrap.json'));
const geometry = (level) => {
  const { noCrossings, ...visible } = level;
  return dailyFingerprint(gameId, visible);
};

// A nova edição não reutiliza os tabuleiros históricos, nem as rotações ou
// espelhos de outras fases desta mesma campanha.
const occupied = new Set(Object.values(ledger.games[gameId]).map((entry) => geometry(entry.level)));
for (let time = Date.parse(dailyArchiveStart); time < Date.parse(dailyV3Start); time += 86400000) {
  occupied.add(geometry(getLevel(legacyDailyPuzzle(new Date(time), gameId).key)));
}
for (const { number } of levels) {
  occupied.add(geometry(originalCampaignEntry(gameId, number).data));
  if (halfwayCalibration[number]) occupied.add(geometry(halfwayCalibration[number]));
  occupied.add(geometry(halfwayRelaxed[number]));
}

const profiles = [
  {
    name: 'easy',
    count: 10,
    widths: [3, 4],
    pairs: 1,
    gap: 1,
    cross: 0,
    extra: 0,
    restricted: true
  },
  {
    name: 'medium',
    count: 15,
    widths: [3, 4],
    pairs: 2,
    gap: 1,
    cross: 0,
    extra: 0,
    restricted: true
  },
  {
    name: 'hard',
    count: 25,
    widths: [4, 5],
    pairs: 2,
    gap: 2,
    cross: 0,
    extra: 1,
    restricted: false
  },
  {
    name: 'expert',
    count: 25,
    widths: [4, 5],
    pairs: 3,
    gap: 2,
    cross: 0,
    extra: 1,
    restricted: false
  },
  {
    name: 'extreme',
    count: 23,
    widths: [4, 5],
    pairs: 4,
    gap: 2,
    cross: 1,
    extra: 1,
    restricted: false
  },
  {
    name: 'extreme-finale',
    count: 2,
    widths: [4, 5],
    pairs: 4,
    gap: 2,
    cross: 2,
    extra: 2,
    restricted: false
  }
];
const selected = [];
const usedSymmetry = new Set();

function poolFor(profile) {
  const pool = [];
  const seen = new Set();
  const previous = selected.at(-1);
  for (const width of profile.widths) {
    for (let attempt = 0; attempt < (profile.name === 'extreme-finale' ? 20000 : 3000); attempt++) {
      const entry = candidate(
        width,
        profile.pairs,
        profile.gap,
        profile.cross,
        profile.name === 'extreme-finale',
        scheduleSeed('halfway-accessible-v3/' + profile.name + '/' + width + '/' + attempt),
        profile.restricted
      );
      if (!entry || entry.logic.candidates > profile.pairs + profile.extra) continue;
      const signature = geometry(entry.data);
      const symmetry = symmetryKey(entry.data);
      if (occupied.has(signature) || seen.has(symmetry) || usedSymmetry.has(symmetry)) continue;
      if (previous && compare(previous.metric, entry.metric) > 0) continue;
      seen.add(symmetry);
      pool.push(entry);
    }
  }
  // Empates são legítimos em tabuleiros igualmente simples; o desempate é
  // determinístico e independente do idioma configurado no sistema.
  pool.sort((a, b) => {
    const difference = compare(a.metric, b.metric);
    if (difference) return difference;
    const first = symmetryKey(a.data),
      second = symmetryKey(b.data);
    return first < second ? -1 : first > second ? 1 : 0;
  });
  return pool;
}

function choose(profile, pool) {
  if (profile.name === 'extreme-finale') {
    // Os dois exemplos finais ainda demonstram losangos compartilhados,
    // mas com apenas quatro pares e sem precisar adivinhar.
    for (const double of pool.filter((entry) => entry.shared === 2)) {
      const single = pool.find(
        (entry) => entry.shared === 1 && compare(entry.metric, double.metric) <= 0
      );
      if (single) return [single, double];
    }
    throw Error('Não foram encontrados os dois exemplos finais de sobreposição.');
  }

  // Deixa margem para que a faixa seguinte possa começar de forma gradual.
  const usable =
    profile.name === 'medium'
      ? pool.slice(0, Math.max(profile.count, Math.floor(pool.length * 0.55)))
      : profile.name === 'extreme'
        ? pool.slice(0, Math.max(profile.count, Math.floor(pool.length * 0.7)))
        : pool;
  if (usable.length < profile.count)
    throw Error(profile.name + ': faltam candidatos, ' + usable.length);
  return Array.from(
    { length: profile.count },
    (_, index) => usable[Math.round((index * (usable.length - 1)) / (profile.count - 1))]
  );
}

for (const profile of profiles) {
  const pool = poolFor(profile);
  const chosen = choose(profile, pool);
  for (const entry of chosen) {
    const previous = selected.at(-1);
    if (previous && compare(previous.metric, entry.metric) > 0) {
      throw Error('Progressão invertida: ' + profile.name);
    }
    selected.push(entry);
    usedSymmetry.add(symmetryKey(entry.data));
    occupied.add(geometry(entry.data));
  }
  console.log(
    profile.name,
    'pool:',
    pool.length,
    'pontuações:',
    chosen.map((entry) => entry.metric[0]),
    'grades:',
    chosen.map((entry) => entry.data.w),
    'compartilhamentos:',
    chosen.map((entry) => entry.shared)
  );
}
const result = Object.fromEntries(selected.map((entry, i) => [levels[i].number, entry.data]));
writeFileSync(
  process.argv[2] ?? 'src/app/campaign-halfway-accessible.mjs',
  '// Gerado por tools/build-halfway-accessible.mjs. A campanha anterior permanece disponível para auditoria.\nexport const halfwayAccessible = Object.freeze(' +
    JSON.stringify(result, null, 2) +
    ');\n'
);
