import {
  personalBest,
  recordBands,
  recordSource,
  recordTime,
  priorEdition
} from './personal-bests.mjs';

const words = {
  title: ['Personal bests', 'Recordes pessoais', 'Récords personales', 'Records personnels'],
  intro: [
    'Your fastest timed wins, including campaign, daily and random puzzles. Times with and without help are tracked separately.',
    'Seus melhores tempos em fases oficiais, desafios diários e fases aleatórias. Recordes com e sem ajuda são registrados separadamente.',
    'Tus mejores tiempos en niveles, retos diarios y partidas aleatorias. Los récords con y sin ayuda se registran por separado.',
    'Vos meilleurs temps en campagne, défis du jour et grilles aléatoires. Les records avec et sans aide sont enregistrés séparément.'
  ],
  empty: [
    'Turn on the timer in Settings and finish a puzzle to record your first time.',
    'Ative o cronômetro em Configurações e conclua uma fase para registrar seu primeiro tempo.',
    'Activa el cronómetro en Ajustes y resuelve un nivel para registrar tu primer tiempo.',
    'Activez le chronomètre dans Réglages et résolvez une grille pour enregistrer votre premier temps.'
  ],
  none: [
    'No timed result yet.',
    'Nenhum tempo registrado ainda.',
    'Todavía no hay tiempos registrados.',
    'Aucun temps enregistré pour le moment.'
  ],
  scope: ['Game', 'Jogo', 'Juego', 'Jeu'],
  mode: ['Assistance', 'Assistência', 'Ayuda', 'Aide'],
  allGames: ['All games', 'Todos os jogos', 'Todos los juegos', 'Tous les jeux'],
  allModes: ['All results', 'Todos os resultados', 'Todos los resultados', 'Tous les résultats'],
  solo: ['Without help', 'Sem ajuda', 'Sin ayuda', 'Sans aide'],
  help: ['With help', 'Com ajuda', 'Con ayuda', 'Avec aide'],
  overall: ['Overall', 'Geral', 'General', 'Général'],
  best: ['Best time', 'Melhor tempo', 'Mejor tiempo', 'Meilleur temps'],
  first: [
    'First personal time',
    'Primeiro tempo pessoal',
    'Primer tiempo personal',
    'Premier temps personnel'
  ],
  improved: [
    'New personal best!',
    'Novo recorde pessoal!',
    '¡Nuevo récord personal!',
    'Nouveau record personnel !'
  ],
  prior: ['Earlier edition', 'Edição anterior', 'Edición anterior', 'Édition antérieure'],
  fresh: ['First result', 'Primeiro resultado', 'Primer resultado', 'Premier résultat'],
  scopes: {
    overall: [
      'All games · all difficulties',
      'Todos os jogos · todas as dificuldades',
      'Todos los juegos · todas las dificultades',
      'Tous les jeux · toutes les difficultés'
    ]
  }
};
const word = (key, language) => words[key][language];
// Mantém o desenho original do cronômetro e usa o mesmo acabamento da chama Brasa.
let clockIconSequence = 0;
function clockIcon() {
  const id = 'record-clock-brasa-' + ++clockIconSequence;
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="url(#${id})" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="4" y1="22" x2="20" y2="2"><stop stop-color="#9d281d"/><stop offset=".56" stop-color="#c44429"/><stop offset="1" stop-color="#e79547"/></linearGradient></defs><circle cx="12" cy="13" r="8"/><path d="M12 5V2m-3 0h6m-3 7v4l4 1.8M18 5l1.4 1.5"/></svg>`;
}
const scopeText = (scope, { game, record, t, language }) => {
  switch (scope) {
    case 'overall':
      return words.scopes.overall[language];
    case 'game':
      return game.title + ' · ' + t('progress-all');
    case 'difficulty':
      return word('allGames', language) + ' · ' + t(record.difficulty);
    case 'game-difficulty':
      return game.title + ' · ' + t(record.difficulty);
    default:
      return '';
  }
};
export function personalBestNotice({ notice, game, t, lang, language }) {
  if (!notice) return { html: '', announcement: '' };
  const { record, changes } = notice,
    improved = changes.some((change) => !change.first);
  const title = word(improved ? 'improved' : 'first', language),
    mode = word(record.mode, language),
    time = recordTime(record.ms, lang);
  const rows = changes.map(({ scope, first }) => {
    const text = scopeText(scope, { game, record, t, language });
    return {
      text,
      html: `<li>${text}${improved && first ? ` <small>(${word('fresh', language)})</small>` : ''}</li>`
    };
  });
  return {
    announcement: [title, time, mode, ...rows.map((row) => row.text)].join('. '),
    html: `<div class="personal-best-notice" data-record-victory><div class="record-notice-heading">${clockIcon()}<div><strong>${title}</strong><span>${mode}</span></div><b class="record-time">${time}</b></div><ul>${rows.map((row) => row.html).join('')}</ul></div>`
  };
}
export function personalBestsSection({
  records = [],
  games,
  selection = 'all',
  mode = 'all',
  expanded = false,
  t,
  lang = 'en',
  language = 0
}) {
  const known = new Set(games.map((game) => game.id));
  records = records.filter((r) => known.has(r.key.split(':')[0]));
  const id = known.has(selection) ? selection : undefined;
  const gamesById = new Map(games.map((game) => [game.id, game]));
  const options = games
    .map(
      (game) =>
        `<option value="${game.id}"${id === game.id ? ' selected' : ''}>${game.title}</option>`
    )
    .join('');
  const modeOptions = ['all', 'solo', 'help']
    .map(
      (value) =>
        `<option value="${value}"${mode === value ? ' selected' : ''}>${word(value === 'all' ? 'allModes' : value, language)}</option>`
    )
    .join('');
  const rows = [null, ...recordBands]
    .map((difficulty) => {
      const record = personalBest(records, { id, difficulty, mode });
      const label = difficulty ? t(difficulty) : word('overall', language);
      return `<li class="record-row" data-record-band="${difficulty ?? 'all'}"><span>${label}</span>${record ? `<div><strong class="record-time">${recordTime(record.ms, lang)}</strong><small>${gamesById.get(record.key.split(':')[0]).title} · ${recordSource(record, t)}${priorEdition(record) ? ' · ' + word('prior', language) : ''} · ${word(record.mode, language)}</small></div>` : `<span class="record-none" aria-label="${word('none', language)}">—</span>`}</li>`;
    })
    .join('');
  const best = personalBest(records);
  return `<section class="personal-bests" aria-labelledby="personal-bests-title"><details id="personal-best-details"${expanded ? ' open' : ''}><summary>${clockIcon()}<div class="record-summary-copy"><h2 id="personal-bests-title">${word('title', language)}</h2><small>${best ? word('best', language) + ' · ' + word(best.mode, language) : word('none', language)}</small></div>${best ? `<small class="record-summary-time record-time">${recordTime(best.ms, lang)}</small>` : ''}<svg class="record-toggle-arrow" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m4 6 4 4 4-4"/></svg></summary><div class="record-details"><p>${word('intro', language)}</p>
  ${records.length ? `<div class="record-filters"><label for="record-game">${word('scope', language)}<select id="record-game"><option value="all">${word('allGames', language)}</option>${options}</select></label><label for="record-mode">${word('mode', language)}<select id="record-mode">${modeOptions}</select></label></div><ul class="record-list">${rows}</ul>` : `<p class="record-empty">${word('empty', language)}</p>`}</div></details></section>`;
}
