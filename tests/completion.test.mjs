import test from 'node:test';
import assert from 'node:assert/strict';
import {
  campaignRevision,
  getLevel,
  newSession,
  readSave,
  recordCompletion,
  writeSave
} from '../src/app/session.mjs';

test('O progresso preserva conclusões antigas e a melhor conclusão comprovada', () => {
  let raw;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const save = readSave(storage);
  for (const key of ['01:1', '01:2', '01:3'])
    save.sessions[key] = { ...newSession(getLevel(key)), campaignRevision: campaignRevision(key) };
  save.completed['01:1'] = true;
  recordCompletion(save, '01:2', true);
  recordCompletion(save, '01:3', false);
  recordCompletion(save, '01:3', true);
  writeSave(storage, save);
  const restored = readSave(storage);
  assert.deepEqual(restored.completed, { '01:1': true, '01:2': 'assisted', '01:3': 'unassisted' });
  recordCompletion(restored, '01:2', false);
  assert.equal(restored.completed['01:2'], 'unassisted');
});
