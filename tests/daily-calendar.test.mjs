import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  archiveMonth,
  archiveRound,
  archiveStartFor,
  calendarButton,
  dailyArchiveStart,
  shiftArchiveMonth
} from '../src/app/daily-calendar.mjs';
import { dailyPuzzle, dailyPuzzleForStamp } from '../src/app/daily-menu.mjs';

test('calendário muda de mês em UTC, atravessa o ano e mantém a semana começando na segunda', () => {
  assert.equal(shiftArchiveMonth('2026-12', 1), '2027-01');
  assert.equal(shiftArchiveMonth('2027-01', -1), '2026-12');
  const model = archiveMonth('2027-02', { gameId: '25', today: '2027-02-28' });
  assert.equal(model.weeks.length, 4);
  assert.equal(model.weeks[0][0].stamp, '2027-02-01');
  assert.equal(model.weeks.at(-1).at(-1).stamp, '2027-02-28');
  assert.equal(model.previous, true);
  assert.equal(model.next, false);
});

test('dias aceitos recuperam a mesma chave, semente, dificuldade e progresso do desafio', () => {
  const date = '2027-01-04',
    gameId = '28';
  const original = dailyPuzzle(new Date(date + 'T03:00:00Z'), gameId);
  assert.deepEqual(archiveRound(gameId, date, { today: '2027-01-08' }), original);
  const completed = { [original.key]: 'assisted' };
  const model = archiveMonth('2027-01', { gameId, today: '2027-01-08', completed });
  const cell = model.weeks.flat().find((c) => c?.stamp === date);
  assert.deepEqual(cell.round, original);
  assert.equal(cell.solved, true);
  assert.equal(model.weeks.flat().find((c) => c?.stamp === '2027-01-09').round, null);
  assert.equal(archiveRound(gameId, '2027-02-30', { today: '2027-03-01' }), null);
});

test('arquivo começa na estreia, pode incluir partidas v2 anteriores e nunca oferece dias futuros', () => {
  assert.equal(archiveStartFor('01'), dailyArchiveStart);
  const old = dailyPuzzle(new Date('2026-12-03T00:00:00Z'), '01');
  assert.equal(archiveStartFor('01', { sessions: { [old.key]: {} } }), '2026-12-03');
  assert.equal(
    archiveStartFor('28', { completed: { [old.key]: 'unassisted' } }),
    dailyArchiveStart
  );
  assert.equal(archiveRound('28', '2026-12-19', { today: '2026-12-20' }), null);
  assert.equal(archiveRound('28', '2026-12-21', { today: '2026-12-20' }), null);
  const first = archiveMonth('2026-12', { gameId: '28', today: '2026-12-20' });
  assert.equal(first.next, false);
  assert.equal(first.previous, false);
  assert.equal(first.weeks.flat().filter((c) => c?.round).length, 1);
});

test('botão independente do calendário tem nome por jogo nos quatro idiomas', () => {
  for (const [lang, caption] of [
    ['en', 'Calendar'],
    ['pt-BR', 'Calendário'],
    ['es', 'Calendario'],
    ['fr', 'Calendrier']
  ]) {
    const args = calendarButton((...v) => v, lang, { id: '25', title: 'Slantwise' });
    assert.equal(args[0], 'daily-calendar-25');
    assert.match(args[1], /aria-hidden="true"/);
    assert.equal(args[2].label, caption + ' · Slantwise');
    assert.match(args[2].attrs, /aria-haspopup="dialog"/);
  }
});

test('a chama acompanha apenas o dia atual concluído de uma sequência por jogo', () => {
  const gameId = '28';
  const markers = (today, completed, month = '2027-01') =>
    Object.fromEntries(
      archiveMonth(month, { gameId, today, completed })
        .weeks.flat()
        .filter(Boolean)
        .map((cell) => [cell.stamp, cell.marker])
    );
  const finished = (...dates) =>
    Object.fromEntries(dates.map((date) => [dailyPuzzleForStamp(date, gameId).key, 'unassisted']));
  const first = markers('2027-01-01', finished('2027-01-01'));
  assert.equal(first['2027-01-01'], 'solved');
  assert.equal(first['2027-01-02'], null);
  const streak = finished('2026-12-31', '2027-01-01');
  assert.equal(markers('2027-01-01', streak)['2027-01-01'], 'streak');
  assert.equal(markers('2027-01-01', streak, '2026-12')['2026-12-31'], 'solved');
  const pending = markers('2027-01-02', streak);
  assert.equal(pending['2027-01-01'], 'solved');
  assert.equal(pending['2027-01-02'], 'pending');
  const next = markers('2027-01-02', { ...streak, ...finished('2027-01-02') });
  assert.equal(next['2027-01-02'], 'streak');
  const broken = markers('2027-01-03', {
    ...streak,
    ...finished('2027-01-03'),
    [dailyPuzzleForStamp('2027-01-02', '25').key]: 'unassisted'
  });
  assert.equal(broken['2027-01-03'], 'solved');
});
