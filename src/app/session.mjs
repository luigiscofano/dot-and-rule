import { generateCrownwake, crownwakeWon, crownwakeHint } from '../logic/crownwake.mjs';
import {
  generateSilkMill,
  silkMillVictory,
  silkMillHint,
  silkMillEvidence,
  silkMillTiles
} from '../logic/silkmill.mjs';
import { normalizeRipple } from '../logic/ripple-minimum.mjs';
import { normalizePersonalBests, mergePersonalBests } from './personal-bests.mjs';
import { normalizeActivityDays, mergeActivityDays } from './activity-streak.mjs';
import { backbeatHint, backbeatWon, generateBackbeat } from '../logic/backbeat.mjs';
import { extremeCalibration, extremeSeedPrefix } from '../logic/extreme-random.mjs';
import { dailyFingerprint } from '../logic/level-fingerprint.mjs';
import { dailyStock } from './daily-stock.mjs';
import { expertOptions, expertSeedPrefix } from '../logic/expert-levels.mjs';
import { generateInflowSeeded, inflowSeedPrefix } from '../logic/inflow-seeded.mjs';
import { inflowJunctionReason, misprintReason, underpassReason } from '../logic/junction-hints.mjs';
import { dialReason, overprintReason, pulseReason, quarterReason } from '../logic/ring-hints.mjs';
import { positionHint } from '../logic/position-hints.mjs';
import { halfwayLinkHint, perforateHint, seamsHint, strideHint } from '../logic/link-hints.mjs';
import { dialPair, generateRings, ringIds, ringsWon } from '../logic/rings.mjs';
import {
  chooseCoverPair,
  coverIds,
  coversWon,
  generateCovers,
  perforateDragPair,
  underpassClue
} from '../logic/covers.mjs';
import {
  generateRotation,
  rotate,
  rotationIds,
  rotationWon,
  unionInk
} from '../logic/rotation-prints.mjs';
import { campaign } from './campaign.mjs';
import { campaignEntry, campaignLevels } from './campaign-order.mjs';
import { migrateInflowDraft } from './campaign-inflow-repairs.mjs';
import {
  archivedDailyLevel,
  dailyArchiveStart,
  dailyDifficulties,
  dailyFromKey,
  dailyV3Start,
  legacyDailyPuzzle,
  dailyStamp,
  rippleV2
} from './daily-menu.mjs';
import { checkInflow, flowChannels } from '../logic/inflow.mjs';
import { tandemDomains, tandemHint, tandemVictory } from '../logic/tandem.mjs';
import { splitVoteHint, splitVoteVictory } from '../logic/split-vote.mjs';
import { generateInflow, generateTandem, generateSplitVote } from '../logic/generate.mjs';
import {
  generateMirror,
  generateBlackout,
  mirrorStatus,
  blackoutStatus,
  mirrorHint,
  blackoutHint
} from '../logic/prints.mjs';
import {
  deductionIds,
  dotGames,
  deductionStatus,
  deductionHint,
  generateDeduction
} from '../logic/deductions.mjs';
import {
  generatePlacement,
  layoutSize,
  placementIds,
  placementStatus
} from '../logic/placement.mjs';
import {
  generatePattern,
  patternIds,
  patternHint,
  patternStatus
} from '../logic/pattern-grids.mjs';
import { generateRigid, solveRigid } from '../logic/rigid-line.mjs';
import {
  generateStride,
  generateHalfway,
  solveStride,
  strideOptions,
  solveHalfway,
  halfwayCanAddLink
} from '../logic/paired-routes.mjs';
import { generateTrail, solveTrail, trailIds, trailNext } from '../logic/trails.mjs';
import { routeHint } from '../logic/route-hints.mjs';
import { pickCalibrated } from '../logic/random-bands.mjs';
import { orthogonal } from '../logic/search.mjs';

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

const gameDefinitions = [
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
const key = 'dot-and-rule.save.v1';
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

// O conjunto é pequeno e declarativo, compartilhado com a cópia de segurança.
export const defaultPlayPreferences = Object.freeze({
  confirmHint: false,
  quickRulesOpen: true,
  boardContrast: false,
  boardSymbols: false,
  paperLayout: 1
});
const validPlayPreference = (key, value) =>
  key === 'paperLayout' ? [1, 2, 4].includes(value) : typeof value === 'boolean';
export function readPlayPreferences(raw, { strict = false } = {}) {
  if (strict && (!raw || typeof raw !== 'object' || Array.isArray(raw)))
    throw Error('invalid preferences');
  const result = { ...defaultPlayPreferences };
  for (const key of Object.keys(defaultPlayPreferences)) {
    if (!Object.hasOwn(raw ?? {}, key)) continue;
    if (validPlayPreference(key, raw[key])) result[key] = raw[key];
    else if (strict) throw Error('invalid preference');
  }
  return result;
}

const defaults = () => ({
  version: 1,
  lang: 'en',
  theme: 'auto',
  compact: false,
  assisted: false,
  sound: false,
  vibration: false,
  reduceMotion: false,
  timer: false,
  ...defaultPlayPreferences,
  active: '28:1',
  sessions: {},
  completed: {},
  personalBests: [],
  activityDays: [],
  lastCampaign: Object.fromEntries(games.map((g) => [g.id, 1])),
  lastGroup: { position: '28', lines: '06', patterns: '29' }
});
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

const playPreferenceSnapshots = new WeakMap();
function trackPlayPreferences(save) {
  playPreferenceSnapshots.set(save, readPlayPreferences(save));
  return save;
}

// Reconstrói dados do armazenamento v1 sem alterar o formato público.
// Preferências e créditos usam validação própria para preservar conclusões antigas.
export function readSave(storage) {
  try {
    const raw = JSON.parse(storage.getItem(key));
    if (raw?.version !== 1) return trackPlayPreferences(defaults());
    const save = { ...defaults(), ...readPlayPreferences(raw) };
    if (languages.includes(raw.lang)) save.lang = raw.lang;
    save.assisted = raw.assisted === true;
    for (const pref of ['sound', 'vibration', 'reduceMotion', 'timer'])
      save[pref] = raw[pref] === true;
    if (typeof raw.compact === 'boolean') save.compact = raw.compact;
    if (['light', 'dark', 'auto'].includes(raw.theme)) save.theme = raw.theme;
    const validKey = validSavedKey;
    save.personalBests = normalizePersonalBests(raw.personalBests, validKey);
    save.activityDays = normalizeActivityDays(raw.activityDays);
    for (const [k, s] of Object.entries(raw.sessions ?? {})) {
      if (
        !validKey(k) ||
        !s?.board ||
        !Array.isArray(s.board.links) ||
        !Array.isArray(s.board.dots) ||
        !Array.isArray(s.board.notes) ||
        !s.board.shapes ||
        !Array.isArray(s.undo) ||
        !Array.isArray(s.redo)
      )
        continue;
      // Fases de desenvolvimento substituídas não podem carregar jogadas de outra grade.
      if ((s.campaignRevision ?? 1) !== campaignRevision(k)) continue;
      const [gameId, phase, seed] = k.split(':');
      save.sessions[k] =
        gameId === '06' && seed === undefined ? migrateInflowDraft(Number(phase), s) : s;
      const completion = raw.completed?.[k];
      if (completion === true || completion === 'assisted' || completion === 'unassisted')
        save.completed[k] = completion;
    }
    // As conclusões independem do rascunho: podem sobreviver à nova tentativa
    // e à importação. Só descartamos crédito associado a uma versão antiga de
    // desenvolvimento; revisões de equilíbrio preservam os créditos históricos.
    for (const [k, completion] of Object.entries(raw.completed ?? {})) {
      if (!validKey(k) || ![true, 'assisted', 'unassisted'].includes(completion)) continue;
      const draft = raw.sessions?.[k];
      const [id, n, seed] = k.split(':');
      const rebalance =
        id === '31' ||
        id === '32' ||
        id === '29' ||
        (seed === undefined && campaignEntry(id, Number(n))?.rebalance);
      if (draft && (draft.campaignRevision ?? 1) !== campaignRevision(k) && !rebalance) continue;
      save.completed[k] = completion;
    }
    if (
      typeof raw.active === 'string' &&
      validKey(raw.active) &&
      gameFor(raw.active.split(':')[0])
    ) {
      save.active = raw.active;
    }
    for (const { id } of gameDefinitions) {
      const n = raw.lastCampaign?.[id];
      if (campaignEntry(id, n)) save.lastCampaign[id] = n;
    }
    for (const g of Object.keys(save.lastGroup)) {
      const selected = raw.lastGroup?.[g];
      if (gameFor(selected)?.group === g) save.lastGroup[g] = selected;
    }
    return trackPlayPreferences(save);
  } catch {
    return trackPlayPreferences(defaults());
  }
}
export function recordCompletion(save, key, assistanceUsed, date = new Date()) {
  // Uma fase repetida em outra data também representa um dia de jogo real.
  save.activityDays = mergeActivityDays(save.activityDays, [dailyStamp(date)]);
  // Uma conclusão sem assistência não é rebaixada por uma nova tentativa assistida.
  if (save.completed[key] !== 'unassisted')
    save.completed[key] = assistanceUsed ? 'assisted' : 'unassisted';
}
export function mergeLatestPersonalBests(storage, save) {
  // Outra aba pode ter conquistado um tempo menor enquanto esta estava aberta.
  let other;
  try {
    other = JSON.parse(storage.getItem(key))?.personalBests;
  } catch {}
  save.personalBests = mergePersonalBests(save.personalBests, other, validSavedKey);
}
export function writeSave(storage, save) {
  try {
    mergeLatestPersonalBests(storage, save);
    let other;
    try {
      other = JSON.parse(storage.getItem(key))?.activityDays;
    } catch {}
    save.activityDays = mergeActivityDays(save.activityDays, other);
    // Uma aba desatualizada pode salvar uma jogada sem apagar escolhas feitas em outra.
    const baseline = playPreferenceSnapshots.get(save);
    if (baseline) {
      let latest;
      try {
        latest = JSON.parse(storage.getItem(key));
      } catch {}
      if (latest?.version === 1) {
        const preferences = readPlayPreferences(latest);
        for (const name of Object.keys(defaultPlayPreferences))
          if (save[name] === baseline[name]) save[name] = preferences[name];
      }
    }
    storage.setItem(key, JSON.stringify(save));
    trackPlayPreferences(save);
    return true;
  } catch {
    return false;
  }
}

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
export function newSession(level) {
  return {
    board: {
      links: Array(level.w * (level.h ?? level.w)).fill(-1),
      dots: [],
      notes: [],
      shapes: {}
    },
    tool: 'place',
    selected: null,
    undo: [],
    redo: []
  };
}

function commit(s, patch) {
  if (Object.entries(patch).every(([k, v]) => JSON.stringify(s.board[k]) === JSON.stringify(v)))
    return;
  // O histórico armazena só a jogada, sem reverter idioma, fase ou outras partidas.
  s.undo.push(s.board);
  s.board = { ...s.board, ...patch };
  s.redo = [];
}
export function undo(s) {
  if (s.selected !== null) {
    s.selected = null;
    return;
  }
  if (!s.undo.length) return;
  s.redo.push(s.board);
  s.board = s.undo.pop();
}
export function redo(s) {
  if (!s.redo.length) return;
  s.undo.push(s.board);
  s.board = s.redo.pop();
  s.selected = null;
}

export function tandemPairs(level, dots) {
  const placed = [...level.g, ...dots];
  return [...new Set(level.z)].flatMap((region) => {
    const pair = placed.filter((i) => level.z[i] === region);
    return pair.length === 2 && orthogonal(...pair, level.w) ? [pair] : [];
  });
}
export function tandemBlocked(level, dots) {
  const placed = [...level.g, ...dots];
  const possible = new Set(
    tandemDomains(level, dots).flatMap((pairs) =>
      pairs
        .filter(
          (pair) =>
            !pair.some((a) =>
              placed.some((b) => level.z[a] !== level.z[b] && orthogonal(a, b, level.w))
            )
        )
        .flat()
    )
  );
  return level.z.map((_, i) => i).filter((i) => !placed.includes(i) && !possible.has(i));
}

export function setDotMark(id, level, s, i, mark) {
  if (
    !Number.isInteger(i) ||
    i < 0 ||
    i >=
      (id === '12'
        ? level.w
        : level.w * (placementIds.includes(id) ? layoutSize(id, level)[1] : (level.h ?? level.w)))
  )
    return null;
  if (
    level.g?.includes(i) ||
    (id === '04' && level.blocks.includes(i)) ||
    (['03', '17', '27'].includes(id) && Object.hasOwn(level.c, i))
  )
    return null;
  if (id === '12' && mark === 0 && !s.board.dots.includes(i) && s.board.dots.length === 4)
    return 'pulse-four';
  const { dots, notes } = s.board;
  const changed = (list, on) =>
    on ? (list.includes(i) ? list : [...list, i]) : list.filter((x) => x !== i);
  // Uma batida troca o estado inteiro da casa, inclusive no histórico.
  commit(s, { dots: changed(dots, mark === 0), notes: changed(notes, mark === 1) });
  s.selected = null;
  return null;
}

// Remover uma ligação por qualquer ponta preserva as outras ligações e é
// sempre uma jogada de relaxamento, inclusive no modo assistido.
function removePair(s, i) {
  const pair = Object.entries(s.board.shapes).find(([a, b]) => +a === i || b === i);
  if (!pair) return false;
  const shapes = { ...s.board.shapes };
  delete shapes[pair[0]];
  commit(s, { shapes });
  s.selected = null;
  return true;
}

// Uma única confirmação e uma única entrada no histórico para todo o arrasto;
// a pré-seleção de dois toques não interfere nem é apagada por uma soltura inválida.
export function choosePerforateDrag(level, s, from, to, options) {
  const pair = perforateDragPair(level, s.board.shapes, from, to, options);
  if (!pair) return null;
  if (pair.error) return pair.error;
  commit(s, { shapes: pair.next });
  s.selected = null;
  return null;
}

export function chooseCell(id, level, s, i, { free = false, priorCycle } = {}) {
  if (['31', '32'].includes(id)) {
    if (
      !Number.isInteger(i) ||
      i < 0 ||
      i >= level.w * level.h ||
      Object.hasOwn(level.givens ?? {}, i)
    )
      return null;
    const shapes = { ...s.board.shapes },
      cycle = [0, ...(id === '31' ? [1, 2] : silkMillTiles(level))];
    const n = cycle[(cycle.indexOf(shapes[i] ?? 0) + 1) % cycle.length];
    if (!n) delete shapes[i];
    else shapes[i] = n;
    commit(s, { shapes });
    s.selected = null;
    return null;
  }
  if (ringIds.includes(id)) {
    if (!Number.isInteger(i) || i < 0 || i >= level.w) return null;
    if (id === '12') {
      const active = s.board.dots.includes(i);
      if (!active && s.board.dots.length === 4) return 'pulse-four';
      commit(s, { dots: active ? s.board.dots.filter((x) => x !== i) : [...s.board.dots, i] });
      return null;
    }
    if (removePair(s, i)) return null;
    if (s.selected === i) {
      s.selected = null;
      return null;
    }
    if (s.selected === null) {
      s.selected = i;
      return null;
    }
    const { next, error } = dialPair(level, s.board.shapes, s.selected, i, { free });
    if (error) return error;
    commit(s, { shapes: next });
    s.selected = null;
    return null;
  }
  if (coverIds.includes(id)) {
    if (!Number.isInteger(i) || i < 0 || i >= level.w * (level.h ?? level.w)) return null;
    if (id === '07') {
      if (!Object.hasOwn(level.c, i)) s.selected = s.selected === i ? null : i;
      return null;
    }
    if (id === '22' && !level.solid.includes(i) && !level.hollow.includes(i)) return null;
    if (removePair(s, i)) return null;
    if (s.selected === i) {
      s.selected = null;
      return null;
    }
    if (s.selected === null) {
      s.selected = i;
      return null;
    }
    const { error, next } = chooseCoverPair(id, level, s.selected, i, s.board.shapes, { free });
    if (error) return error;
    commit(s, { shapes: next });
    s.selected = null;
    return null;
  }
  if (rotationIds.includes(id)) {
    const w = level.w,
      n = w * w;
    const size = id === '10' ? 4 * n : id === '14' ? 4 : n;
    if (!Number.isInteger(i) || i < 0 || i >= size) return null;
    if (id === '10') {
      const j = Math.floor(i / n),
        index = rotate(i % n, w, s.aligned ? 0 : -j);
      const shapes = { ...s.board.shapes },
        notes = s.board.notes,
        key = j * n + index;
      // Cada folha tem uma única escolha; as anotações seguem a folha ao alinhar.
      if (shapes[j] === index || priorCycle === i) {
        if (shapes[j] === index) delete shapes[j];
        commit(s, { shapes, notes: notes.includes(key) ? notes : [...notes, key] });
      } else if (notes.includes(key)) {
        commit(s, { notes: notes.filter((k) => k !== key) });
      } else {
        shapes[j] = index;
        commit(s, { shapes });
      }
    } else if (id === '14') {
      commit(s, {
        shapes: { ...s.board.shapes, [i]: ((priorCycle ?? s.board.shapes[i] ?? 0) + 1) % 4 }
      });
    } else {
      const dots = s.board.dots.includes(i)
        ? s.board.dots.filter((j) => j !== i)
        : [...s.board.dots, i];
      if (!free && unionInk(w, dots).some((j) => !level.c.includes(j))) return 'overprint-conflict';
      commit(s, { dots });
    }
    return null;
  }
  if (id === '26') {
    if (!Number.isInteger(i) || i < 0 || i >= level.g.length) return null;
    const dots = s.board.dots.includes(i)
      ? s.board.dots.filter((j) => j !== i)
      : [...s.board.dots, i];
    commit(s, { dots });
    return null;
  }
  const placement = placementIds.includes(id);
  const count =
    id === '08'
      ? (level.w * (level.w + 1)) / 2
      : level.w * (placement ? layoutSize(id, level)[1] : (level.h ?? level.w));
  if (!Number.isInteger(i) || i < 0 || i >= count) return null;
  if (trailIds.includes(id)) {
    const start = level.start ?? 0,
      path = [start, ...s.board.dots];
    if (!trailNext(id, level, path).includes(i)) return 'trail-move';
    const dots = [...s.board.dots, i];
    if (!free) {
      const proof = solveTrail(id, level, dots, { limit: 1, budget: 30000 });
      if (proof.exhaustive && !proof.solutions.length) return 'trail-deadend';
    }
    commit(s, { dots });
    return null;
  }
  if (id === '04') {
    if (level.blocks.includes(i)) return null;
    if (s.board.dots.includes(i)) {
      commit(s, { dots: s.board.dots.filter((x) => x !== i) });
      return null;
    }
    if (!free && s.board.dots.some((x) => x % level.w === i % level.w)) return 'rigid-column';
    const dots = [...s.board.dots, i];
    if (!free && !solveRigid(level, dots, { limit: 1 }).solutions.length) return 'rigid-conflict';
    commit(s, { dots });
    return null;
  }
  if (id === '23') {
    if (!strideOptions(level, [level.start, ...s.board.dots]).includes(i)) return 'stride-distance';
    const path = [...s.board.dots, i];
    if (!free) {
      const proof = solveStride(level, path, { limit: 1 });
      if (proof.exhaustive && !proof.solutions.length) return 'stride-future';
    }
    commit(s, { dots: path });
    return null;
  }
  if (id === '24') {
    if (!level.solid.includes(i) && !level.hollow.includes(i)) return null;
    if (removePair(s, i)) return null;
    const pairs = Object.entries(s.board.shapes).map(([a, b]) => [+a, b]);
    if (s.selected === i) {
      s.selected = null;
      return null;
    }
    if (s.selected === null) {
      s.selected = i;
      return null;
    }
    if (level.solid.includes(i) === level.solid.includes(s.selected)) {
      s.selected = i;
      return null;
    }
    const [a, b] = level.solid.includes(i) ? [i, s.selected] : [s.selected, i];
    if (!halfwayCanAddLink(level, pairs, [a, b])) return 'halfway-no-cross';
    if (!free) {
      const proof = solveHalfway(level, [...pairs, [a, b]], { limit: 1 });
      if (proof.exhaustive && !proof.solutions.length) return 'halfway-conflict';
    }
    commit(s, { shapes: { ...s.board.shapes, [a]: b } });
    s.selected = null;
    return null;
  }
  if (placement) {
    if (level.g?.includes(i) || (id === '17' && Object.hasOwn(level.c, i))) return null;
    const dots = s.board.dots.includes(i)
      ? s.board.dots.filter((j) => j !== i)
      : [...s.board.dots, i];
    commit(s, { dots });
    if (free) return null;
    return placementStatus(id, level, dots) === 'conflict' ? 'placement-' + id + '-conflict' : null;
  }
  if (dotGames.includes(id)) {
    if (Object.hasOwn(level.c, i)) return null;
    const dots = s.board.dots.includes(i)
      ? s.board.dots.filter((x) => x !== i)
      : [...s.board.dots, i];
    commit(s, { dots });
    if (free) return null;
    return deductionStatus(id, level, s.board) === 'conflict' ? 'reason-' + id + '-conflict' : null;
  }
  if (id === '08' || id === '25') {
    if (id === '08' && Object.hasOwn(level.givens, i)) return null;
    s.selected = s.selected === i ? null : i;
    return null;
  }
  if (id === '01' || id === '02') {
    if (level.g?.includes(i)) return null;
    const dots = s.board.dots.includes(i)
      ? s.board.dots.filter((dot) => dot !== i)
      : [...s.board.dots, i];
    commit(s, { dots });
    if (free) return null;
    const result = (id === '01' ? mirrorStatus : blackoutStatus)(level, dots);
    return result === 'conflict' ? (id === '01' ? 'mirror-conflict' : 'blackout-conflict') : null;
  }
  if (id === '06') {
    if (i === level.root && !(s.tool === 'link' && s.selected !== null)) return null;
    const graph = flowChannels(level);
    if (s.tool === 'link') {
      if (s.selected === i) {
        s.selected = null;
        return null;
      }
      if (s.selected === null) {
        s.selected = i;
        return null;
      }
      if (!graph[s.selected].includes(i)) return 'flow-channel-conflict';
      const links = s.board.links.slice();
      links[s.selected] = i;
      s.selected = null;
      commit(s, { links });
    } else {
      const links = s.board.links.slice();
      const choices = [...graph[i], -1];
      links[i] =
        s.tool === 'erase'
          ? -1
          : choices[(choices.indexOf(priorCycle ?? links[i]) + 1) % choices.length];
      commit(s, { links });
      if (s.tool === 'erase') return null;
    }
    if (free) return null;
    const reason = checkInflow(level, s.board.links).reason;
    return reason === 'flow-pending' ? null : reason;
  }
  if (id === '28') {
    const { dots, notes } = s.board;
    if (level.g.includes(i)) return null;
    if (s.tool === 'cross') {
      if (!dots.includes(i))
        commit(s, { notes: notes.includes(i) ? notes.filter((x) => x !== i) : [...notes, i] });
      return null;
    }
    if (dots.includes(i)) {
      commit(s, { dots: dots.filter((x) => x !== i) });
      return null;
    }
    if (!free && tandemBlocked(level, dots).includes(i)) return 'tandem-border-conflict';
    commit(s, { dots: [...dots, i], notes: notes.filter((x) => x !== i) });
    return null;
  }
  if (!Object.hasOwn(level.givens, i)) s.selected = s.selected === i ? null : i;
  return null;
}

export function chooseShape(level, s, shape, id = '29', { free = false } = {}) {
  if (['31', '32'].includes(id)) {
    const i = s.selected;
    if (
      i === null ||
      Object.hasOwn(level.givens ?? {}, i) ||
      (shape !== null && !(id === '31' ? [1, 2] : silkMillTiles(level)).includes(shape))
    )
      return null;
    const shapes = { ...s.board.shapes };
    if (shape === null) delete shapes[i];
    else shapes[i] = shape;
    commit(s, { shapes });
    s.selected = null;
    return null;
  }
  const values =
    id === '19'
      ? Array.from({ length: level.w }, (_, i) => i + 1)
      : id === '08'
        ? [0, 1, 2]
        : [0, 1];
  if (s.selected === null || (shape !== null && !values.includes(shape))) return null;
  if ((id === '30' || patternIds.includes(id)) && Object.hasOwn(level.givens ?? {}, s.selected))
    return null;
  const shapes = { ...s.board.shapes };
  if (shape === null) delete shapes[s.selected];
  else shapes[s.selected] = shape;
  commit(s, { shapes });
  s.selected = null;
  if (free) return null;
  if (id === '07') {
    const conflict = Object.entries(level.c).some(([i, n]) => {
      const { count, open } = underpassClue(level, shapes, +i);
      return count > n || count + open < n;
    });
    return conflict ? 'cover-conflict' : null;
  }
  if (patternIds.includes(id))
    return patternStatus(id, level, s.board) === 'conflict' ? 'pattern-' + id + '-conflict' : null;
  if (deductionIds.includes(id))
    return deductionStatus(id, level, s.board) === 'conflict' ? 'reason-' + id + '-conflict' : null;
  if (id === '30') return null;
  const reason = splitVoteHint(level, shapes, { localOnly: true });
  return reason === 'split-count-conflict' ? reason : null;
}

export function hint(id, level, s) {
  if (id === '31') {
    const reason = crownwakeHint(level, s.board)?.reason;
    return reason === 'crown-count'
      ? 'bh-why-crown-count'
      : reason === 'clue-contradiction'
        ? 'bh-why-crown-contradiction'
        : 'bh-why-crown-clue';
  }
  if (id === '32') {
    const reason = silkMillHint(level, s.board.shapes);
    return (
      'bh-why-' +
      (['silk-wire-constraint', 'silk-global-constraint'].includes(reason)
        ? reason
        : 'silk-wire-constraint')
    );
  }
  if (id === '30') return backbeatHint(level, s.board.shapes);
  if (id === '12') return pulseReason(level, s.board.dots);
  if (id === '14') return quarterReason(level, s.board.shapes);
  if (id === '20') return dialReason(level, s.board.shapes, s.selected);
  if (id === '13') return seamsHint(level, s.board.shapes);
  if (id === '22') return perforateHint(level, s.board.shapes);
  if (id === '07') return underpassReason(level, s.board.shapes);
  if (id === '10') return misprintReason(level, s);
  if (trailIds.includes(id)) return routeHint(id, level, s.board.dots);
  if (id === '23') return strideHint(level, s.board.dots);
  if (id === '04' || placementIds.includes(id)) return positionHint(id, level, s.board.dots);
  if (id === '24') return halfwayLinkHint(level, s.board.shapes);
  if (patternIds.includes(id)) return patternHint(id, level, s.board);

  if (deductionIds.includes(id)) return deductionHint(id, level, s.board);
  if (id === '01') return mirrorHint(level, s.board.dots);
  if (id === '02') return blackoutHint(level, s.board.dots);
  if (id === '06') return inflowJunctionReason(level, s.board.links);
  if (id === '28') return tandemHint(level, s.board.dots, s.board.notes);
  return splitVoteHint(level, s.board.shapes);
}
export function won(id, level, s) {
  if (id === '31')
    return crownwakeWon(
      level,
      Array.from({ length: level.size }, (_, i) => s.board.shapes[i] ?? 0)
    );
  if (id === '32') return silkMillVictory(level, s.board.shapes);
  if (id === '30') return backbeatWon(level, s.board.shapes);
  if (ringIds.includes(id)) return ringsWon(id, level, s.board);
  if (coverIds.includes(id)) return coversWon(id, level, s.board.shapes);
  if (rotationIds.includes(id)) return rotationWon(id, level, s.board);
  if (trailIds.includes(id)) {
    const end = level.end ?? level.w * (level.h ?? level.w) - 1;
    return (
      s.board.dots.at(-1) === end &&
      solveTrail(id, level, s.board.dots, { limit: 1 }).solutions.length === 1
    );
  }
  if (id === '04')
    return (
      s.board.dots.length === level.w &&
      solveRigid(level, s.board.dots, { limit: 1 }).solutions.length === 1
    );
  if (id === '23')
    return (
      s.board.dots.length === level.c.length &&
      solveStride(level, s.board.dots, { limit: 1 }).solutions.length === 1
    );
  if (id === '24') {
    const pairs = Object.entries(s.board.shapes).map(([a, b]) => [+a, b]);
    return (
      pairs.length === level.solid.length &&
      solveHalfway(level, pairs, { limit: 1 }).solutions.length === 1
    );
  }
  if (patternIds.includes(id)) return patternStatus(id, level, s.board) === 'complete';
  if (placementIds.includes(id)) return placementStatus(id, level, s.board.dots) === 'complete';
  if (deductionIds.includes(id)) return deductionStatus(id, level, s.board) === 'complete';
  if (id === '01') return mirrorStatus(level, s.board.dots) === 'complete';
  if (id === '02') return blackoutStatus(level, s.board.dots) === 'complete';
  if (id === '06') return checkInflow(level, s.board.links).valid;
  if (id === '28') return tandemVictory(level, s.board.dots);
  return splitVoteVictory(level, s.board.shapes);
}
