import { campaignLevels } from '../src/app/campaign-order.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { dailyArchiveStart } from '../src/app/daily-calendar.mjs';
import {
  dailyCatalogStart,
  dailyV3Start,
  legacyDailyPuzzle as dailyPuzzle
} from '../src/app/daily-menu.mjs';
import { games, getLevel, newSession, won } from '../src/app/session.mjs';
import { generateBlackout } from '../src/logic/prints.mjs';
import { expertBenchmark } from '../src/logic/expert-levels.mjs';
import { evaluateCandidate } from '../src/logic/random-bands.mjs';
import {
  acceptNovelDaily,
  isExtremePressure,
  scheduleSeed,
  scheduledTier
} from './daily-schedule.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';

const dayMs = 86_400_000;
const opts = Object.fromEntries(
  process.argv.slice(2).map((arg) => arg.replace(/^--/, '').split('='))
);
const out = opts.out,
  from = opts.from,
  days = Number(opts.days ?? 5);
if (
  !out ||
  !/^\d{4}-\d{2}-\d{2}$/.test(from ?? '') ||
  !Number.isInteger(days) ||
  days < 1 ||
  days > 366
)
  throw new Error('Informe --from=AAAA-MM-DD --days=5 --out=/tmp/calendario.json');
const origin = Date.parse(from + 'T00:00:00Z');
const stamp = (date) => new Date(date).toISOString().slice(0, 10);
if (!Number.isFinite(origin) || stamp(origin) !== from) throw new Error('Data inicial inválida.');
const previous = opts.previous
  ? JSON.parse(readFileSync(opts.previous, 'utf8'))
  : { version: 1, games: {} };
if (previous.version !== 1) throw new Error('Versão de calendário não reconhecida.');
const selected = opts.game ? games.filter((g) => g.id === opts.game) : games;
if (!selected.length) throw new Error('Jogo desconhecido.');

for (const game of selected) {
  const { id } = game,
    current = previous.games[id] ?? {};
  const seen = new Set();
  const solved = (level) => won(id, level, newSession(level));
  for (const { data } of campaignLevels(id)) seen.add(dailyFingerprint(id, data));
  const historicalEnd = Object.keys(current).sort()[0] ?? from;
  for (
    let t = Date.parse(dailyArchiveStart + 'T00:00:00Z');
    dailyCatalogStart(id) === dailyV3Start && t < Date.parse(historicalEnd + 'T00:00:00Z');
    t += dayMs
  ) {
    const legacy = dailyPuzzle(new Date(t), id);
    seen.add(dailyFingerprint(id, getLevel(legacy.key)));
  }
  for (const entry of Object.values(current))
    if (!acceptNovelDaily(seen, id, entry.level))
      throw new Error('Colisão no acervo de ' + game.title);

  const cut = () => {
    const strengths = [];
    for (let i = 0; i < 64; i++) {
      const seed = scheduleSeed('faixa-referencia/' + id + '/' + i);
      const candidate = evaluateCandidate(game, 'expert', seed, solved);
      if (candidate) strengths.push(candidate.campaignPressure);
    }
    if (strengths.length < 4)
      throw new Error('Amostra Muito difícil insuficiente para ' + game.title);
    strengths.sort((a, b) => a - b);
    return strengths[Math.floor(strengths.length * 0.75)];
  };
  let upperExpert;
  const benchmark = expertBenchmark(id, game.finalLevel).pressure;
  for (let offset = 0; offset < days; offset++) {
    const date = stamp(origin + offset * dayMs);
    if (date < dailyCatalogStart(id) || current[date]) continue; // Uma data já criada nunca troca de mapa.
    const difficulty = scheduledTier(date, id),
      extreme = difficulty === 'extreme';
    if (extreme) upperExpert ??= cut();
    let accepted = null;
    for (let attempt = 0; attempt < 512; attempt++) {
      const n = scheduleSeed('daily-v3/' + id + '/' + date + '/' + attempt);
      // Blackout tem dedução local: a faixa superior usa mais interseções
      // entre as duas estampas, sem introduzir uma regra nova.
      const generator =
        extreme && id === '02'
          ? {
              ...game,
              generateExpert: (seed) =>
                generateBlackout(seed, 'hard', { width: 12, shared: 69, unique: 66 })
            }
          : game;
      const candidate = evaluateCandidate(
        generator,
        extreme && !['29', '31', '32'].includes(id) ? 'expert' : difficulty,
        n,
        solved
      );
      if (
        !candidate ||
        (extreme && !isExtremePressure(candidate.campaignPressure, benchmark, upperExpert))
      )
        continue;
      if (!acceptNovelDaily(seen, id, candidate.level)) continue;
      accepted = {
        difficulty,
        level: candidate.level,
        seed: candidate.seed,
        attempts: attempt + 1,
        ...(extreme ? { pressure: candidate.campaignPressure, benchmark, upperExpert } : {})
      };
      break;
    }
    if (!accepted)
      throw new Error('Sem fase validada: ' + game.title + ' / ' + date + ' / ' + difficulty);
    current[date] = accepted;
    console.error(game.title, date, difficulty, accepted.attempts);
  }
  previous.games[id] = current;
}
writeFileSync(out, JSON.stringify(previous) + '\n');
