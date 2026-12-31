import test from 'node:test';
import assert from 'node:assert/strict';
import { rippleMinimum } from '../src/logic/ripple-minimum.mjs';
import { solveDeduction } from '../src/logic/deductions.mjs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { dailyStock } from '../src/app/daily-stock.mjs';
import {
  getLevel,
  newSession,
  chooseCell,
  won,
  hint,
  gameFor,
  difficulties
} from '../src/app/session.mjs';
import { dailyFingerprint } from '../src/logic/level-fingerprint.mjs';
import { pickCalibrated } from '../src/logic/random-bands.mjs';
import { measure, compare } from '../tools/campaign-metrics.mjs';

const meets = (level, dots) =>
  Object.entries(level.c).every(
    ([q, n]) =>
      Math.min(
        ...dots.map(
          (i) =>
            Math.abs((i % level.w) - (+q % level.w)) +
            Math.abs(Math.floor(i / level.w) - Math.floor(+q / level.w))
        )
      ) === n
  );
function prove(level, unique = true) {
  assert.equal(level.count, rippleMinimum(level).count);
  const proof = solveDeduction('03', level, undefined, { limit: 2, budget: 240000 });
  assert.ok(proof.solutions.length);
  if (unique) assert.ok(proof.exhaustive && proof.solutions.length === 1);
  for (const solution of proof.solutions) {
    const dots = solution.flatMap((v, i) => (v ? [i] : []));
    assert.equal(dots.length, level.count);
    assert.ok(meets(level, dots));
    const s = newSession(level);
    for (const i of dots) chooseCell('03', level, s, i);
    assert.ok(won('03', level, s));
  }
}

test('regressão 23/12: 2 pontos bastam e nenhuma casa individual cobre todas as pistas', () => {
  const level = getLevel('03:daily-v3:2026-12-23');
  assert.deepEqual(level.c, { 0: 4, 6: 2, 8: 1, 10: 2, 17: 1, 18: 2, 20: 2, 24: 3 });
  assert.equal(level.count, 2);
  assert.ok(meets(level, [9, 16]));
  for (let i = 0; i < level.w ** 2; i++) assert.equal(meets(level, [i]), false);
  const session = newSession(level);
  chooseCell('03', level, session, 9);
  assert.equal(won('03', level, session), false);
  chooseCell('03', level, session, 16);
  assert.equal(won('03', level, session), true);
});
test('100 fases mínimas, únicas, sem perda de pistas ou IDs e com progressão estrita', () => {
  const levels = campaignLevels('03'),
    seen = new Set(),
    tiers = {};
  assert.deepEqual(
    levels.map((x) => x.number).sort((a, b) => a - b),
    Array.from({ length: 100 }, (_, i) => i + 1)
  );
  let previous;
  for (const entry of levels) {
    const level = entry.data,
      original = originalCampaignEntry('03', entry.number);
    prove(level);
    for (const [q, n] of Object.entries(original.data.c)) assert.equal(level.c[q], n);
    const fingerprint = dailyFingerprint('03', level);
    assert.ok(!seen.has(fingerprint));
    seen.add(fingerprint);
    assert.ok(hint('03', level, newSession(level)));
    const metric = measure('03', level);
    if (previous) assert.ok(compare(previous, metric) < 0);
    previous = metric;
    tiers[entry.difficulty] = (tiers[entry.difficulty] ?? 0) + 1;
  }
  assert.deepEqual(tiers, { easy: 10, medium: 15, hard: 25, expert: 25, extreme: 25 });
});
test('diários publicados preservam pistas, e todos aceitam soluções mínimas', () => {
  const seen = new Set(campaignLevels('03').map((x) => dailyFingerprint('03', x.data)));
  for (const [date, [, old]] of Object.entries(dailyStock['03'])) {
    const level = getLevel('03:daily-v3:' + date);
    if (date <= '2026-12-23') assert.deepEqual(level.c, old.c);
    prove(level, date > '2026-12-23');
    const fp = dailyFingerprint('03', level);
    assert.ok(!seen.has(fp));
    seen.add(fp);
  }
  for (const date of ['2026-12-20', '2026-12-21']) prove(getLevel('03:daily-v2:' + date), false);
});
test('cinco faixas aleatórias reabrem a semente com mínimo e unicidade', () => {
  const game = gameFor('03');
  for (const tier of difficulties)
    for (let i = 1; i <= 8; i++) {
      const result = pickCalibrated(game, tier, Math.imul(i, 2654435761) >>> 0, (l) =>
        won('03', l, newSession(l))
      );
      assert.ok(result, tier);
      prove(result.level);
      assert.deepEqual(getLevel('03:' + tier + ':' + result.seed), result.level);
    }
});
