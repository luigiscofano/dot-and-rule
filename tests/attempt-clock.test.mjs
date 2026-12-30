import test from 'node:test';
import assert from 'node:assert/strict';
import { attemptClock, timerText, resetAttempt } from '../src/app/attempt-clock.mjs';
test('cronômetro começa em zero, interrompe o tempo oculto e congela na vitória', () => {
  let time = 0;
  const c = attemptClock(() => time);
  c.resume();
  time = 2300;
  assert.equal(timerText(c.value()), '00:02');
  c.pause();
  time = 9000;
  assert.equal(timerText(c.value()), '00:02');
  c.resume();
  time = 10100;
  assert.equal(timerText(c.value()), '00:03');
  c.pause();
  c.reset();
  assert.equal(timerText(c.value()), '00:00');
  assert.equal(timerText(3661000), '1:01:01');
});
test('nova tentativa remove somente a sessão, preservando crédito de conclusão', () => {
  const save = {
    sessions: { '28:1': { played: true }, '28:2': { played: true } },
    completed: { '28:1': 'unassisted', '28:2': 'assisted' }
  };
  resetAttempt(save, '28:1');
  assert.equal(save.sessions['28:1'], undefined);
  assert.ok(save.sessions['28:2']);
  assert.equal(save.completed['28:1'], 'unassisted');
});
