// Persistência da sessão v1, validação das preferências e créditos de conclusão.
import { normalizePersonalBests, mergePersonalBests } from './personal-bests.mjs';
import { normalizeActivityDays, mergeActivityDays } from './activity-streak.mjs';
import { campaignEntry } from './campaign-order.mjs';
import { migrateInflowDraft } from './campaign-inflow-repairs.mjs';
import { dailyStamp } from './daily-menu.mjs';
import {
  gameDefinitions,
  games,
  languages,
  gameFor,
  campaignRevision,
  validSavedKey
} from './session-catalog.mjs';

const key = 'dot-and-rule.save.v1';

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
