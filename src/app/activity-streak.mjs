import { dailyStamp } from './daily-menu.mjs';

const dayMs = 86_400_000;
const validDay = (stamp) =>
  typeof stamp === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(stamp) &&
  Number.isFinite(Date.parse(stamp + 'T00:00:00Z')) &&
  new Date(stamp + 'T00:00:00Z').toISOString().slice(0, 10) === stamp;

// Guardamos somente datas de vitórias de fato observadas, não a data da
// fase diária (um desafio antigo pode ser resolvido na mesma tarde que outros).
export function normalizeActivityDays(days, { strict = false } = {}) {
  if (days === undefined) return [];
  if (!Array.isArray(days) || days.length > 50_000) {
    if (strict) throw Error('invalid activity days');
    return [];
  }
  if (strict && days.some((day) => !validDay(day))) throw Error('invalid activity day');
  return [...new Set(days.filter(validDay))].sort();
}
export const mergeActivityDays = (a, b) =>
  normalizeActivityDays([...normalizeActivityDays(a), ...normalizeActivityDays(b)]);

export function appStreak(days, date = new Date()) {
  const played = new Set(normalizeActivityDays(days));
  const today = dailyStamp(date),
    todaySolved = played.has(today);
  let current = Date.parse(today + 'T00:00:00Z') - (todaySolved ? 0 : dayMs),
    streak = 0;
  while (played.has(new Date(current).toISOString().slice(0, 10))) {
    streak++;
    current -= dayMs;
  }
  return { streak, todaySolved };
}

// Os sete dias são relativos à data oficial da campanha, inclusive na virada
// do fuso de Brasília. Não deduzimos datas de vitórias a partir de fases antigas.
export function activityWeek(days, date = new Date()) {
  const played = new Set(normalizeActivityDays(days));
  const today = dailyStamp(date);
  const end = Date.parse(today + 'T00:00:00Z');
  return Array.from({ length: 7 }, (_, index) => {
    const stamp = new Date(end - (6 - index) * dayMs).toISOString().slice(0, 10);
    return { stamp, today: stamp === today, played: played.has(stamp) };
  });
}
