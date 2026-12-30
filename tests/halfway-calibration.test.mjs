import assert from 'node:assert/strict';
import test from 'node:test';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import {
  campaignRevision,
  getLevel,
  newSession,
  won,
  hint,
  chooseCell,
  readSave,
  writeSave
} from '../src/app/session.mjs';
import { solveHalfway, halfwayCrossings, halfwayLinksCross } from '../src/logic/paired-routes.mjs';
import { halfwayCalibration } from '../src/app/campaign-halfway-calibration.mjs';
import { halfwayDeductionProfile } from '../tools/halfway-deduction-profile.mjs';
import { measure, compare } from '../tools/campaign-metrics.mjs';
import { printablePhase } from '../src/app/print-phase.mjs';

function symmetryKey(level) {
  const signatures = [];
  for (const reflect of [false, true])
    for (let spin = 0; spin < 4; spin++) {
      const xy = (x, y, m) => {
        if (reflect) x = m - x;
        for (let r = 0; r < spin; r++) [x, y] = [m - y, x];
        return [x, y];
      };
      const cells = (list) =>
        list
          .map((n) => {
            const [x, y] = xy(n % level.w, Math.floor(n / level.w), level.w - 1);
            return y * level.w + x;
          })
          .sort((a, b) => a - b);
      const diamonds = level.c
        .map(([x, y]) => xy(x, y, 2 * level.w - 2))
        .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      signatures.push(JSON.stringify([level.w, cells(level.solid), cells(level.hollow), diamonds]));
      signatures.push(JSON.stringify([level.w, cells(level.hollow), cells(level.solid), diamonds]));
    }
  return signatures.sort()[0];
}
test('Halfway tem 100 mapas distintos, solúveis por dedução e progressivos com menor carga', () => {
  const levels = campaignLevels('24'),
    seen = new Set();
  assert.equal(levels.length, 100);
  const previous = levels.map(
      (e) => halfwayCalibration[e.number] ?? originalCampaignEntry('24', e.number).data
    ),
    now = levels.map((e) => e.data);
  const score = (level) => measure('24', level)[0];
  for (const [i, entry] of levels.entries()) {
    const key = '24:' + entry.number,
      level = entry.data,
      proof = solveHalfway(level);
    assert.equal(proof.exhaustive, true, key);
    assert.equal(proof.solutions.length, 1, key);
    const logic = halfwayDeductionProfile(level);
    assert.ok(logic.solved, key);
    assert.equal(logic.steps, level.solid.length, key);
    assert.equal(logic.comparisons, 0, key);
    const count = i < 10 ? 2 : i < 25 ? 3 : i < 50 ? 4 : i < 75 ? 5 : i < 95 ? 6 : 7;
    const crossings = halfwayCrossings(proof.solutions[0], level.w);
    assert.equal(level.solid.length, count, key);
    assert.ok(
      level.w <= 6 && logic.candidates <= count + (i < 10 ? 0 : i < 75 ? 1 : i < 95 ? 2 : 3),
      key
    );
    assert.equal(Boolean(level.noCrossings), i < 25, key);
    assert.ok(crossings <= (i < 25 ? 0 : i < 50 ? 1 : i < 95 ? 2 : 3), key);
    if (i < 10)
      assert.ok(
        proof.solutions[0].every(
          ([a, b]) =>
            Math.max(
              Math.abs((a % level.w) - (b % level.w)),
              Math.abs(Math.floor(a / level.w) - Math.floor(b / level.w))
            ) === 1
        ),
        key
      );
    assert.ok(!seen.has(symmetryKey(level)), key);
    seen.add(symmetryKey(level));
    assert.equal(
      entry.difficulty,
      i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
    );
    if (i) assert.ok(compare(measure('24', now[i - 1]), measure('24', level)) < 0, key);
    const state = newSession(level);
    assert.ok(!won('24', level, state));
    assert.ok(hint('24', level, state));
    for (const cell of proof.solutions[0].flat())
      assert.equal(chooseCell('24', level, state, cell), null, key);
    assert.ok(won('24', level, state), key);
    for (let i = 0; i < 4; i++)
      assert.equal((printablePhase(key, level, i).match(/<svg /g) ?? []).length, 2, key);
  }
  for (const [start, end] of [
    [0, 10],
    [10, 25],
    [25, 50],
    [50, 75],
    [75, 100]
  ]) {
    const sum = (xs) => xs.slice(start, end).reduce((total, l) => total + score(l), 0);
    assert.ok(sum(now) < sum(previous), 'Menor carga também em ' + (start + 1) + '–' + end);
  }
});
test('Revisão de Halfway guarda conclusão e limpa apenas rascunhos incompatíveis', () => {
  const levels = campaignLevels('24'),
    kept = levels[0].number,
    changed = levels.at(-1).number;
  const a = '24:' + kept,
    b = '24:' + changed,
    previous = originalCampaignEntry('24', changed);
  assert.equal(campaignRevision(b), (previous.revision ?? 1) + 2);
  assert.equal(campaignRevision(a), (originalCampaignEntry('24', kept).revision ?? 1) + 1);
  const oldSession = {
    ...newSession(halfwayCalibration[changed]),
    campaignRevision: (previous.revision ?? 1) + 1
  };
  oldSession.board.shapes[halfwayCalibration[changed].solid[0]] =
    halfwayCalibration[changed].hollow[0];
  const validSession = { ...newSession(getLevel(a)), campaignRevision: campaignRevision(a) };
  let raw = JSON.stringify({
    version: 1,
    active: b,
    sessions: { [a]: validSession, [b]: oldSession },
    completed: { [a]: 'assisted', [b]: 'unassisted' },
    lastCampaign: { '24': changed }
  });
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const save = readSave(storage);
  assert.equal(save.sessions[b], undefined);
  assert.deepEqual(save.sessions[a], validSession);
  assert.equal(save.completed[b], 'unassisted');
  assert.equal(save.completed[a], 'assisted');
  assert.equal(save.active, b);
  assert.equal(save.lastCampaign['24'], changed);
  writeSave(storage, save);
  assert.equal(readSave(storage).completed[b], 'unassisted');
});

test('Halfway bloqueia cruzamentos, toque e sobreposição apenas quando a fase pede', () => {
  assert.ok(halfwayLinksCross([0, 14], [3, 12], 4));
  assert.ok(halfwayLinksCross([0, 3], [1, 2], 4));
  assert.ok(halfwayLinksCross([0, 8], [4, 6], 4));
  assert.ok(!halfwayLinksCross([0, 1], [4, 5], 4));
  const map = {
    w: 4,
    solid: [0, 3],
    hollow: [12, 14],
    c: [
      [2, 3],
      [3, 3]
    ]
  };
  assert.equal(solveHalfway(map).solutions.length, 1);
  const restricted = { ...map, noCrossings: true };
  assert.equal(solveHalfway(restricted).solutions.length, 0);
  for (const free of [true, false]) {
    const s = newSession(restricted);
    // No modo assistido, a primeira ligação da configuração impossível
    // já é bloqueada; o modo livre deixa colocar a primeira sem cruzar.
    const first = chooseCell('24', restricted, s, 0, { free });
    assert.equal(first, null);
    const second = chooseCell('24', restricted, s, 14, { free });
    if (!free) {
      assert.equal(second, 'halfway-conflict');
      continue;
    }
    assert.equal(second, null);
    assert.equal(chooseCell('24', restricted, s, 3, { free }), null);
    assert.equal(chooseCell('24', restricted, s, 12, { free }), 'halfway-no-cross');
    assert.deepEqual(s.board.shapes, { 0: 14 });
  }
  const s = newSession(map);
  for (const i of [0, 14, 3, 12]) assert.equal(chooseCell('24', map, s, i, { free: true }), null);
  assert.ok(won('24', map, s));
});
