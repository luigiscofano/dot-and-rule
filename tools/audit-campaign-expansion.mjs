import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { games, newSession, won, hint } from '../src/app/session.mjs';
import { campaign } from '../src/app/campaign.mjs';
import { campaignEntry, campaignLevels } from '../src/app/campaign-order.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { getLevel } from '../src/app/session.mjs';
import { puzzleProof } from '../src/logic/expert-profile.mjs';
import { boardArea } from '../src/logic/expert-levels.mjs';
import { signals } from '../src/logic/difficulty-signals.mjs';
import { solveInflow } from '../src/logic/inflow.mjs';
import { repairInflowCampaign } from '../src/app/campaign-inflow-repairs.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { measure, compare } from './campaign-metrics.mjs';

const path = process.argv[2] ?? '../src/app/campaign-expansion.mjs';
const { campaignExpansion } = await import(path);
const ledger = JSON.parse(readFileSync(process.argv[3] ?? 'data/daily-bootstrap.json'));
const gameResults = [];
for (const { id, title } of games) {
  const levels =
    process.argv[2] === undefined && ['03', '31', '32'].includes(id)
      ? campaignLevels(id)
      : campaignExpansion[id];
  if (['31', '32'].includes(id)) {
    assert.equal(levels.length, 100);
    for (let i = 0; i < levels.length; i++) {
      const { data, evidence, difficulty } = levels[i];
      assert.equal(
        difficulty,
        i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
      );
      assert(puzzleProof(id, data).unique);
      assert(!won(id, data, newSession(data)));
      if (i) assert(evidence.score > levels[i - 1].evidence.score);
    }
    console.log(title, '100 OK');
    continue;
  }
  const original = campaign.find((x) => x.id === id).levels;
  assert.equal(levels?.length, 100, title);
  assert.deepEqual(
    levels.map((x) => x.number).sort((a, b) => a - b),
    Array.from({ length: 100 }, (_, i) => i + 1),
    title
  );
  const seen = new Set(Object.values(ledger.games[id]).map((x) => dailyFingerprint(id, x.level)));
  for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86_400_000)
    seen.add(dailyFingerprint(id, getLevel(legacyDailyPuzzle(new Date(t), id).key)));
  let previous;
  const endpoints = [];
  const issues = [];
  for (const [i, entry] of levels.entries()) {
    const { number, difficulty, data } = entry;
    assert.equal(
      difficulty,
      i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme',
      title
    );
    if (process.argv[2] !== undefined || id !== '03')
      assert.equal(data === undefined, number <= 10, title);
    const raw = data ?? original[number - 1].data;
    const level =
      process.argv[2] === undefined
        ? campaignEntry(id, number).data
        : id === '06'
          ? repairInflowCampaign(number, raw)
          : raw;
    const s = newSession(level),
      signature = dailyFingerprint(id, level);
    assert(!seen.has(signature), title + ' / ' + (i + 1) + ': tabuleiro repetido.');
    seen.add(signature);
    assert(!won(id, level, s), title + ' / ' + (i + 1) + ': já começa resolvido.');
    // A antiga fase 9 de Inflow é única, mas provar a ausência de
    // outra solução exige mais nós do que o orçamento interativo.
    const proof =
      id === '06' && number <= 10
        ? solveInflow(level, { limit: 2, budget: 1000000 })
        : puzzleProof(id, level);
    assert(
      id === '06' && number <= 10 ? proof.solutions.length === 1 && !proof.exhausted : proof.unique,
      title + ' / ' + (i + 1) + ': solução única não demonstrada.'
    );
    if (!hint(id, level, s)) issues.push('sem dica inicial em ' + (i + 1));
    const m = measure(id, level);
    if (previous) {
      const order = compare(previous, m);
      // Halfway oferece exercícios diferentes com a mesma carga de propósito.
      // Uma queda de dificuldade continua proibida; os demais jogos exigem subida estrita.
      if (order > 0 || (order === 0 && id !== '24'))
        issues.push('progressão ' + i + ' → ' + (i + 1));
    }
    previous = m;
    if ([0, 9, 24, 49, 74, 99].includes(i)) {
      const measured = signals(id, level);
      const area = id === '08' ? (level.w * (level.w + 1)) / 2 : boardArea(id, level);
      const marks = level.givens ?? level.clues ?? level.c ?? level.g;
      endpoints.push({
        position: i + 1,
        number,
        area,
        score: m[0],
        pressure: m[1],
        visibleMarks: marks ? Object.keys(marks).length : null,
        solverNodes: proof.nodes ?? measured.searchNodes ?? null,
        branches: measured.branches ?? null,
        rounds: measured.rounds ?? null
      });
    }
  }
  gameResults.push({ id, title, issues });
  console.log(title, issues.length ? issues : '100 OK', JSON.stringify(endpoints));
}
if (gameResults.some((g) => g.issues.length)) process.exitCode = 1;
