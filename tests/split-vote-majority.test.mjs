import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { dailyStock } from '../src/app/daily-stock.mjs';
import {
  campaignRevision,
  gameFor,
  getLevel,
  newSession,
  readSave,
  won
} from '../src/app/session.mjs';
import { dailyArchiveStart, dailyV3Start, legacyDailyPuzzle } from '../src/app/daily-menu.mjs';
import { dailyFingerprint } from '../src/logic/level-fingerprint.mjs';
import { evaluateCandidate } from '../src/logic/random-bands.mjs';
import { reserveSeeds } from '../src/logic/random-reserve.mjs';
import { extremeCalibration } from '../src/logic/extreme-random.mjs';
import {
  splitClueMet,
  splitVoteVictory,
  solveSplitVote,
  splitVoteHint
} from '../src/logic/split-vote.mjs';
import { measure, compare } from '../tools/campaign-metrics.mjs';

// Oráculo independente: enumera as 16 atribuições locais e só grava
// um símbolo quando todas as possibilidades compatíveis concordam.
const options = Array.from({ length: 16 }, (_, n) =>
  Array.from({ length: 4 }, (_, i) => (n >> i) & 1)
);
const majority = (a) =>
  a.filter((v) => v === 1).length > 2 ? 3 : a.filter((v) => v === 0).length > 2 ? 1 : 2;
function deduce({ w, q, givens }) {
  const board = Array(w * w).fill(null);
  for (const [i, v] of Object.entries(givens)) board[i] = v;
  const blocks = Object.entries(q).map(([i, c]) => ({
    clue: c,
    cells: [+i, +i + 1, +i + w, +i + w + 1]
  }));
  let changed = true;
  while (changed) {
    changed = false;
    for (const { clue, cells } of blocks) {
      const matching = options.filter(
        (a) =>
          majority(a) === clue &&
          a.every((v, i) => board[cells[i]] === null || board[cells[i]] === v)
      );
      assert.ok(matching.length, 'contradição local');
      for (const [i, cell] of cells.entries()) {
        if (board[cell] !== null || !matching.every((a) => a[i] === matching[0][i])) continue;
        board[cell] = matching[0][i];
        changed = true;
      }
    }
  }
  assert.ok(
    board.every((v) => v !== null),
    'a fase precisa de adivinhação'
  );
  assert.ok(blocks.every(({ clue, cells }) => majority(cells.map((i) => board[i])) === clue));
  return board;
}

test('a maioria admite unanimidade: todas as 48 combinações e estados parciais', () => {
  for (const q of [1, 2, 3])
    for (const shape of options) {
      const level = { w: 2, q: { 0: q }, givens: {} },
        expected = majority(shape) === q;
      assert.equal(splitClueMet(q, shape), expected);
      assert.equal(splitVoteVictory(level, shape), expected);
      assert.equal(solveSplitVote(level, shape, { limit: 1 }).solutions.length, Number(expected));
      assert.equal(
        splitVoteHint(level, shape, { localOnly: true }) === 'split-count-conflict',
        !expected
      );
    }
  for (const [clue, value] of [
    [1, 0],
    [3, 1]
  ]) {
    const l = { w: 2, q: { 0: clue }, givens: { 0: value, 1: value, 2: value } };
    assert.equal(splitVoteVictory(l, { 3: value }), true);
    assert.equal(splitVoteVictory(l, { 3: 1 - value }), true);
    assert.equal(splitClueMet(clue, [value, value, value, undefined]), false);
    assert.equal(solveSplitVote(l).solutions.length, 2);
    assert.notEqual(splitVoteHint(l, { 3: value }, { localOnly: true }), 'split-count-conflict');
  }
  // Uma maioria local não anula a pista vizinha nem os símbolos fixos.
  const overlap = { w: 3, q: { 0: 1, 1: 2 }, givens: { 0: 0 } };
  assert.equal(splitVoteVictory(overlap, Array(9).fill(0)), false);
  const conflict = { w: 2, q: { 0: 1 }, givens: { 0: 1 } };
  assert.equal(splitVoteVictory(conflict, Array(4).fill(0)), false);
});

test('campanha: 100 fases com dedução independente, dificuldade, IDs e progressão preservados', () => {
  let previous;
  const seen = new Set();
  let replaced = 0,
    unanimous = 0;
  for (const [i, e] of campaignLevels('29').entries()) {
    const { number, data, difficulty } = e,
      old = originalCampaignEntry('29', number);
    assert.equal(difficulty, old.difficulty);
    assert.equal(data.w, old.data.w);
    assert.equal(
      difficulty,
      i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
    );
    const answer = deduce(data),
      proof = solveSplitVote(data);
    assert.deepEqual(proof.solutions, [answer]);
    assert.equal(proof.exhaustive, true);
    assert.equal(proof.nodes, 1);
    assert.equal(
      won('29', data, {
        ...newSession(data),
        board: { ...newSession(data).board, shapes: answer }
      }),
      true
    );
    assert.equal(splitVoteVictory(data, {}), false);
    for (const a of Object.keys(data.q).map(Number))
      if ([a, a + 1, a + data.w, a + data.w + 1].every((j) => answer[j] === answer[a])) unanimous++;
    if (e.rebalance) replaced++;
    const m = measure('29', data);
    if (previous) assert.ok(compare(previous, m) < 0, 'progressão ' + number);
    previous = m;
    const f = dailyFingerprint('29', data);
    assert.ok(!seen.has(f));
    seen.add(f);
  }
  assert.equal(replaced, 81);
  assert.ok(unanimous > 0);
  for (const [, data] of Object.values(dailyStock['29'])) {
    assert.deepEqual(solveSplitVote(data).solutions, [deduce(data)]);
    const f = dailyFingerprint('29', data);
    assert.ok(!seen.has(f));
    seen.add(f);
  }
  for (let t = Date.parse(dailyArchiveStart); t < Date.parse(dailyV3Start); t += 86400000) {
    const data = getLevel(legacyDailyPuzzle(new Date(t), '29').key);
    assert.deepEqual(solveSplitVote(data).solutions, [deduce(data)]);
  }
});

test('créditos históricos permanecem e só rascunhos incompatíveis são descartados', () => {
  const changed = campaignLevels('29').find((e) => e.rebalance),
    retained = campaignLevels('29').find((e) => !e.rebalance);
  const keys = [
    '29:' + changed.number,
    '29:' + retained.number,
    '29:daily-v3:2026-12-25',
    '29:easy:42'
  ];
  const sessions = Object.fromEntries(keys.map((k) => [k, newSession(getLevel(k))]));
  const completed = Object.fromEntries(keys.map((k, i) => [k, i % 2 ? 'assisted' : 'unassisted']));
  const save = readSave({
    getItem: () => JSON.stringify({ version: 1, sessions, completed, active: keys[0] })
  });
  assert.deepEqual(save.completed, completed);
  assert.deepEqual(Object.keys(save.sessions), [keys[1]]);
  assert.equal(campaignRevision(keys[0]), 2);
});

test('as reservas das cinco faixas do Split Vote são dedutíveis e reabrem o mesmo mapa', () => {
  const game = gameFor('29'),
    isSolved = (l) => won('29', l, newSession(l));
  for (const [band, seeds] of Object.entries({
    ...reserveSeeds['29'],
    extreme: extremeCalibration['29'].reserve
  })) {
    for (const seed of seeds) {
      const c = evaluateCandidate(game, band, seed, isSolved);
      assert.ok(c, band + ':' + seed);
      assert.deepEqual(getLevel('29:' + band + ':' + c.seed), c.level);
      assert.deepEqual(solveSplitVote(c.level).solutions, [deduce(c.level)]);
    }
  }
});
