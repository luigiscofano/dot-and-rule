import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appStreak,
  activityWeek,
  normalizeActivityDays,
  mergeActivityDays
} from '../src/app/activity-streak.mjs';
import { recordCompletion, readSave, writeSave, games } from '../src/app/session.mjs';
import { backupData, parseBackup, mergeBackup } from '../src/app/settings-data.mjs';
import { readBooklets } from '../src/app/paper-booklets.mjs';
import { progressPage, hubExtraCopy } from '../src/app/hub-extras.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { flame } from '../src/app/daily-calendar.mjs';
import { copy } from '../src/app/strings.mjs';
import { entranceCopy, catalogNumbers, catalogGroups } from '../src/app/entrance.mjs';
import { preferenceCopy } from '../src/app/settings-data.mjs';
import { dailyPuzzle } from '../src/app/daily-menu.mjs';

const day = (s) => new Date(s + 'T12:00:00Z');
test('vitórias reais de origens diferentes contam uma vez por dia, incluindo repetição', () => {
  const save = readSave({ getItem: () => null });
  recordCompletion(save, '28:1', false, day('2026-12-23'));
  recordCompletion(save, '28:medium:456', true, day('2026-12-23'));
  recordCompletion(save, '25:daily-v3:2026-12-22', false, day('2026-12-24'));
  recordCompletion(save, '28:1', true, day('2026-12-25'));
  assert.deepEqual(save.activityDays, ['2026-12-23', '2026-12-24', '2026-12-25']);
  assert.equal(save.completed['28:1'], 'unassisted');
  assert.deepEqual(appStreak(save.activityDays, day('2026-12-25')), {
    streak: 3,
    todaySolved: true
  });
  assert.deepEqual(appStreak(save.activityDays, day('2026-12-26')), {
    streak: 3,
    todaySolved: false
  });
  assert.deepEqual(appStreak(save.activityDays, day('2026-12-27')), {
    streak: 0,
    todaySolved: false
  });
  assert.deepEqual(appStreak(save.activityDays, new Date('2026-12-26T02:59:59Z')), {
    streak: 3,
    todaySolved: true
  });
  assert.deepEqual(appStreak(save.activityDays, new Date('2026-12-26T03:00:00Z')), {
    streak: 3,
    todaySolved: false
  });
});
test('salvamento e backup preservam datas, sem inventar datas para vitórias antigas', () => {
  let raw = JSON.stringify({
    version: 1,
    completed: { '28:1': 'unassisted', '25:daily-v3:2026-12-22': 'unassisted' }
  });
  const storage = {
    getItem: () => raw,
    setItem: (_, v) => {
      raw = v;
    }
  };
  let save = readSave(storage);
  assert.deepEqual(save.activityDays, []);
  recordCompletion(save, '28:1', false, day('2026-12-23'));
  writeSave(storage, save);
  const other = readSave(storage);
  recordCompletion(other, '28:2', false, day('2026-12-24'));
  writeSave(storage, other);
  recordCompletion(save, '28:3', false, day('2026-12-25'));
  writeSave(storage, save);
  assert.deepEqual(readSave(storage).activityDays, ['2026-12-23', '2026-12-24', '2026-12-25']);
  const books = readBooklets({ getItem: () => null });
  const b = backupData(save, books);
  assert.deepEqual(parseBackup(JSON.stringify(b)).activityDays, save.activityDays);
  const merged = mergeBackup(
    { ...save, activityDays: ['2026-12-26'] },
    books,
    parseBackup(JSON.stringify(b))
  );
  assert.deepEqual(merged.activityDays, ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26']);
  delete b.activityDays;
  assert.deepEqual(parseBackup(JSON.stringify(b)).activityDays, []);
  assert.throws(() => parseBackup(JSON.stringify({ ...b, activityDays: ['2026-02-31'] })));
  assert.deepEqual(normalizeActivityDays(['2026-02-31', '2026-12-23', '2026-12-23']), [
    '2026-12-23'
  ]);
  assert.deepEqual(mergeActivityDays(['2026-12-25'], ['2026-12-23']), ['2026-12-23', '2026-12-25']);
});
test('total geral não muda com filtros individuais e chama usa IDs únicos', () => {
  const opts = {
    t: (k) => hubExtraCopy(k, 1) ?? k,
    action: (a, text) => '<button>' + text + '</button>',
    games,
    levelsFor: campaignLevels,
    completed: { '28:1': 'unassisted', '28:2': 'assisted', '25:1': true },
    activityDays: ['2026-12-23'],
    date: day('2026-12-23'),
    records: [],
    recordMode: 'all',
    recordGame: 'all'
  };
  for (const tier of ['all', 'easy', 'medium', 'hard', 'expert', 'extreme']) {
    const markup = progressPage({ ...opts, tier });
    assert.match(markup, /class="progress-overall-count"><strong>3<\/strong><span>\/ 1,800/);
    assert.match(markup, /max="1800" value="3"/);
    assert.match(markup, /id="game-progress-details"[^>]* >/);
    assert.equal((markup.match(/max="1800"/g) || []).length, 1);
  }
  const ids = [...Array(5)].map(() => flame().match(/id="([^"]+)"/)[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test('semana móvel usa datas reais, sete dias inclusivos e relógio oficial de Brasília', () => {
  const dates = ['2026-12-18', '2026-12-21', '2026-12-24', '2026-12-27', '2026-02-31'];
  const before = activityWeek(dates, new Date('2026-12-25T02:59:59Z'));
  assert.equal(before.length, 7);
  assert.equal(before[0].stamp, '2026-12-18');
  assert.deepEqual(before.at(-1), { stamp: '2026-12-24', today: true, played: true });
  assert.deepEqual(
    before.filter((entry) => entry.played).map((entry) => entry.stamp),
    ['2026-12-18', '2026-12-21', '2026-12-24']
  );
  const after = activityWeek(dates, new Date('2026-12-25T03:00:00Z'));
  assert.equal(after[0].stamp, '2026-12-19');
  assert.deepEqual(after.at(-1), { stamp: '2026-12-25', today: true, played: false });
  assert.equal(activityWeek([], day('2026-12-23')).filter((entry) => entry.played).length, 0);
});

test('diário localiza dados reais, preserva ordem e sugere uma chave oficial, não um rascunho', () => {
  const gameMap = new Map(games.map((game) => [game.id, game]));
  const ordered = [...catalogNumbers(catalogGroups, games).keys()].map((id) => gameMap.get(id));
  const date = day('2026-12-25');
  const daily = dailyPuzzle(date, ordered[0].id);
  const ripple = ordered.find((game) => game.id === '03');
  const progressKey = campaignLevels(ripple.id)[0].number;
  const completed = {
    ['03:' + progressKey]: 'assisted',
    [daily.key]: 'unassisted',
    '28:medium:1234': 'assisted'
  };
  const locales = ['en', 'pt-BR', 'es', 'fr'];
  const action = (id, markup) => `<button data-action="${id}">${markup}</button>`;
  const options = {
    action,
    games: ordered,
    levelsFor: campaignLevels,
    completed,
    activityDays: [daily.date],
    date,
    tier: 'all',
    records: [],
    recordMode: 'all',
    recordGame: 'all'
  };
  for (const [language, lang] of locales.entries()) {
    const t = (k) =>
      copy[k]?.[language] ??
      entranceCopy(k, language) ??
      hubExtraCopy(k, language) ??
      preferenceCopy(k, language) ??
      k;
    const markup = progressPage({ ...options, t, lang, language });
    assert.match(markup, /data-day="2026-12-25" data-played="true" aria-current="date"/);
    assert.equal((markup.match(/data-day="/g) || []).length, 7);
    assert.match(markup, /class="progress-daily-track"><progress max="18" value="1"/);
    assert.match(markup, /max="1800" value="1"/);
    assert.doesNotMatch(markup, /progress-next-card|progress-suggestion/);
    assert.doesNotMatch(markup, />undefined</);
    const interleaved = [ordered[0], ordered[6], ...ordered.slice(1, 6), ...ordered.slice(7)];
    const custom = progressPage({ ...options, t, lang, language, games: interleaved });
    assert.equal((custom.match(/class="progress-category"/g) || []).length, 0);
    assert.deepEqual(
      [...custom.matchAll(/data-action="catalog-levels-(\d+)"/g)].map((match) => match[1]),
      interleaved.map((game) => game.id)
    );
    const empty = progressPage({ ...options, t, lang, language, completed: {}, activityDays: [] });
    assert.match(empty, /max="1800" value="0"/);
    assert.match(empty, /data-streak="false"/);
    assert.doesNotMatch(empty, /progress-next-card|progress-suggestion/);
    const finished = Object.fromEntries(
      ordered.flatMap((game) =>
        campaignLevels(game.id).map(({ number }) => [game.id + ':' + number, 'unassisted'])
      )
    );
    const all = progressPage({ ...options, t, lang, language, completed: finished });
    assert.match(all, /max="1800" value="1800"/);
    assert.doesNotMatch(all, /data-action="progress-next-\d+/);
    assert.equal((all.match(/campaign-badge--solo/g) || []).length, 18);
  }
});

test('chama celebra somente na primeira visita após uma vitória que aumenta a sequência', async () => {
  const { createStreakFlame } = await import('../src/app/streak-flame.mjs');
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key),
    setItem: (key, value) => data.set(key, value)
  };
  const previous = ['2026-12-23'];
  const increased = [...previous, '2026-12-24'];
  const date = day('2026-12-24');
  const flame = createStreakFlame(storage);

  assert.equal(flame.consume(previous, date), false);
  flame.queue(previous, increased, date);
  // A primeira visita pode ocorrer após recarregar ou trocar de aba.
  const reopened = createStreakFlame(storage);
  assert.equal(reopened.consume(increased, date), true);
  assert.equal(flame.consume(increased, date), false);

  flame.queue(increased, increased, date);
  // Mesmo uma aba desatualizada não pode rearmar a animação do mesmo dia.
  flame.queue(previous, increased, date);
  assert.equal(reopened.consume(increased, date), false);

  const next = [...increased, '2026-12-25'];
  flame.queue(increased, next, day('2026-12-25'));
  assert.equal(reopened.consume(next, day('2026-12-26')), true);
  assert.equal(flame.consume(next, day('2026-12-26')), false);

  const later = [...next, '2026-12-29'];
  flame.queue(next, later, day('2026-12-29'));
  assert.equal(reopened.consume(later, day('2026-12-31')), false);
});

test('chama tolera armazenamento bloqueado e não cria celebração somente ao importar datas', async () => {
  const { createStreakFlame } = await import('../src/app/streak-flame.mjs');
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw Error('bloqueado');
    }
  };
  const flame = createStreakFlame(storage);
  const date = day('2026-12-24');
  assert.equal(flame.consume(['2026-12-23', '2026-12-24'], date), false);
  flame.queue([], ['2026-12-24'], date);
  assert.equal(flame.consume(['2026-12-24'], date), true);
  assert.equal(flame.consume(['2026-12-24'], date), false);
});
