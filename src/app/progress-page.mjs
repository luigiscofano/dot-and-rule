// Leitura dos créditos, ritmo semanal, contadores e recordes. Não altera a sessão.
import { campaignSeal, sealMarkup } from './entrance.mjs';
import { personalBestsSection } from './personal-best-ui.mjs';
import { dailyProgress } from './settings-data.mjs';
import { appStreak, activityWeek } from './activity-streak.mjs';
import { flame } from './daily-calendar.mjs';
import { escapeText, emblem, heading } from './hub-primitives.mjs';

export function progressCount(completed, id, levels) {
  const counts = { total: levels.length, solved: 0, solo: 0, help: 0, legacy: 0 };
  for (const { number } of levels) {
    const mark = completed[id + ':' + number];
    if (mark === 'unassisted') counts.solo++;
    else if (mark === 'assisted') counts.help++;
    else if (mark === true) counts.legacy++;
  }
  counts.solved = counts.solo + counts.help + counts.legacy;
  return counts;
}

const countLine = (t, counts) =>
  `<span data-progress-mode="solo">${counts.solo} ${t('progress-solo')}</span><span data-progress-mode="help">${counts.help} ${t('progress-help')}</span>${counts.legacy ? `<span data-progress-mode="legacy">${counts.legacy} ${t('progress-legacy')}</span>` : ''}`;

const progressCheck =
  '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 3 3 7-7"/></svg>';

function progressWeek(t, days, lang, date) {
  const weekday = new Intl.DateTimeFormat(lang, { weekday: 'short', timeZone: 'UTC' });
  const dateLabel = new Intl.DateTimeFormat(lang, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC'
  });
  return `<ol class="progress-week" aria-label="${t('progress-week')}">${activityWeek(days, date)
    .map((day) => {
      const value = new Date(day.stamp + 'T00:00:00Z');
      const label = escapeText(
        dateLabel.format(value) +
          ' · ' +
          t(day.played ? 'progress-day-played' : 'progress-day-empty') +
          (day.today ? ' · ' + t('today-short') : '')
      );
      return `<li data-day="${day.stamp}" data-played="${day.played}"${day.today ? ' aria-current="date"' : ''} aria-label="${label}" title="${label}"><span aria-hidden="true">${escapeText(weekday.format(value).replace(/\.$/, ''))}</span><span class="progress-week-mark" aria-hidden="true">${day.played ? progressCheck : '<i></i>'}</span></li>`;
    })
    .join('')}</ol>`;
}

function segments(t, counts) {
  const pct = (n) => (counts.total ? (100 * n) / counts.total + '%' : '0%');
  return `<span class="progress-segments" style="--solo:${pct(counts.solo)};--help:${pct(counts.help)};--legacy:${pct(counts.legacy)}"><progress max="${counts.total || 1}" value="${counts.solved}" aria-label="${t('progress-solved')}"></progress></span>`;
}

export function progressPage({
  t,
  action,
  games,
  levelsFor,
  completed,
  activityDays,
  tier,
  date = new Date(),
  records,
  recordGame,
  recordMode,
  recordExpanded,
  progressExpanded = false,
  lang = 'en',
  language = 0
}) {
  const hasTiers = games.some((game) => levelsFor(game.id).some((entry) => entry.difficulty));
  const totals = { total: 0, solved: 0, solo: 0, help: 0, legacy: 0 };
  const daily = dailyProgress(completed, games, date);
  const streak = appStreak(activityDays, date);
  const rows = games.map((game) => {
    const all = levelsFor(game.id),
      levels = all.filter((entry) => tier === 'all' || entry.difficulty === tier);
    const counts = progressCount(completed, game.id, levels),
      overall = progressCount(completed, game.id, all);
    // O filtro de dificuldades só muda os cartões individuais, nunca o total geral.
    for (const key of Object.keys(totals)) totals[key] += overall[key];
    const next = all.find((entry) => !completed[game.id + ':' + entry.number]);
    const position = next ? all.indexOf(next) + 1 : 0;
    return {
      game,
      counts,
      overall,
      next,
      position,
      day: daily.items.find((item) => item.game.id === game.id)
    };
  });
  const visible = rows.filter((row) => row.counts.total);
  // Mostra divisões por categoria apenas quando não fragmentam a ordem que o
  // jogador escolheu. Uma ordem personalizada continua exatamente como salva.
  const categoryRuns = visible
    .map(({ game }) => game.group)
    .filter((group, i, list) => i === 0 || group !== list[i - 1]);
  const groupHeadings = new Set(categoryRuns).size === categoryRuns.length;
  const gameCards = visible
    .map(({ game, counts, overall, position, day }, index) => {
      const category =
        groupHeadings && (index === 0 || visible[index - 1].game.group !== game.group)
          ? `<h3 class="progress-category" data-category="${game.group}"><span aria-hidden="true"></span>${t('paper-' + game.group)}</h3>`
          : '';
      return (
        category +
        action(
          'catalog-levels-' + game.id,
          `<span class="extra-row-head">${emblem(game)}<strong>${game.title}</strong><b>${counts.solved} / ${counts.total}</b></span>
      ${segments(t, counts)}${sealMarkup(campaignSeal(overall))}
      <span class="extra-counts">${countLine(t, counts)}</span>
      <span class="progress-card-detail"><span>${day.streak > 0 ? flame() : ''}${day.streak} ${t(day.streak === 1 ? 'single-streak' : 'progress-streak')}${day.solved ? ' · ✓' : ''}</span><span>${position ? t('progress-next') + ' ' + position + ' →' : t('progress-all-done') + ' ✓'}</span></span>`,
          {
            className: 'extra-progress-card',
            attrs: 'aria-haspopup="dialog"'
          }
        )
      );
    })
    .join('');
  const filter = hasTiers
    ? `<label class="extra-filter"><span>${t('difficulty')}</span><select id="progress-tier">${['all', 'easy', 'medium', 'hard', 'expert', 'extreme'].map((key) => `<option value="${key}" ${key === tier ? 'selected' : ''}>${t(key === 'all' ? 'progress-all' : key)}</option>`).join('')}</select></label>`
    : '';
  const number = new Intl.NumberFormat(lang);
  const percent = new Intl.NumberFormat(lang, {
    style: 'percent',
    maximumFractionDigits: 1
  }).format(totals.total ? totals.solved / totals.total : 0);
  return `<main class="hub-extra progress-editorial">${heading(t('hub-progress'), t('progress-intro'))}
    <div class="progress-journal">
      <section class="progress-rhythm"><h2>${t('progress-rhythm')}</h2>
        <div class="progress-app-streak" aria-label="${t('app-streak')}" data-streak="${streak.streak > 0}">
          <div class="progress-streak-hero">${flame()}<div><strong>${streak.streak} ${t(streak.streak === 1 ? 'app-day' : 'app-days')}</strong><small>${t('app-streak')}</small></div>
            <span class="app-streak-status" data-solved="${streak.todaySolved}">${streak.todaySolved ? progressCheck : ''}${t(streak.todaySolved ? 'app-streak-done' : 'app-streak-pending')}</span></div>
          ${progressWeek(t, activityDays, lang, date)}
          <p>${t('app-streak-explain')}</p>
          <div class="progress-daily-summary"><span>${t('progress-daily-today')}</span><b>${daily.today} ${t('progress-of')} ${games.length}</b>
            <div class="progress-daily-track"><progress max="${games.length || 1}" value="${daily.today}" aria-label="${t('progress-daily-summary')}"></progress>
              <span aria-hidden="true">${games.map((game) => `<i data-category="${game.group}" data-done="${daily.items.find((item) => item.game.id === game.id)?.solved ? 'true' : 'false'}"></i>`).join('')}</span></div>
          </div>
        </div>
      </section>
      <section class="progress-campaign"><div class="extra-summary progress-overall" aria-label="${t('progress-overall')}">
        <header><h2>${t('progress-campaign')}</h2><span class="progress-percent">${percent}</span></header>
        <div class="progress-overall-count"><strong>${number.format(totals.solved)}</strong><span>/ ${number.format(totals.total)} ${t('progress-campaign-count')}</span></div>
        ${segments(t, totals)}
        <span class="extra-counts">${countLine(t, totals)}</span></div>
        <details id="game-progress-details" class="game-progress-details" ${progressExpanded ? 'open' : ''}>
          <summary><span>${t('progress-individual')}</span><small>${games.length} ${t('hub-games').toLocaleLowerCase(lang)}</small></summary>
          <div class="progress-tools">${filter}${action('progress-reorder', '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 5-5 5 5M5 12l5 5 5-5"/></svg>', { className: 'progress-reorder-trigger', label: t('progress-reorder'), attrs: 'aria-haspopup="dialog"' })}</div>
          <div class="extra-progress-grid">${gameCards}</div>
        </details>
      </section>
      ${personalBestsSection({ records, games, selection: recordGame, mode: recordMode, expanded: recordExpanded, t, lang, language })}
    </div>
    </main>`;
}
