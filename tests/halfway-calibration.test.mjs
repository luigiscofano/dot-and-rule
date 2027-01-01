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
import { halfwayRelaxed } from '../src/app/campaign-halfway-relaxed.mjs';
import { halfwayAccessible } from '../src/app/campaign-halfway-accessible.mjs';
import { timedBoardFingerprint, priorEdition } from '../src/app/personal-bests.mjs';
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
// Enumeração independente de todas as permutações dos círculos vazios.
// As primeiras 25 fases têm ligações unívocas mesmo sem a regra de cruzamento.
function countMatchings(level) {
  const diamonds = new Set(level.c.map(([x, y]) => x + ',' + y));
  function visit(index, remaining, used) {
    if (index === level.solid.length) return used.size === diamonds.size ? 1 : 0;
    const a = level.solid[index];
    let solutions = 0;
    for (const b of remaining) {
      const x = (a % level.w) + (b % level.w);
      const y = Math.floor(a / level.w) + Math.floor(b / level.w);
      const center = x + ',' + y;
      if (!diamonds.has(center) || used.has(center)) continue;
      solutions += visit(
        index + 1,
        remaining.filter((cell) => cell !== b),
        new Set([...used, center])
      );
    }
    return solutions;
  }
  return visit(0, level.hollow, new Set());
}

test('Halfway oferece 100 tabuleiros distintos e uma carga muito menor em todas as faixas', () => {
  const levels = campaignLevels('24');
  const seen = new Set();
  assert.equal(levels.length, 100);
  const previous = levels.map((entry) => halfwayRelaxed[entry.number]);
  const now = levels.map((entry) => entry.data);
  const score = (level) => measure('24', level)[0];
  for (const [i, entry] of levels.entries()) {
    const key = '24:' + entry.number;
    const level = entry.data;
    assert.equal(level, halfwayAccessible[entry.number], key);
    assert.notDeepEqual(level, previous[i], key);
    const proof = solveHalfway(level);
    assert.ok(proof.exhaustive, key);
    assert.equal(proof.solutions.length, 1, key);
    assert.equal(countMatchings(level), 1, key);
    const count = i < 10 ? 1 : i < 50 ? 2 : i < 75 ? 3 : 4;
    const logic = halfwayDeductionProfile(level);
    assert.ok(logic.solved, key);
    assert.equal(logic.steps, count, key);
    assert.equal(logic.comparisons, 0, key);
    assert.equal(level.solid.length, count, key);
    assert.equal(level.hollow.length, count, key);
    assert.equal(level.c.length, count, key);
    const crossings = halfwayCrossings(proof.solutions[0], level.w);
    const shared = level.c.filter(
      ([x, y]) =>
        x % 2 === 0 &&
        y % 2 === 0 &&
        [...level.solid, ...level.hollow].includes((y / 2) * level.w + x / 2)
    ).length;
    assert.ok(level.w >= 3 && level.w <= 5, key);
    assert.ok(logic.candidates <= count + (i < 50 ? 0 : i < 98 ? 1 : 2), key);
    assert.equal(Boolean(level.noCrossings), i < 25, key);
    assert.ok(crossings <= (i < 75 ? 0 : i < 98 ? 1 : 2), key);
    assert.equal(shared, i < 98 ? 0 : i - 97, key);
    for (const [a, b] of proof.solutions[0]) {
      const gap = Math.max(
        Math.abs((a % level.w) - (b % level.w)),
        Math.abs(Math.floor(a / level.w) - Math.floor(b / level.w))
      );
      assert.ok(gap >= 1 && gap <= (i < 25 ? 1 : 2), key);
    }
    assert.ok(!seen.has(symmetryKey(level)), key);
    seen.add(symmetryKey(level));
    assert.equal(
      entry.difficulty,
      i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
    );
    if (i) assert.ok(compare(measure('24', now[i - 1]), measure('24', level)) <= 0, key);
    assert.ok(score(level) < score(previous[i]), key);
    const state = newSession(level);
    assert.ok(!won('24', level, state), key);
    assert.ok(hint('24', level, state), key);
    for (const cell of proof.solutions[0].flat())
      assert.equal(chooseCell('24', level, state, cell), null, key);
    assert.ok(won('24', level, state), key);
    for (let layout = 0; layout < 4; layout++)
      assert.equal((printablePhase(key, level, layout).match(/<svg /g) ?? []).length, 2, key);
  }
  for (const [start, end] of [
    [0, 10],
    [10, 25],
    [25, 50],
    [50, 75],
    [75, 100]
  ]) {
    const sum = (maps) => maps.slice(start, end).reduce((total, level) => total + score(level), 0);
    assert.ok(
      sum(now) <= 0.7 * sum(previous),
      'Redução de pelo menos 30% também em ' + (start + 1) + '–' + end
    );
  }
});

test('A edição acessível preserva a conclusão e os recordes históricos; só elimina rascunhos incompatíveis', () => {
  const levels = campaignLevels('24'),
    kept = levels[0].number,
    changed = levels.at(-1).number;
  const a = '24:' + kept,
    b = '24:' + changed;
  const previousRevision = (number) =>
    (originalCampaignEntry('24', number).revision ?? 1) + (halfwayCalibration[number] ? 2 : 1);
  assert.equal(campaignRevision(b), previousRevision(changed) + 1);
  assert.equal(campaignRevision(a), previousRevision(kept) + 1);
  const oldLevel = halfwayRelaxed[changed];
  const oldSession = { ...newSession(oldLevel), campaignRevision: previousRevision(changed) };
  oldSession.board.shapes[oldLevel.solid[0]] = oldLevel.hollow[0];
  const validSession = { ...newSession(getLevel(a)), campaignRevision: campaignRevision(a) };
  const record = {
    key: b,
    difficulty: levels.at(-1).difficulty,
    mode: 'solo',
    ms: 12345,
    revision: previousRevision(changed),
    fingerprint: timedBoardFingerprint('24', oldLevel),
    position: 100
  };
  let raw = JSON.stringify({
    version: 1,
    active: b,
    sessions: { [a]: validSession, [b]: oldSession },
    completed: { [a]: 'assisted', [b]: 'unassisted' },
    lastCampaign: { '24': changed },
    personalBests: [record]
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
  assert.deepEqual(save.personalBests, [record]);
  assert.equal(priorEdition(record), true);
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
