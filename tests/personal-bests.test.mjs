import assert from 'node:assert/strict';
import test from 'node:test';
import {
  personalBest,
  recordTimedCompletion,
  recordDifficulty,
  recordTime,
  normalizePersonalBests,
  priorEdition,
  timedBoardFingerprint
} from '../src/app/personal-bests.mjs';
import {
  readSave,
  writeSave,
  validSavedKey,
  gameFor,
  games,
  getLevel,
  campaignRevision
} from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { dailyPuzzle } from '../src/app/daily-menu.mjs';
import { personalBestsSection, personalBestNotice } from '../src/app/personal-best-ui.mjs';
import { backupData, mergeBackup, parseBackup } from '../src/app/settings-data.mjs';
import { readBooklets } from '../src/app/paper-booklets.mjs';
import { copy } from '../src/app/strings.mjs';
const solve = (records, key, ms, mode = 'solo', timed = true) =>
  recordTimedCompletion(
    records,
    {
      key,
      ms,
      mode,
      timed,
      level: validSavedKey(key) ? getLevel(key) : null,
      revision: campaignRevision(key)
    },
    validSavedKey
  );
const phase = (id, difficulty) =>
  id + ':' + campaignLevels(id).find((r) => r.difficulty === difficulty).number;
const easy = phase('28', 'easy'),
  hard = phase('28', 'hard'),
  extreme = phase('01', 'extreme');

test('recordes reais distinguem geral, jogo, dificuldade e jogo nessa dificuldade', () => {
  const a = solve([], easy, 23000);
  assert.equal(a.notice.changes.length, 4);
  assert.ok(a.notice.changes.every((x) => x.first));
  const b = solve(a.records, hard, 50000);
  assert.deepEqual(b.notice.changes, [
    { scope: 'difficulty', first: true },
    { scope: 'game-difficulty', first: true }
  ]);
  const c = solve(b.records, extreme, 20000);
  assert.deepEqual(c.notice.changes, [
    { scope: 'overall', first: false },
    { scope: 'game', first: true },
    { scope: 'difficulty', first: true },
    { scope: 'game-difficulty', first: true }
  ]);
  assert.equal(personalBest(c.records).key, extreme);
  assert.equal(personalBest(c.records, { id: '28' }).key, easy);
  assert.equal(personalBest(c.records, { difficulty: 'hard' }).ms, 50000);
  const fast = solve(c.records, hard, 19000);
  assert.deepEqual(
    fast.notice.changes.map((x) => x.scope),
    ['overall', 'game', 'difficulty', 'game-difficulty']
  );
  assert.equal(fast.records.length, 3);
  assert.equal(personalBest(fast.records, { id: '28', difficulty: 'hard' }).ms, 19000);
});

test('partidas sem cronômetro, empates, valores inválidos e tentativas mais lentas não criam recordes', () => {
  const a = solve([], easy, 12000);
  assert.equal(solve(a.records, easy, 1000, 'solo', false).notice, null);
  assert.equal(solve(a.records, easy, 14000).notice, null);
  assert.equal(solve(a.records, easy, 12000).notice, null);
  for (const ms of [NaN, Infinity, -1, 0]) assert.equal(solve(a.records, easy, ms).notice, null);
  assert.equal(solve(a.records, '99:1', 1).notice, null);
  const assisted = solve(a.records, easy, 9000, 'help');
  assert.ok(assisted.notice.changes.every((x) => x.first));
  assert.equal(personalBest(assisted.records, { mode: 'solo' }).ms, 12000);
  assert.equal(personalBest(assisted.records, { mode: 'help' }).ms, 9000);
});

test('uma faixa vem da identidade estável, incluindo desafios diários e aleatórios', () => {
  assert.equal(recordDifficulty(hard), 'hard');
  assert.equal(recordDifficulty(extreme), 'extreme');
  assert.equal(recordDifficulty('28:expert:42'), 'expert');
  const daily = dailyPuzzle(new Date('2026-12-23T17:00:00Z'), '28');
  assert.equal(recordDifficulty(daily.key), daily.difficulty);
  const result = solve([], daily.key, 52001);
  assert.equal(result.records[0].key, daily.key);
  assert.equal(recordTime(62001, 'pt-BR'), '01:02,001');
  assert.equal(recordTime(62001), '01:02.001');
});

test('salvos antigos não inventam tempos; cópias antigas importam normalmente e tempos novos convergem para o menor', () => {
  const old = readSave({
    getItem: () => JSON.stringify({ version: 1, completed: { [easy]: 'unassisted' }, sessions: {} })
  });
  assert.equal(old.personalBests.length, 0);
  assert.equal(old.completed[easy], 'unassisted');
  const books = readBooklets({ getItem: () => null });
  const first = solve([], easy, 25000);
  old.personalBests = first.records;
  const oldBackup = backupData(old, books);
  delete oldBackup.personalBests;
  assert.equal(parseBackup(JSON.stringify(oldBackup)).personalBests.length, 0);
  const next = solve([], easy, 15000);
  const backup = backupData({ ...old, personalBests: next.records }, books);
  const merged = mergeBackup(old, books, parseBackup(JSON.stringify(backup)));
  assert.equal(merged.personalBests[0].ms, 15000);
  assert.throws(() =>
    parseBackup(
      JSON.stringify({ ...backup, personalBests: [{ ...next.records[0], fingerprint: 'invalid' }] })
    )
  );
  assert.deepEqual(
    normalizePersonalBests(
      [{ key: easy, ms: -5, mode: 'solo', difficulty: 'easy' }],
      validSavedKey
    ),
    []
  );
  let value;
  const storage = { getItem: () => value, setItem: (_, v) => (value = v) };
  writeSave(storage, { ...old, personalBests: merged.personalBests });
  writeSave(storage, old); // Uma aba com a cópia mais lenta não rebaixa o tempo.
  assert.equal(readSave(storage).personalBests[0].ms, 15000);
});

test('recordes carregam a identidade da grade efetivamente jogada, não o crédito de conclusão anterior', () => {
  const key = '28:4',
    win = solve([], key, 12000).records[0];
  assert.equal(win.revision, campaignRevision(key));
  assert.equal(win.fingerprint, timedBoardFingerprint('28', getLevel(key)));
  assert.equal(priorEdition(win), false);
  const historic = {
    ...win,
    revision: 1,
    fingerprint: 'abcdef1234567890',
    difficulty: 'easy',
    position: 4
  };
  assert.equal(priorEdition(historic), true);
  assert.deepEqual(normalizePersonalBests([historic], validSavedKey), [historic]);
});

test('as quatro versões de recorde e os filtros mostram o resultado real e sua origem', () => {
  const result = solve([], easy, 32567);
  for (const [language, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
    const t = (key) => copy[key]?.[language] ?? key;
    const notice = personalBestNotice({
      notice: result.notice,
      game: gameFor('28'),
      t,
      lang,
      language
    });
    assert.equal((notice.html.match(/<li>/g) || []).length, 4);
    assert.ok(notice.announcement.includes(gameFor('28').title));
    const html = personalBestsSection({
      records: result.records,
      games,
      selection: '28',
      mode: 'solo',
      expanded: true,
      t,
      lang,
      language
    });
    assert.ok(html.includes('id="record-game"'));
    assert.ok(html.includes('id="record-mode"'));
    assert.equal((html.match(/data-record-band=/g) || []).length, 6);
    assert.ok(html.includes(recordTime(32567, lang)));
    assert.ok(personalBestsSection({ games, t, lang, language }).includes('record-empty'));
  }
});
