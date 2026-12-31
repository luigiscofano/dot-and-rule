import { migrateSplitVoteDailyLedger } from './split-vote-daily-revision.mjs';
import { migrateCrownwakeDailyLedger } from './crownwake-daily-migration.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import {
  dailyCatalogStart,
  dailyStamp,
  dailyV3Start,
  legacyDailyPuzzle
} from '../src/app/daily-menu.mjs';
import { dailyArchiveStart } from '../src/app/daily-calendar.mjs';
import { games, getLevel } from '../src/app/session.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { isExtremePressure, scheduledTier } from './daily-schedule.mjs';
import { migrateSilkDailyLedger } from './silk-daily-revision.mjs';

const dayMs = 86_400_000;
const stamp = (time) => new Date(time).toISOString().slice(0, 10);
export function writeDailyModule(ledger, path = 'src/app/daily-stock.mjs') {
  const stock = Object.fromEntries(
    Object.keys(ledger.games)
      .sort()
      .map((id) => [
        id,
        Object.fromEntries(
          Object.entries(ledger.games[id])
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([date, entry]) => [date, [entry.difficulty, entry.level]])
        )
      ])
  );
  writeFileSync(
    path,
    '// Gerado pela preparação do calendário; não inclui respostas.\nexport const dailyStock=' +
      JSON.stringify(stock) +
      ';\n'
  );
}

export function validateDailyLedger(ledger) {
  const activeIds = new Set(games.map((game) => game.id));
  const allowedArchive = new Set(['02', '10', '23']);
  if (
    ledger.version !== 1 ||
    Object.keys(ledger.games).some((id) => !activeIds.has(id) && !allowedArchive.has(id)) ||
    games.some(({ id }) => !Object.hasOwn(ledger.games, id))
  )
    throw new Error('O acervo não corresponde ao catálogo.');
  let end;
  for (const { id } of games) {
    const start = Date.parse(dailyCatalogStart(id) + 'T00:00:00Z');
    const seen = new Set();
    for (const { data } of campaignLevels(id)) seen.add(dailyFingerprint(id, data));
    for (
      let t = Date.parse(dailyArchiveStart + 'T00:00:00Z');
      dailyCatalogStart(id) === dailyV3Start && t < start;
      t += dayMs
    )
      seen.add(dailyFingerprint(id, getLevel(legacyDailyPuzzle(new Date(t), id).key)));
    const entries = Object.entries(ledger.games[id] ?? {}).sort(([a], [b]) => a.localeCompare(b));
    if (!entries.length) throw new Error('Falta estoque para ' + id);
    for (const [index, [date, item]] of entries.entries()) {
      if (date !== stamp(start + index * dayMs) || item.difficulty !== scheduledTier(date, id))
        throw new Error('Data ausente ou faixa incorreta: ' + id + '/' + date);
      if (
        item.difficulty === 'extreme' &&
        !isExtremePressure(item.pressure, item.benchmark, item.upperExpert)
      )
        throw new Error('Pressão insuficiente: ' + id + '/' + date);
      const key = dailyFingerprint(id, item.level);
      if (seen.has(key)) throw new Error('Tabuleiro repetido: ' + id + '/' + date);
      seen.add(key);
    }
    const last = entries.at(-1)[0];
    if (end && end !== last)
      throw new Error('O estoque não termina na mesma data para todos os jogos.');
    end = last;
  }
  return end;
}

if (process.argv[1]?.endsWith('/daily-ledger.mjs')) {
  const [action, source = 'data/daily-bootstrap.json', destination] = process.argv.slice(2);
  let ledger = migrateSplitVoteDailyLedger(
    migrateSilkDailyLedger(migrateCrownwakeDailyLedger(JSON.parse(readFileSync(source, 'utf8'))))
  );
  const end = validateDailyLedger(ledger);
  if (action === 'export') writeDailyModule(ledger, destination);
  else if (action === 'refill' && destination) {
    const day = Date.parse(dailyStamp() + 'T00:00:00Z');
    const until = Date.parse(end + 'T00:00:00Z');
    const days = Math.max(0, Math.round((day + 28 * dayMs - until) / dayMs));
    if (days > 0) {
      if (days > 366)
        throw new Error('Estoque vencido há mais de um ano; divida a reposição em lotes.');
      // A reposição precisa partir do acervo migrado, não do arquivo legado.
      writeFileSync(destination, JSON.stringify(ledger) + '\n');
      execFileSync(
        process.execPath,
        [
          'tools/build-daily-schedule.mjs',
          '--previous=' + destination,
          '--from=' + stamp(until + dayMs),
          '--days=' + days,
          '--out=' + destination
        ],
        { stdio: 'inherit' }
      );
      ledger = JSON.parse(readFileSync(destination, 'utf8'));
    }
    validateDailyLedger(ledger);
    writeFileSync(destination, JSON.stringify(ledger) + '\n');
  } else if (action !== 'check') throw new Error('Use check, export ou refill.');
  console.log('Calendário validado até ' + validateDailyLedger(ledger));
}
