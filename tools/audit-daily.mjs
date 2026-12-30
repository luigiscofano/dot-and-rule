import { games, campaignKey, getLevel } from '../src/app/session.mjs';
import { legacyDailyPuzzle as dailyPuzzle } from '../src/app/daily-menu.mjs';
import { dailyArchiveStart } from '../src/app/daily-calendar.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';

const dayMs = 86_400_000;
const options = Object.fromEntries(
  process.argv.slice(2).map((arg) => arg.replace(/^--/, '').split('='))
);
const start = options.from ?? dailyArchiveStart;
const end = options.to ?? new Date().toISOString().slice(0, 10);
function parseDate(stamp) {
  const date = new Date(stamp + 'T00:00:00Z');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(stamp) ||
    !Number.isFinite(+date) ||
    date.toISOString().slice(0, 10) !== stamp
  )
    throw new RangeError('Data inválida: ' + stamp);
  return +date;
}
const first = parseDate(start),
  last = parseDate(end);
if (first > last) throw new RangeError('O início vem depois do fim.');
const gamesToCheck = options.game ? games.filter((game) => game.id === options.game) : games;
if (!gamesToCheck.length) throw new RangeError('Jogo desconhecido.');
const results = gamesToCheck.map((game) => {
  const seen = new Map();
  for (let n = 1; n <= 10; n++) {
    const key = campaignKey(game.id, n);
    seen.set(dailyFingerprint(game.id, getLevel(key)), key);
  }
  const repeats = [],
    failures = [];
  for (let date = first; date <= last; date += dayMs) {
    const round = dailyPuzzle(new Date(date), game.id);
    try {
      const signature = dailyFingerprint(game.id, getLevel(round.key));
      if (seen.has(signature)) repeats.push({ key: round.key, previous: seen.get(signature) });
      else seen.set(signature, round.key);
    } catch (error) {
      failures.push({ key: round.key, error: error.message });
    }
  }
  return { game: game.title, id: game.id, days: (last - first) / dayMs + 1, repeats, failures };
});
console.log(JSON.stringify({ start, end, results }, null, 2));
if (results.some(({ repeats, failures }) => repeats.length || failures.length))
  process.exitCode = 1;
