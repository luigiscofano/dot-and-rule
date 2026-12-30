import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  readSave,
  writeSave,
  defaultPlayPreferences,
  readPlayPreferences,
  languages
} from '../src/app/session.mjs';
import { backupData, parseBackup, mergeBackup, preferenceCopy } from '../src/app/settings-data.mjs';
import { readBooklets, createBooklet, writeBooklets } from '../src/app/paper-booklets.mjs';
import { quickRules } from '../src/app/quick-rules.mjs';
import { settingsPage } from '../src/app/menu-settings.mjs';
import { copy } from '../src/app/strings.mjs';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
};
const changed = {
  confirmHint: true,
  quickRulesOpen: false,
  boardContrast: true,
  boardSymbols: true,
  paperLayout: 4
};

test('preferências opcionais mantêm o comportamento anterior em salvos antigos e são persistidas', () => {
  const storage = memory();
  const old = readSave(storage);
  assert.deepEqual(readPlayPreferences(old), defaultPlayPreferences);
  storage.setItem(
    'dot-and-rule.save.v1',
    JSON.stringify({ version: 1, sound: true, compact: true })
  );
  const migrated = readSave(storage);
  assert.deepEqual(readPlayPreferences(migrated), defaultPlayPreferences);
  assert.equal(migrated.sound, true);
  assert.equal(migrated.compact, true);
  Object.assign(migrated, changed);
  assert.equal(writeSave(storage, migrated), true);
  assert.deepEqual(readPlayPreferences(readSave(storage)), changed);
  assert.deepEqual(
    readPlayPreferences({
      confirmHint: 'true',
      quickRulesOpen: null,
      boardContrast: 1,
      boardSymbols: [],
      paperLayout: 3
    }),
    defaultPlayPreferences
  );
});

test('layout padrão só afeta novos cadernos, sem reescrever a estante existente', () => {
  const storage = memory();
  const books = readBooklets(storage, 2);
  assert.equal(books.books[0].layout, 2);
  const existing = createBooklet(books);
  existing.keys = ['28:1'];
  existing.layout = 2;
  existing.name = 'Caderno antigo';
  assert.equal(writeBooklets(storage, books), true);
  const restored = readBooklets(storage, 4);
  assert.deepEqual(restored.books, books.books);
  const created = createBooklet(restored, 4);
  assert.equal(created.layout, 4);
  assert.equal(restored.books.find((b) => b.id === existing.id).layout, 2);
  assert.deepEqual(restored.books.find((b) => b.id === existing.id).keys, ['28:1']);
  assert.equal(createBooklet(restored, 9).layout, 1);
});

test('cópia nova conserva as preferências e cópia antiga não apaga escolhas atuais', () => {
  const storage = memory(),
    save = readSave(storage),
    books = readBooklets(storage);
  const exported = backupData({ ...save, ...changed }, books);
  assert.deepEqual(exported.playPreferences, changed);
  const received = parseBackup(JSON.stringify(exported));
  assert.deepEqual(mergeBackup(save, books, received).playPreferences, changed);
  assert.equal(mergeBackup(save, books, received).booklets.books[0].layout, books.books[0].layout);
  const old = { ...exported };
  delete old.playPreferences;
  assert.deepEqual(
    mergeBackup({ ...save, ...changed }, books, parseBackup(JSON.stringify(old))).playPreferences,
    changed
  );
  for (const invalid of [
    null,
    [],
    { ...changed, confirmHint: 'yes' },
    { ...changed, paperLayout: 3 }
  ])
    assert.throws(() => parseBackup(JSON.stringify({ ...exported, playPreferences: invalid })));
});

test('todos os ajustes possuem opção e texto nos quatro idiomas, regras recolhidas não removem exemplos', () => {
  const save = { ...readSave(memory()), ...changed };
  for (const [i, lang] of languages.entries()) {
    const t = (k) => copy[k]?.[i] ?? preferenceCopy(k, i) ?? k;
    const html = settingsPage({ t, save, options: '', action: () => '' });
    for (const id of [
      'menu-confirmHint',
      'menu-quickRulesOpen',
      'menu-boardContrast',
      'menu-boardSymbols',
      'menu-paperLayout'
    ])
      assert.ok(html.includes('id="' + id + '"'));
    for (const label of [
      'settings-confirm-hint',
      'settings-hint-detail',
      'settings-board-contrast',
      'settings-board-symbols',
      'settings-quick-rules',
      'settings-paper-layout'
    ])
      assert.ok(preferenceCopy(label, i));
    assert.match(html, /<option value="false" selected>/);
    assert.match(html, /<option value="4" selected>/);
    const open = quickRules('28', lang, t),
      closed = quickRules('28', lang, t, false);
    assert.match(open, /<details[^>]* open>/);
    assert.doesNotMatch(closed, /<details[^>]* open>/);
    assert.equal(open.replace(' open>', '>'), closed);
  }
});

test('uma aba anterior não apaga escolhas novas ao salvar outra preferência', () => {
  const storage = memory(),
    one = readSave(storage),
    two = readSave(storage);
  one.boardContrast = true;
  writeSave(storage, one);
  two.confirmHint = true;
  writeSave(storage, two);
  assert.equal(readSave(storage).boardContrast, true);
  assert.equal(readSave(storage).confirmHint, true);
  writeSave(storage, one);
  assert.equal(readSave(storage).confirmHint, true);
});
