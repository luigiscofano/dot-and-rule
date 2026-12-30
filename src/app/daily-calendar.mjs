import { catalogControlIcon } from './catalog-controls.mjs';
import {
  dailyArchiveStart,
  dailyFromKey,
  dailyPuzzleForStamp,
  dailyStamp,
  dailyStreak
} from './daily-menu.mjs';
export { dailyArchiveStart } from './daily-menu.mjs';

const labels = {
  en: {
    streak: '{n} days in a row',
    calendar: 'Calendar',
    previous: 'Previous month',
    next: 'Next month',
    close: 'Close',
    today: 'Today',
    done: 'Solved',
    pending: 'Ready to play',
    unavailable: 'Unavailable',
    help: 'Choose a date to play its puzzle.'
  },
  'pt-BR': {
    streak: '{n} dias seguidos',
    calendar: 'Calendário',
    previous: 'Mês anterior',
    next: 'Próximo mês',
    close: 'Fechar',
    today: 'Hoje',
    done: 'Concluído',
    pending: 'Disponível para jogar',
    unavailable: 'Indisponível',
    help: 'Escolha uma data para jogar o desafio daquele dia.'
  },
  es: {
    streak: '{n} días seguidos',
    calendar: 'Calendario',
    previous: 'Mes anterior',
    next: 'Mes siguiente',
    close: 'Cerrar',
    today: 'Hoy',
    done: 'Resuelto',
    pending: 'Disponible para jugar',
    unavailable: 'No disponible',
    help: 'Elige una fecha para jugar el reto de ese día.'
  },
  fr: {
    streak: '{n} jours de suite',
    calendar: 'Calendrier',
    previous: 'Mois précédent',
    next: 'Mois suivant',
    close: 'Fermer',
    today: 'Aujourd’hui',
    done: 'Résolu',
    pending: 'Jouable',
    unavailable: 'Indisponible',
    help: 'Choisissez une date pour jouer au défi de ce jour.'
  }
};
const strings = (lang) => labels[lang] ?? labels.en;
const dateInUtc = (stamp) => new Date(stamp + 'T00:00:00Z');
const dateStamp = (date) => date.toISOString().slice(0, 10);
const monthOf = (stamp) => stamp.slice(0, 7);
const monthDate = (month) => dateInUtc(month + '-01');
const attributes = (text) =>
  String(text).replace(
    /[&"<>'\u0060]/g,
    (char) =>
      ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '`': '&#96;' })[char]
  );
const check =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>';
// IDs únicos mantêm o degradê correto quando há várias chamas no calendário.
let flameSequence = 0;
export function flame() {
  const id = 'brasa-gradient-' + ++flameSequence;
  return `<svg viewBox="0 0 50 52" aria-hidden="true" focusable="false" class="streak-flame"><defs><linearGradient id="${id}" x1="0" y1="1" x2=".6" y2="0"><stop stop-color="#aa2c20"/><stop offset=".62" stop-color="#d34f2c"/><stop offset="1" stop-color="#ea9a48"/></linearGradient></defs><path d="M25 3C31 15 22 20 23 27C28 25 31 19 31 15C37 22 42 28 42 35C42 44 34 49 25 49C15 49 8 43 8 34C8 23 19 16 25 3Z" fill="url(#${id})"/><path d="M25 27C24 33 17 36 18 41C19 45 22 47 25 47C30 47 33 44 32 39C31 35 27 32 25 27Z" fill="#fff2d5"/></svg>`;
}

export function shiftArchiveMonth(month, offset) {
  const date = monthDate(month);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return monthOf(dateStamp(date));
}

export function archiveStartFor(gameId, { completed = {}, sessions = {} } = {}) {
  let earliest = ['31', '32'].includes(gameId) ? '2026-12-25' : dailyArchiveStart;
  // Não esconda uma partida v2 válida que já existia antes da data editorial do arquivo.
  for (const key of [...Object.keys(completed), ...Object.keys(sessions)]) {
    if (!key.startsWith(gameId + ':daily-v2:')) continue;
    const round = dailyFromKey(key);
    if (round && round.date < earliest) earliest = round.date;
  }
  return earliest;
}

export function archiveRound(
  gameId,
  stamp,
  { earliest = dailyArchiveStart, today = dailyStamp() } = {}
) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(stamp) || stamp < earliest || stamp > today) return null;
  const date = dateInUtc(stamp);
  return Number.isFinite(date.getTime()) && dateStamp(date) === stamp
    ? dailyPuzzleForStamp(stamp, gameId)
    : null;
}

export function archiveMonth(
  month,
  { gameId, earliest = dailyArchiveStart, today = dailyStamp(), completed = {} }
) {
  const date = monthDate(month);
  const blanks = (date.getUTCDay() + 6) % 7;
  const cells = Array(blanks).fill(null);
  while (monthOf(dateStamp(date)) === month) {
    const stamp = dateStamp(date);
    const round = archiveRound(gameId, stamp, { earliest, today });
    const solved = Boolean(round && completed[round.key]);
    // A chama é de hoje e exige uma sequência de pelo menos dois dias deste jogo.
    const streak = stamp === today && solved ? dailyStreak(completed, round).streak : 0;
    const marker = !round ? null : !solved ? 'pending' : streak >= 2 ? 'streak' : 'solved';
    cells.push({
      stamp,
      date: new Date(date),
      today: stamp === today,
      round,
      solved,
      streak,
      marker
    });
    date.setUTCDate(date.getUTCDate() + 1);
  }
  while (cells.length % 7) cells.push(null);
  return {
    weeks: Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7)),
    previous: month > monthOf(earliest),
    next: month < monthOf(today)
  };
}

export function calendarButton(
  action,
  lang,
  game,
  { solved = false, streak = 0 } = {},
  shortLabel = ''
) {
  const title = strings(lang).calendar;
  const status = solved ? ' · ' + strings(lang).done : '';
  const sequence = streak > 1 ? ' · ' + strings(lang).streak.replace('{n}', streak) : '';
  const marker = streak > 1 ? 'streak' : 'solved';
  const badge = solved
    ? `<span class="catalog-daily-mark" data-marker="${marker}" aria-hidden="true">${marker === 'streak' ? flame() : check}</span>`
    : '';
  return action(
    'daily-calendar-' + game.id,
    catalogControlIcon('calendar', game.group) +
      badge +
      (shortLabel
        ? `<span class="catalog-control-label" aria-hidden="true">${shortLabel}</span>`
        : ''),
    {
      className: 'daily-calendar-trigger',
      label: attributes(title + ' · ' + game.title + status + sequence),
      attrs: `aria-haspopup="dialog" title="${attributes(title)}"`
    }
  );
}

function calendarContent({ month, lang, game, earliest, today, completed }) {
  const t = strings(lang),
    model = archiveMonth(month, { gameId: game.id, earliest, today, completed });
  const fullDate = new Intl.DateTimeFormat(lang, { dateStyle: 'full', timeZone: 'UTC' });
  const displayMonth = new Intl.DateTimeFormat(lang, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(monthDate(month));
  const weekdays = ['short', 'long'].map(
    (weekday) => new Intl.DateTimeFormat(lang, { weekday, timeZone: 'UTC' })
  );
  const round = dailyPuzzleForStamp(today, game.id);
  const currentStreak = dailyStreak(completed, round).streak;
  const names = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.UTC(2024, 0, 1 + index)); // 1º de janeiro de 2024 foi segunda-feira.
    return `<th scope="col"><abbr title="${attributes(weekdays[1].format(date))}">${attributes(weekdays[0].format(date))}</abbr></th>`;
  }).join('');
  const rows = model.weeks
    .map(
      (week) =>
        `<tr>${week
          .map((cell) => {
            if (!cell) return '<td></td>';
            const day = cell.date.getUTCDate();
            const state = cell.round ? (cell.solved ? t.done : t.pending) : t.unavailable;
            const sequence =
              cell.marker === 'streak' ? ' · ' + t.streak.replace('{n}', String(cell.streak)) : '';
            const label =
              fullDate.format(cell.date) +
              (cell.today ? ' · ' + t.today : '') +
              ' · ' +
              state +
              sequence;
            const symbol =
              cell.marker === 'streak' ? flame() : cell.marker === 'solved' ? check : '';
            const marker = `<span class="daily-day-marker" data-marker="${cell.marker}" aria-hidden="true">${symbol}</span>`;
            return `<td>${
              cell.round
                ? `<button type="button" class="daily-calendar-day" data-day="${cell.stamp}" aria-label="${attributes(label)}"${cell.today ? ' aria-current="date"' : ''}${cell.solved ? ' data-solved="true"' : ''}><span>${day}</span>${marker}</button>`
                : `<span class="daily-calendar-day daily-calendar-unavailable"><span aria-hidden="true">${day}</span><span class="daily-calendar-sr">${attributes(label)}</span></span>`
            }</td>`;
          })
          .join('')}</tr>`
    )
    .join('');
  return `<header class="daily-calendar-header"><h2 id="daily-calendar-title">${attributes(game.title)} <span>· ${t.calendar}</span></h2><button type="button" data-calendar-close aria-label="${t.close}">×</button></header>
    <p id="daily-calendar-help">${t.help}</p>
    <div class="daily-calendar-nav">
      <button type="button" data-month-step="-1" aria-label="${t.previous}"${model.previous ? '' : ' disabled'}>‹</button>
      <h3 id="daily-calendar-month" tabindex="-1" aria-live="polite">${attributes(displayMonth)}</h3>
      <button type="button" data-month-step="1" aria-label="${t.next}"${model.next ? '' : ' disabled'}>›</button>
    </div>
    <table aria-labelledby="daily-calendar-month"><thead><tr>${names}</tr></thead><tbody>${rows}</tbody></table>
    ${currentStreak > 1 ? `<div class="calendar-streak">${flame()}<strong>${t.streak.replace('{n}', currentStreak)}</strong></div>` : ''}`;
}

export function openDailyCalendar({
  game,
  lang,
  completed = {},
  sessions = {},
  now = () => new Date(),
  opener,
  onChoose
}) {
  const earliest = archiveStartFor(game.id, { completed, sessions });
  let renderedDate = dailyStamp(now()),
    month = monthOf(renderedDate),
    chosen;
  const dialog = document.createElement('dialog');
  dialog.className = 'daily-calendar-dialog';
  dialog.setAttribute('aria-labelledby', 'daily-calendar-title');
  dialog.setAttribute('aria-describedby', 'daily-calendar-help');
  function render(today = dailyStamp(now())) {
    renderedDate = today;
    dialog.innerHTML = calendarContent({ month, lang, game, earliest, today, completed });
  }
  function refresh() {
    const today = dailyStamp(now());
    if (today === renderedDate || !dialog.open) return;
    // Na virada do calendário, atualize o mês que está à vista sem jogar o foco para o início.
    const active = document.activeElement;
    const day = active?.dataset.day;
    const step = active?.dataset.monthStep;
    const hadFocus = dialog.contains(active);
    const wasClose = active?.hasAttribute('data-calendar-close');
    render(today);
    if (!hadFocus) return;
    const target = day
      ? dialog.querySelector(`[data-day="${day}"]`)
      : step !== undefined
        ? dialog.querySelector(`[data-month-step="${step}"]:not(:disabled)`)
        : wasClose
          ? dialog.querySelector('[data-calendar-close]')
          : null;
    (target ?? dialog.querySelector('h3')).focus({ preventScroll: true });
  }
  dialog.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.hasAttribute('data-calendar-close')) dialog.close();
    if (button.dataset.monthStep !== undefined) {
      const next = shiftArchiveMonth(month, Number(button.dataset.monthStep));
      if (next < monthOf(earliest) || next > monthOf(dailyStamp(now()))) return;
      const direction = button.dataset.monthStep;
      month = next;
      render();
      (
        dialog.querySelector(`[data-month-step="${direction}"]:not(:disabled)`) ??
        dialog.querySelector('h3')
      ).focus();
    }
    if (button.dataset.day) {
      chosen = archiveRound(game.id, button.dataset.day, { earliest, today: dailyStamp(now()) });
      if (chosen) dialog.close();
    }
  });
  dialog.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
    if (
      !step ||
      !event.target.dataset.day ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return;
    const date = dateInUtc(event.target.dataset.day);
    date.setUTCDate(date.getUTCDate() + step);
    const stamp = dateStamp(date),
      today = dailyStamp(now());
    if (!archiveRound(game.id, stamp, { earliest, today })) return;
    event.preventDefault();
    const next = monthOf(stamp);
    if (next !== month) {
      month = next;
      render();
    }
    dialog.querySelector(`[data-day="${stamp}"]`)?.focus();
  });
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (chosen) onChoose(chosen);
      else opener?.()?.focus({ preventScroll: true });
    },
    { once: true }
  );
  render();
  document.body.append(dialog);
  dialog.showModal();
  (
    dialog.querySelector('[aria-current="date"]') ?? dialog.querySelector('[data-calendar-close]')
  ).focus();
  return { dialog, refresh };
}
