// Reproduz a campanha e a fila diária revista a partir de sementes estáveis.
import { readFileSync, writeFileSync } from 'node:fs';
import {
  generateSilkMill,
  silkMillEvidence,
  silkMillFingerprint,
  silkMillSolutionFingerprint
} from '../src/logic/silkmill.mjs';
import { scheduledTier, scheduleSeed, isExtremePressure } from './daily-schedule.mjs';

const tiers = [
  ['easy', 10],
  ['medium', 15],
  ['hard', 25],
  ['expert', 25],
  ['extreme', 25]
];
const usedBoards = new Set(),
  usedSolutions = new Set(),
  campaign = [];
const key = (level) => [silkMillFingerprint(level), silkMillSolutionFingerprint(level)];
const novel = (level) => {
  const [b, s] = key(level);
  return !usedBoards.has(b) && !usedSolutions.has(s);
};
const register = (level) => {
  const [b, s] = key(level);
  usedBoards.add(b);
  usedSolutions.add(s);
};
const check = process.argv.includes('--check');
function write(file, source) {
  const path = new URL(file, import.meta.url);
  if (check) {
    if (readFileSync(path, 'utf8') !== source) throw new Error('Regenere ' + file);
  } else writeFileSync(path, source);
}

for (const [difficulty, amount] of tiers) {
  const uniqueScores = new Map();
  for (let i = 0; i < 800; i++) {
    const seed = (Math.imul(i + 1, 2654435761) + 17001) >>> 0;
    let data;
    try {
      data = generateSilkMill(seed, difficulty);
    } catch {
      continue;
    }
    const evidence = silkMillEvidence(data);
    if (!evidence.unique || !evidence.solved || !novel(data)) continue;
    const candidates = uniqueScores.get(evidence.score) ?? [];
    candidates.push({ seed, difficulty, revision: 2, rebalance: true, evidence, data });
    uniqueScores.set(evidence.score, candidates);
  }
  const scores = [...uniqueScores.keys()].sort((a, b) => a - b);
  if (scores.length < amount) throw new Error('Pontuações distintas insuficientes: ' + difficulty);
  // Mantém o crescimento estrito, distribuindo os tabuleiros por toda a
  // faixa de curvas espelhadas, casas livres e deduções verificadas.
  const selected = new Set(
    Array.from({ length: amount }, (_, i) => Math.round((i * (scores.length - 1)) / (amount - 1)))
  );
  for (const index of selected) {
    const candidate = uniqueScores.get(scores[index]).find((c) => novel(c.data));
    if (!candidate) throw new Error('Não há tabuleiro novo na pontuação ' + scores[index]);
    register(candidate.data);
    campaign.push({ number: campaign.length + 1, ...candidate });
  }
  const chosen = campaign.slice(-amount);
  console.log(
    difficulty,
    amount,
    'pontuações possíveis:',
    scores.length,
    'faixa:',
    chosen[0].evidence.score,
    chosen.at(-1).evidence.score
  );
}
const header = '// Gerado por node tools/build-silkmill.mjs; cada fase tem prova de unicidade.\n';
write(
  '../src/app/campaign-silkmill.mjs',
  header + 'export const silkMillCampaign = ' + JSON.stringify(campaign) + ';\n'
);

// A revisão troca o próprio jogo, inclusive os diários, mas suas datas,
// chaves de conclusão e faixas permanecem estáveis. Não toca outros jogos.
const ledger = JSON.parse(
  readFileSync(new URL('../data/daily-bootstrap.json', import.meta.url), 'utf8')
);
const dates = Object.keys(ledger.games['32']).sort(),
  daily = {},
  stock = {};
const benchmark = campaign[9].evidence.score;
const experts = Array.from(
  { length: 64 },
  (_, i) =>
    silkMillEvidence(generateSilkMill(scheduleSeed('faixa-referencia/32/' + i), 'expert')).score
).sort((a, b) => a - b);
const upperExpert = experts[Math.floor(experts.length * 0.75)];
for (let day = 0; day < Math.max(60, dates.length); day++) {
  const stamp = new Date(Date.UTC(2026, 11, 25 + day)).toISOString().slice(0, 10),
    difficulty = scheduledTier(stamp, '32');
  for (let attempt = 0; attempt < 500; attempt++) {
    const seed = scheduleSeed('silkmill-v2/' + stamp + '/' + attempt);
    let level;
    try {
      level = generateSilkMill(seed, difficulty);
    } catch {
      continue;
    }
    const evidence = silkMillEvidence(level);
    if (!novel(level) || !evidence.unique || !evidence.solved) continue;
    if (difficulty === 'extreme' && !isExtremePressure(evidence.score, benchmark, upperExpert))
      continue;
    register(level);
    if (day < 60) daily[stamp] = [difficulty, level, seed, attempt + 1];
    if (dates.includes(stamp)) {
      const prefix = difficulty === 'expert' ? 'v3-' : difficulty === 'extreme' ? 'vx1-' : '';
      stock[stamp] = {
        difficulty,
        level,
        seed: prefix ? prefix + seed : seed,
        attempts: attempt + 1,
        ...(difficulty === 'extreme' ? { pressure: evidence.score, benchmark, upperExpert } : {})
      };
    }
    break;
  }
  if ((day < 60 && !daily[stamp]) || (dates.includes(stamp) && !stock[stamp]))
    throw new Error('Diário indisponível: ' + stamp);
}
write(
  '../src/app/daily-silkmill.mjs',
  header + 'export const silkMillDaily = ' + JSON.stringify(daily) + ';\n'
);
ledger.games['32'] = stock;
write('../data/daily-bootstrap.json', JSON.stringify(ledger) + '\n');
