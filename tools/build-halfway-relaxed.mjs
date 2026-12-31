import { readFileSync, writeFileSync } from 'node:fs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { halfwayCalibration } from '../src/app/campaign-halfway-calibration.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { getLevel } from '../src/app/session.mjs';
import {
  halfwayCrossings,
  halfwayLinksCross,
  midpoint,
  solveHalfway
} from '../src/logic/paired-routes.mjs';
import { seeded, range, shuffle } from '../src/logic/generate.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { measure, compare } from './campaign-metrics.mjs';
import { scheduleSeed } from './daily-schedule.mjs';
import { halfwayDeductionProfile } from './halfway-deduction-profile.mjs';

const id = '24',
  old = campaignLevels(id);
const ledger = JSON.parse(readFileSync('data/daily-bootstrap.json'));
const geometry = (l) => {
  const { noCrossings, ...visible } = l;
  return dailyFingerprint(id, visible);
};
// A assinatura canônica descarta rotações, espelhos e troca de pontas.
function symmetryKey(level) {
  const { w } = level,
    signatures = [];
  for (const flip of [false, true])
    for (let spin = 0; spin < 4; spin++) {
      const xy = (x, y, max) => {
        if (flip) x = max - x;
        for (let i = 0; i < spin; i++) [x, y] = [max - y, x];
        return [x, y];
      };
      const cells = (xs) =>
        xs
          .map((i) => {
            const [x, y] = xy(i % w, Math.floor(i / w), w - 1);
            return y * w + x;
          })
          .sort((a, b) => a - b);
      const diamonds = level.c
        .map(([x, y]) => xy(x, y, 2 * w - 2))
        .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      const a = cells(level.solid),
        b = cells(level.hollow);
      signatures.push(JSON.stringify([w, a, b, diamonds]), JSON.stringify([w, b, a, diamonds]));
    }
  return signatures.sort()[0];
}
const occupied = new Set(Object.values(ledger.games[id]).map((x) => geometry(x.level)));
for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86400000)
  occupied.add(geometry(getLevel(legacyDailyPuzzle(new Date(t), id).key)));
for (const e of old) {
  occupied.add(geometry(originalCampaignEntry(id, e.number).data));
  if (halfwayCalibration[e.number]) occupied.add(geometry(halfwayCalibration[e.number]));
}
const usedSymmetry = new Set();
const distance = (a, b, w) =>
  Math.max(Math.abs((a % w) - (b % w)), Math.abs(Math.floor(a / w) - Math.floor(b / w)));
const sharedCenters = (l) =>
  l.c.filter(
    ([x, y]) =>
      x % 2 === 0 && y % 2 === 0 && [...l.solid, ...l.hollow].includes((y / 2) * l.w + x / 2)
  ).length;

// A construção parte de pares curtos, não de pontos espalhados aleatoriamente
// pelo tabuleiro. Primeiro escolhe a geometria; depois prova unicidade
// e resolve por ligações forçadas, descartando todo candidato mais confuso.
function candidate(w, n, maxGap, maxCross, allowShared, seed, noCrossings) {
  const rng = seeded(seed),
    pairs = [],
    ends = new Set(),
    middles = new Set();
  const edges = range(w * w).flatMap((a) =>
    range(w * w)
      .filter((b) => b !== a && distance(a, b, w) <= maxGap)
      .map((b) => [a, b])
  );
  for (const [a, b] of shuffle(edges, rng)) {
    if (ends.has(a) || ends.has(b)) continue;
    const middle = midpoint(a, b, w).join(',');
    if (middles.has(middle)) continue;
    const trial = [...pairs, [a, b]];
    if (halfwayCrossings(trial, w) > maxCross) continue;
    // Antes do fim da campanha, nenhum losango coincide com uma ponta.
    const level = {
      w,
      solid: trial.map((p) => p[0]),
      hollow: trial.map((p) => p[1]),
      c: trial.map((p) => midpoint(...p, w))
    };
    if (!allowShared && sharedCenters(level)) continue;
    pairs.push([a, b]);
    ends.add(a);
    ends.add(b);
    middles.add(middle);
    if (pairs.length === n) break;
  }
  if (pairs.length !== n) return null;
  const data = {
    w,
    solid: pairs.map((p) => p[0]).sort((a, b) => a - b),
    hollow: pairs.map((p) => p[1]).sort((a, b) => a - b),
    c: pairs.map((p) => midpoint(...p, w)).sort((a, b) => a[1] - b[1] || a[0] - b[0]),
    ...(noCrossings ? { noCrossings: true } : {})
  };
  const proof = solveHalfway(data);
  const logic = halfwayDeductionProfile(data);
  if (!proof.exhaustive || proof.solutions.length !== 1 || !logic.solved || logic.comparisons !== 0)
    return null;
  return {
    data,
    logic,
    metric: measure(id, data),
    cross: halfwayCrossings(proof.solutions[0], w),
    shared: sharedCenters(data),
    gap: Math.max(...proof.solutions[0].map((p) => distance(...p, w)))
  };
}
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
