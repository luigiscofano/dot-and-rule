import { performance } from 'node:perf_hooks';
import { generateInflow, generateTandem, generateSplitVote } from '../src/logic/generate.mjs';

console.log('| Motor | Faixa | Tabuleiros distintos / 100 | Falhas | P95 (ms) | Máx. (ms) |');
console.log('|---|---|---:|---:|---:|---:|');
for (const [name, create] of Object.entries({Inflow:generateInflow, Tandem:generateTandem, 'Split Vote':generateSplitVote})) {
  for (const mode of ['easy', 'medium', 'hard']) {
    const levels = new Set(), times = [];
    let failures = 0;
    for (let i = 0; i < 100; i++) {
      const seed = Math.imul(i + 1, 2654435761) >>> 0;
      const start = performance.now();
      try { levels.add(JSON.stringify(create(seed, mode).level)); }
      catch { failures++; }
      times.push(performance.now() - start);
    }
    times.sort((a, b) => a - b);
    console.log(`| ${name} | ${mode} | ${levels.size} | ${failures} | ${times[94].toFixed(2)} | ${times.at(-1).toFixed(2)} |`);
  }
}
