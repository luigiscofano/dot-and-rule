// Catálogo, identidade e carregamento dos níveis. Os IDs e sementes antigas continuam estáveis.
import { generateCrownwake } from '../logic/crownwake.mjs';
import { generateSilkMill, silkMillEvidence } from '../logic/silkmill.mjs';
import { normalizeRipple } from '../logic/ripple-minimum.mjs';
import { generateBackbeat } from '../logic/backbeat.mjs';
import { extremeCalibration, extremeSeedPrefix } from '../logic/extreme-random.mjs';
import { dailyFingerprint } from '../logic/level-fingerprint.mjs';
import { dailyStock } from './daily-stock.mjs';
import { expertOptions, expertSeedPrefix } from '../logic/expert-levels.mjs';
import { generateInflowSeeded, inflowSeedPrefix } from '../logic/inflow-seeded.mjs';
import { generateRings } from '../logic/rings.mjs';
import { generateCovers } from '../logic/covers.mjs';
import { generateRotation } from '../logic/rotation-prints.mjs';
import { campaign } from './campaign.mjs';
import { campaignEntry, campaignLevels } from './campaign-order.mjs';
import {
  archivedDailyLevel,
  dailyArchiveStart,
  dailyDifficulties,
  dailyFromKey,
  dailyV3Start,
  legacyDailyPuzzle,
  rippleV2
} from './daily-menu.mjs';
import { generateInflow, generateTandem, generateSplitVote } from '../logic/generate.mjs';
import { generateMirror, generateBlackout } from '../logic/prints.mjs';
import { generateDeduction } from '../logic/deductions.mjs';
import { generatePlacement } from '../logic/placement.mjs';
import { generatePattern } from '../logic/pattern-grids.mjs';
import { generateRigid } from '../logic/rigid-line.mjs';
import { generateStride, generateHalfway } from '../logic/paired-routes.mjs';
import { generateTrail } from '../logic/trails.mjs';
import { pickCalibrated } from '../logic/random-bands.mjs';
import { newSession } from './session-history.mjs';
import { won } from './session-evaluation.mjs';

const publishedFingerprints = new Map();

function isPublishedLevel(id, level) {
  if (!publishedFingerprints.has(id)) {
    const published = [
      ...campaignLevels(id).map((entry) => entry.data),
      ...Object.keys(dailyStock[id] ?? {}).map((stamp) => archivedDailyLevel(id, stamp))
    ];
    // Os dois dias da edição v2 também pertencem ao calendário público.
    for (
      let date = Date.parse(dailyArchiveStart);
      date < Date.parse(dailyV3Start);
      date += 86400000
    ) {
      if (['31', '32'].includes(id)) continue;
      published.push(getLevel(legacyDailyPuzzle(new Date(date), id).key));
    }
    publishedFingerprints.set(id, new Set(published.map((data) => dailyFingerprint(id, data))));
  }
  return publishedFingerprints.get(id).has(dailyFingerprint(id, level));
}

export const gameDefinitions = [
  { id: '01', title: 'Mirror Line', group: 'position', generate: generateMirror },
  { id: '02', title: 'Blackout', group: 'position', generate: generateBlackout },
  {
    id: '03',
    title: 'Ripple',
    group: 'position',
    generate: (...args) => generateDeduction('03', ...args)
  },
  { id: '04', title: 'Rigid Line', group: 'position', generate: generateRigid },
  { id: '06', title: 'Inflow', group: 'lines', generate: generateInflow },
  { id: '07', title: 'Underpass', group: 'lines', generate: (...a) => generateCovers('07', ...a) },
  {
    id: '08',
    title: 'Cascade',
    group: 'patterns',
    generate: (...args) => generateDeduction('08', ...args)
  },
  {
    id: '10',
    title: 'Misprint',
    group: 'patterns',
    generate: (...a) => generateRotation('10', ...a)
  },
  { id: '11', title: 'Skip Turn', group: 'lines', generate: (...a) => generateTrail('11', ...a) },
  {
    id: '12',
    title: 'Pulse Ring',
    group: 'patterns',
    generate: (...a) => generateRings('12', ...a)
  },
  { id: '13', title: 'Seams', group: 'lines', generate: (...a) => generateCovers('13', ...a) },
  {
    id: '17',
    title: 'Margin',
    group: 'position',
    generate: (...args) => generatePlacement('17', ...args)
  },
  { id: '20', title: 'Dial', group: 'patterns', generate: (...a) => generateRings('20', ...a) },
  { id: '21', title: 'Wave', group: 'lines', generate: (...a) => generatePattern('21', ...a) },
  {
    id: '22',
    title: 'Perforate',
    group: 'patterns',
    generate: (...a) => generateCovers('22', ...a)
  },
  { id: '23', title: 'Stride', group: 'lines', generate: generateStride },
  { id: '24', title: 'Halfway', group: 'position', generate: generateHalfway },
  {
    id: '25',
    title: 'Slantwise',
    group: 'lines',
    generate: (...args) => generateDeduction('25', ...args)
  },
  {
    id: '26',
    title: 'Odd Tracks',
    group: 'patterns',
    generate: (...a) => generatePattern('26', ...a)
  },
  {
    id: '27',
    title: 'Sight Line',
    group: 'position',
    generate: (...args) => generateDeduction('27', ...args)
  },
  { id: '28', title: 'Tandem', group: 'position', generate: generateTandem },
  { id: '29', title: 'Split Vote', group: 'patterns', generate: generateSplitVote },
  { id: '30', title: 'Backbeat', group: 'patterns', generate: generateBackbeat },
  { id: '31', title: 'Crownwake', group: 'position', generate: generateCrownwake },
  {
    id: '32',
    title: 'Silk Mill',
    group: 'patterns',
    generate: (seed, difficulty) => {
      const level = generateSilkMill(seed, difficulty);
      return { level, evidence: silkMillEvidence(level) };
    }
  }
].map((game) => ({
  ...game,
  finalLevel:
    game.id === '29'
      ? campaignEntry('29', 10).data
      : campaign.find((entry) => entry.id === game.id).levels[9].data,
  generate: (seed, difficulty, ...args) =>
    game.generate(
      seed,
      ['31', '32'].includes(game.id) ? difficulty : difficulty === 'expert' ? 'hard' : difficulty,
      ...args
    ),
  generateExpert: (seed) =>
    ['31', '32'].includes(game.id)
      ? game.generate(seed, 'expert')
      : game.id === '06'
        ? generateInflowSeeded(seed, 'expert', expertOptions[game.id])
        : game.generate(seed, 'hard', expertOptions[game.id]),
  generateExtreme: (seed) => {
    if (['31', '32'].includes(game.id)) return game.generate(seed, 'extreme');
    const options = extremeCalibration[game.id]?.options;
    if (!options) throw new RangeError('Jogo sem faixa extrema calibrada');
    return game.id === '06'
      ? generateInflowSeeded(seed, 'expert', options)
      : game.generate(seed, 'hard', options);
  },
  isPublishedLevel: (level) => isPublishedLevel(game.id, level)
}));

// Preserva IDs e partidas antigas sem expor jogos arquivados no catálogo.
const archivedIds = new Set(['02', '04', '10', '11', '12', '17', '23']);

export const games = gameDefinitions.filter((game) => !archivedIds.has(game.id));

export const legacyDifficulties = Object.freeze(['easy', 'medium', 'hard']);

export const difficulties = Object.freeze([...dailyDifficulties, 'extreme']);

export const languages = ['en', 'pt-BR', 'es', 'fr'];

export const gameFor = (id) => games.find((game) => game.id === id);

export const campaignKey = (id, n) => id + ':' + n;

export function campaignRevision(k) {
  const [id, n, seed] = k.split(':');
  if (id === '31' || id === '32') return 2; // As regras foram revistas; rascunhos antigos não são compatíveis.
  const daily = dailyFromKey(k);
  if (id === '29' && daily) return 2; // Os diários podem ter sido substituídos pela regra majoritária.
  if (daily)
    return daily.phase
      ? (campaign
          .find((game) => game.id === daily.id)
          .levels.find((entry) => entry.number === daily.phase)?.revision ?? 1)
      : 1;
  if (seed !== undefined) return id === '29' ? 2 : 1;
  return campaignEntry(id, Number(n))?.revision ?? 1;
}

export const validSavedKey = (k) => {
  const parts = k.split(':'),
    [id, value, seed] = parts;
  if (!gameDefinitions.some((game) => game.id === id)) return false;
  if (parts.length === 2)
    return /^[1-9]\d*$/.test(value) && Boolean(campaignEntry(id, Number(value)));
  if (value === 'daily' || value === 'daily-v2' || value === 'daily-v3')
    return Boolean(dailyFromKey(k));
  if (parts.length !== 3 || !difficulties.includes(value)) return false;
  if (
    value === 'extreme' &&
    ((!extremeCalibration[id] && !['31', '32'].includes(id)) || !seed.startsWith(extremeSeedPrefix))
  )
    return false;
  const prefix =
    value === 'extreme'
      ? extremeSeedPrefix
      : value === 'expert' && seed.startsWith(expertSeedPrefix)
        ? expertSeedPrefix
        : id === '06' && seed.startsWith(inflowSeedPrefix)
          ? inflowSeedPrefix
          : '';
  const code = seed.slice(prefix.length);
  return /^\d{1,10}$/.test(code) && Number(code) <= 0xffffffff;
};

const dailyLevels = new Map();

// A chave inclui jogo e fase, ou a dificuldade e semente do tabuleiro aleatório.
// Diários históricos seguem seu acervo, independente de futuras revisões da campanha.
export function getLevel(k) {
  const [id, value, seed] = k.split(':');
  if (value === 'daily' || value === 'daily-v2' || value === 'daily-v3') {
    const daily = dailyFromKey(k);
    const game = gameFor(id);
    if (!daily || !game) throw new Error('Invalid daily puzzle');
    // A campanha pode corrigir pistas sem reescrever o desafio v1 de um dia passado.
    if (daily.phase) {
      const level = campaign
        .find((game) => game.id === daily.id)
        .levels.find((entry) => entry.number === daily.phase).data;
      return id === '03'
        ? normalizeRipple(level)
        : id === '29'
          ? campaignEntry(id, daily.phase).data
          : level;
    }
    if (value === 'daily-v3') return archivedDailyLevel(id, daily.date);
    if (id === '03' && rippleV2[daily.date]) return rippleV2[daily.date];
    if (dailyLevels.has(k)) return dailyLevels.get(k);
    const result = pickCalibrated(game, daily.difficulty, daily.seed, (l) =>
      won(id, l, newSession(l))
    );
    if (!result) throw new Error('Could not generate the daily puzzle');
    // Cache pequeno: abrir o catálogo não gera os tabuleiros de todos os jogos.
    if (dailyLevels.size >= 32) dailyLevels.delete(dailyLevels.keys().next().value);
    dailyLevels.set(k, result.level);
    return result.level;
  }
  if (seed === undefined) {
    const entry = campaignEntry(id, Number(value));
    if (!entry) throw new Error('Invalid campaign level');
    return entry.data;
  }
  if (value === 'extreme' && seed.startsWith(extremeSeedPrefix))
    return gameFor(id).generateExtreme(Number(seed.slice(extremeSeedPrefix.length))).level;
  if (value === 'expert' && seed.startsWith(expertSeedPrefix))
    return gameFor(id).generateExpert(Number(seed.slice(expertSeedPrefix.length))).level;
  if (id === '06' && seed.startsWith(inflowSeedPrefix))
    return generateInflowSeeded(Number(seed.slice(inflowSeedPrefix.length)), value).level;
  return gameFor(id).generate(Number(seed), value).level;
}
