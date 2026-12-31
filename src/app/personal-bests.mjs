import { campaignEntry, campaignPosition } from './campaign-order.mjs';
import { getLevel } from './session-catalog.mjs';
import { dailyFromKey } from './daily-menu.mjs';
import { timerText } from './attempt-clock.mjs';
import { dailyFingerprint } from '../logic/level-fingerprint.mjs';

export const recordBands = Object.freeze(['easy', 'medium', 'hard', 'expert', 'extreme']);
const modes = new Set(['solo', 'help']);
// Há no máximo um tempo por jogo, dificuldade e tipo de assistência.
// Os recordes mais abrangentes são calculados dessas mesmas tentativas reais.
const bucket = (r) => [r.key.split(':')[0], r.difficulty, r.mode].join(':');
const fastest = (records) =>
  records.reduce((best, r) => (!best || r.ms < best.ms ? r : best), null);
export function recordDifficulty(key) {
  const [id, value, seed] = key.split(':');
  const daily = dailyFromKey(key);
  if (daily) return daily.difficulty ?? campaignEntry(id, daily.phase)?.difficulty;
  return seed === undefined ? campaignEntry(id, Number(value))?.difficulty : value;
}
// Assinatura compacta do mapa que foi realmente resolvido, sem guardar
// a solução ou depender de IDs que podem receber uma revisão editorial.
export function timedBoardFingerprint(id, level) {
  let hash = 14695981039346656037n;
  for (const character of dailyFingerprint(id, level)) {
    hash = BigInt.asUintN(64, (hash ^ BigInt(character.codePointAt(0))) * 1099511628211n);
  }
  return hash.toString(16).padStart(16, '0');
}
const campaignNumber = (key) => (key.split(':').length === 2 ? Number(key.split(':')[1]) : null);
export function priorEdition(record) {
  const number = campaignNumber(record.key);
  if (number === null) {
    // O Ripple também recalibra diários e sementes; não atribua um tempo
    // histórico às pistas ou à cardinalidade de uma versão nova.
    if (!record.key.startsWith('03:')) return false;
    try {
      return timedBoardFingerprint('03', getLevel(record.key)) !== record.fingerprint;
    } catch {
      return true;
    }
  }
  const id = record.key.split(':')[0],
    entry = campaignEntry(id, number);
  if (!entry) return false;
  return (
    (entry.revision ?? 1) !== record.revision ||
    record.difficulty !== entry.difficulty ||
    timedBoardFingerprint(id, entry.data) !== record.fingerprint ||
    campaignPosition(id, number) !== record.position
  );
}
function validRecord(r, validKey) {
  return (
    r &&
    typeof r.key === 'string' &&
    r.key.length < 128 &&
    validKey(r.key) &&
    recordBands.includes(r.difficulty) &&
    modes.has(r.mode) &&
    Number.isSafeInteger(r.revision) &&
    r.revision >= 1 &&
    typeof r.fingerprint === 'string' &&
    /^[0-9a-f]{16}$/.test(r.fingerprint) &&
    (campaignNumber(r.key) === null
      ? r.position === null
      : Number.isSafeInteger(r.position) && r.position > 0) &&
    Number.isSafeInteger(r.ms) &&
    r.ms > 0 &&
    r.ms <= 31_536_000_000
  );
}
// Dados antigos não têm tempos comprovados; a migração não cria recordes a partir de conclusões.
export function normalizePersonalBests(records, validKey, { strict = false } = {}) {
  if (records === undefined) return [];
  if (!Array.isArray(records) || records.length > 10000) {
    if (strict) throw Error('invalid personal bests');
    return [];
  }
  const map = new Map();
  for (const r of records) {
    if (!validRecord(r, validKey)) {
      if (strict) throw Error('invalid personal best');
      continue;
    }
    const clean = {
      key: r.key,
      difficulty: r.difficulty,
      mode: r.mode,
      ms: r.ms,
      revision: r.revision,
      fingerprint: r.fingerprint,
      position: r.position
    };
    const k = bucket(clean),
      old = map.get(k);
    if (!old || clean.ms < old.ms) map.set(k, clean);
  }
  return [...map.values()];
}
export function mergePersonalBests(a, b, validKey) {
  return normalizePersonalBests(
    [...normalizePersonalBests(a, validKey), ...normalizePersonalBests(b, validKey)],
    validKey
  );
}
export function personalBest(records, { id, difficulty, mode = 'all' } = {}) {
  return fastest(
    records.filter(
      (r) =>
        (!id || r.key.startsWith(id + ':')) &&
        (!difficulty || r.difficulty === difficulty) &&
        (mode === 'all' || r.mode === mode)
    )
  );
}
// Só é chamada na transição comprovada para vitória, com um cronômetro ativo
// desde o início da tentativa. A assistência tem uma classificação separada.
export function recordTimedCompletion(
  records,
  { key, ms, mode, timed, level, revision },
  validKey
) {
  if (!timed || typeof key !== 'string' || !validKey(key) || !level)
    return { records, notice: null };
  const id = key.split(':')[0],
    number = campaignNumber(key),
    difficulty = recordDifficulty(key);
  const record = {
    key,
    ms: Math.round(ms),
    difficulty,
    mode,
    revision,
    fingerprint: timedBoardFingerprint(id, level),
    position: number === null ? null : campaignPosition(id, number)
  };
  if (!validRecord(record, validKey)) return { records, notice: null };
  const scopes = [
    ['overall', {}],
    ['game', { id }],
    ['difficulty', { difficulty }],
    ['game-difficulty', { id, difficulty }]
  ];
  const changes = scopes.flatMap(([scope, filter]) => {
    const old = personalBest(records, { ...filter, mode });
    return !old || record.ms < old.ms ? [{ scope, first: !old }] : [];
  });
  return {
    records: mergePersonalBests(records, [record], validKey),
    notice: changes.length ? { record, changes } : null
  };
}
export function recordTime(ms, lang = 'en') {
  return timerText(ms) + (lang === 'en' ? '.' : ',') + String(ms % 1000).padStart(3, '0');
}
export function recordSource(record, t) {
  const daily = dailyFromKey(record.key);
  if (daily) return `${t('menu-daily')} · ${daily.date}`;
  const seed = record.key.split(':')[2];
  return seed !== undefined ? t('random') : `${t('level')} ${record.position}`;
}
