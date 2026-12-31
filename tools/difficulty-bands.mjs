import { pathToFileURL } from 'node:url';
import { games, legacyDifficulties, newSession, won } from '../src/app/session.mjs';
import { perceptionScore, signals } from './difficulty-signals.mjs';

export function quantiles(values) {
  if (!values.length || values.some((x) => !Number.isFinite(x)))
    throw new Error('Sinal ausente ou não finito');
  const ordered = values.slice().sort((a, b) => a - b);
  return [0.1, 0.5, 0.9].map((q) => ordered[Math.ceil(q * ordered.length) - 1]);
}

export function measureBands(count, selected = games, offset = 0) {
  if (!Number.isSafeInteger(count) || count < 2 || count > 1000)
    throw new Error('Use 2 a 1000 sementes por faixa');
  if (!Number.isSafeInteger(offset) || offset < 0 || offset > 4294966295)
    throw new Error('Use um deslocamento válido para a série de sementes');
  return selected.map(({ id, title, generate }) => {
    const bands = legacyDifficulties.map((difficulty) => {
      const samples = Array.from({ length: count }, (_, i) => {
        const seed = Math.imul(i + 1 + offset, 2654435761) >>> 0;
        const { level } = generate(seed, difficulty);
        if (won(id, level, newSession(level)))
          throw new Error(id + ' ' + difficulty + ' ' + seed + ' inicia resolvido');
        const profile = signals(id, level);
        return perceptionScore[id]
          ? { ...profile, combined: perceptionScore[id](profile) }
          : profile;
      });
      return {
        difficulty,
        metrics: Object.fromEntries(
          Object.keys(samples[0]).map((key) => [key, quantiles(samples.map((s) => s[key]))])
        )
      };
    });
    const primary = perceptionScore[id] ? 'combined' : Object.keys(bands[0].metrics)[0];
    // Sobreposição das faixas centrais não é falha; a cauda longa precisa ser descrita.
    const adjacent = bands.slice(1).map((next, i) => {
      const current = bands[i],
        [prev10, prev50, prev90] = current.metrics[primary],
        [next10, next50, next90] = next.metrics[primary];
      return {
        between: [current.difficulty, next.difficulty],
        medianStep: next50 - prev50,
        centralOverlap: Math.min(prev90, next90) > Math.max(prev10, next10)
      };
    });
    return { id, title, primary, bands, adjacent };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const input = (flag, fallback) =>
    Number(process.argv.find((arg) => arg.startsWith(flag + '='))?.split('=')[1] ?? fallback);
  const samplesPerBand = input('--seeds', 100),
    offset = input('--offset', 0);
  const result = measureBands(samplesPerBand, games, offset);
  if (process.argv.includes('--json'))
    console.log(
      JSON.stringify(
        { samplesPerBand, offset, total: samplesPerBand * result.length * 3, result },
        null,
        2
      )
    );
  else {
    console.log(
      '| Jogo | Sinal | Fácil P10 · P50 · P90 | Médio | Difícil | Medianas sobem | Sobreposição central |'
    );
    console.log('|---|---|---:|---:|---:|:---:|---|');
    for (const { title, primary, bands, adjacent } of result)
      console.log(
        '| ' +
          [
            title,
            primary,
            ...bands.map((b) => b.metrics[primary].join(' · ')),
            adjacent.every((x) => x.medianStep > 0) ? 'sim' : 'não',
            adjacent
              .filter((x) => x.centralOverlap)
              .map((x) => x.between.join('/'))
              .join(', ') || '—'
          ].join(' | ') +
          ' |'
      );
  }
}
