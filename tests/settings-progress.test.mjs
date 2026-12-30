import assert from 'node:assert/strict';
import test from 'node:test';
import { readSave, games } from '../src/app/session.mjs';
import { dailyPuzzle } from '../src/app/daily-menu.mjs';
import { readBooklets } from '../src/app/paper-booklets.mjs';
import {
  backupData,
  parseBackup,
  mergeBackup,
  dailyProgress,
  preferenceCopy
} from '../src/app/settings-data.mjs';

test('preferências novas são opt-in e sobrevivem a leitura', () => {
  const initial = readSave({ getItem: () => null });
  assert.equal(initial.sound, false);
  assert.equal(initial.vibration, false);
  assert.equal(initial.reduceMotion, false);
  const raw = { ...initial, theme: 'auto', sound: true, vibration: true, reduceMotion: true };
  const save = readSave({ getItem: () => JSON.stringify(raw) });
  assert.equal(save.theme, 'auto');
  assert.equal(save.sound, true);
  assert.equal(save.vibration, true);
  assert.equal(save.reduceMotion, true);
});

test('backup de conclusões validadas e cadernos não rebaixa progresso nem sobrescreve dados', () => {
  const save = readSave({ getItem: () => null });
  save.completed = { '28:1': 'unassisted', '28:2': true };
  const books = readBooklets({ getItem: () => null });
  const incoming = backupData(
    { ...save, completed: { '28:1': 'assisted', '28:2': 'unassisted', '28:3': 'assisted' } },
    books
  );
  incoming.booklets.books.push({ id: 9, name: 'Extra', layout: 2, filter: '', keys: ['28:2'] });
  const parsed = parseBackup(JSON.stringify(incoming));
  const merged = mergeBackup(save, books, parsed);
  assert.deepEqual(merged.completed, {
    '28:1': 'unassisted',
    '28:2': 'unassisted',
    '28:3': 'assisted'
  });
  assert.equal(merged.booklets.books.length, 2);
  assert.equal(books.books.length, 1);
  assert.deepEqual(
    readSave({ getItem: () => JSON.stringify({ ...save, completed: merged.completed }) }).completed,
    merged.completed
  );
  const repeated = mergeBackup({ ...save, completed: merged.completed }, merged.booklets, parsed);
  assert.equal(repeated.booklets.books.length, 2);
  assert.throws(() =>
    parseBackup(JSON.stringify({ ...incoming, completed: { '28:999': 'unassisted' } }))
  );
  assert.throws(() =>
    parseBackup(
      JSON.stringify({
        ...incoming,
        booklets: {
          active: 1,
          books: [{ id: 1, name: 'X', layout: 1, filter: '', keys: ['99:1'] }]
        }
      })
    )
  );
});

test('diário conta desafios concluídos apenas na data oficial', () => {
  const date = new Date('2026-12-23T15:00:00Z');
  const first = dailyPuzzle(date, games[0].id);
  const second = dailyPuzzle(date, games[1].id);
  if (first && second) {
    const stats = dailyProgress({ [first.key]: 'unassisted', '28:1': 'unassisted' }, games, date);
    assert.equal(stats.today, 1);
    assert.equal(stats.items.find((x) => x.game.id === games[0].id).solved, true);
    assert.equal(stats.items.find((x) => x.game.id === games[1].id).solved, false);
  } else assert.equal(dailyProgress({}, games, date).today, 0);
});

test('novos textos localizados em quatro idiomas', () => {
  for (let lang = 0; lang < 4; lang++)
    for (const key of [
      'settings-system',
      'settings-experience',
      'settings-sound',
      'settings-vibrate',
      'settings-motion',
      'settings-data',
      'settings-backup-confirm',
      'settings-install',
      'progress-daily',
      'progress-next',
      'progress-total'
    ])
      assert.ok(preferenceCopy(key, lang));
});
