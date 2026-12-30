import { readFileSync, writeFileSync } from 'node:fs';
import { games, getLevel, newSession, won, hint } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { campaignExpansion } from '../src/app/campaign-expansion.mjs';
import { legacyDailyPuzzle, dailyArchiveStart, dailyV3Start } from '../src/app/daily-menu.mjs';
import { generateInflowSeeded } from '../src/logic/inflow-seeded.mjs';
import { puzzleProof } from '../src/logic/expert-profile.mjs';
import { dailyFingerprint } from './daily-fingerprint.mjs';
import { measure, compare } from './campaign-metrics.mjs';
import { scheduleSeed } from './daily-schedule.mjs';

// Geometrias por mecânica: o tabuleiro cresce onde há espaço para ampliar
// a estrutura; cada remoção de pista passa pelo solucionador do jogo.
const geometries = Object.freeze({
  '01': [
    { width: 11, count: 31 },
    { width: 12, count: 36 }
  ],
  '03': [
    { width: 8, minClues: 8, dotsCount: 8 },
    { width: 9, minClues: 9, dotsCount: 10 }
  ],
  '06': [
    { width: 8, height: 7 },
    { width: 9, height: 8 }
  ],
  '07': [{ width: 10 }, { width: 11 }],
  '08': [
    { width: 10, minClues: 10 },
    { width: 11, minClues: 11 }
  ],
  '13': [
    { width: 10, height: 8, removalTrials: 54 },
    { width: 10, height: 10, removalTrials: 76 }
  ],
  '20': [{ width: 18 }, { width: 20 }],
  '21': [
    { width: 10, open: 73 },
    { width: 11, open: 89 }
  ],
  '22': [
    { width: 10, rectangles: 22 },
    { width: 11, rectangles: 24 }
  ],
  '24': [
    { width: 10, pairs: 24 },
    { width: 11, pairs: 29 }
  ],
  '25': [
    { width: 10, minClues: 16 },
    { width: 11, minClues: 17 }
  ],
  '26': [
    { width: 9, tracks: 22 },
    { width: 10, tracks: 25 }
  ],
  '27': [
    { width: 8, minClues: 10, dotsCount: 11 },
    { width: 9, minClues: 12, dotsCount: 13 }
  ],
  '28': [
    { width: 10, regions: 20, minimumOpen: 28, targetOpen: 40, dense: true },
    { width: 11, regions: 24, minimumOpen: 32, targetOpen: 48, dense: true }
  ],
  '29': [
    { width: 9, minimumOpen: 60, targetOpen: 81 },
    { width: 10, minimumOpen: 75, targetOpen: 100 }
  ],
  '30': [
    { expert: true, width: 12, height: 8, minimumOpen: 81, targetOpen: 96 },
    { expert: true, width: 13, height: 9, minimumOpen: 97, targetOpen: 117 }
  ]
});
const opts = Object.fromEntries(process.argv.slice(2).map((s) => s.replace(/^--/, '').split('=')));
const ledger = JSON.parse(readFileSync(opts.ledger ?? 'data/daily-bootstrap.json'));
const difficultyAt = (i) =>
  i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme';
const chosen = { ...campaignExpansion };
function generate(game, seed, geometry) {
  if (game.id === '06') return generateInflowSeeded(seed, 'expert', geometry).level;
  return game.generate(seed, 'hard', geometry).level;
}
for (const game of games.filter((g) => !opts.game || g.id === opts.game)) {
  const { id } = game;
  const occupied = new Set(
    Object.values(ledger.games[id]).map((x) => dailyFingerprint(id, x.level))
  );
  for (
    let time = Date.parse(dailyArchiveStart);
    time < Date.parse(dailyV3Start);
    time += 86_400_000
  )
    occupied.add(dailyFingerprint(id, getLevel(legacyDailyPuzzle(new Date(time), id).key)));
  const anchors = campaignLevels(id)
    .filter((x) => x.number <= 50)
    .map((entry) => {
      occupied.add(dailyFingerprint(id, entry.data));
      return {
        number: entry.number,
        data: entry.number > 10 ? entry.data : undefined,
        measure: measure(id, entry.data)
      };
    })
    .sort((a, b) => compare(a.measure, b.measure));
  if (anchors.length !== 50) throw new Error('Campanha anterior incompleta: ' + id);
  if (anchors.some((x, i) => i && compare(anchors[i - 1].measure, x.measure) >= 0))
    throw new Error('Empate histórico: ' + id);
  const candidates = [],
    seenScores = new Set(anchors.map((x) => x.measure.join(',')));
  const baseline = anchors.at(-1).measure;
  for (let band = 0; band < 2; band++) {
    const geometry = geometries[id][band];
    const target = Number(opts.sample ?? (id === '21' ? 26 : 40));
    const startCount = candidates.length;
    for (let n = 0; n < 300 && candidates.length - startCount < target; n++) {
      // A semente identifica apenas a tentativa; não faz parte da nota.
      let level;
      try {
        level = generate(game, scheduleSeed('campaign-100/' + id + '/' + band + '/' + n), geometry);
      } catch {
        continue;
      }
      const sig = dailyFingerprint(id, level);
      if (occupied.has(sig) || won(id, level, newSession(level)) || !puzzleProof(id, level).unique)
        continue;
      const score = measure(id, level);
      if (
        compare(score, baseline) <= 0 ||
        seenScores.has(score.join(',')) ||
        !hint(id, level, newSession(level))
      )
        continue;
      occupied.add(sig);
      seenScores.add(score.join(','));
      candidates.push({ data: level, measure: score });
      if (candidates.length % 10 === 0)
        console.error(id, 'candidatos', candidates.length, 'tentativa', n);
    }
  }
  if (candidates.length < 50)
    throw new Error(
      game.title + ': ' + candidates.length + ' candidatos acima da campanha anterior.'
    );
  candidates.sort((a, b) => compare(a.measure, b.measure));
  // Para Backbeat, uma fase com menos pistas não é necessariamente a
  // que exige mais resolução de dependências entre linhas. O último mapa
  // também precisa superar a pressão histórica; se houver empate, vale
  // a carga estrutural já ordenada acima.
  let eligible = candidates;
  if (id === '30') {
    const end = candidates.findLastIndex(
      (row) => row.measure[1] > baseline[1] && row.measure[7] > baseline[7]
    );
    if (end >= 49) eligible = candidates.slice(0, end + 1);
  }
  const selected = Array.from(
    { length: 50 },
    (_, i) => eligible[Math.round((i * (eligible.length - 1)) / 49)]
  );
  chosen[id] = [...anchors, ...selected].map(({ number, data }, i) => ({
    number: number ?? i + 1,
    difficulty: difficultyAt(i),
    ...(data ? { data } : {})
  }));
  console.error(
    game.title,
    chosen[id].length,
    'medidas',
    JSON.stringify([anchors[0].measure, baseline, selected[24].measure, selected.at(-1).measure])
  );
}
if (opts.out)
  writeFileSync(
    opts.out,
    opts.game
      ? JSON.stringify(chosen[opts.game]) + '\n'
      : '// Gerado por tools/build-campaign-expansion.mjs.\nexport const campaignExpansion=' +
          JSON.stringify(chosen) +
          ';\n'
  );
