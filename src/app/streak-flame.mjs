// Estado exclusivamente visual: não entra no progresso ou na cópia de segurança.
import { activityWeek, appStreak } from './activity-streak.mjs';
import { dailyStamp } from './daily-menu.mjs';

const storageKey = 'dot-and-rule.streak-flame.v1';

export function createStreakFlame(storage) {
  let fallback = null;
  let localOnly = false;

  function read() {
    if (!localOnly) {
      try {
        return storage.getItem(storageKey);
      } catch {
        localOnly = true;
      }
    }
    return fallback;
  }

  function write(value) {
    fallback = value;
    if (!localOnly) {
      try {
        storage.setItem(storageKey, value);
      } catch {
        // A animação ainda funciona nesta sessão sem armazenamento disponível.
        localOnly = true;
      }
    }
  }

  return {
    queue(previousDays, days, date) {
      const previous = appStreak(previousDays, date).streak;
      const current = appStreak(days, date);
      if (!current.todaySolved || current.streak <= previous) return;

      const stamp = dailyStamp(date);
      const saved = read();
      // Outra vitória no mesmo dia, mesmo em outra aba, não rearma a celebração.
      if (saved === stamp + ':pending' || saved === stamp + ':seen') return;
      write(stamp + ':pending');
    },

    consume(days, date) {
      const pending = read();
      if (!/^\d{4}-\d{2}-\d{2}:pending$/.test(pending ?? '')) return false;

      const stamp = pending.slice(0, 10);
      // Consome na primeira visita, inclusive com movimento reduzido. Não fica
      // pendente se a sequência já terminou ou foi substituída por outra.
      write(stamp + ':seen');
      const latest = activityWeek(days, date)
        .filter((day) => day.played)
        .at(-1);
      return appStreak(days, date).streak > 0 && latest?.stamp === stamp;
    }
  };
}
