import { readFileSync, writeFileSync } from 'node:fs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { halfwayCalibration } from '../src/app/campaign-halfway-calibration.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { getLevel } from '../src/app/session.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { compare } from './campaign-metrics.mjs';
import { scheduleSeed } from './daily-schedule.mjs';
import { candidate, symmetryKey } from './halfway-campaign-candidates.mjs';

const id = '24',
  old = campaignLevels(id);
const ledger = JSON.parse(readFileSync('data/daily-bootstrap.json'));
const geometry = (l) => {
  const { noCrossings, ...visible } = l;
  return dailyFingerprint(id, visible);
};
const occupied = new Set(Object.values(ledger.games[id]).map((x) => geometry(x.level)));
for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86400000)
  occupied.add(geometry(getLevel(legacyDailyPuzzle(new Date(t), id).key)));
for (const e of old) {
  occupied.add(geometry(originalCampaignEntry(id, e.number).data));
  if (halfwayCalibration[e.number]) occupied.add(geometry(halfwayCalibration[e.number]));
}
const usedSymmetry = new Set();
const profiles = [
  {
    name: 'easy',
    count: 10,
    params: [
      [3, 2],
      [4, 2]
    ],
    gap: 1,
    cross: 0,
    extra: 0,
    min: 0,
    max: 8
  },
  {
    name: 'medium',
    count: 15,
    params: [
      [4, 3],
      [5, 3]
    ],
    gap: 2,
    cross: 0,
    extra: 1,
    min: 9,
    max: 11
  },
  {
    name: 'hard',
    count: 25,
    params: [
      [4, 4],
      [5, 4]
    ],
    gap: 2,
    cross: 1,
    extra: 1,
    min: 12,
    max: 14
  },
  {
    name: 'expert',
    count: 25,
    params: [
      [5, 5],
      [6, 5]
    ],
    gap: 2,
    cross: 2,
    extra: 1,
    min: 15,
    max: 17
  },
  {
    name: 'extreme-intro',
    count: 20,
    params: [
      [5, 6],
      [6, 6]
    ],
    gap: 2,
    cross: 2,
    extra: 2,
    min: 18,
    max: 22
  },
  {
    name: 'extreme-final',
    count: 5,
    params: [[6, 7]],
    gap: 3,
    cross: 3,
    extra: 3,
    min: 23,
    max: 30
  }
];
const selected = [];
for (const p of profiles) {
  const pool = [],
    keys = new Set(),
    scores = new Set();
  for (const [w, n] of p.params) {
    for (let k = 0; k < 2400; k++) {
      const e = candidate(
        w,
        n,
        p.gap,
        p.cross,
        p.name === 'extreme-final',
        scheduleSeed('halfway-relaxed-v2/' + p.name + '/' + w + '/' + n + '/' + k),
        p.cross === 0
      );
      if (!e || e.logic.candidates > n + p.extra || e.metric[0] < p.min || e.metric[0] > p.max)
        continue;
      const sig = geometry(e.data),
        sym = symmetryKey(e.data),
        rank = e.metric.join(',');
      if (occupied.has(sig) || keys.has(sym) || usedSymmetry.has(sym) || scores.has(rank)) continue;
      keys.add(sym);
      scores.add(rank);
      pool.push(e);
    }
  }
  pool.sort((a, b) => compare(a.metric, b.metric));
  if (pool.length < p.count) throw new Error(p.name + ' poucos candidatos: ' + pool.length);
  // Espaça a escolha pela carga objetiva disponível. Cruzamentos surgem só
  // nas faixas superiores; tudo precisa caber em uma grade de no máximo 6x6.
  let chosen = Array.from(
    { length: p.count },
    (_, i) => pool[Math.round((i * (pool.length - 1)) / (p.count - 1))]
  );
  if (p.name === 'extreme-final') {
    // A única sobreposição de símbolos mais trabalhosa fica restrita ao fim.
    const end = pool.filter((e) => e.cross >= 2 && e.shared <= 2);
    const final = end.at(-1);
    const earlier = pool.filter((e) => e.shared <= 2 && compare(e.metric, final.metric) < 0);
    const shared = earlier.filter((e) => e.shared === 2).at(-1);
    if (!final || !shared) throw new Error('Faltam exemplos finais de cruzamento');
    const first = earlier.filter((e) => compare(e.metric, shared.metric) < 0 && e.shared <= 1);
    chosen = [first[0], first[Math.floor(first.length / 2)], first.at(-1), shared, final];
  }
  for (const e of chosen) {
    if (selected.length && compare(selected.at(-1).metric, e.metric) >= 0)
      throw new Error('Ordem inválida');
    selected.push(e);
    usedSymmetry.add(symmetryKey(e.data));
    occupied.add(geometry(e.data));
  }
  console.log(
    p.name,
    chosen.map((x) => [
      x.metric[0],
      x.data.w,
      x.data.solid.length,
      x.cross,
      x.shared,
      x.logic.candidates
    ])
  );
}
const result = Object.fromEntries(selected.map((e, i) => [old[i].number, e.data]));
writeFileSync(
  process.argv[2] ?? 'src/app/campaign-halfway-relaxed.mjs',
  '// Gerado por tools/build-halfway-relaxed.mjs. IDs estáveis; mapas históricos preservados.\nexport const halfwayRelaxed=Object.freeze(' +
    JSON.stringify(result) +
    ');\n'
);
