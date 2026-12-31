import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  dailyDifficulties,
  dailyFromKey,
  dailyPuzzle,
  dailyPuzzleForStamp,
  dailyStamp,
  dailyStreak,
  nextDailyRollover
} from '../src/app/daily-menu.mjs';
import { catalogNumbers, entranceCopy, gameMenu } from '../src/app/entrance.mjs';
import {
  campaignKey,
  campaignRevision,
  games,
  getLevel,
  newSession,
  readSave,
  won,
  writeSave
} from '../src/app/session.mjs';

test('a virada nova é meia-noite de Brasília, sem mexer nas datas históricas', () => {
  const before = new Date('2027-01-01T02:59:59.999Z');
  const after = new Date('2027-01-01T03:00:00.000Z');
  assert.equal(dailyStamp(before), '2026-12-31');
  assert.equal(dailyStamp(after), '2027-01-01');
  assert.equal(nextDailyRollover(before), +after);
  assert.deepEqual(
    dailyPuzzle(after, '28'),
    dailyPuzzle(new Date('2027-01-01T00:00:00-03:00'), '28')
  );
  assert.deepEqual(dailyFromKey(dailyPuzzle(after, '28').key), dailyPuzzle(after, '28'));
  assert.equal(dailyFromKey('28:daily-v2:2026-12-21').date, '2026-12-21');
  assert.equal(dailyFromKey('11:daily:2027-01-01'), null);
  assert.equal(dailyFromKey('28:daily-v3:2027-02-30'), null);
  assert.equal(dailyFromKey('28:daily:2027-02-30'), null);
});
test('todos os jogos têm as cinco dificuldades nos primeiros cinco desafios novos', () => {
  for (const { id } of games) {
    const tiers = new Set();
    const start = ['31', '32'].includes(id) ? 25 : 22;
    for (let d = start; d < start + 5; d++) {
      const round = dailyPuzzle(new Date(Date.UTC(2026, 11, d, 3)), id);
      const level = getLevel(round.key);
      assert.deepEqual(dailyFromKey(round.key), round);
      assert.ok(level.w > 0);
      assert.equal(won(id, level, newSession(level)), false);
      assert.deepEqual(getLevel(round.key), level);
      tiers.add(round.difficulty);
    }
    assert.deepEqual(tiers, new Set([...dailyDifficulties, 'extreme']));
  }
});

test('a partida diária antiga mantém o tabuleiro da edição original', () => {
  // A rotação atual pode mudar, mas chaves v1 conservam o jogo original da data.
  const id = '20',
    key = id + ':daily:2027-01-01';
  assert.equal(dailyFromKey('04:daily:2026-12-21')?.id, '04');
  const { phase } = dailyFromKey(key);
  assert.equal(getLevel(key), getLevel(campaignKey(id, phase)));
});

test('retomada preserva a fase aleatória exata e não mistura sessão diária com campanha', () => {
  const daily = dailyPuzzle(new Date('2027-01-01T12:00:00Z'));
  const campaign = campaignKey(daily.id, 1);
  const seeded = '28:easy:17';
  let data;
  const storage = {
    getItem: () => data,
    setItem: (_, value) => {
      data = value;
    }
  };
  const state = readSave(storage);
  state.active = seeded;
  for (const key of [daily.key, campaign, seeded]) {
    const session = { ...newSession(getLevel(key)), campaignRevision: campaignRevision(key) };
    if (key !== campaign) session.undo.push(session.board);
    state.sessions[key] = session;
  }
  state.completed[daily.key] = 'assisted';
  assert.ok(writeSave(storage, state));
  const restored = readSave(storage);
  assert.equal(restored.active, seeded);
  assert.equal(restored.completed[daily.key], 'assisted');
  assert.equal(restored.completed[campaign], undefined);
  assert.deepEqual(restored.sessions[seeded], state.sessions[seeded]);
  assert.deepEqual(restored.sessions[daily.key], state.sessions[daily.key]);
});

test('o menu dá um calendário irmão para cada jogo, sem criar destaque nem botão de retomada', () => {
  const groups = ['position', 'lines', 'patterns'];
  for (let language = 0; language < 4; language++) {
    const render = gameMenu({
      groups,
      games,
      numbers: catalogNumbers(groups, games),
      action: (id, text) => `<button data-action="${id}">${text}</button>`,
      completed: () => 0,
      t: (key) => entranceCopy(key, language) ?? key,
      language
    });
    assert.doesNotMatch(render, /data-action="(?:open-daily|resume-puzzle)"/);
    assert.equal((render.match(/data-action="daily-calendar-\d+"/g) ?? []).length, games.length);
    assert.equal((render.match(/data-action="catalog-levels-\d+"/g) ?? []).length, games.length);
    for (const { id } of games) {
      assert.ok(render.includes(`</button><button data-action="daily-calendar-${id}">`));
    }
  }
});

test('sequência diária é independente por jogo, tolera hoje pendente e para no primeiro intervalo', () => {
  const date = new Date('2027-01-04T15:00:00Z');
  const current = dailyPuzzle(date, '28');
  const k = (date, id = '28') => dailyPuzzleForStamp(date, id).key;
  const completed = {
    [k('2027-01-03')]: 'assisted',
    [k('2027-01-02')]: 'unassisted',
    [k('2026-12-31')]: true,
    [k('2027-01-04', '25')]: true,
    '28:1': true
  };
  assert.deepEqual(dailyStreak(completed, current), { solved: false, streak: 2 });
  completed[current.key] = 'unassisted';
  assert.deepEqual(dailyStreak(completed, current), { solved: true, streak: 3 });
  assert.deepEqual(dailyStreak(completed, dailyPuzzle(date, '25')), { solved: true, streak: 1 });
  assert.deepEqual(dailyStreak(completed, dailyPuzzle(date, '30')), { solved: false, streak: 0 });
});
