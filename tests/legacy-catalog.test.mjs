import { test } from 'node:test';
import assert from 'node:assert/strict';
import { games, gameFor, getLevel, newSession, readSave, writeSave } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { campaign } from '../src/app/campaign.mjs';
import {
  legacyDailyPuzzle as dailyPuzzle,
  dailyPuzzleForStamp,
  archivedDailyLevel
} from '../src/app/daily-menu.mjs';
import {
  readBooklets,
  writeBooklets,
  includedPhases,
  paperIds
} from '../src/app/paper-booklets.mjs';
import { catalogNumbers, gameMenu } from '../src/app/entrance.mjs';

test('jogos legados saem do catálogo e preservam campanhas e partidas locais', () => {
  assert.equal(games.length, 18);
  const day = new Date('2026-12-21T00:00:00Z');
  const groups = ['position', 'lines', 'patterns'];
  const menu = gameMenu({
    groups,
    games,
    numbers: catalogNumbers(groups, games),
    completed: () => 0,
    t: (key) => key,
    action: (id) => `<button data-action="${id}"></button>`
  });
  for (const id of ['02', '04', '10', '11', '12', '17', '23']) {
    const key = id + ':1',
      session = newSession(getLevel(key));
    let value = JSON.stringify({
      version: 1,
      active: key,
      sessions: { [key]: session },
      completed: { [key]: 'unassisted' },
      lastCampaign: { [id]: 4 }
    });
    const storage = {
      getItem: () => value,
      setItem: (_, data) => {
        value = data;
      }
    };
    const save = readSave(storage);
    assert.equal(gameFor(id), undefined);
    assert.ok(!menu.includes('daily-calendar-' + id));
    const round = dailyPuzzle(day, id);
    const dailySession = structuredClone(session);
    const archivedDaily = readSave({
      getItem: () =>
        JSON.stringify({ version: 1, active: round.key, sessions: { [round.key]: dailySession } })
    });
    assert.notEqual(archivedDaily.active, round.key);
    assert.deepEqual(archivedDaily.sessions[round.key], dailySession);
    assert.equal(campaign.find((game) => game.id === id).levels.length, 10);
    if (['02', '10', '23'].includes(id)) assert.equal(campaignLevels(id).length, 50);
    assert.notEqual(save.active, key);
    assert.equal(save.lastCampaign[id], 4);
    assert.deepEqual(save.sessions[key], session);
    writeSave(storage, save);
    assert.equal(readSave(storage).completed[key], 'unassisted');
  }
});

test('campanhas de 50 fases, diários v3 e cadernos legados não são apagados', () => {
  for (const id of ['02', '10', '23']) {
    const key = id + ':50',
      level = getLevel(key);
    const daily = dailyPuzzleForStamp('2026-12-22', id);
    assert.ok(daily);
    const sessions = {
      [key]: newSession(level),
      [daily.key]: newSession(archivedDailyLevel(id, daily.date))
    };
    const completed = { [key]: 'unassisted', [daily.key]: 'assisted' };
    let text = JSON.stringify({ version: 1, active: daily.key, sessions, completed });
    const memory = {
      getItem: () => text,
      setItem: (_, value) => {
        text = value;
      }
    };
    const restored = readSave(memory);
    assert.notEqual(restored.active, daily.key);
    assert.deepEqual(restored.sessions, sessions);
    assert.deepEqual(restored.completed, completed);
    assert.equal(writeSave(memory, restored), true);
    assert.deepEqual(readSave(memory).completed, completed);
    assert.ok(!paperIds.includes(id));
    text = JSON.stringify({
      active: 1,
      books: [{ id: 1, name: 'Histórico', layout: 1, filter: '', keys: [key, '28:1'] }]
    });
    const booklets = readBooklets(memory);
    assert.deepEqual(booklets.books[0].keys, [key, '28:1']);
    assert.deepEqual(includedPhases(booklets.books[0]), ['28:1']);
    assert.ok(writeBooklets(memory, booklets));
    assert.deepEqual(readBooklets(memory).books[0].keys, [key, '28:1']);
  }
});
