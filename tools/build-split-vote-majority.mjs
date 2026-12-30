import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { campaignExpansion } from '../src/app/campaign-expansion.mjs';
import { campaign } from '../src/app/campaign.mjs';
import { generateSplitVote, seeded, shuffle } from '../src/logic/generate.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';
import { dailyFingerprint } from '../src/logic/level-fingerprint.mjs';
import { measure, compare } from './campaign-metrics.mjs';

const originals = campaignExpansion['29'].map((entry) => ({
  ...entry,
  data:
    entry.data ??
    campaign.find((g) => g.id === '29').levels.find((l) => l.number === entry.number).data
}));
const seedFor = (text) => createHash('sha256').update(text).digest().readUInt32BE();
const key = (level) => dailyFingerprint('29', level);
export const certified = (level) => {
  const proof = solveSplitVote(level, {}, { budget: 1 });
  return proof.exhaustive && proof.solutions.length === 1 && proof.nodes === 1;
};
const available = originals.map((entry) => certified(entry.data));
const seen = new Set(originals.map((entry) => key(entry.data)));
const calibrated = {};
let previous = null;

for (let start = 0; start < originals.length; ) {
  const original = originals[start];
  if (available[start]) {
    const m = measure('29', original.data);
    if (previous && compare(previous, m) >= 0)
      throw Error('Âncora fora da ordem: ' + original.number);
    previous = m;
    start++;
    continue;
  }
  let end = start + 1;
  while (end < originals.length && !available[end] && originals[end].data.w === original.data.w)
    end++;
  const targets = originals.slice(start, end),
    count = targets.length,
    w = original.data.w;
  // Limite superior somente de uma âncora imediatamente seguinte na mesma geometria.
  const upper =
    end < originals.length && available[end] ? measure('29', originals[end].data) : null;
  const openCounts = targets.map(({ data }) => w * w - Object.keys(data.givens).length);
  const minOpen = Math.max(2, Math.min(...openCounts) - Math.max(2, Math.round(w * w * 0.12)));
  const maxOpen = Math.min(w * w - 2, Math.max(...openCounts) + 2);
  const pool = [],
    poolKeys = new Set();
  for (let i = 0; i < Math.max(220, count * 36); i++) {
    const seed = seedFor('split-majority/campaign/' + start + '/' + i);
    const open = minOpen + (i % (maxOpen - minOpen + 1));
    let level;
    try {
      level = generateSplitVote(seed, 'hard', {
        width: w,
        minimumOpen: Math.max(2, open - 2),
        targetOpen: open
      }).level;
    } catch {
      continue;
    }
    const rng = seeded((seed ^ 0x2468ace0) >>> 0);
    // Retira pistas redundantes até uma densidade comparável à fase anterior.
    const targetClues = Object.keys(targets[i % count].data.q).length;
    for (const cell of shuffle(Object.keys(level.q), rng)) {
      if (Object.keys(level.q).length <= targetClues) break;
      const old = level.q[cell];
      delete level.q[cell];
      if (!certified(level)) level.q[cell] = old;
    }
    const signature = key(level);
    if (seen.has(signature) || poolKeys.has(signature)) continue;
    const m = measure('29', level);
    if ((previous && compare(previous, m) >= 0) || (upper && compare(m, upper) >= 0)) continue;
    poolKeys.add(signature);
    pool.push({ level, m, signature });
  }
  pool.sort((a, b) => compare(a.m, b.m));
  const distinct = pool.filter(
    (candidate, i) => i === 0 || compare(pool[i - 1].m, candidate.m) < 0
  );
  if (distinct.length < count)
    throw Error('Sem candidatos na faixa ' + (start + 1) + '-' + end + ': ' + distinct.length);
  // Escolhe mapas espaçados no intervalo de pressão disponível, sem trocar a faixa.
  for (let i = 0; i < count; i++) {
    const index = Math.round(((i + 1) * (distinct.length + 1)) / (count + 1)) - 1;
    const { level, m, signature } = distinct[Math.max(0, index)];
    calibrated[targets[i].number] = level;
    seen.add(signature);
    previous = m;
  }
  console.error('Fases', start + 1, end, 'largura', w, 'candidatos', distinct.length);
  start = end;
}
const content =
  '// Gerado por tools/build-split-vote-majority.mjs; somente fases que perderam dedução com a regra majoritária.\nexport const splitVoteCalibration=' +
  JSON.stringify(calibrated) +
  ';\n';
const file = new URL('../src/app/campaign-split-vote-calibration.mjs', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== content)
    throw Error('Calibração de Split Vote não reproduzida.');
} else writeFileSync(file, content);
console.log('Substituições:', Object.keys(calibrated).length);
