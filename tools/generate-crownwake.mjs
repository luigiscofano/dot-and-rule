import { readFileSync, writeFileSync } from 'node:fs';
import {
  generateCrownwake,
  crownwakeFingerprint,
  crownwakeSolutionFingerprint,
  crownwakeDeduction,
  solveCrownwake
} from '../src/logic/crownwake.mjs';
import { seeded } from '../src/logic/generate.mjs';

import { scheduledTier } from './daily-schedule.mjs';
const bands = [
  ['easy', 10],
  ['medium', 15],
  ['hard', 25],
  ['expert', 25],
  ['extreme', 25]
];
const levels = [],
  used = [],
  solutions = [];
const seedRandom = seeded(3120261225);
const original = {
  type: 'crownwake',
  size: 8,
  w: 8,
  h: 1,
  crowns: 3,
  clues: [
    { edge: 1, value: 2 },
    { edge: 2, value: 3 }
  ]
};
original.solution = solveCrownwake(original)[0];
const proof = crownwakeDeduction(original);
const first = {
  level: original,
  evidence: {
    unique: true,
    deducible: true,
    seats: 8,
    clues: 2,
    contradictions: proof.contradictions,
    trials: proof.trials,
    rounds: proof.rounds,
    score: proof.score
  }
};
const remember = (level) => {
  used.push(crownwakeFingerprint(level));
  solutions.push(crownwakeSolutionFingerprint(level));
};
remember(original);
let lastScore = 0;
for (const [difficulty, total] of bands) {
  const candidates = difficulty === 'easy' ? [{ seed: 0, ...first }] : [];
  const scores = new Set(candidates.map((x) => x.evidence.score));
  // Seleciona tabuleiros por medidas obtidas durante a resolução dedutiva.
  // Cada faixa aumenta tamanho e reduz densidade de pistas; não reutiliza
  // sequer uma solução equivalente por rotação.
  for (let attempts = 0; candidates.length < total && attempts < 1500; attempts++) {
    const seed = seedRandom(0xffffffff);
    let candidate;
    try {
      candidate = generateCrownwake(seed, difficulty, {
        exclude: used,
        excludeSolutions: solutions
      });
    } catch {
      continue;
    }
    const score = candidate.evidence.score;
    if (score <= lastScore || scores.has(score)) continue;
    candidates.push({ seed, ...candidate });
    scores.add(score);
    remember(candidate.level);
  }
  if (candidates.length !== total)
    throw new Error(
      'Faixa não completada: ' +
        difficulty +
        ' ' +
        JSON.stringify(candidates.map((x) => [x.evidence.score, x.level.size, x.level.crowns]))
    );
  candidates.sort((a, b) => a.evidence.score - b.evidence.score);
  for (const { level, seed, evidence } of candidates)
    levels.push({
      number: levels.length + 1,
      seed,
      difficulty,
      revision: 2,
      rebalance: true,
      evidence,
      data: level
    });
  lastScore = levels.at(-1).evidence.score;
}
writeFileSync(
  new URL('../src/app/campaign-crownwake.mjs', import.meta.url),
  '// Campanha certificada pelo motor; não editar manualmente.\nexport const crownwakeCampaign = ' +
    JSON.stringify(levels, null, 2) +
    ';\n'
);
const daily = {};
const rand = seeded(20261225);
for (let day = 0; day < 60; day++) {
  const stamp = new Date(Date.UTC(2026, 11, 25 + day)).toISOString().slice(0, 10);
  const difficulty = scheduledTier(stamp, '31');
  const { level } = generateCrownwake(rand(0xffffffff), difficulty, {
    exclude: used,
    excludeSolutions: solutions
  });
  remember(level);
  daily[stamp] = [difficulty, level];
}
writeFileSync(
  new URL('../src/app/daily-crownwake.mjs', import.meta.url),
  '// Diários certificados, distintos da campanha e entre si.\nexport const crownwakeDaily = ' +
    JSON.stringify(daily, null, 2) +
    ';\n'
);
// O estoque real do aplicativo usa o calendário comum; preserva os outros jogos.
const ledgerPath = new URL('../data/daily-bootstrap.json', import.meta.url);
const ledger = JSON.parse(readFileSync(ledgerPath));
for (const date of Object.keys(ledger.games['31'])) {
  const [difficulty, level] = daily[date];
  const pressure = crownwakeDeduction(level).score;
  const benchmark = levels[9].evidence.score;
  const upperExpert = levels.filter((e) => e.difficulty === 'expert').at(-1).evidence.score;
  ledger.games['31'][date] = {
    difficulty,
    level,
    seed: 'certified-v2-' + date,
    attempts: 1,
    ...(difficulty === 'extreme' ? { pressure, benchmark, upperExpert } : {})
  };
}
writeFileSync(ledgerPath, JSON.stringify(ledger) + '\n');
console.log(
  'Campanha:',
  levels.length,
  'Diários:',
  Object.keys(daily).length,
  'Chaves:',
  new Set(used).size,
  'Soluções circulares:',
  new Set(solutions).size
);
console.table(
  bands.map(([difficulty]) => {
    const group = levels.filter((l) => l.difficulty === difficulty);
    return {
      difficulty,
      total: group.length,
      min: group[0].evidence.score,
      max: group.at(-1).evidence.score,
      seats: [...new Set(group.map((x) => x.data.size))].join(','),
      clues: group.reduce((s, l) => s + l.evidence.clues / l.evidence.seats, 0) / group.length,
      hypotheses: group.reduce((s, l) => s + l.evidence.contradictions, 0) / group.length
    };
  })
);
