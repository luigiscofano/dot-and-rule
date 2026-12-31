import { normalizeRipple } from '../logic/ripple-minimum.mjs';
import { rippleCalibration } from './ripple-calibration.mjs';
import { dailyStock } from './daily-stock.mjs';

const dayLength = 86_400_000;
// Ordem do destaque editorial e referência histórica dos desafios da primeira edição.
const rotation = Object.freeze([
  '28',
  '25',
  '21',
  '27',
  '06',
  '29',
  '01',
  '07',
  '20',
  '03',
  '13',
  '08',
  '02',
  '22',
  '10',
  '17',
  '23',
  '26',
  '04',
  '30',
  '24'
]);
// Mantém a rotação histórica para reabrir desafios v1 sem trocar o tabuleiro.
const activeRotation = rotation.filter((id) => !['02', '04', '10', '17', '23'].includes(id));
const phaseCycle = Object.freeze([2, 4, 3, 6, 5, 7]);

export const dailyDifficulties = Object.freeze(['easy', 'medium', 'hard', 'expert']);

function utcDay(date) {
  return Math.floor(date.getTime() / dayLength);
}

// Mistura a data e o jogo, sem usar o idioma, o dispositivo ou a hora local.
function mix32(value) {
  value = Math.imul(value ^ (value >>> 16), 0x21f0aaad);
  value = Math.imul(value ^ (value >>> 15), 0x735a2d97);
  return (value ^ (value >>> 15)) >>> 0;
}

export const dailyV3Start = '2026-12-22';
const firstRollover = Date.parse(dailyV3Start + 'T03:00:00Z');
export const dailyArchiveStart = '2026-12-20';
// Jogos novos não inventam dias anteriores à sua estreia.
export const dailyCatalogStart = (id) => (['31', '32'].includes(id) ? '2026-12-25' : dailyV3Start);
const brasiliaClock = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Sao_Paulo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});
export function dailyStamp(now = new Date()) {
  if (+now < firstRollover)
    return now.toISOString().slice(0, 10) < dailyV3Start
      ? now.toISOString().slice(0, 10)
      : '2026-12-21';
  const fields = Object.fromEntries(
    brasiliaClock.formatToParts(now).map(({ type, value }) => [type, value])
  );
  return fields.year + '-' + fields.month + '-' + fields.day;
}
export function nextDailyRollover(now = new Date()) {
  const next = Date.parse(dailyStamp(now) + 'T00:00:00Z') + dayLength;
  return next >= Date.parse(dailyV3Start + 'T00:00:00Z') ? next + 10_800_000 : next;
}

export function legacyDailyPuzzle(date, id) {
  const day = utcDay(date);
  const game =
    id ??
    activeRotation[((day % activeRotation.length) + activeRotation.length) % activeRotation.length];
  const stamp = date.toISOString().slice(0, 10);
  const entropy = (day + Math.imul(Number(game), 0x9e3779b9)) >>> 0;
  return {
    id: game,
    date: stamp,
    difficulty: dailyDifficulties[mix32(entropy) % dailyDifficulties.length],
    seed: mix32(entropy ^ 0xa5e3d497),
    key: `${game}:daily-v2:${stamp}`
  };
}

export function dailyPuzzleForStamp(stamp, id) {
  if (dailyCatalogStart(id) > dailyV3Start && stamp < dailyCatalogStart(id)) return null;
  if (stamp < dailyV3Start) return legacyDailyPuzzle(new Date(stamp + 'T00:00:00Z'), id);
  const day = utcDay(new Date(stamp + 'T00:00:00Z'));
  const game =
    id ??
    activeRotation[((day % activeRotation.length) + activeRotation.length) % activeRotation.length];
  const entry = dailyStock[game]?.[stamp];
  return entry
    ? { id: game, date: stamp, difficulty: entry[0], key: `${game}:daily-v3:${stamp}` }
    : null;
}

export const dailyPuzzle = (now = new Date(), id) => dailyPuzzleForStamp(dailyStamp(now), id);
export const normalizeDailyLevel = (id, stamp, level) =>
  id === '03' && level ? normalizeRipple(rippleCalibration.daily[stamp] ?? level) : level;
export const archivedDailyLevel = (id, stamp) =>
  normalizeDailyLevel(id, stamp, dailyStock[id]?.[stamp]?.[1]);
// Os dois desafios v2 publicados antes do estoque possuem pistas fixas.
export const rippleV2 = Object.freeze({
  '2026-12-20': normalizeRipple({
    w: 5,
    count: 4,
    c: { 0: 1, 1: 1, 8: 1, 10: 1, 11: 2, 12: 1, 18: 3, 21: 2 }
  }),
  '2026-12-21': normalizeRipple({
    w: 7,
    count: 6,
    c: { 1: 1, 8: 1, 10: 3, 16: 2, 23: 2, 24: 2, 41: 1, 46: 3 }
  })
});

export function dailyFromKey(key) {
  const match = /^(\d{2}):(daily|daily-v2|daily-v3):(\d{4}-\d{2}-\d{2})$/.exec(key);
  if (!match) return null;
  const [, id, mode, stamp] = match;
  const date = new Date(stamp + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== stamp) return null;
  if (mode === 'daily-v2') return ['31', '32'].includes(id) ? null : legacyDailyPuzzle(date, id);
  if (mode === 'daily-v3') return stamp >= dailyV3Start ? dailyPuzzleForStamp(stamp, id) : null;
  // Mantém o desafio antigo jogável para quem já tinha uma partida salva.
  const modulus = rotation.length * phaseCycle.length;
  const index = ((utcDay(date) % modulus) + modulus) % modulus;
  return rotation[index % rotation.length] === id
    ? { id, phase: phaseCycle[Math.floor(index / rotation.length)], date: stamp, key }
    : null;
}

/** A sequência tolera o desafio de hoje pendente, mas não pula dias anteriores. */
export function dailyStreak(completed, round) {
  if (!round) return { solved: false, streak: 0 };
  let date = Date.parse(round.date + 'T00:00:00Z');
  const solved = Boolean(completed[round.key]);
  let streak = 0;
  if (!solved) date -= dayLength;
  while (Number.isFinite(date)) {
    const prior = dailyPuzzleForStamp(new Date(date).toISOString().slice(0, 10), round.id);
    if (!prior || !completed[prior.key]) break;
    streak++;
    date -= dayLength;
  }
  return { solved, streak };
}
