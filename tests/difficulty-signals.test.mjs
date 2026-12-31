import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { signals } from '../tools/difficulty-signals.mjs';

test('cada campanha tem dez perfis de dificuldade calculáveis e sem valores inválidos', () => {
  assert.equal(campaign.length, 26);
  for (const { id, levels } of campaign) {
    assert.equal(levels.length, ['31', '32'].includes(id) ? 100 : 10, id);
    for (const { data } of levels) {
      const values = Object.values(signals(id, data));
      assert.ok(values.length >= 3, id);
      assert.ok(
        values.every((n) => Number.isInteger(n) && n >= 0),
        id
      );
    }
  }
});

import { campaignRevision, getLevel, newSession, readSave } from '../src/app/session.mjs';
import { perceptionScore } from '../tools/difficulty-signals.mjs';

test('Campanhas calibradas de impressão e de rotas progridem pela métrica combinada e mantêm as âncoras', () => {
  for (const { id, levels } of campaign) {
    const score = perceptionScore[id];
    if (['31', '32'].includes(id)) {
      const values = levels.map((l) => score(signals(id, l.data)));
      assert.ok(
        values.every((v, i) => !i || v > values[i - 1]),
        id
      );
      continue;
    }
    if (!score || id === '30') continue; // Backbeat tem sua métrica própria de pressão na campanha.
    const values = levels.map((l) => score(signals(id, l.data)));
    assert.ok(
      values.every((value, i) => i === 0 || value >= values[i - 1]),
      id
    );
    assert.ok(values[9] > values[8], id);
    assert.deepEqual(
      levels.filter((l) => l.originalLevel).map((l) => l.number),
      [1, 3, 5, 7, 9],
      id
    );
    assert.equal(new Set(levels.map((l) => JSON.stringify(l.data))).size, 10, id);
  }
});

test('somente o progresso de um tabuleiro de desenvolvimento substituído é descartado', () => {
  const changed = '01:2',
    kept = '01:1';
  const s = {
    version: 1,
    active: changed,
    lang: 'pt-BR',
    sessions: {
      [changed]: newSession(getLevel(changed)),
      [kept]: newSession(getLevel(kept))
    },
    completed: { [changed]: true, [kept]: true }
  };
  const storage = { getItem: () => JSON.stringify(s) };
  const old = readSave(storage);
  assert.equal(old.sessions[changed], undefined);
  assert.equal(old.completed[changed], undefined);
  assert.equal(old.completed[kept], true);
  assert.equal(old.active, changed);
  assert.equal(old.lang, 'pt-BR');
  s.sessions[changed].campaignRevision = campaignRevision(changed);
  assert.ok(readSave(storage).sessions[changed]);
});

test('conclusões sem rascunho sobrevivem ao reset e à importação de créditos válidos', () => {
  const completed = { '01:2': 'unassisted', '01:1': 'assisted', 'bogus:1': true };
  const old = readSave({ getItem: () => JSON.stringify({ version: 1, sessions: {}, completed }) });
  assert.deepEqual(old.completed, { '01:2': 'unassisted', '01:1': 'assisted' });
  assert.deepEqual(old.sessions, {});
});
