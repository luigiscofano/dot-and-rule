import { performance } from 'node:perf_hooks';
import { legacyDifficulties, games, newSession, won } from '../src/app/session.mjs';

const raw = process.argv.find((x) => x.startsWith('--seeds='))?.split('=')[1] ?? '100';
const count = Number(raw);
if (!Number.isInteger(count) || count < 2 || count > 10000)
  throw new Error('Use --seeds=2 até 10000.');
const json = process.argv.includes('--json');

const serialize = (value) =>
  JSON.stringify(value, (_, item) => {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) return item;
    return Object.fromEntries(
      Object.keys(item)
        .sort()
        .map((key) => [key, item[key]])
    );
  });
const rounded = (n) => Number(n.toFixed(3));
const summary = [];
for (const game of games) {
  for (const difficulty of legacyDifficulties) {
    const candidates = new Set(),
      failures = [],
      times = [];
    for (let i = 0; i < count; i++) {
      const seed = Math.imul(i + 1, 2654435761) >>> 0,
        start = performance.now();
      try {
        const { level } = game.generate(seed, difficulty);
        if (!Number.isInteger(level?.w) || level.w < 2) throw Error('largura inválida');
        if (won(game.id, level, newSession(level))) throw Error('tabuleiro já resolvido');
        candidates.add(serialize(level));
      } catch (error) {
        failures.push({ seed, error: error.message });
      }
      times.push(performance.now() - start);
    }
    times.sort((a, b) => a - b);
    summary.push({
      id: game.id,
      name: game.title,
      difficulty,
      count,
      distinct: candidates.size,
      duplicates: count - failures.length - candidates.size,
      failures,
      p95Milliseconds: rounded(times[Math.ceil(0.95 * count) - 1]),
      maxMilliseconds: rounded(times.at(-1))
    });
  }
}
if (json)
  console.log(
    JSON.stringify(
      { node: process.version, attempts: summary.length * count, groups: summary },
      null,
      2
    )
  );
else {
  console.log(
    `| Jogo | Faixa | Tabuleiros distintos / ${count} | Falhas | P95 (ms) | Máx. (ms) |\n|---|---|---:|---:|---:|---:|`
  );
  for (const x of summary)
    console.log(
      `| ${x.name} | ${x.difficulty} | ${x.distinct} | ${x.failures.length} | ${x.p95Milliseconds} | ${x.maxMilliseconds} |`
    );
}
if (summary.some((x) => x.failures.length)) process.exitCode = 1;
