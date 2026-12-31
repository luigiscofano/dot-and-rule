import { catalogControlIcon } from './catalog-controls.mjs';
import { calendarButton } from './daily-calendar.mjs';
import { catalogIcon } from './catalog-icons.mjs';
import { catalogDescription } from './catalog-description.mjs';
import { paintOpeningInk } from './opening-ink.mjs';

const shellLabels = {
  heading: ['Choose a game', 'Escolha um jogo', 'Elige un juego', 'Choisissez un jeu'],
  'campaign-short': ['Levels', 'Fases', 'Niveles', 'Niveaux'],
  'campaign-levels': ['Levels', 'Fases', 'Niveles', 'Niveaux'],
  'hub-games': ['Games', 'Jogos', 'Juegos', 'Jeux'],
  'menu-daily': ['Daily Puzzle', 'Desafio do dia', 'Reto del día', 'Défi du jour'],
  'hub-nav': ['Site pages', 'Páginas do site', 'Páginas del sitio', 'Pages du site'],
  'menu-daily-done': ['Solved', 'Concluído', 'Resuelto', 'Résolu'],
  'menu-catalog': ['Back to menu', 'Voltar ao menu', 'Volver al menú', 'Retour au menu'],
  'menu-settings': ['Settings', 'Configurações', 'Configuración', 'Paramètres'],
  'settings-short': ['Settings', 'Ajustes', 'Ajustes', 'Réglages'],
  'menu-preferences': ['Preferences', 'Preferências', 'Preferencias', 'Préférences'],
  'menu-compact': ['Compact grid', 'Grade compacta', 'Cuadrícula compacta', 'Grille compacte'],
  'menu-compact-help': [
    'Use smaller cards to see more games.',
    'Usa cartões menores para mostrar mais jogos.',
    'Usa tarjetas más pequeñas para mostrar más juegos.',
    'Utilise des cartes plus petites pour afficher plus de jeux.'
  ],
  'menu-appearance': ['Appearance', 'Aparência', 'Apariencia', 'Apparence'],
  'menu-theme-light': ['Light mode', 'Modo claro', 'Modo claro', 'Mode clair'],
  'menu-theme-dark': ['Dark mode', 'Modo escuro', 'Modo oscuro', 'Mode sombre'],
  'campaign-complete-help': [
    'Campaign completed with help',
    'Campanha concluída com ajuda',
    'Campaña completada con ayuda',
    'Campagne terminée avec aide'
  ],
  'campaign-complete-solo': [
    'Campaign mastered without help',
    'Campanha concluída sem ajuda',
    'Campaña completada sin ayuda',
    'Campagne terminée sans aide'
  ],
  'campaign-complete-legacy': [
    'Campaign completed (help not recorded)',
    'Campanha concluída (ajuda não registrada)',
    'Campaña completada (ayuda no registrada)',
    'Campagne terminée (aide non enregistrée)'
  ],
  'today-short': ['Today', 'Hoje', 'Hoy', 'Auj.'],
  'next-unfinished': [
    'Play next unsolved level',
    'Jogar próxima fase',
    'Jugar siguiente nivel',
    'Jouer au prochain niveau'
  ],
  'all-complete': [
    'All campaign levels completed',
    'Todas as fases concluídas',
    'Todos los niveles completados',
    'Tous les niveaux terminés'
  ],
  'catalog-featured': ['Play today', 'Jogue hoje', 'Juega hoy', 'Jouez aujourd’hui'],
  'catalog-featured-title': [
    'A little time to think.',
    'Uma pausa para pensar.',
    'Un momento para pensar.',
    'Une pause pour réfléchir.'
  ],
  'catalog-featured-description': [
    '{n} new puzzles every day, at your pace.',
    '{n} desafios novos a cada dia, no seu ritmo.',
    '{n} retos nuevos cada día, a tu ritmo.',
    '{n} nouveaux défis chaque jour, à votre rythme.'
  ],
  'catalog-featured-play': ['Play {game}', 'Jogar {game}', 'Jugar {game}', 'Jouer à {game}'],
  'catalog-all': ['All games', 'Todos os jogos', 'Todos los juegos', 'Tous les jeux'],
  'catalog-count': ['{n} games', '{n} jogos', '{n} juegos', '{n} jeux'],
  'catalog-position': ['Positions', 'Posições', 'Posiciones', 'Positions'],
  'catalog-lines': ['Lines', 'Traços', 'Trazos', 'Tracés'],
  'catalog-patterns': ['Patterns', 'Padrões', 'Patrones', 'Motifs'],
  'catalog-position-note': [
    'Find where to place',
    'Descubra onde colocar',
    'Descubre dónde colocar',
    'Trouvez où placer'
  ],
  'catalog-lines-note': [
    'Orient and connect',
    'Oriente e conecte',
    'Orienta y conecta',
    'Orientez et reliez'
  ],
  'catalog-patterns-note': [
    'Find the combination',
    'Descubra a combinação',
    'Descubre la combinación',
    'Trouvez la combinaison'
  ],
  'catalog-calendar-label': ['Daily', 'Dia', 'Día', 'Jour'],
  progress: ['levels completed', 'fases concluídas', 'niveles completados', 'niveaux terminés']
};
export const entranceCopy = (key, lang) => shellLabels[key]?.[lang];

const inkStrokes = `<svg class="opening-strokes" viewBox="-0.94 -14.97 15.67 18.93" aria-hidden="true"><path/><path/></svg>`;

export function wordmark(animated = false) {
  const glyph = animated ? inkStrokes : '&amp;';
  return `<span class="brand" role="img" aria-label="Dot and Rule."><span aria-hidden="true">Dot <i class="heritage-ampersand">${glyph}</i> Rule</span></span>`;
}

export function gameFromHash(hash) {
  return /^#game-(0[1-9]|1\d|2\d|3[0-2])$/.exec(hash)?.[1] ?? null;
}

// A vitrine começa por mecânicas distintas que são fáceis de reconhecer pelo ícone.
export const catalogGroups = Object.freeze(['position', 'lines', 'patterns']);
const editorialOrder = {
  position: ['28', '27', '24', '01', '03', '31'],
  lines: ['25', '07', '06', '13', '21'],
  patterns: ['26', '30', '22', '29', '08', '20', '32']
};

function gamesInGroup(games, group) {
  const order = editorialOrder[group] ?? [];
  const rank = (id) => (order.includes(id) ? order.indexOf(id) : order.length);
  return games.filter((game) => game.group === group).sort((a, b) => rank(a.id) - rank(b.id));
}

export function catalogNumbers(groups, games) {
  // A ordem da estante não muda IDs, atalhos nem partidas salvas.
  const ordered = groups.flatMap((group) => gamesInGroup(games, group));
  return new Map(ordered.map(({ id }, index) => [id, String(index + 1).padStart(2, '0')]));
}

// Só as fases oficiais contam; registros antigos sem classificação nunca ganham a coroa.
export function campaignSeal(counts) {
  if (!counts?.total || counts.solved !== counts.total) return null;
  if (counts.solo === counts.total) return 'solo';
  return counts.help > 0 ? 'help' : 'legacy';
}
// Cada selo tem seus próprios IDs: vários jogos podem estar concluídos, sem
// reutilizar um degradê cujo SVG tenha sido removido em outra renderização.
let badgeSequence = 0;
function campaignStamp() {
  const id = 'campaign-check-' + ++badgeSequence;
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 48 48"><defs><linearGradient id="${id}" x1="0" y1="1" x2=".7" y2="0"><stop stop-color="#28568b"/><stop offset=".7" stop-color="#437fb7"/><stop offset="1" stop-color="#76a9d0"/></linearGradient></defs><circle cx="24" cy="24" r="19" fill="url(#${id})"/><circle cx="24" cy="24" r="15.7" fill="none" stroke="#fff8e9" stroke-width="1.25" opacity=".68"/><path d="m15 24 6 6 12-13" stroke="#fffaee" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
}
function campaignCrown() {
  const gold = 'campaign-crown-gold-' + ++badgeSequence,
    blue = 'campaign-crown-blue-' + badgeSequence;
  // Preserva a geometria da coroa imperial original; só os traços e pedras
  // recebem acabamento dourado/azul. O interior continua sem preenchimento.
  return `<svg aria-hidden="true" focusable="false" viewBox="0 0 36 36" fill="none" stroke="url(#${gold})" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="${gold}" gradientUnits="userSpaceOnUse" x1="7" y1="30" x2="28" y2="6"><stop stop-color="#93671b"/><stop offset=".56" stop-color="#b78318"/><stop offset="1" stop-color="#d9a944"/></linearGradient><linearGradient id="${blue}" gradientUnits="userSpaceOnUse" x1="12" y1="31" x2="24" y2="25"><stop stop-color="#28568b"/><stop offset=".7" stop-color="#437fb7"/><stop offset="1" stop-color="#76a9d0"/></linearGradient></defs><path d="M6 24c-4-6 0-13 6-13 3 0 5 2 6 5 1-3 3-5 6-5 6 0 10 7 6 13M10 24c0-5 2-9 8-12 6 3 8 7 8 12M18 8v16"/><path d="M18 8c-4-1-4-5 0-2 4-3 4 1 0 2ZM6 24q12 2 24 0l-2 6q-10 2-20 0Z"/><g fill="url(#${blue})" stroke="none"><circle cx="12" cy="28" r="1.3"/><path d="m18 25.6 2.5 2.5-2.5 2.5-2.5-2.5Z"/><circle cx="24" cy="28" r="1.3"/></g></svg>`;
}
export const sealMarkup = (kind) =>
  kind
    ? `<span class="campaign-badge campaign-badge--${kind}" aria-hidden="true">${kind === 'solo' ? campaignCrown() : campaignStamp()}</span>`
    : '';

export function gameMenu({
  groups,
  games,
  numbers,
  t,
  action,
  completed,
  limit = () => 10,
  campaignProgress = () => null,
  dailyStatus = () => ({}),
  lang,
  compact = false,
  language = 0
}) {
  // O destaque usa desafios disponíveis de verdade e uma ação distinta dos cartões.
  const today = new Map(games.map((game) => [game.id, dailyStatus(game.id)]));
  const available = games.filter((game) => today.get(game.id)?.difficulty);
  const featured =
    available.find((game) => game.id === '25' && !today.get(game.id).solved) ??
    available.find((game) => !today.get(game.id).solved) ??
    available.find((game) => game.id === '25') ??
    available[0];
  const art = groups
    .map((group, index) => {
      const game =
        games.find((game) => game.id === { position: '31', lines: '25', patterns: '32' }[group]) ??
        games.find((game) => game.group === group);
      return game
        ? '<div class="oficina-art-tile tile-' + index + '">' + catalogIcon(game.id) + '</div>'
        : '';
    })
    .join('');
  const featuredMarkup = featured
    ? `<section class="oficina-home-hero" aria-labelledby="featured-title">
    <div class="oficina-hero-copy"><span class="oficina-hero-kicker"><span aria-hidden="true">●</span> ${t('catalog-featured')}</span>
      <h2 id="featured-title">${t('catalog-featured-title')}</h2>
      <p>${t('catalog-featured-description').replace('{n}', available.length)}</p>
      ${action('featured-daily-' + featured.id, t('catalog-featured-play').replace('{game}', featured.title) + ' <span aria-hidden="true">→</span>', { className: 'oficina-hero-cta', label: t('catalog-featured-play').replace('{game}', featured.title) + ' · ' + t('menu-daily') })}
    </div>
    <div class="oficina-hero-art" aria-hidden="true">${art}<span class="spark spark-a">✦</span><span class="spark spark-b">✦</span></div>
  </section>`
    : '';
  const sections = groups
    .map((group) => {
      const shelf = gamesInGroup(games, group);
      const entries = shelf
        .map((game) => {
          const counts = campaignProgress(game.id);
          const count = counts?.solved ?? completed(game.id);
          const daily = today.get(game.id) ?? {};
          const progress = `<span class="guide-meta"><small class="guide-progress">${count}/${counts?.total ?? limit(game.id)}</small>${daily.difficulty ? `<span class="guide-difficulty">· ${t('today-short')}: ${t(daily.difficulty)}</span>` : ''}</span>`;
          const seal = campaignSeal(counts);
          const sealLabel = seal ? t('campaign-complete-' + seal) : '';
          const description = catalogDescription(game.id, language) ?? '';
          return `<div class="guide-card">${action(
            'g' + game.id,
            `<span class="guide-art"><span class="guide-emblem">${catalogIcon(game.id)}</span></span>
        <span class="guide-copy"><span class="catalog-title">${game.title}</span>
        <span class="guide-description">${description}</span>${progress}</span>`,
            {
              className: 'catalog-guide-card',
              attrs: `data-category="${game.group}" data-catalog-index="${numbers.get(game.id)}"`,
              label: `${game.title} · ${t('menu-daily')}${sealLabel ? ' · ' + sealLabel : ''}`
            }
          )}${calendarButton(action, lang, game, daily, t('catalog-calendar-label'))}${action(
            'catalog-levels-' + game.id,
            catalogControlIcon('levels', game.group) +
              `<span class="catalog-control-label" aria-hidden="true">${t('campaign-short')}</span>`,
            {
              className: 'catalog-levels-trigger',
              label: t('campaign-levels') + ' · ' + game.title,
              attrs: `aria-haspopup="dialog" title="${t('campaign-levels')}"`
            }
          )}${sealMarkup(seal)}</div>`;
        })
        .join('');
      return `<section class="guide-shelf" data-category="${group}">
      <h2><span aria-hidden="true" class="catalog-dot"></span>${t('catalog-' + group)} <small class="oficina-shelf-note">${t('catalog-' + group + '-note')}</small></h2>
      <div class="guide-entries">${entries}</div></section>`;
    })
    .join('');
  return `<main class="home-menu">
    <h1 class="visually-hidden" tabindex="-1">${t('heading')}</h1>
    ${featuredMarkup}
    <div class="oficina-catalog-head"><h2>${t('catalog-all')}</h2><span>${t('catalog-count').replace('{n}', games.length)}</span></div>
    <div class="catalog${compact ? ' catalog--compact' : ''}">${sections}</div>
  </main>`;
}

export function themeIcon(kind) {
  const shape =
    kind === 'sun'
      ? '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.7v2m0 14.6v2M2.7 12h2m14.6 0h2M5.4 5.4l1.4 1.4m10.4 10.4 1.4 1.4M5.4 18.6l1.4-1.4M17.2 6.8l1.4-1.4"/>'
      : '<path d="M20.5 15a8.6 8.6 0 0 1-11.5-11.5A8.8 8.8 0 1 0 20.5 15Z"/>';
  return `<svg class="theme-icon theme-icon--${kind}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
}

export function showOpening(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const opening = document.createElement('div');
  opening.className = 'opening';
  opening.setAttribute('aria-hidden', 'true');
  opening.innerHTML = wordmark(true);
  let timer, frame;
  const finish = () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    opening.remove();
    root.classList.remove('arriving');
    for (const type of ['pointerdown', 'keydown', 'focusin'])
      document.removeEventListener(type, finish, true);
  };
  // O menu já está disponível: o primeiro gesto ou foco pula a animação.
  for (const type of ['pointerdown', 'keydown', 'focusin'])
    document.addEventListener(type, finish, true);
  opening.addEventListener('animationend', (event) => {
    if (event.target === opening) finish();
  });
  root.classList.add('arriving');
  document.body.append(opening);
  const started = performance.now(),
    paths = [...opening.querySelectorAll('.opening-strokes path')];
  const clock = opening
    .getAnimations?.()
    .find((animation) => animation.animationName === 'opening-paper');
  const redraw = (now) => {
    const elapsed = clock?.currentTime ?? now - started;
    paintOpeningInk(paths, elapsed);
    if (elapsed < 1540) frame = requestAnimationFrame(redraw);
  };
  paintOpeningInk(paths, 0);
  frame = requestAnimationFrame(redraw);
  // O evento encerra normalmente; a espera extra cobre navegadores sem o evento.
  timer = setTimeout(finish, 3630);
}
