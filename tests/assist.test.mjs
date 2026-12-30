import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getLevel,
  newSession,
  games,
  hint,
  undo,
  readSave,
  writeSave
} from '../src/app/session.mjs';
import { completionStatus, playMove, redoMove } from '../src/app/assist.mjs';
import { assistCopy } from '../src/app/assist-copy.mjs';
import { solveMirror } from '../src/logic/prints.mjs';
import { solveRotation } from '../src/logic/rotation-prints.mjs';
import { solveInflow, checkInflow } from '../src/logic/inflow.mjs';
import { makeTutorialFrames } from '../src/app/tutorial-frames.mjs';
import { tutorials } from '../src/app/tutorial-data.mjs';

test('os 29 motores estendem todos os estados iniciais da campanha e reconhecem os 29 tutoriais resolvidos', () => {
  for (const { id } of games) {
    for (let i = 1; i <= 10; i++) {
      const level = getLevel(id + ':' + i);
      assert.equal(completionStatus(id, level, newSession(level).board), 'possible', id + ':' + i);
    }
    const { level, steps } = tutorials[id];
    const frames = makeTutorialFrames(id, level, steps);
    assert.equal(completionStatus(id, level, frames.at(-1).session.board), 'possible', id);
  }
});

test('uma prova de impossibilidade não modifica o estado, mas o modo livre mantém jogada, undo, redo e dica', () => {
  const l = getLevel('01:1'),
    s = newSession(l),
    answer = solveMirror(l);
  const wrong = Array.from({ length: l.w * l.w }, (_, i) => i).find(
    (i) => !l.g.includes(i) && !answer.includes(i)
  );
  const before = structuredClone(s);
  assert.equal(playMove('01', l, s, 'cell', wrong, { assisted: true }).reason, 'assistBlocked');
  assert.deepEqual(s, before);
  assert.equal(playMove('01', l, s, 'cell', wrong).reason, null);
  assert.ok(s.board.dots.includes(wrong));
  undo(s);
  assert.equal(redoMove('01', l, s, true), 'assistBlocked');
  assert.equal(redoMove('01', l, s, false), null);
  assert.ok(s.board.dots.includes(wrong));
  assert.equal(hint('01', l, s), 'mirror-conflict');
});

test('alternativas cíclicas rejeitadas não criam histórico nem bloqueiam o acesso à orientação correta', () => {
  const l = getLevel('14:1'),
    s = newSession(l),
    angle = solveRotation('14', l)[0][0];
  let priorCycle,
    accepted = false;
  for (let i = 0; i < 4; i++) {
    const trial = playMove('14', l, s, 'cell', 0, { assisted: true, priorCycle });
    priorCycle = trial.cycle;
    if (!trial.reason) {
      accepted = true;
      break;
    }
    assert.deepEqual(s.board.shapes, {});
    assert.deepEqual(s.undo, []);
  }
  assert.ok(accepted);
  assert.equal(s.board.shapes[0], angle);
});

test('Inflow aceita ambas as soluções válidas e rejeita um ciclo proveniente de setas fixadas', () => {
  const l = {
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
  for (const other of [1, 2]) {
    const s = newSession(l);
    s.tool = 'link';
    for (const [from, to] of [
      [1, 0],
      [2, 0],
      [3, other]
    ]) {
      assert.equal(playMove('06', l, s, 'cell', from, { assisted: true }).reason, null);
      assert.equal(playMove('06', l, s, 'cell', to, { assisted: true }).reason, null);
    }
    assert.equal(checkInflow(l, s.board.links).valid, true);
  }
  const s = newSession(l);
  s.board.links = [-1, 3, 0, 1];
  assert.equal(completionStatus('06', l, s.board), 'impossible');
  assert.equal(solveInflow(l, { fixed: [-1, 0, 0, 2], budget: 0 }).exhausted, true);
});

test('preferência e quatro traduções sobrevivem sem migrar os valores anteriores', () => {
  let raw;
  const storage = {
    getItem: () => raw,
    setItem: (_, v) => {
      raw = v;
    }
  };
  const save = readSave(storage);
  assert.equal(save.assisted, false);
  save.assisted = true;
  assert.ok(writeSave(storage, save));
  assert.equal(readSave(storage).assisted, true);
  assert.ok(
    Object.values(assistCopy).every((labels) => labels.length === 4 && labels.every(Boolean))
  );
});

test('Inflow preserva o aviso de canal inexistente e a seleção nos dois modos', () => {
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
  for (const assisted of [false, true]) {
    const session = newSession(level);
    session.tool = 'link';
    assert.equal(playMove('06', level, session, 'cell', 3, { assisted }).reason, null);
    assert.equal(session.selected, 3);
    const before = structuredClone(session);
    assert.equal(
      playMove('06', level, session, 'cell', 0, { assisted }).reason,
      'flow-channel-conflict'
    );
    assert.deepEqual(session, before);
  }
});
