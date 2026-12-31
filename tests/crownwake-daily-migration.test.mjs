import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { migrateCrownwakeDailyLedger } from '../tools/crownwake-daily-migration.mjs';
import { validateDailyLedger } from '../tools/daily-ledger.mjs';
import { scheduledTier } from '../tools/daily-schedule.mjs';
import { crownwakeDaily } from '../src/app/daily-crownwake.mjs';
import {
  solveCrownwake,
  crownwakeDeduction,
  crownwakeFingerprint
} from '../src/logic/crownwake.mjs';

const bootstrap = () =>
  JSON.parse(readFileSync(new URL('../data/daily-bootstrap.json', import.meta.url)));
const makeOld = (entry) => ({
  ...entry,
  seed: 'certified-old',
  level: {
    ...entry.level,
    clues: [
      { seat: 2, value: 1 },
      { seat: 3, value: 2 }
    ]
  }
});
test('migra só os mapas antigos do Crownwake, sem mudar datas, faixas ou os demais jogos', () => {
  const before = bootstrap(),
    dates = Object.keys(before.games['31']);
  before.games['31'][dates[0]] = makeOld(before.games['31'][dates[0]]);
  before.games['31'][dates[2]] = makeOld(before.games['31'][dates[2]]);
  const after = migrateCrownwakeDailyLedger(before);
  assert.equal(validateDailyLedger(after), dates.at(-1));
  assert.deepEqual(Object.keys(after.games['31']), dates);
  for (const date of dates) {
    const entry = after.games['31'][date];
    assert.equal(entry.difficulty, before.games['31'][date].difficulty);
    assert.deepEqual(entry.level, crownwakeDaily[date][1]);
    if (date === dates[0] || date === dates[2])
      assert.ok(before.games['31'][date].level.clues.every((c) => 'seat' in c));
    else assert.equal(entry, before.games['31'][date]);
  }
  for (const id of Object.keys(before.games).filter((id) => id !== '31'))
    assert.equal(after.games[id], before.games[id]);
  assert.equal(migrateCrownwakeDailyLedger(after), after);
  assert.deepEqual(migrateCrownwakeDailyLedger(before), after);
});

test('datas posteriores à reserva recebem outro tabuleiro determinístico e dedutível', () => {
  const before = bootstrap(),
    date = '2027-03-01',
    difficulty = scheduledTier(date, '31');
  before.games['31'][date] = makeOld({
    difficulty,
    level: { type: 'crownwake', size: 8, crowns: 3 }
  });
  const after = migrateCrownwakeDailyLedger(before),
    level = after.games['31'][date].level;
  assert.equal(solveCrownwake(level).length, 1);
  assert.equal(crownwakeDeduction(level).solved, true);
  assert.equal(after.games['31'][date].difficulty, difficulty);
  assert.equal(
    new Set(Object.values(after.games['31']).map((entry) => crownwakeFingerprint(entry.level)))
      .size,
    Object.keys(after.games['31']).length
  );
  assert.deepEqual(after, migrateCrownwakeDailyLedger(before));
});

test('CLI export e refill persistem a migração da branch antiga sem alterar o original', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dar-crown-ledger-')),
    old = join(dir, 'old.json'),
    stock = join(dir, 'stock.mjs'),
    next = join(dir, 'next.json'),
    clock = join(dir, 'clock.mjs');
  try {
    const before = bootstrap(),
      date = '2026-12-25';
    before.games['31'][date] = makeOld(before.games['31'][date]);
    writeFileSync(old, JSON.stringify(before));
    const cli = new URL('../tools/daily-ledger.mjs', import.meta.url);
    execFileSync(process.execPath, [cli.pathname, 'export', old, stock]);
    assert.match(readFileSync(stock, 'utf8'), /"31":\{/);
    assert.doesNotMatch(readFileSync(stock, 'utf8'), /"seat":2,"value":1/);
    // Horizonte já abastecido: o refill deve gravar os dados migrados mesmo
    // sem novos dias, independentemente da data em que rodamos os testes.
    writeFileSync(
      clock,
      `const RealDate=Date;globalThis.Date=class extends RealDate{constructor(...a){super(...(a.length?a:['2026-12-22T12:00:00Z']))}static now(){return RealDate.parse('2026-12-22T12:00:00Z')}};`
    );
    execFileSync(process.execPath, ['--import', clock, cli.pathname, 'refill', old, next]);
    const after = JSON.parse(readFileSync(next, 'utf8'));
    assert.deepEqual(after, migrateCrownwakeDailyLedger(before));
    assert.deepEqual(JSON.parse(readFileSync(old, 'utf8')), before);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
