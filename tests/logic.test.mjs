import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkInflow, inflowHint, flowChannels, solveInflow } from '../src/logic/inflow.mjs';
import { solveTandem, tandemHint, tandemVictory } from '../src/logic/tandem.mjs';
import { solveSplitVote, splitVoteHint, splitVoteVictory } from '../src/logic/split-vote.mjs';

const games = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const levelsOf = (name) => games.find((game) => game.name === name).levels.map(({ data }) => data);

test('Inflow: all five reference paths pass without reading an answer in the checker', () => {
  for (const { sol, ...level } of levelsOf('Inflow')) {
    assert.equal(checkInflow(level, sol).valid, true);
    const unset = Array(sol.length).fill(-1);
    assert.equal(checkInflow(level, unset).valid, false);
    assert.match(inflowHint(level, unset), /^flow-/);
  }
});

test('Inflow: alternate paths, cycles, missing channels and distances', () => {
  const level = {
    w: 2,
    h: 2,
    root: 0,
    channels: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3]
    ],
    clues: { 3: 2 }
  };
  assert.deepEqual(flowChannels(level)[3], [1, 2]);
  assert.equal(checkInflow(level, [-1, 0, 0, 1]).valid, true);
  assert.equal(checkInflow(level, [-1, 0, 0, 2]).valid, true);
  assert.equal(inflowHint(level, [-1, 3, 0, 1]), 'flow-cycle');
  assert.equal(inflowHint(level, [-1, 0, 0, 0]), 'flow-channel-conflict');
  assert.equal(inflowHint({ ...level, clues: { 3: 3 } }, [-1, 0, 0, 1]), 'flow-distance-conflict');
});

test('Tandem: independent search finds solutions for all five source levels', () => {
  for (const { sol, ...level } of levelsOf('Tandem')) {
    const result = solveTandem(level);
    assert.ok(result.solutions.length);
    assert.ok(tandemVictory(level, sol.flat()));
    assert.ok(tandemVictory(level, result.solutions[0].flat()));
    assert.match(tandemHint(level, []), /^tandem-/);
  }
});

test('Tandem: diagonals within a pair and sides across regions do not count', () => {
  const level = { w: 2, z: [0, 0, 1, 1], g: [] };
  assert.equal(solveTandem(level).solutions.length, 0);
  assert.equal(tandemVictory({ w: 2, z: [0, 0, 0, 0], g: [] }, [0, 3]), false);
  assert.equal(tandemHint(level, []), 'tandem-border-conflict');
});

test('Split Vote: independent search finds solutions for all five source levels', () => {
  for (const { sol, g, ...clues } of levelsOf('Split Vote')) {
    const level = { ...clues, givens: Object.fromEntries(g.map((cell) => [cell, sol[cell]])) };
    const result = solveSplitVote(level);
    assert.ok(result.solutions.length);
    assert.ok(splitVoteVictory(level, sol));
    assert.ok(splitVoteVictory(level, result.solutions[0]));
    assert.match(splitVoteHint(level), /^split-/);
  }
});

test('Split Vote: distinguish proof of uniqueness, conflicts and bounded search', () => {
  const level = { w: 2, q: { 0: 2 }, givens: { 0: 1, 1: 0, 2: 1 } };
  assert.deepEqual(solveSplitVote(level).solutions, [[1, 0, 1, 0]]);
  assert.equal(solveSplitVote(level).exhaustive, true);
  assert.equal(splitVoteHint(level, { 3: 1 }), 'split-count-conflict');
  assert.equal(splitVoteHint(level, { 0: 0 }), 'split-fixed-conflict');
  assert.equal(solveSplitVote({ ...level, givens: {} }, {}, { budget: 1 }).exhaustive, false);
});

import { generateTandem, generateSplitVote, generateInflow } from '../src/logic/generate.mjs';
for (const rank of ['easy', 'medium', 'hard']) {
  test('Seeded generators: ' + rank, () => {
    const seen = [new Set(), new Set(), new Set()];
    for (let i = 0; i < 50; i++) {
      const seed = Math.imul(i + 1, 2654435761) >>> 0;
      const entries = [generateTandem, generateSplitVote, generateInflow].map((gen, j) => {
        const result = gen(seed, rank);
        assert.deepEqual(result, gen(seed, rank));
        seen[j].add(JSON.stringify(result.level));
        return result;
      });
      for (const [level, run] of [
        [entries[0].level, solveTandem],
        [entries[1].level, solveSplitVote]
      ]) {
        const result = run(level);
        assert.equal(result.exhaustive, true);
        assert.equal(result.solutions.length, 1);
        assert.equal('sol' in level, false);
      }
    }
    assert.ok(
      seen.every((set) => set.size >= 45),
      'Insufficient structural variation'
    );
  });
}

test('Inflow: independent search resolves the five references and generated boards', () => {
  const levels = levelsOf('Inflow').map(({ sol, ...level }) => level);
  for (const rank of ['easy', 'medium', 'hard'])
    for (let seed = 0; seed < 20; seed++) levels.push(generateInflow(seed, rank).level);
  for (const level of levels) {
    const proof = solveInflow(level);
    assert.ok(proof.links, JSON.stringify({ level, proof }));
    assert.ok(checkInflow(level, proof.links).valid);
  }
});

import { campaign } from '../src/app/campaign.mjs';
import { solveHistoricalSplitVote } from '../tools/split-vote-historical.mjs';
test('Candidate campaigns retain all distinct solvable reference and new boards', () => {
  for (const { id, levels } of campaign) {
    const count = ['31', '32'].includes(id) ? 100 : 10;
    assert.equal(levels.length, count);
    assert.equal(new Set(levels.map((x) => JSON.stringify(x.data))).size, count);
    for (const { data } of levels) {
      assert.equal('sol' in data, false);
      if (id === '06') assert.ok(checkInflow(data, solveInflow(data).links).valid);
      if (id === '28' || id === '29') {
        const proof = (id === '28' ? solveTandem : solveHistoricalSplitVote)(data);
        assert.equal(proof.solutions.length, 1);
        assert.equal(proof.exhaustive, true);
      }
    }
  }
});
