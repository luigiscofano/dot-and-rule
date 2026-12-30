import { readProgressOrder, writeProgressOrder, openProgressOrder } from './progress-order.mjs';
import { hubExtraCopy, paperPage, progressPage, progressCount } from './hub-extras.mjs';
import {
  activeBook,
  addPaperPhase,
  createBooklet,
  deleteBooklet,
  includedPhases,
  paperIds,
  paperName,
  readBooklets,
  writeBooklets
} from './paper-booklets.mjs';
import {
  campaignLevels,
  campaignEntry,
  campaignPosition,
  campaignNeighbor
} from './campaign-order.mjs';
import { boardHint } from '../logic/board-hints.mjs';
import { applyHintRecovery } from '../logic/hint-recovery.mjs';
import { hintRecoveryCopy } from './hint-recovery-copy.mjs';
import { describeBoardHint } from './board-hint-copy.mjs';
import { installation } from './install.mjs';
import {
  games,
  gameFor,
  campaignKey,
  campaignRevision,
  readSave,
  recordCompletion,
  writeSave,
  getLevel,
  newSession,
  undo,
  won,
  languages,
  difficulties,
  validSavedKey,
  mergeLatestPersonalBests,
  readPlayPreferences
} from './session.mjs';
import { renderBoard, renderHintPiece } from './boards.mjs';
import { copy } from './strings.mjs';
import { playMove } from './assist.mjs';
import { usesCellCycle } from './cell-cycles.mjs';
import {
  playPolishCopy,
  firstCampaign,
  boardWidth,
  directKey,
  shareIcon,
  openShareResult
} from './play-polish.mjs';
import { attemptClock, timerText, resetAttempt } from './attempt-clock.mjs';
import { recordTimedCompletion } from './personal-bests.mjs';
import { personalBestNotice } from './personal-best-ui.mjs';
import { celebrateVictory, victoryBadge } from './victory-celebration.mjs';
import { assistCopy } from './assist-copy.mjs';
import { technique, tutorialCopy } from './tutorial-copy.mjs';
import { tutorials } from './tutorial-data.mjs';
import { tutorialDetail } from './tutorial-detail.mjs';
import { makeTutorialFrames } from './tutorial-frames.mjs';
import { openTutorial } from './tutorial-dialog.mjs';
import { settingsPage } from './menu-settings.mjs';
import {
  preferenceCopy,
  parseBackup,
  mergeBackup,
  downloadBackup,
  moveFeedback
} from './settings-data.mjs';
import { quickRules } from './quick-rules.mjs';
import {
  canPrintFromBoard,
  printPhase,
  printPhaseLabel,
  printableBooklet,
  printSheets,
  printableMagazine,
  magazineKeys,
  magazineLabels,
  mixedMagazine,
  mixedMagazineIds
} from './print-phase.mjs';
import { revealHintNotice } from './hint-viewport.mjs';
import { installPlayViewport } from './mobile-viewport.mjs';
import { installPerforateDrag } from './perforate-drag.mjs';
import { boardKeydown, focusAfterAction } from './keyboard.mjs';
import {
  catalogGroups,
  catalogNumbers,
  entranceCopy,
  gameFromHash,
  gameMenu,
  showOpening,
  themeIcon,
  wordmark
} from './entrance.mjs';
import { enableButtonMotion } from './button-motion.mjs';
import { archiveRound, archiveStartFor, openDailyCalendar } from './daily-calendar.mjs';
import {
  dailyFromKey,
  dailyPuzzle,
  dailyStamp,
  dailyStreak,
  nextDailyRollover
} from './daily-menu.mjs';
import { hubNavigation } from './hub-tabs.mjs';
import { hubPages, hubHashes, hubMotion } from './hub-navigation.mjs';

enableButtonMotion();

const storage = {
  getItem: (k) => window.localStorage.getItem(k),
  setItem: (k, v) => window.localStorage.setItem(k, v)
};
const save = readSave(storage);
let quickRulesExpanded = save.quickRulesOpen;
const root = document.querySelector('#app');
const t = (k) =>
  (copy[k] ?? tutorialCopy[k] ?? assistCopy[k])?.[languages.indexOf(save.lang)] ??
  entranceCopy(k, languages.indexOf(save.lang)) ??
  hubExtraCopy(k, languages.indexOf(save.lang)) ??
  playPolishCopy(k, languages.indexOf(save.lang)) ??
  preferenceCopy(k, languages.indexOf(save.lang)) ??
  '';
const panel = document.querySelector('#app-update-panel');
const liveStatus = document.querySelector('#game-announcement');
const appInstall = installation(renderAppUpdate);
function renderAppUpdate(state = appInstall.state) {
  if (!panel) return;
  const label = t('app-update');
  panel.setAttribute('aria-label', label);
  const content = state.update
    ? '<button type="button" data-pwa="update">' + label + '</button>'
    : '';
  panel.dataset.offlineReady = String(state.ready);
  if (panel.innerHTML !== content) panel.innerHTML = content;
}
panel?.addEventListener('click', (event) => {
  if (event.target.closest('[data-pwa="update"]')) appInstall.update();
});
const groups = catalogGroups;
const numbers = catalogNumbers(groups, games);
const defaultProgressOrder = [...numbers.keys()];
let progressOrder = readProgressOrder(storage, defaultProgressOrder),
  progressOrderDialog;
let menu = true,
  randomOpen = false,
  randomDifficulty = difficulties[0],
  message = null;
const wideGame = matchMedia('(min-width: 920px)');
const syncPlayViewport = installPlayViewport(window, document, () => !menu);

let hub = 'menu';
const motion = hubMotion(
  root,
  () => (menu && !dailyCalendar?.dialog.open && !campaignDialog?.open ? hub : null),
  switchHub
);
let loadedKey,
  level,
  generation,
  rejectedCycle,
  victoryFrame,
  openPanel,
  restartDialog,
  hintDialog,
  catalogDate,
  dailyCalendar,
  campaignDialog;
const clock = attemptClock();
let clockKey = null,
  victoryRecord = null;
function newAttempt(key) {
  // A identidade evita que outra aba grave o relógio sobre uma tentativa igual no tabuleiro.
  return {
    ...newSession(level),
    campaignRevision: campaignRevision(key),
    timedAttempt: save.timer,
    attemptToken: Array.from(crypto.getRandomValues(new Uint32Array(2))).join('-')
  };
}
function startFresh(key) {
  quickRulesExpanded = save.quickRulesOpen;
  resetAttempt(save, key);
  clock.reset();
  clockKey = null;
  victoryFrame = null;
  victoryRecord = null;
}
function syncAttemptTimer() {
  const el = root.querySelector('[data-attempt-timer]');
  if (!el) return;
  el.textContent = timerText(clock.value());
}
function persistTimer() {
  if (!save.timer || !clockKey || !save.sessions[clockKey]) return;
  const elapsed = clock.value(),
    session = save.sessions[clockKey];
  // Uma aba encerrada não pode sobrescrever créditos ou jogadas mais recentes de outra aba.
  const latest = readSave(storage),
    stored = latest.sessions[clockKey];
  if (
    latest.timer &&
    latest.active === clockKey &&
    stored &&
    stored.attemptToken === session.attemptToken &&
    JSON.stringify(stored.board) === JSON.stringify(session.board) &&
    JSON.stringify(stored.undo) === JSON.stringify(session.undo)
  ) {
    stored.elapsedMs = elapsed;
    writeSave(storage, latest);
  }
  session.elapsedMs = elapsed;
}
setInterval(syncAttemptTimer, 250);
window.addEventListener('pagehide', () => {
  clock.pause();
  persistTimer();
});
// Voltar a um documento preservado pelo navegador inicia outra tentativa.
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  if (!menu) {
    startFresh(save.active);
    routeFromLocation();
    renderScreen(true);
  }
});
function clearPendingMove() {
  rejectedCycle = null;
}
const id = () => save.active.split(':')[0];
function gameState() {
  if (loadedKey !== save.active) {
    try {
      level = getLevel(save.active);
    } catch {
      save.active = campaignKey(id(), save.lastCampaign[id()]);
      level = getLevel(save.active);
    }
    loadedKey = save.active;
  }
  const session = (save.sessions[loadedKey] ??= newAttempt(loadedKey));
  // Salvos antigos podem ter a paleta de Inflow em modo de ligação ou apagamento.
  if (id() === '06') session.tool = 'place';
  if (id() === '06' || usesCellCycle(id())) session.selected = null;
  // A partida mostra os giros originais; palpites e notas salvos usam coordenadas canônicas.
  if (id() === '10') session.aligned = false;
  return session;
}
const action = (id, label, opts = {}) =>
  `<button type="button" data-action="${id}" ${opts.className ? `class="${opts.className}"` : ''} ${opts.label ? `aria-label="${opts.label}"` : ''} ${opts.off ? 'disabled' : ''} ${opts.attrs ?? ''}>${label}</button>`;
// Ícones decorativos: o texto e os atributos do botão continuam nomeando cada ação.
const bookIcon =
  '<svg class="book-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.1C5.9 1.4 3.1.8.9 1.9v9.7c2.3-1.2 4.6-.5 7.1 1.1 2.5-1.6 4.8-2.3 7.1-1.1V1.9C12.9.8 10.1 1.4 8 3.1v9.6"/></svg>';
const assistIcon =
  '<svg class="assist-icon" viewBox="0 0 23 14" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="22" height="13" rx="6.5"/><circle cx="7" cy="7" r="3.5"/></svg>';
const hintIcon =
  '<svg class="hint-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 10.5V9.3L4.8 7.8a4.1 4.1 0 1 1 6.4 0L9.8 9.3v1.2H6.2Zm.3 2h3M8 5v2m-1-1h2"/></svg>';
const restartIcon =
  '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a6.3 6.3 0 1 1 .6 5.7M4 4v4h4"/></svg>';
// A tela nova começa no topo; redesenhar uma jogada não muda a rolagem.
function renderScreen(focusHeading = false) {
  motion.clear();
  render();
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (focusHeading) root.querySelector('h1')?.focus({ preventScroll: true });
}
const go = (k) => {
  if (dailyCalendar?.dialog.open) dailyCalendar.dialog.close();
  campaignDialog?.close();
  restartDialog?.close('cancel');
  hintDialog?.close('cancel');
  const game = gameFor(k.split(':')[0]);
  save.lastGroup[game.group] = game.id;
  save.active = k;
  startFresh(k);
  clearPendingMove();
  message = null;
  randomOpen = false;
  openPanel = null;
  const round = dailyFromKey(k);
  const hash = '#game-' + game.id + (round ? '/' + round.date : '');
  if (location.hash !== hash) history[menu ? 'pushState' : 'replaceState'](null, '', hash);
  menu = false;
};
function switchHub(next, swipe = false) {
  if (
    !menu ||
    hub === next ||
    !hubPages.includes(next) ||
    dailyCalendar?.dialog.open ||
    campaignDialog?.open ||
    paperDialog?.open
  )
    return false;
  const previous = hub;
  const outgoing = swipe ? null : motion.capture();
  history.pushState(null, '', hubHashes[next] || location.pathname + location.search);
  routeFromLocation();
  renderScreen(true);
  if (swipe) motion.playSwipe(previous, hub);
  else motion.play(outgoing, previous, hub);
  return true;
}
function routeFromLocation(fresh = true) {
  hintDialog?.close('cancel');
  if (fresh) quickRulesExpanded = save.quickRulesOpen;
  const previousKey = save.active;
  if (fresh && !menu) resetAttempt(save, previousKey);
  if (dailyCalendar?.dialog.open) dailyCalendar.dialog.close();
  campaignDialog?.close();
  paperDialog?.close();
  hub = hubPages.find((page) => hubHashes[page] === location.hash) || 'menu';
  if (hub === 'paper') paperEditing = false;
  const [base, stamp, ...rest] = location.hash.split('/');
  const selected = rest.length === 0 ? gameFor(gameFromHash(base))?.id : null;
  const archived =
    selected && stamp
      ? archiveRound(selected, stamp, { earliest: archiveStartFor(selected, save) })
      : null;
  // Endereços de jogos e páginas descontinuados voltam ao catálogo.
  if (!selected && hub === 'menu' && location.hash)
    history.replaceState(null, '', location.pathname + location.search);
  menu = !selected;
  clearPendingMove();
  message = null;
  randomOpen = false;
  openPanel = null;
  if (archived) save.active = archived.key;
  else if (selected && (selected !== id() || dailyFromKey(save.active)))
    save.active = campaignKey(selected, save.lastCampaign[selected]);
  if (selected && stamp !== undefined && !archived) history.replaceState(null, '', base);
  if (fresh) {
    clock.pause();
    clockKey = null;
    clock.reset();
    if (selected) startFresh(save.active);
  }
}

function goGame(otherId) {
  go(campaignKey(otherId, save.lastCampaign[otherId]));
}
// A confirmação protege a sessão atual, inclusive quando ainda não há jogadas.
function askRestart() {
  if (restartDialog?.open) return;
  const key = save.active;
  const dialog = document.createElement('dialog');
  restartDialog = dialog;
  dialog.className = 'restart-dialog';
  dialog.setAttribute('aria-labelledby', 'restart-title');
  dialog.setAttribute('aria-describedby', 'restart-description');
  dialog.innerHTML = `<form method="dialog">
    <h2 id="restart-title" tabindex="-1" autofocus>${restartIcon}${t('resetAsk')}</h2>
    <p id="restart-description">${t('resetDetail')}</p>
    <div class="restart-options">
      <button type="submit" value="cancel">${t('resetCancel')}</button>
      <button type="submit" value="restart">${t('restart')}</button>
    </div>
  </form>`;
  document.body.append(dialog);
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (restartDialog === dialog) restartDialog = null;
      if (menu || save.active !== key) return;
      if (dialog.returnValue === 'restart') {
        cancelGeneration();
        clearPendingMove();
        openPanel = null;
        message = null;
        quickRulesExpanded = save.quickRulesOpen;
        save.sessions[key] = newAttempt(key);
        clock.reset();
        clockKey = null;
        victoryFrame = null;
        victoryRecord = null;
        render();
      }
      root.querySelector('[data-action="restart"]')?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
  // Começa pelo título; os botões só ganham contorno ao receber foco.
  dialog.querySelector('#restart-title').focus({ preventScroll: true });
}
function cancelGeneration() {
  generation?.worker?.terminate();
  generation = null;
}
function newRandom(difficulty, keyboard) {
  cancelGeneration();
  const game = id(),
    active = save.active;
  const seed = crypto.getRandomValues(new Uint32Array(1))[0],
    request = { worker: null };
  generation = request;
  function finish(result) {
    if (generation !== request) return;
    cancelGeneration();
    if (save.active !== active) return;
    if (result) {
      // Guardamos a semente aprovada: reabrir ou reiniciar não filtra novamente.
      const k = game + ':' + difficulty + ':' + result.seed;
      go(k);
      level = result.level;
      loadedKey = k;
      renderScreen(keyboard);
      return;
    }
    message = ['review', 'cannotGenerate'];
    render();
    if (keyboard)
      (
        root.querySelector(
          '[data-action="generate"]:not(:disabled),[data-action="again"]:not(:disabled)'
        ) ?? root.querySelector('h1')
      )?.focus();
  }
  async function runLocally() {
    try {
      const { pickCalibrated } = await import('../logic/random-bands.mjs');
      if (generation !== request) return;
      finish(pickCalibrated(gameFor(game), difficulty, seed, (l) => won(game, l, newSession(l))));
    } catch {
      finish(null);
    }
  }
  try {
    const worker = new Worker(new URL('./random-worker.mjs', import.meta.url), { type: 'module' });
    request.worker = worker;
    worker.addEventListener('message', ({ data }) => finish(data), { once: true });
    worker.addEventListener(
      'error',
      (event) => {
        event.preventDefault();
        runLocally();
      },
      { once: true }
    );
    worker.postMessage({ id: game, difficulty, seed });
  } catch {
    runLocally();
  }
}
function applyMove(game, s, kind, value, mark) {
  const key = [save.active, kind, value, s.tool].join('/');
  const priorCycle = rejectedCycle?.key === key ? rejectedCycle.value : undefined;
  const before = s.board;
  const { reason, cycle } = playMove(game, level, s, kind, value, {
    assisted: save.assisted,
    priorCycle,
    mark
  });
  // Uma jogada bloqueada também deu informação; desligar o modo não apaga esse auxílio.
  if (save.assisted && (s.board !== before || reason)) s.assistanceUsed = true;
  rejectedCycle = cycle === undefined ? null : { key, value: cycle, cell: value };
  if (reason) message = ['review', reason];
  if (s.board !== before) moveFeedback(save);
  return s.board !== before;
}
const isDark = () =>
  save.theme === 'dark' ||
  (save.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
function languageOptions(current) {
  return ['English', 'Português (Brasil)', 'Español', 'Français']
    .map(
      (name, i) =>
        `<option value="${languages[i]}"${current === languages[i] ? ' selected' : ''}>${name}</option>`
    )
    .join('');
}
function changeMenuPreference(key, value, focusSelector) {
  if (
    (key === 'lang' && !languages.includes(value)) ||
    (key === 'theme' && !['light', 'dark', 'auto'].includes(value)) ||
    ([
      'compact',
      'sound',
      'vibration',
      'reduceMotion',
      'timer',
      'confirmHint',
      'quickRulesOpen',
      'boardContrast',
      'boardSymbols'
    ].includes(key) &&
      typeof value !== 'boolean') ||
    (key === 'paperLayout' && ![1, 2, 4].includes(value))
  )
    return;
  save[key] = value;
  render();
  root.querySelector(focusSelector)?.focus({ preventScroll: true });
}
function syncTheme(mode) {
  document.documentElement.dataset.theme = mode;
  const themes = document.querySelectorAll('meta[name="theme-color"][data-color-scheme]');
  for (const meta of themes) {
    const own = meta.dataset.colorScheme;
    const media =
      mode === 'auto' ? '(prefers-color-scheme: ' + own + ')' : own === mode ? 'all' : 'not all';
    if (meta.getAttribute('media') !== media) meta.setAttribute('media', media);
  }
}
const hintCooldown = 5000;
const hintDeadlines = new WeakMap();
const hintRemaining = (s) => Math.max(0, (hintDeadlines.get(s) ?? 0) - performance.now());
function startHintCooldown(s) {
  const deadline = performance.now() + hintCooldown;
  hintDeadlines.set(s, deadline);
  function unlock() {
    if (hintDeadlines.get(s) !== deadline) return;
    const remaining = hintRemaining(s);
    if (remaining > 0) {
      setTimeout(unlock, remaining);
      return;
    }
    // Atualiza só o botão para preservar o foco, a dica e o destaque no tabuleiro.
    if (menu || save.sessions[save.active] !== s) return;
    const button = root.querySelector('[data-action="hint"]');
    button?.removeAttribute('aria-disabled');
    button?.removeAttribute('style');
  }
  setTimeout(unlock, hintCooldown);
}
function renderHint(s) {
  const remaining = hintRemaining(s);
  const attrs =
    remaining > 0
      ? `aria-disabled="true" style="--hint-duration:${hintCooldown}ms;--hint-elapsed:${remaining - hintCooldown}ms"`
      : '';
  return action('hint', hintIcon + t('hint'), {
    attrs: attrs + (save.confirmHint ? ' aria-haspopup="dialog"' : '')
  });
}
// A confirmação é anterior a qualquer alteração, mesmo a limpeza de um
// destaque antigo. Cancelar não afeta a tentativa, a ajuda ou o cooldown.
function requestHint(keyboard) {
  if (menu || hintDialog?.open) return;
  const session = gameState(),
    key = save.active,
    game = id();
  if (hintRemaining(session) > 0 || won(game, level, session)) return;
  const valid = () =>
    !menu &&
    save.active === key &&
    save.sessions[key] === session &&
    hintRemaining(session) === 0 &&
    !won(game, level, session);
  const apply = () => {
    if (!valid()) return;
    openPanel = null;
    if (generation) cancelGeneration();
    clearPendingMove();
    const hint = boardHint(game, level, session, { recover: true });
    if (hint.status === 'restored') applyHintRecovery(session, hint);
    message = ['reasoning', hint];
    session.assistanceUsed = true;
    startHintCooldown(session);
    render();
    if (keyboard || save.confirmHint)
      root.querySelector('[data-action="hint"]')?.focus({ preventScroll: true });
    if (!wideGame.matches) {
      const viewport = window.visualViewport,
        top = viewport?.offsetTop ?? 0;
      revealHintNotice(root, { top, bottom: top + (viewport?.height ?? window.innerHeight) });
    }
  };
  if (!save.confirmHint) {
    apply();
    return;
  }
  const dialog = document.createElement('dialog');
  hintDialog = dialog;
  dialog.className = 'restart-dialog hint-confirm-dialog';
  dialog.setAttribute('aria-labelledby', 'hint-confirm-title');
  dialog.setAttribute('aria-describedby', 'hint-confirm-detail');
  dialog.innerHTML = `<form method="dialog"><h2 id="hint-confirm-title">${hintIcon}${t('settings-hint-ask')}</h2>
    <p id="hint-confirm-detail">${t('settings-hint-detail')}</p>
    <div class="restart-options"><button value="cancel" autofocus>${t('resetCancel')}</button><button class="primary" value="hint">${t('settings-hint-yes')}</button></div></form>`;
  document.body.append(dialog);
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (hintDialog === dialog) hintDialog = null;
      if (menu || save.active !== key || save.sessions[key] !== session) return;
      if (dialog.returnValue === 'hint') apply();
      else root.querySelector('[data-action="hint"]')?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
}
function closeGameOptions() {
  openPanel = null;
  render();
  root.querySelector('[data-action="options"]')?.focus({ preventScroll: true });
}
function showGameOptions() {
  const dialog = root.querySelector('#game-options');
  const button = root.querySelector('[data-action="options"]');
  const anchor = button.getBoundingClientRect();
  // Flutua sobre o tabuleiro como as configurações do catálogo, sem deslocar a partida.
  const top = Math.max(12, Math.min(anchor.bottom + 8, window.innerHeight - 220));
  dialog.style.setProperty('--options-top', top + 'px');
  dialog.style.setProperty(
    '--options-right',
    Math.max(12, window.innerWidth - anchor.right) + 'px'
  );
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeGameOptions();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target.closest('[data-game-options-close]')) {
      closeGameOptions();
      return;
    }
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      closeGameOptions();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    closeGameOptions();
  });
  dialog.showModal();
  dialog.querySelector('[data-game-options-close]').focus({ preventScroll: true });
}
// A mesma grade e os mesmos marcadores servem para escolher fases no menu ou no jogo.
function campaignButtons(gameId, current = 0) {
  const tiers = new Map();
  for (const { number, difficulty } of campaignLevels(gameId)) {
    if (!tiers.has(difficulty)) tiers.set(difficulty, []);
    tiers.get(difficulty).push(number);
  }
  return [...tiers]
    .map(([difficulty, entries]) => {
      const label = t(difficulty ?? 'campaign-levels');
      const buttons = entries
        .map((n) => {
          const position = campaignPosition(gameId, n);
          const completed = save.completed[campaignKey(gameId, n)];
          const style = completed === true ? 'legacy' : completed;
          const status = style ? t('completion-' + style) : '';
          const check = completed
            ? '<svg class="phase-check" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6l3 3 5-6"/></svg>'
            : '';
          return action(
            'l' + n,
            check ? `<span class="phase-number">${position}</span>${check}` : position,
            {
              label: t('level') + ' ' + position + (status ? ' · ' + status : ''),
              attrs: `aria-pressed="${current === n}"${style ? ` data-completion="${style}" title="${status}"` : ''}`
            }
          );
        })
        .join('');
      const grid = `<div class="levels" role="group" aria-label="${label}">${buttons}</div>`;
      return difficulty
        ? `<details class="campaign-tier" ${entries.includes(current) || (!current && difficulty === 'easy') ? 'open' : ''}><summary><span class="campaign-tier-label">${label}</span><span class="campaign-tier-range">${campaignPosition(gameId, entries[0])}–${campaignPosition(gameId, entries.at(-1))}</span></summary>${grid}</details>`
        : grid;
    })
    .join('');
}
function openCampaign(game, openerAction) {
  if (campaignDialog?.open) return;
  const dialog = document.createElement('dialog');
  campaignDialog = dialog;
  dialog.className = 'catalog-campaign-dialog';
  dialog.setAttribute('aria-labelledby', 'catalog-campaign-title');
  const entries = campaignLevels(game.id);
  const completed = entries.filter(
    ({ number }) => save.completed[campaignKey(game.id, number)]
  ).length;
  const next = entries.find(({ number }) => !save.completed[campaignKey(game.id, number)]);
  const [activeGame, activeNumber] = save.active.split(':');
  const current =
    menu || activeGame !== game.id || !/^\d+$/.test(activeNumber) ? 0 : Number(activeNumber);
  dialog.innerHTML = `<header><h2 id="catalog-campaign-title" tabindex="-1">${game.title} · ${t('campaign-levels')}</h2>
    <button type="button" data-campaign-close aria-label="${t('close')}">×</button></header>
    <p class="campaign-summary">${completed}/${entries.length} ${t('progress')}</p>
    <div class="phase-picker" id="campaign-choices">${campaignButtons(game.id, current)}</div>
    ${next ? `<button type="button" class="campaign-next primary" data-next-campaign="${next.number}">${t('next-unfinished')} · ${campaignPosition(game.id, next.number)}</button>` : `<p class="campaign-summary">${t('all-complete')}</p>`}`;
  document.body.append(dialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-campaign-close]')) {
      dialog.close();
      return;
    }
    const recommended = event.target.closest('[data-next-campaign]')?.dataset.nextCampaign;
    const selected = /^l([1-9]\d*)$/.exec(
      event.target.closest('[data-action]')?.dataset.action ?? ''
    );
    if (!selected && !recommended) return;
    const n = Number(recommended ?? selected[1]);
    if (!campaignEntry(game.id, n)) return;
    dialog.dataset.chosen = 'true';
    save.lastCampaign[game.id] = n;
    go(campaignKey(game.id, n));
    renderScreen(true);
  });
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (campaignDialog === dialog) campaignDialog = null;
      if (!dialog.dataset.chosen)
        root.querySelector(`[data-action="${openerAction}"]`)?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
  dialog.querySelector('h2').focus();
}
// Os IDs dos tabuleiros seguem a campanha; editar o caderno não altera partidas.
const booklets = readBooklets(storage, save.paperLayout);
let paperAddGame = '25',
  paperTab = 'mine',
  paperEditing = false,
  paperCategory = 'all';
let paperDialog;
let progressTier = 'all',
  recordGame = 'all',
  recordMode = 'all',
  recordExpanded = false,
  progressExpanded = false;
function confirmDeleteBooklet(id) {
  const book = booklets.books.find((entry) => entry.id === id);
  if (!book || paperDialog?.open) return;
  const dialog = document.createElement('dialog');
  paperDialog = dialog;
  dialog.className = 'restart-dialog paper-delete-dialog';
  dialog.setAttribute('aria-labelledby', 'paper-delete-title');
  dialog.setAttribute('aria-describedby', 'paper-delete-detail');
  dialog.innerHTML = `<form method="dialog">
    <h2 id="paper-delete-title">${t('paper-delete')}</h2>
    <strong class="paper-delete-name"></strong>
    <p id="paper-delete-detail">${t('paper-delete-detail')}</p>
    <div class="restart-options"><button value="cancel" autofocus>${t('paper-cancel')}</button><button value="delete">${t('paper-delete')}</button></div>
  </form>`;
  dialog.querySelector('.paper-delete-name').textContent =
    book.name || t('paper-booklet') + ' ' + book.id;
  document.body.append(dialog);
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (paperDialog === dialog) paperDialog = null;
      if (!menu || hub !== 'paper') return;
      if (dialog.returnValue === 'delete' && deleteBooklet(booklets, id)) {
        paperEditing = false;
        updatePaper(
          booklets.active
            ? `[data-action="paper-open-${booklets.active}"]`
            : '[data-action="paper-new"]'
        );
      } else
        root.querySelector(`[data-action="paper-delete-${id}"]`)?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
}
function previewPaper(magazineId) {
  const lang = languages.indexOf(save.lang);
  const status = root.querySelector('#paper-status');
  const book = activeBook(booklets);
  const isMagazine = Boolean(magazineId);
  if (!book && !isMagazine) return;
  const edition = isMagazine ? mixedMagazine(magazineId, lang, campaignLevels) : null;
  const keys = isMagazine
    ? (edition?.keys ?? magazineKeys(magazineId, campaignLevels(magazineId)))
    : includedPhases(book);
  const entries = keys.map((key) => ({ key, level: getLevel(key) }));
  let layout = isMagazine ? 1 : book.layout;
  const bookTitle = book?.name || t('paper-booklet') + ' ' + book?.id;
  const renderSheets = (onlyPuzzle) =>
    isMagazine
      ? printableMagazine(entries, lang, onlyPuzzle, layout, edition)
      : printableBooklet(entries, lang, onlyPuzzle, layout, bookTitle);
  const sheets = renderSheets(true);
  if (!sheets) {
    if (status) status.textContent = t('paper-error');
    return;
  }
  const dialog = document.createElement('dialog');
  paperDialog = dialog;
  dialog.className = 'paper-preview-dialog';
  dialog.setAttribute('aria-labelledby', 'paper-dialog-title');
  dialog.innerHTML = `<form method="dialog"><h2 id="paper-dialog-title">${t('paper-booklet')}</h2><button aria-label="${t('close')}">×</button></form>
    <button type="button" data-print-booklet class="primary">${t('paper-print')}</button>
    <p data-paper-print-status role="status"></p>${isMagazine ? `<label>${t('paper-layout')} <select data-magazine-layout>${[1, 2, 4].map((n) => `<option value="${n}">${n}</option>`).join('')}</select></label><p class="paper-print-note">${magazineLabels(lang)[6]}</p>` : ''}<div data-paper-preview-content>${sheets}</div>`;
  dialog.querySelector('#paper-dialog-title').textContent = isMagazine
    ? (edition?.title ?? gameFor(magazineId)?.title) + ' · ' + magazineLabels(lang)[1]
    : book.name || t('paper-booklet') + ' ' + book.id;
  dialog.querySelector('[data-magazine-layout]')?.addEventListener('change', (e) => {
    layout = Number(e.target.value);
    dialog.querySelector('[data-paper-preview-content]').innerHTML = renderSheets(true);
  });
  document.body.append(dialog);
  dialog.querySelector('[data-print-booklet]').addEventListener('click', () => {
    if (!printSheets(renderSheets(false)))
      dialog.querySelector('[data-paper-print-status]').textContent = t('paper-error');
  });
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      paperDialog = null;
      root
        .querySelector(
          `[data-action="${isMagazine ? 'paper-magazine-' + magazineId : 'preview-paper'}"]`
        )
        ?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
}
// Centraliza as alterações visuais: o menu não depende do estado de um tabuleiro,
// e uma partida usa apenas o estado do jogo ativo e as preferências já salvas.
function render() {
  syncPlayViewport();
  document.documentElement.lang = save.lang;
  document.querySelector('#copyright-link').textContent = t('copyright');
  renderAppUpdate();
  syncTheme(save.theme);
  document.documentElement.dataset.reduceMotion = String(save.reduceMotion);
  const language = languages.indexOf(save.lang);
  const picker = `<label class="picker"><span aria-hidden="true">${['EN', 'PT', 'ES', 'FR'][language]} ﹀</span><select aria-label="${t('language')}" id="language">${languageOptions(save.lang)}</select></label>`;
  const settings = `<div class="utilities">${picker}${action('theme', themeIcon('sun') + themeIcon('moon'), { label: t('theme'), className: 'theme-toggle' })}</div>`;
  const mastBrand =
    '<div class="catalog-mast-brand">' +
    wordmark() +
    '<span class="catalog-mast-subtitle" lang="en">Pencil Puzzles</span></div>';
  const mast = `<header class="${menu ? 'menu-mast' : 'play-mast'}">${mastBrand}${menu || wideGame.matches ? settings : ''}</header>`;

  if (menu) {
    // Retira o estilo da partida ao retornar a qualquer página geral.
    delete root.dataset.playCategory;
    victoryFrame = null;
    victoryRecord = null;
    clock.pause();
    clockKey = null;
    liveStatus.textContent = '';
    const stored = writeSave(storage, save);
    const date = new Date();
    catalogDate = hub === 'menu' || hub === 'progress' ? dailyStamp(date) : null;
    const view =
      hub === 'settings'
        ? settingsPage({ t, options: languageOptions(save.lang), save, action })
        : hub === 'progress'
          ? progressPage({
              t,
              action,
              games: progressOrder.map(gameFor),
              levelsFor: campaignLevels,
              completed: save.completed,
              activityDays: save.activityDays,
              tier: progressTier,
              date,
              progressExpanded,
              records: save.personalBests,
              recordGame,
              recordMode,
              recordExpanded,
              lang: save.lang,
              language
            })
          : hub === 'paper'
            ? paperPage({
                t,
                action,
                gameFor,
                levelsFor: campaignLevels,
                books: booklets.books,
                book: activeBook(booklets),
                addGame: paperAddGame,
                language: languages.indexOf(save.lang),
                paperTab,
                paperEditing,
                category: paperCategory
              })
            : gameMenu({
                groups,
                games,
                numbers,
                t,
                action,
                compact: save.compact,
                language,
                lang: save.lang,
                dailyStatus: (id) => {
                  const round = dailyPuzzle(date, id);
                  return { ...dailyStreak(save.completed, round), difficulty: round?.difficulty };
                },
                campaignProgress: (id) => progressCount(save.completed, id, campaignLevels(id))
              });
    root.innerHTML =
      mast +
      hubNavigation(action, t, hub) +
      view +
      (!stored ? `<p role="status">${t('saveError')}</p>` : '');
    return;
  }
  const s = gameState(),
    game = gameFor(id()),
    done = won(id(), level, s);
  root.dataset.playCategory = game.group;
  if (clockKey !== save.active) {
    clock.reset(s.elapsedMs ?? 0);
    clockKey = save.active;
  }
  if (!save.timer) s.timedAttempt = false;
  if (!save.timer || done || document.hidden) clock.pause();
  else clock.resume();
  if (save.timer) s.elapsedMs = clock.value();
  const [, value, seed] = save.active.split(':');
  const round = dailyFromKey(save.active);
  const daily = Boolean(round);
  const today = dailyPuzzle(new Date(), game.id);
  const random = seed !== undefined && !daily;
  // Comemore a transição real, não uma recarga ou a leitura de uma fase já concluída.
  const celebrate = done && victoryFrame?.key === save.active && !victoryFrame.done;
  victoryFrame = { key: save.active, done };
  if (celebrate) {
    recordCompletion(save, save.active, s.assistanceUsed === true);
    mergeLatestPersonalBests(storage, save);
    const result = recordTimedCompletion(
      save.personalBests,
      {
        key: save.active,
        ms: clock.value(),
        mode: s.assistanceUsed === true ? 'help' : 'solo',
        timed: save.timer && s.timedAttempt === true && !s.personalBestRecorded,
        level,
        revision: s.campaignRevision ?? campaignRevision(save.active)
      },
      validSavedKey
    );
    // Desfazer após vencer e concluir de novo não equivale a uma nova tentativa.
    s.personalBestRecorded = true;
    save.personalBests = result.records;
    victoryRecord = result.notice;
  } else if (done && !save.completed[save.active]) save.completed[save.active] = true;
  const stored = writeSave(storage, save);
  const randomForm = `<div id="random-setup" class="random" ${randomOpen ? '' : 'hidden'}>${randomOpen ? `<label for="difficulty">${t('difficulty')}</label><select id="difficulty">${difficulties.map((d) => `<option value="${d}" ${d === randomDifficulty ? 'selected' : ''}>${t(d)}</option>`).join('')}</select>${action('generate', t('generate'), { off: !!generation })}` : ''}</div>`;
  const help = action('tutorial', bookIcon + `<span>${t('tutorial')}</span>`, {
    className: 'notebook-control game-help',
    attrs: 'aria-haspopup="dialog"'
  });
  const settingsButton = action(
    'options',
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
    {
      label: t('game-options'),
      className: 'game-options-toggle',
      attrs: `aria-expanded="${openPanel === 'options'}" aria-controls="game-options" aria-haspopup="dialog"`
    }
  );
  const archiveDate =
    daily && round.date !== dailyStamp()
      ? new Intl.DateTimeFormat(save.lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(
          new Date(round.date + 'T00:00:00Z')
        )
      : null;
  const phaseLabel = random
    ? t(value)
    : daily
      ? t('campaign-short')
      : t('level') + ' ' + campaignPosition(game.id, Number(value));
  const phaseButton = action(
    'levels',
    `<span class="eyebrow">${phaseLabel}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>`,
    {
      className: 'phase-toggle',
      attrs: `aria-haspopup="dialog"`
    }
  );
  const assist = action('assist', assistIcon + `<span>${t('assisted')}</span>`, {
    className: 'notebook-control',
    attrs: `aria-pressed="${save.assisted}"`
  });
  const options = `<dialog id="game-options" class="game-options modes" aria-labelledby="game-options-title">
    <header><h2 id="game-options-title">${t('game-options')}</h2>
      <button type="button" data-game-options-close aria-label="${t('close')}" autofocus><span aria-hidden="true">×</span></button>
    </header>
    <div class="game-assist-option">${assist}<p>${t('assist-short')}</p></div>
    ${action('random', t('random'), { className: 'random-toggle', attrs: `aria-expanded="${randomOpen}" aria-controls="random-setup"` })}
    <div class="random-band-options">${difficulties.map((d) => action('random-band-' + d, t(d) + ' <span aria-hidden="true">→</span>', { off: !!generation })).join('')}</div>
    ${random ? action('campaign', t('campaign')) : ''}
  </dialog>`;
  const dailyComplete = Boolean(today && save.completed[today.key]);
  const dailyLabel = t('menu-daily');
  const dailyControl =
    daily && !archiveDate
      ? `<span class="phase-daily daily-phase-label">${dailyLabel}${round.difficulty ? ' · ' + t(round.difficulty) : ''}${dailyComplete ? ' <span aria-label="' + t('menu-daily-done') + '">✓</span>' : ''}</span>`
      : action(
          'daily-game',
          dailyLabel + (dailyComplete ? ' <span aria-hidden="true">✓</span>' : ''),
          {
            className: 'phase-daily',
            off: !today,
            label: dailyComplete ? dailyLabel + ' · ' + t('menu-daily-done') : dailyLabel
          }
        );
  const archiveLabel = archiveDate
    ? `<span class="phase-archive daily-phase-label">${archiveDate} · ${t(round.difficulty)}</span>`
    : '';
  const first =
    daily && !done && firstCampaign(save, game.id, campaignLevels(game.id))
      ? action('try-first', t('try-first'), { className: 'first-campaign' })
      : '';
  const timer = save.timer
    ? `<span class="attempt-timer"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="visually-hidden">${t('settings-timer-label')}</span><span data-attempt-timer>${timerText(clock.value())}</span></span>`
    : '';
  const intro = `<div class="intro">
    <div class="play-heading">${action('menu', '<span aria-hidden="true">‹</span> Menu', { className: 'play-menu' })}<h1 tabindex="-1">${game.title}</h1><div class="play-heading-controls">${settingsButton}</div></div>
    <div class="play-phase">${archiveLabel}${dailyControl}${phaseButton}</div>${first}${randomForm}${timer}
  </div>`;
  const notice = generation ? ['randomWorking', 'randomBandSearch'] : done ? null : message;
  const [kind, detail] = notice ?? [];
  const guided =
    kind === 'reasoning'
      ? detail.status === 'restored'
        ? { text: hintRecoveryCopy[languages.indexOf(save.lang)], cells: [] }
        : describeBoardHint(game.id, level, s, detail, t)
      : null;
  const detailText = guided?.text ?? t(detail);
  const art = guided?.illustration;
  const hintMarkup = art
    ? `${art.before}<span class="hint-piece" role="img" aria-label="${art.label}"><span aria-hidden="true">${renderHintPiece(art.name, game.id)}</span></span>${art.after}`
    : detailText;
  const note = notice
    ? `<aside class="notice${kind === 'review' || guided?.wrong ? ' warning' : ''}"${guided ? ' data-active-hint id="active-hint-description"' : ''}><b>${kind === 'reasoning' ? hintIcon : ''}${t(kind)}</b>${hintMarkup}</aside>`
    : '';
  const recordNotice = personalBestNotice({
    notice: done ? victoryRecord : null,
    game,
    t,
    lang: save.lang,
    language
  });
  const announcement = done
    ? t('levelComplete') + (recordNotice.announcement ? ' ' + recordNotice.announcement : '')
    : notice
      ? t(kind) + ': ' + (guided?.accessibleText ?? detailText)
      : '';
  // Mantenha a região viva fora da área re-renderizada para que sua alteração seja anunciável.
  if (liveStatus.textContent !== announcement) liveStatus.textContent = announcement;
  const check = victoryBadge();
  const completedMode =
    s.assistanceUsed === true
      ? 'share-help'
      : save.completed[save.active] === 'unassisted'
        ? 'share-solo'
        : save.completed[save.active] === 'assisted'
          ? 'share-help'
          : 'share-legacy';
  const victory = done
    ? `<section class="victory ${celebrate ? 'victory-fresh' : ''}" aria-labelledby="victory-heading">
    <h2 id="victory-heading">${check}${t('levelComplete')}</h2><p class="victory-result">${t(completedMode)}</p>${recordNotice.html}
    ${
      daily
        ? action('menu', t('menu-catalog'), { className: 'primary' })
        : random
          ? action('again', t('randomAgain'), { className: 'primary', off: !!generation })
          : `<nav class="phase-nav" aria-label="${t('campaign')}">${action('back-level', '<span aria-hidden="true">←</span> ' + t('previousLevel'), { off: campaignNeighbor(game.id, Number(value), -1) === undefined })}${action('advance', t('nextLevel') + ' <span aria-hidden="true">→</span>', { off: campaignNeighbor(game.id, Number(value), 1) === undefined, className: 'primary' })}</nav>`
    }
    ${action('share-result', shareIcon + t('share-result'), { className: 'share-victory', attrs: 'aria-haspopup="dialog"' })}
  </section>`
    : '';
  const controls = `<footer class="play-actions">${action('undo', '↶ ' + t('undo'), { off: !s.undo.length && s.selected === null })}${done ? '' : renderHint(s)}${action('restart', restartIcon, { label: t('restart'), className: 'restart-control', attrs: `title="${t('restart')}" aria-haspopup="dialog"` })}</footer>`;
  const paper = canPrintFromBoard(save.active)
    ? action('print-phase', printPhaseLabel(language), { className: 'print-phase-control' })
    : '';
  const keyboard = wideGame.matches
    ? `<p class="keyboard-guide">${t(usesCellCycle(game.id) ? 'keys-help' : 'keys-general')}</p>`
    : '';
  const sidebar = `<div class="play-sidebar">${controls}${victory}${note}${wideGame.matches ? '' : help}${quickRules(game.id, save.lang, t, quickRulesExpanded, level)}${paper}${keyboard}</div>`;
  root.innerHTML =
    mast +
    `<main class="play-layout layout${notice ? ' has-notice' : ''}" style="--adaptive-board:${boardWidth(level)}px">${intro}${wideGame.matches ? `<div class="play-help-slot">${help}</div>` : ''}<div class="field" data-board-contrast="${save.boardContrast}" data-board-symbols="${save.boardSymbols}" role="group" aria-label="${game.title}">${renderBoard(id(), level, { ...s, unassisted: !save.assisted }, t, done)}</div>${sidebar}${!stored ? `<p class="play-save-error" role="status">${t('saveError')}</p>` : ''}</main>`;
  const field = root.querySelector('.field');
  if (save.boardSymbols && field.querySelector('.cell')) {
    field.insertAdjacentHTML(
      'beforeend',
      `<p class="board-symbol-key"><span><i class="key-fixed" aria-hidden="true"></i>${t('settings-symbol-fixed')}</span><span><i class="key-player" aria-hidden="true"></i>${t('settings-symbol-player')}</span></p>`
    );
  }
  root.insertAdjacentHTML('beforeend', options);
  if (openPanel === 'options') showGameOptions();
  for (const [index, cell] of (guided?.cells ?? []).entries()) {
    const mark = root.querySelector('.field [data-action="c' + cell + '"]');
    if (!mark) continue;
    mark.setAttribute(
      'data-board-hint',
      guided.wrong ? 'error' : detail.status === 'next' ? 'next' : 'review'
    );
    if (index === 0) {
      mark.setAttribute('data-board-hint-primary', '');
      mark.setAttribute('aria-describedby', 'active-hint-description');
    }
  }
  for (const vertex of guided?.vertices ?? []) {
    const clue = root.querySelector('.field [data-slant-vertex="' + vertex + '"]');
    clue?.setAttribute('data-vertex-hint', '');
    clue?.setAttribute('aria-describedby', 'active-hint-description');
  }
  // O retângulo é a jogada de Perforate: pinte o perímetro inteiro da
  // peça comprovadamente incompatível, não dois quadrados independentes.
  if (game.id === '22' && guided?.wrong) {
    for (const move of detail.conflictMoves ?? [detail.move]) {
      if (move?.kind !== 'shapes') continue;
      const region = root.querySelector(
        '.field [data-cover-from="' + move.cell + '"][data-cover-to="' + move.value + '"]'
      );
      if (!region) continue;
      region.classList.add('cover-error');
      for (const cell of [move.cell, move.value])
        root
          .querySelector('.field [data-action="c' + cell + '"]')
          ?.classList.add('cover-error-pin');
    }
  }
  if (celebrate) celebrateVictory(root, { reducedMotion: save.reduceMotion });
}
installPerforateDrag(root, {
  current: () => {
    if (menu || id() !== '22') return null;
    const session = gameState();
    return { level, session };
  },
  commit: (from, to) => {
    const s = gameState();
    if (generation) cancelGeneration();
    message = null;
    clearPendingMove();
    openPanel = null;
    const moved = applyMove('22', s, 'perforate-pair', from, to);
    render();
    if (moved) root.querySelector(`[data-action="c${to}"]`)?.setAttribute('data-piece-arrive', '');
  }
});
// A delegação mantém os controles válidos quando uma tela é recriada em render().
// Primeiro resolve navegação e diálogos, depois as jogadas e o histórico.
root.addEventListener('click', (event) => {
  const pressed = event.target.closest('button[data-action]');
  if (!pressed) {
    if (openPanel === 'levels' && !event.target.closest('.play-phase')) {
      openPanel = null;
      render();
    }
    return;
  }
  // O destaque diário reutiliza exatamente o destino do cartão correspondente.
  const a = pressed.dataset.action.replace(/^featured-daily-(\d{2})$/, 'g$1');
  if (a === 'print-phase' && !menu) {
    printPhase(save.active, level, languages.indexOf(save.lang));
    return;
  }
  if (a === 'hint') {
    requestHint(event.detail === 0);
    return;
  }
  if (menu && hub === 'settings' && a === 'backup-export') {
    mergeLatestPersonalBests(storage, save);
    downloadBackup(save, booklets);
    return;
  }
  if (menu && hub === 'settings' && a === 'backup-import') {
    root.querySelector('#backup-file')?.click();
    return;
  }
  if (menu && hub === 'settings' && a.startsWith('preference-theme-')) {
    changeMenuPreference('theme', a.slice('preference-theme-'.length), `[data-action="${a}"]`);
    return;
  }
  if (a === 'theme') {
    save.theme = isDark() ? 'light' : 'dark';
    render();
    if (event.detail === 0) root.querySelector('[data-action="theme"]')?.focus();
    return;
  }
  if (menu && a.startsWith('view-')) {
    switchHub(a.slice(5));
    return;
  }
  if (menu && hub === 'progress' && a === 'progress-reorder') {
    if (progressOrderDialog?.open) return;
    progressOrderDialog = openProgressOrder({
      order: progressOrder,
      defaults: defaultProgressOrder,
      games,
      t,
      onSave: (order) => {
        if (!writeProgressOrder(storage, order)) return false;
        progressOrder = order;
        progressExpanded = true;
        render();
        return true;
      },
      onClose: () => {
        progressOrderDialog = null;
        root.querySelector('[data-action="progress-reorder"]')?.focus({ preventScroll: true });
      }
    });
    return;
  }
  if (menu && hub === 'paper') {
    if (a === 'paper-tab-mine' || a === 'paper-tab-ready' || a === 'paper-explore-ready') {
      // A chamada da estante e as abas levam à mesma página, com foco na aba ativa.
      paperTab = a === 'paper-tab-mine' ? 'mine' : 'ready';
      paperEditing = false;
      render();
      root
        .querySelector(`.paper-tabs [data-action="paper-tab-${paperTab}"]`)
        ?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      return;
    }
    if (a === 'paper-back') {
      paperEditing = false;
      render();
      window.scrollTo(0, 0);
      root.querySelector('[data-action="paper-new"]')?.focus({ preventScroll: true });
      return;
    }
    if (a.startsWith('paper-category-')) {
      const category = a.slice('paper-category-'.length);
      if (category === 'all' || catalogGroups.includes(category)) {
        paperCategory = category;
        render();
        root.querySelector(`[data-action="${a}"]`)?.focus({ preventScroll: true });
      }
      return;
    }
    if (/^paper-layout-[124]$/.test(a)) {
      const book = activeBook(booklets);
      if (book) {
        book.layout = Number(a.slice(-1));
        updatePaper(`[data-action="${a}"]`, root.querySelector('#paper-add-level')?.value);
      }
      return;
    }
    if (a === 'preview-paper') {
      previewPaper();
      return;
    }
    if (a.startsWith('paper-magazine-')) {
      const edition = a.slice('paper-magazine-'.length);
      if (paperIds.includes(edition) || mixedMagazineIds.includes(edition)) {
        previewPaper(edition);
        return;
      }
    }
    if (a === 'paper-new') {
      createBooklet(booklets, save.paperLayout);
      paperEditing = true;
      updatePaper('#paper-name');
      return;
    }
    if (/^paper-open-\d+$/.test(a)) {
      const id = Number(a.slice('paper-open-'.length));
      if (booklets.books.some((book) => book.id === id)) {
        booklets.active = id;
        paperEditing = true;
        updatePaper('#paper-name');
      }
      return;
    }
    if (/^paper-delete-\d+$/.test(a)) {
      confirmDeleteBooklet(Number(a.slice('paper-delete-'.length)));
      return;
    }
    if (a === 'paper-add') {
      const level = root.querySelector('#paper-add-level').value,
        end = root.querySelector('#paper-add-end').value;
      const levels = campaignLevels(paperAddGame),
        first = levels.findIndex((e) => e.number === Number(level)),
        last = end ? levels.findIndex((e) => e.number === Number(end)) : first;
      const status = root.querySelector('#paper-status');
      if (first < 0 || last < first) {
        status.textContent = t('paper-range-invalid');
        return;
      }
      const count = levels
        .slice(first, last + 1)
        .filter((entry) =>
          addPaperPhase(activeBook(booklets), campaignKey(paperAddGame, entry.number))
        ).length;
      if (count) {
        updatePaper('[data-action="paper-add"]', level);
        const done = root.querySelector('#paper-status');
        if (!done.textContent)
          done.textContent =
            t('paper-added') +
            ': ' +
            count +
            (count < last - first + 1 ? ' · ' + t('paper-partial') : '');
      } else status.textContent = t('paper-duplicate');
      return;
    }
    if (/^paper-(up|down)-\d{2}:\d+$/.test(a)) {
      const [, direction, key] = a.match(/^paper-(up|down)-(.+)$/);
      const book = activeBook(booklets);
      const visible = book.keys.filter((key) => paperIds.includes(key.split(':')[0]));
      const index = visible.indexOf(key),
        next = index + (direction === 'up' ? -1 : 1);
      if (index >= 0 && next >= 0 && next < visible.length) {
        const from = book.keys.indexOf(key),
          to = book.keys.indexOf(visible[next]);
        [book.keys[from], book.keys[to]] = [book.keys[to], book.keys[from]];
        updatePaper(`[data-action="${a}"]`);
      }
      return;
    }
    if (a.startsWith('paper-remove-')) {
      const key = a.slice('paper-remove-'.length);
      const book = activeBook(booklets);
      book.keys = book.keys.filter((item) => item !== key);
      updatePaper('[data-action="paper-add"]');
      return;
    }
  }
  if (menu && (hub === 'menu' || hub === 'progress') && /^catalog-levels-\d{2}$/.test(a)) {
    const game = gameFor(a.slice(-2));
    if (game) openCampaign(game, a);
    return;
  }
  if (menu && hub === 'menu' && /^daily-calendar-\d{2}$/.test(a)) {
    if (dailyCalendar?.dialog.open) return;
    const game = gameFor(a.slice(-2));
    if (game) {
      const calendar = openDailyCalendar({
        game,
        lang: save.lang,
        completed: save.completed,
        sessions: save.sessions,
        opener: () => root.querySelector(`[data-action="${a}"]`),
        onChoose: (round) => {
          go(round.key);
          renderScreen(true);
        }
      });
      dailyCalendar = calendar;
      calendar.dialog.addEventListener(
        'close',
        () => {
          if (dailyCalendar === calendar) dailyCalendar = null;
          if (menu) refreshDailyMenu();
        },
        { once: true }
      );
    }
    return;
  }
  if (a === 'menu' || (menu && hub === 'menu' && /^g\d{2}$/.test(a))) {
    cancelGeneration();
    clearPendingMove();
    if (a === 'menu') {
      history.pushState(null, '', location.pathname + location.search);
      routeFromLocation();
    } else {
      const game = gameFor(a.slice(1));
      if (!game) return;
      const today = dailyPuzzle(new Date(), game.id);
      if (today) go(today.key);
      else {
        openCampaign(game, a);
        return;
      }
    }
    renderScreen(event.detail === 0);
    return;
  }
  if (a === 'levels') {
    openCampaign(gameFor(id()), a);
    return;
  }
  if (a === 'options') {
    openPanel = openPanel === a ? null : a;
    render();
    if (openPanel !== 'options')
      root.querySelector(`[data-action="${a}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (a === 'daily-game') {
    const today = dailyPuzzle(new Date(), id());
    if (today && save.active !== today.key) {
      cancelGeneration();
      go(today.key);
      renderScreen(event.detail === 0);
    }
    return;
  }
  if (a === 'restart') {
    askRestart();
    return;
  }
  if (a === 'try-first' && !menu) {
    const first = campaignLevels(id())[0];
    if (first) {
      cancelGeneration();
      save.lastCampaign[id()] = first.number;
      go(campaignKey(id(), first.number));
      renderScreen(true);
    }
    return;
  }
  if (a.startsWith('random-band-') && !menu) {
    const choice = a.slice('random-band-'.length);
    if (difficulties.includes(choice)) {
      randomDifficulty = choice;
      openPanel = null;
      newRandom(choice, event.detail === 0);
      render();
    }
    return;
  }
  if (a === 'share-result' && !menu) {
    const s = gameState();
    if (!won(id(), level, s)) return;
    const round = dailyFromKey(save.active);
    const [, value, seed] = save.active.split(':');
    const phase = round
      ? `${round.date} · ${t(round.difficulty ?? 'menu-daily')}`
      : seed !== undefined
        ? t(value)
        : `${t('level')} ${campaignPosition(id(), Number(value))} · ${t(campaignEntry(id(), Number(value))?.difficulty)}`;
    const mode =
      s.assistanceUsed === true
        ? 'share-help'
        : save.completed[save.active] === 'unassisted'
          ? 'share-solo'
          : save.completed[save.active] === 'assisted'
            ? 'share-help'
            : 'share-legacy';
    openShareResult({
      game: gameFor(id()),
      phase,
      mode: t(mode),
      link: location.origin + location.pathname,
      t,
      opener: pressed
    });
    return;
  }
  const panelBeforeAction = openPanel;
  openPanel = null;
  const s = gameState(),
    game = id();
  if (generation && !['theme', 'generate', 'again'].includes(a)) {
    cancelGeneration();
    if (a === 'tutorial') render();
  }
  if (a === 'tutorial') {
    clearPendingMove();
    if (panelBeforeAction !== null) render();
    const { level: example, steps } = tutorials[game];
    const frames = makeTutorialFrames(game, example, steps);
    const captions = [
      t('tutorial-start'),
      ...steps.map(({ moves }, i) => {
        const motion =
          moves[0][0] === 'align'
            ? 'align'
            : moves.some(([kind]) => kind === 'shape')
              ? 'place'
              : ['06', '13', '20', '22', '24'].includes(game)
                ? 'link'
                : ['05', '11', '18', '23'].includes(game)
                  ? 'move'
                  : ({ '12': 'pulse', '14': 'turn', '26': 'track' }[game] ?? 'mark');
        return t('tutorial-' + motion) + (frames[i + 1].complete ? ' ' + t('tutorial-done') : '');
      })
    ];
    const silkEasy = game === '32' && level.tiles?.length === 2,
      suffix = silkEasy ? '-easy' : '';
    openTutorial({
      id: game,
      title: gameFor(game).title,
      level: example,
      frames,
      captions,
      silkEasy,
      content: {
        goal: t('rule-' + game + suffix),
        gesture: t('guide-' + game + suffix),
        detail: tutorialDetail[game][languages.indexOf(save.lang)],
        strategy: technique[game][languages.indexOf(save.lang)]
      },
      t,
      opener: root.querySelector('[data-action="tutorial"]')
    });
    return;
  }
  message = null;
  if (!/^(?:c\d+|rotate-[0-3])$/.test(a)) clearPendingMove();
  const changesLevel = /^l\d+$/.test(a) || a === 'advance' || a === 'back-level';
  const changesScreen = changesLevel || a === 'campaign';
  let moved = false;
  if (a === 'assist') save.assisted = !save.assisted;
  else if (changesLevel) {
    const n = /^l/.test(a)
      ? Number(a.slice(1))
      : campaignNeighbor(game, Number(save.active.split(':')[1]), a === 'advance' ? 1 : -1);
    if (!campaignEntry(game, n)) return;
    save.lastCampaign[game] = n;
    go(campaignKey(game, n));
  } else if (a === 'random') {
    randomOpen = !randomOpen;
    openPanel = null;
  } else if (a === 'campaign') goGame(game);
  else if (a === 'generate' || a === 'again')
    newRandom(a === 'generate' ? randomDifficulty : save.active.split(':')[1], event.detail === 0);
  else if (a === 'undo') undo(s);
  else if (game === '14' && /^rotate-[0-3]$/.test(a))
    moved = applyMove(game, s, 'cell', Number(a.at(-1)));
  else if (game === '16' && /^fold-(full|left|right)$/.test(a)) s.zoom = a.slice(5);
  else if (/^c\d+$/.test(a)) {
    moved = applyMove(game, s, usesCellCycle(game) ? 'cycle' : 'cell', Number(a.slice(1)));
  }
  if (changesScreen) renderScreen();
  else render();
  // Só o controle da jogada efetivamente aplicada recebe o efeito, nunca o tabuleiro inteiro.
  if (moved) root.querySelector(`[data-action="${a}"]`)?.setAttribute('data-piece-arrive', '');
  if (event.detail === 0) {
    const destination = /^l\d+$/.test(a)
      ? root.querySelector('[data-action="levels"]')
      : changesScreen
        ? root.querySelector('h1')
        : a === 'random'
          ? root.querySelector(randomOpen ? '#difficulty' : '[data-action="options"]')
          : panelBeforeAction === 'options'
            ? root.querySelector('[data-action="options"]')
            : focusAfterAction(root, { action: a, menu });
    (destination ?? root.querySelector('h1'))?.focus({
      preventScroll: changesScreen || a === 'hint'
    });
  }
});
root.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && (openPanel || randomOpen) && event.target.closest('.intro')) {
    const control = openPanel ?? 'options';
    openPanel = null;
    randomOpen = false;
    render();
    root.querySelector(`[data-action="${control}"]`)?.focus();
    return;
  }
  if (
    !menu &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    !event.repeat &&
    !document.querySelector('dialog[open]') &&
    !event.target.closest('input,select,textarea,[contenteditable]')
  ) {
    const cell = event.target.closest('.field button[data-action]'),
      key = event.key.toLowerCase(),
      command = { u: 'undo', h: 'hint', r: 'restart' }[key];
    if (command) {
      const button = root.querySelector(`[data-action="${command}"]:not(:disabled)`);
      if (button) {
        event.preventDefault();
        button.click();
        return;
      }
    }
    const mark = directKey(id(), key);
    if (mark !== undefined && cell && /^c\d+$/.test(cell.dataset.action) && !cell.disabled) {
      event.preventDefault();
      message = null;
      clearPendingMove();
      const a = cell.dataset.action,
        moved = applyMove(id(), gameState(), 'direct', Number(a.slice(1)), mark);
      render();
      const next = root.querySelector(`[data-action="${a}"]`);
      if (moved) next?.setAttribute('data-piece-arrive', '');
      (next?.disabled ? root.querySelector('.victory button:not(:disabled)') : next)?.focus({
        preventScroll: true
      });
      return;
    }
  }
  boardKeydown(event, root);
});
wideGame.addEventListener('change', () => {
  if (!menu) render();
});
root.addEventListener('focusin', (event) => {
  const action = event.target.dataset.action;
  if (
    rejectedCycle &&
    /^c\d+$/.test(action ?? '') &&
    Number(action.slice(1)) !== rejectedCycle.cell
  )
    rejectedCycle = null;
});
function updatePaper(focus, lastLevel) {
  const stored = writeBooklets(storage, booklets);
  render();
  if (lastLevel && root.querySelector('#paper-add-level'))
    root.querySelector('#paper-add-level').value = lastLevel;
  root.querySelector(focus)?.focus({ preventScroll: true });
  if (!stored) {
    const status = root.querySelector('#paper-status');
    if (status) status.textContent = t('paper-unsaved');
  }
}

root.addEventListener('input', ({ target }) => {
  if (!menu || hub !== 'paper' || target.id !== 'paper-name') return;
  const book = activeBook(booklets);
  book.name = paperName(target.value);
  const row = root.querySelector(`[data-book-id="${book.id}"]`);
  const name = book.name || t('paper-booklet') + ' ' + book.id;
  row.querySelector('.paper-library-name').textContent = name;
  row.querySelector('.paper-mini-cover > strong').textContent = name;
  row
    .querySelector('.paper-library-delete')
    .setAttribute('aria-label', t('paper-delete') + ' · ' + name);
  if (!writeBooklets(storage, booklets))
    root.querySelector('#paper-status').textContent = t('paper-unsaved');
});

async function importPlayerBackup(file) {
  let backup;
  const status = () => root.querySelector('#backup-status');
  const explain = (key) => {
    const el = status();
    if (el) el.textContent = t(key);
  };
  try {
    if (!file || file.size > 5_000_000) throw Error('invalid backup');
    backup = parseBackup(await file.text());
  } catch {
    explain('settings-backup-invalid');
    return;
  }
  if (!menu || hub !== 'settings') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'restart-dialog backup-dialog';
  dialog.innerHTML = `<form method="dialog"><h2>${t('settings-import')}</h2><p>${t('settings-backup-confirm')}</p><footer><button value="cancel">${t('paper-cancel')}</button><button class="primary" value="import">${t('settings-import')}</button></footer></form>`;
  document.body.append(dialog);
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      if (dialog.returnValue !== 'import') return;
      mergeLatestPersonalBests(storage, save);
      const oldCompleted = save.completed,
        oldRecords = save.personalBests,
        oldDays = save.activityDays,
        oldBooks = { active: booklets.active, books: booklets.books },
        oldPreferences = readPlayPreferences(save);
      const merged = mergeBackup(save, booklets, backup);
      save.completed = merged.completed;
      save.personalBests = merged.personalBests;
      save.activityDays = merged.activityDays;
      Object.assign(booklets, merged.booklets);
      Object.assign(save, merged.playPreferences);
      if (!writeBooklets(storage, booklets) || !writeSave(storage, save)) {
        save.completed = oldCompleted;
        save.personalBests = oldRecords;
        save.activityDays = oldDays;
        Object.assign(booklets, oldBooks);
        Object.assign(save, oldPreferences);
        writeSave(storage, save);
        writeBooklets(storage, booklets);
        explain('settings-backup-save-error');
        return;
      }
      render();
      explain('settings-backup-ok');
    },
    { once: true }
  );
  dialog.showModal();
}
root.addEventListener(
  'toggle',
  (e) => {
    if (!menu && e.target.id === 'quick-rules-card') quickRulesExpanded = e.target.open;
    if (menu && hub === 'progress' && e.target.id === 'personal-best-details')
      recordExpanded = e.target.open;
    if (menu && hub === 'progress' && e.target.id === 'game-progress-details')
      progressExpanded = e.target.open;
  },
  true
);
root.addEventListener('change', (e) => {
  if (menu && hub === 'progress' && ['record-game', 'record-mode'].includes(e.target.id)) {
    const { id, value } = e.target;
    recordExpanded = true;
    if (id === 'record-game' && (value === 'all' || gameFor(value))) recordGame = value;
    else if (id === 'record-mode' && ['all', 'solo', 'help'].includes(value)) recordMode = value;
    render();
    root.querySelector('#' + id)?.focus({ preventScroll: true });
    return;
  }
  if (menu && hub === 'progress' && e.target.id === 'progress-tier') {
    progressTier = e.target.value;
    progressExpanded = true;
    render();
    root.querySelector('#progress-tier')?.focus({ preventScroll: true });
    return;
  }
  if (menu && hub === 'paper' && e.target.id.startsWith('paper-')) {
    const { id, value } = e.target;
    const book = activeBook(booklets);
    if (id === 'paper-add-game' && paperIds.includes(value)) {
      paperAddGame = value;
      render();
      root.querySelector('#paper-add-game')?.focus({ preventScroll: true });
      return;
    }
    if (id === 'paper-filter' && (!value || paperIds.includes(value))) book.filter = value;
    else return;
    updatePaper('#' + id, root.querySelector('#paper-add-level')?.value);
    return;
  }
  if (menu && hub === 'settings' && e.target.id === 'menu-language')
    changeMenuPreference('lang', e.target.value, '#menu-language');
  if (menu && hub === 'settings' && e.target.id === 'backup-file') {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) void importPlayerBackup(file);
    return;
  }
  if (
    menu &&
    hub === 'settings' &&
    [
      'menu-compact',
      'menu-sound',
      'menu-vibration',
      'menu-reduceMotion',
      'menu-timer',
      'menu-confirmHint',
      'menu-boardContrast',
      'menu-boardSymbols'
    ].includes(e.target.id)
  )
    changeMenuPreference(e.target.id.slice(5), e.target.checked, '#' + e.target.id);
  if (
    menu &&
    hub === 'settings' &&
    e.target.id === 'menu-quickRulesOpen' &&
    ['true', 'false'].includes(e.target.value)
  )
    changeMenuPreference('quickRulesOpen', e.target.value === 'true', '#menu-quickRulesOpen');
  if (menu && hub === 'settings' && e.target.id === 'menu-paperLayout')
    changeMenuPreference('paperLayout', Number(e.target.value), '#menu-paperLayout');
  if (e.target.id === 'language' && languages.includes(e.target.value)) {
    save.lang = e.target.value;
    if (randomOpen) openPanel = null;
    clearPendingMove();
    render();
    root
      .querySelector(randomOpen && !wideGame.matches ? '#difficulty' : '#language')
      ?.focus({ preventScroll: true });
  }
  if (e.target.id === 'difficulty' && difficulties.includes(e.target.value)) {
    randomDifficulty = e.target.value;
    clearPendingMove();
    if (generation) {
      cancelGeneration();
      render();
      root.querySelector('#difficulty')?.focus();
    }
  }
});
// O histórico do navegador também deve abrir o destino no topo.
history.scrollRestoration = 'manual';
window.addEventListener('popstate', () => {
  const wasMenu = menu,
    previousHub = hub;
  const outgoing = wasMenu && !dailyCalendar?.dialog.open ? motion.capture() : null;
  restartDialog?.close('cancel');
  hintDialog?.close('cancel');
  cancelGeneration();
  routeFromLocation();
  renderScreen(true);
  if (wasMenu && menu && hub !== previousHub) motion.play(outgoing, previousHub, hub);
});
function refreshDailyMenu() {
  if (dailyCalendar?.dialog.open) {
    dailyCalendar.refresh();
    return;
  }
  if (!menu || ((hub === 'menu' || hub === 'progress') && catalogDate !== dailyStamp())) {
    const focused = document.activeElement?.dataset.action;
    render();
    if (focused)
      root.querySelector(`[data-action="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clock.pause();
    persistTimer();
  } else {
    if (save.timer && !menu && !won(id(), level, gameState())) clock.resume();
    refreshDailyMenu();
  }
});
function scheduleDailyRefresh() {
  const now = new Date();
  setTimeout(
    () => {
      refreshDailyMenu();
      scheduleDailyRefresh();
    },
    nextDailyRollover(now) - +now + 100
  );
}
routeFromLocation(performance.getEntriesByType('navigation')[0]?.type !== 'reload');
renderScreen();
if (menu && hub === 'menu') showOpening(root);
scheduleDailyRefresh();
