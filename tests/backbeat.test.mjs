import assert from 'node:assert/strict';
import test from 'node:test';
import {
  backbeatMetrics,
  backbeatPressure,
  backbeatWon,
  solveBackbeat
} from '../src/logic/backbeat.mjs';
import { pickCalibrated } from '../src/logic/random-bands.mjs';
import { completionStatus, playMove } from '../src/app/assist.mjs';
import {
  difficulties,
  gameFor,
  getLevel,
  hint,
  newSession,
  readSave,
  won
} from '../src/app/session.mjs';

const l = getLevel('30:1');
const legacy = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0];
const answer = Object.fromEntries(legacy.map((v, i) => [i, 1 - v]));

test('gabarito histórico do Pulso: intervalos, cotas, marcação completa e pistas fixas', () => {
  assert.deepEqual(solveBackbeat(l).solutions[0], Object.values(answer));
  assert.ok(backbeatWon(l, answer));
  assert.ok(!backbeatWon(l, { ...answer, 0: undefined }));
  assert.ok(!backbeatWon(l, { ...answer, 2: 1 }));
  assert.ok(!backbeatWon(l, { ...answer, 0: 1, 3: 0 }));
});
test('as dez fases antigas têm solução única e pressão não decrescente', () => {
  let last = 0;
  for (let i = 1; i <= 10; i++) {
    const level = getLevel('30:' + i),
      proof = solveBackbeat(level);
    assert.ok(proof.exhaustive && proof.solutions.length === 1);
    assert.ok(!won('30', level, newSession(level)));
    const pressure = backbeatPressure(backbeatMetrics(level, proof));
    assert.ok(pressure >= last);
    last = pressure;
  }
});
test('modos livre/assistido, dicas e retomada', () => {
  const free = newSession(l),
    assist = newSession(l);
  assert.equal(playMove('30', l, free, 'cycle', 3).reason, null);
  assert.equal(completionStatus('30', l, free.board), 'impossible');
  assert.match(hint('30', l, free), /^backbeat-(spacing|capacity|conflict)$/);
  assert.equal(playMove('30', l, assist, 'cycle', 3, { assisted: true }).reason, 'assistBlocked');
  assert.deepEqual(assist.board.shapes, {});
  for (const [i, v] of Object.entries(answer))
    if (!Object.hasOwn(l.givens, i)) {
      assert.equal(
        playMove('30', l, assist, 'direct', +i, { mark: v, assisted: true }).reason,
        null
      );
    }
  const restored = readSave({
    getItem: () => JSON.stringify({ version: 1, sessions: { '30:1': assist } })
  });
  assert.ok(won('30', l, restored.sessions['30:1']));
});
test('cinco faixas reproduzíveis, com Muito difícil ao menos tão exigente quanto a fase 10', () => {
  const game = gameFor('30'),
    baseline = backbeatPressure(backbeatMetrics(game.finalLevel));
  for (const difficulty of difficulties)
    for (const seed of [1, 45, 2026, 4294967295]) {
      const chosen = pickCalibrated(game, difficulty, seed, (l) => won('30', l, newSession(l)));
      assert.ok(chosen, difficulty);
      assert.deepEqual(getLevel('30:' + difficulty + ':' + chosen.seed), chosen.level);
      const proof = solveBackbeat(chosen.level);
      assert.ok(proof.exhaustive && proof.solutions.length === 1);
      if (difficulty === 'expert')
        assert.ok(chosen.campaignPressure >= baseline && proof.unresolved >= 3 && proof.nodes > 2);
    }
});
