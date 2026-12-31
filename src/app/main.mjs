import { createCampaignDialog } from './campaign-dialog.mjs';
import { createHintController } from './hint-controller.mjs';
import { createRandomController } from './random-controller.mjs';
import { action, restartIcon } from './ui-controls.mjs';
import { createPaperController } from './paper-controller.mjs';
import { renderPlayView } from './play-view.mjs';
import { renderHubView } from './hub-view.mjs';
import { mergeActivityDays } from './activity-streak.mjs';
import { createStreakFlame } from './streak-flame.mjs';
import { readProgressOrder, writeProgressOrder, openProgressOrder } from './progress-order.mjs';
import { hubExtraCopy } from './hub-extras.mjs';
import { writeBooklets } from './paper-booklets.mjs';
import {
  campaignLevels,
  campaignEntry,
  campaignPosition,
  campaignNeighbor
} from './campaign-order.mjs';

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

import { copy } from './strings.mjs';
import { playMove } from './assist.mjs';
import { usesCellCycle } from './cell-cycles.mjs';
import { playPolishCopy, directKey, openShareResult } from './play-polish.mjs';
import { attemptClock, timerText, resetAttempt } from './attempt-clock.mjs';
import { recordTimedCompletion } from './personal-bests.mjs';

import { assistCopy } from './assist-copy.mjs';
import { technique, tutorialCopy } from './tutorial-copy.mjs';
import { tutorials } from './tutorial-data.mjs';
import { tutorialDetail } from './tutorial-detail.mjs';
import { makeTutorialFrames } from './tutorial-frames.mjs';
import { openTutorial } from './tutorial-dialog.mjs';

import {
  preferenceCopy,
  parseBackup,
  mergeBackup,
  downloadBackup,
  moveFeedback
} from './settings-data.mjs';

import { printPhase } from './print-phase.mjs';

import { installPlayViewport } from './mobile-viewport.mjs';
import { installPerforateDrag } from './perforate-drag.mjs';
import { boardKeydown, focusAfterAction } from './keyboard.mjs';
import {
  catalogGroups,
  catalogNumbers,
  entranceCopy,
  gameFromHash,
  showOpening,
  themeIcon,
  wordmark
} from './entrance.mjs';
import { enableButtonMotion } from './button-motion.mjs';
import { archiveRound, archiveStartFor, openDailyCalendar } from './daily-calendar.mjs';
import { dailyFromKey, dailyPuzzle, dailyStamp, nextDailyRollover } from './daily-menu.mjs';
import { hubNavigation } from './hub-tabs.mjs';
import { hubPages, hubHashes, hubMotion } from './hub-navigation.mjs';

enableButtonMotion();

const storage = {
  getItem: (k) => window.localStorage.getItem(k),
  setItem: (k, v) => window.localStorage.setItem(k, v)
};
const save = readSave(storage);
const streakFlame = createStreakFlame(storage);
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
let viewingHub = true,
  randomOpen = false,
  randomDifficulty = difficulties[0],
  message = null;
const wideGame = matchMedia('(min-width: 920px)');
const syncPlayViewport = installPlayViewport(window, document, () => !viewingHub);

let hub = 'menu';
const motion = hubMotion(
  root,
  () => (viewingHub && !dailyCalendar?.dialog.open && !campaignSelection.open ? hub : null),
  switchHub
);
let loadedKey,
  level,
  rejectedCycle,
  victoryFrame,
  openPanel,
  restartDialog,
  catalogDate,
  dailyCalendar;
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
  if (!viewingHub) {
    startFresh(save.active);
    routeFromLocation();
    renderScreen(true);
  }
});
function clearPendingMove() {
  rejectedCycle = null;
}
const currentGameId = () => save.active.split(':')[0];
function gameState() {
  if (loadedKey !== save.active) {
    try {
      level = getLevel(save.active);
    } catch {
      save.active = campaignKey(currentGameId(), save.lastCampaign[currentGameId()]);
      level = getLevel(save.active);
    }
    loadedKey = save.active;
  }
  const session = (save.sessions[loadedKey] ??= newAttempt(loadedKey));
  // Salvos antigos podem ter a paleta de Inflow em modo de ligação ou apagamento.
  if (currentGameId() === '06') session.tool = 'place';
  if (currentGameId() === '06' || usesCellCycle(currentGameId())) session.selected = null;
  // A partida mostra os giros originais; palpites e notas salvos usam coordenadas canônicas.
  if (currentGameId() === '10') session.aligned = false;
  return session;
}

// A tela nova começa no topo; redesenhar uma jogada não muda a rolagem.
function renderScreen(focusHeading = false) {
  motion.clear();
  render();
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  if (focusHeading) root.querySelector('h1')?.focus({ preventScroll: true });
}
const go = (k) => {
  if (dailyCalendar?.dialog.open) dailyCalendar.dialog.close();
  campaignSelection.close();
  restartDialog?.close('cancel');
  hintController.close();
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
  if (location.hash !== hash) history[viewingHub ? 'pushState' : 'replaceState'](null, '', hash);
  viewingHub = false;
};
function switchHub(next, swipe = false) {
  if (
    !viewingHub ||
    hub === next ||
    !hubPages.includes(next) ||
    dailyCalendar?.dialog.open ||
    campaignSelection.open ||
    paperController.dialogOpen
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
  hintController.close();
  if (fresh) quickRulesExpanded = save.quickRulesOpen;
  const previousKey = save.active;
  if (fresh && !viewingHub) resetAttempt(save, previousKey);
  if (dailyCalendar?.dialog.open) dailyCalendar.dialog.close();
  campaignSelection.close();
  paperController.closeDialog();
  hub = hubPages.find((page) => hubHashes[page] === location.hash) || 'menu';
  if (hub === 'paper') paperController.closeEditor();
  const [base, stamp, ...rest] = location.hash.split('/');
  const selected = rest.length === 0 ? gameFor(gameFromHash(base))?.id : null;
  const archived =
    selected && stamp
      ? archiveRound(selected, stamp, { earliest: archiveStartFor(selected, save) })
      : null;
  // Endereços de jogos e páginas descontinuados voltam ao catálogo.
  if (!selected && hub === 'menu' && location.hash)
    history.replaceState(null, '', location.pathname + location.search);
  viewingHub = !selected;
  clearPendingMove();
  message = null;
  randomOpen = false;
  openPanel = null;
  if (archived) save.active = archived.key;
  else if (selected && (selected !== currentGameId() || dailyFromKey(save.active)))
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
      if (viewingHub || save.active !== key) return;
      if (dialog.returnValue === 'restart') {
        randomGeneration.cancel();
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
const randomGeneration = createRandomController({
  root,
  save,
  currentGame: currentGameId,
  acceptLevel(key, nextLevel, keyboard) {
    go(key);
    level = nextLevel;
    loadedKey = key;
    renderScreen(keyboard);
  },
  setMessage(notice) {
    message = notice;
  },
  render
});
function applyMove(game, session, kind, value, mark) {
  const key = [save.active, kind, value, session.tool].join('/');
  const priorCycle = rejectedCycle?.key === key ? rejectedCycle.value : undefined;
  const before = session.board;
  const { reason, cycle } = playMove(game, level, session, kind, value, {
    assisted: save.assisted,
    priorCycle,
    mark
  });
  // Uma jogada bloqueada também deu informação; desligar o modo não apaga esse auxílio.
  if (save.assisted && (session.board !== before || reason)) session.assistanceUsed = true;
  rejectedCycle = cycle === undefined ? null : { key, value: cycle, cell: value };
  if (reason) message = ['review', reason];
  if (session.board !== before) moveFeedback(save);
  return session.board !== before;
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
const hintController = createHintController({
  root,
  save,
  t,
  wideGame,
  currentSession: gameState,
  currentGame: currentGameId,
  currentLevel: () => level,
  isMenu: () => viewingHub,
  prepareHint: () => {
    openPanel = null;
    if (randomGeneration.pending) randomGeneration.cancel();
  },
  clearPendingMove,
  setMessage: (notice) => {
    message = notice;
  },
  render
});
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
const campaignSelection = createCampaignDialog({
  root,
  save,
  t,
  isMenu: () => viewingHub,
  go,
  renderScreen
});
// Os IDs dos tabuleiros seguem a campanha; editar o caderno não altera partidas.
const paperController = createPaperController({
  storage,
  save,
  root,
  t,
  render,
  isPaperActive: () => viewingHub && hub === 'paper'
});
const booklets = paperController.booklets;
let progressTier = 'all',
  recordGame = 'all',
  recordMode = 'all',
  recordExpanded = false,
  progressExpanded = false;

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
  const mast = `<header class="${viewingHub ? 'menu-mast' : 'play-mast'}">${mastBrand}${viewingHub || wideGame.matches ? settings : ''}</header>`;

  if (viewingHub) {
    renderHubScreen(mast, language);
    return;
  }
  renderActiveGame(mast, language);
}
// Renderização das páginas gerais, sem depender do tabuleiro ativo.
function renderHubScreen(mast, language) {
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
  const view = renderHubView({
    hub,
    t,
    save,
    language,
    languageOptions,
    date,
    groups,
    numbers,
    progress: {
      progressOrder,
      progressTier,
      progressExpanded,
      recordGame,
      recordMode,
      recordExpanded
    },
    paperController
  });
  root.innerHTML =
    mast +
    hubNavigation(action, t, hub) +
    view +
    (!stored ? `<p role="status">${t('saveError')}</p>` : '');
  if (hub === 'progress' && streakFlame.consume(save.activityDays, date)) {
    root
      .querySelector('.progress-streak-hero > .streak-flame')
      ?.setAttribute('data-streak-celebration', 'true');
  }
}
// Renderização da partida: relógio, vitória, persistência e apresentação.
function renderActiveGame(mast, language) {
  const session = gameState(),
    game = gameFor(currentGameId()),
    done = won(currentGameId(), level, session);
  root.dataset.playCategory = game.group;
  if (clockKey !== save.active) {
    clock.reset(session.elapsedMs ?? 0);
    clockKey = save.active;
  }
  if (!save.timer) session.timedAttempt = false;
  if (!save.timer || done || document.hidden) clock.pause();
  else clock.resume();
  if (save.timer) session.elapsedMs = clock.value();
  const [, value, seed] = save.active.split(':');
  const round = dailyFromKey(save.active);
  const daily = Boolean(round);
  const today = dailyPuzzle(new Date(), game.id);
  const random = seed !== undefined && !daily;
  // Comemore a transição real, não uma recarga ou a leitura de uma fase já concluída.
  const celebrate = done && victoryFrame?.key === save.active && !victoryFrame.done;
  victoryFrame = { key: save.active, done };
  // A data é compartilhada entre o crédito real e a animação, inclusive na virada do dia.
  const victoryDate = celebrate ? new Date() : null;
  const previousDays = celebrate
    ? mergeActivityDays(save.activityDays, readSave(storage).activityDays)
    : null;
  if (celebrate) {
    recordCompletion(save, save.active, session.assistanceUsed === true, victoryDate);
    mergeLatestPersonalBests(storage, save);
    const result = recordTimedCompletion(
      save.personalBests,
      {
        key: save.active,
        ms: clock.value(),
        mode: session.assistanceUsed === true ? 'help' : 'solo',
        timed: save.timer && session.timedAttempt === true && !session.personalBestRecorded,
        level,
        revision: session.campaignRevision ?? campaignRevision(save.active)
      },
      validSavedKey
    );
    // Desfazer após vencer e concluir de novo não equivale a uma nova tentativa.
    session.personalBestRecorded = true;
    save.personalBests = result.records;
    victoryRecord = result.notice;
  } else if (done && !save.completed[save.active]) save.completed[save.active] = true;
  const stored = writeSave(storage, save);
  if (celebrate) streakFlame.queue(previousDays, save.activityDays, victoryDate);
  renderPlayView({
    elements: { root, liveStatus },
    attempt: { save, session, game, level, done, clock, victoryRecord, celebrate, stored },
    phase: { value, round, daily, today, random },
    view: {
      randomOpen,
      randomDifficulty,
      generation: randomGeneration.pending,
      openPanel,
      message,
      wideGame,
      quickRulesExpanded,
      language,
      mast
    },
    controls: { t, id: currentGameId, renderHint: hintController.render, showGameOptions }
  });
}

installPerforateDrag(root, {
  current: () => {
    if (viewingHub || currentGameId() !== '22') return null;
    const session = gameState();
    return { level, session };
  },
  commit: (from, to) => {
    const s = gameState();
    if (randomGeneration.pending) randomGeneration.cancel();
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
// Ações globais, impressão, dica, exportação e preferências.
function handleCommonClick(actionId, event) {
  if (actionId === 'print-phase' && !viewingHub) {
    printPhase(save.active, level, languages.indexOf(save.lang));
    return true;
  }
  if (actionId === 'hint') {
    hintController.request(event.detail === 0);
    return true;
  }
  if (viewingHub && hub === 'settings' && actionId === 'backup-export') {
    mergeLatestPersonalBests(storage, save);
    downloadBackup(save, booklets);
    return true;
  }
  if (viewingHub && hub === 'settings' && actionId === 'backup-import') {
    root.querySelector('#backup-file')?.click();
    return true;
  }
  if (viewingHub && hub === 'settings' && actionId.startsWith('preference-theme-')) {
    changeMenuPreference(
      'theme',
      actionId.slice('preference-theme-'.length),
      `[data-action="${actionId}"]`
    );
    return true;
  }
  if (actionId === 'theme') {
    save.theme = isDark() ? 'light' : 'dark';
    render();
    if (event.detail === 0) root.querySelector('[data-action="theme"]')?.focus();
    return true;
  }
  return false;
}

// Navegação, progresso, papel, campanha e calendário.
function handleHubClick(actionId, event) {
  if (viewingHub && actionId.startsWith('view-')) {
    switchHub(actionId.slice(5));
    return true;
  }
  if (viewingHub && hub === 'progress' && actionId === 'progress-reorder') {
    if (progressOrderDialog?.open) return true;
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
    return true;
  }
  if (viewingHub && hub === 'paper' && paperController.handleClick(actionId)) return true;
  if (
    viewingHub &&
    (hub === 'menu' || hub === 'progress') &&
    /^catalog-levels-\d{2}$/.test(actionId)
  ) {
    const game = gameFor(actionId.slice(-2));
    if (game) campaignSelection.show(game, actionId);
    return true;
  }
  if (viewingHub && hub === 'menu' && /^daily-calendar-\d{2}$/.test(actionId)) {
    if (dailyCalendar?.dialog.open) return true;
    const game = gameFor(actionId.slice(-2));
    if (game) {
      const calendar = openDailyCalendar({
        game,
        lang: save.lang,
        completed: save.completed,
        sessions: save.sessions,
        opener: () => root.querySelector(`[data-action="${actionId}"]`),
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
          if (viewingHub) refreshDailyMenu();
        },
        { once: true }
      );
    }
    return true;
  }
  if (actionId === 'menu' || (viewingHub && hub === 'menu' && /^g\d{2}$/.test(actionId))) {
    randomGeneration.cancel();
    clearPendingMove();
    if (actionId === 'menu') {
      history.pushState(null, '', location.pathname + location.search);
      routeFromLocation();
    } else {
      const game = gameFor(actionId.slice(1));
      if (!game) return true;
      const today = dailyPuzzle(new Date(), game.id);
      if (today) go(today.key);
      else {
        campaignSelection.show(game, actionId);
        return true;
      }
    }
    renderScreen(event.detail === 0);
    return true;
  }
  return false;
}

// Controles da partida que não modificam diretamente o tabuleiro.
function handleGameControlsClick(actionId, event, pressed) {
  if (actionId === 'levels') {
    campaignSelection.show(gameFor(currentGameId()), actionId);
    return true;
  }
  if (actionId === 'options') {
    openPanel = openPanel === actionId ? null : actionId;
    render();
    if (openPanel !== 'options')
      root.querySelector(`[data-action="${actionId}"]`)?.focus({ preventScroll: true });
    return true;
  }
  if (actionId === 'daily-game') {
    const today = dailyPuzzle(new Date(), currentGameId());
    if (today && save.active !== today.key) {
      randomGeneration.cancel();
      go(today.key);
      renderScreen(event.detail === 0);
    }
    return true;
  }
  if (actionId === 'restart') {
    askRestart();
    return true;
  }
  if (actionId === 'try-first' && !viewingHub) {
    const first = campaignLevels(currentGameId())[0];
    if (first) {
      randomGeneration.cancel();
      save.lastCampaign[currentGameId()] = first.number;
      go(campaignKey(currentGameId(), first.number));
      renderScreen(true);
    }
    return true;
  }
  if (actionId.startsWith('random-band-') && !viewingHub) {
    const choice = actionId.slice('random-band-'.length);
    if (difficulties.includes(choice)) {
      randomDifficulty = choice;
      openPanel = null;
      randomGeneration.generate(choice, event.detail === 0);
      render();
    }
    return true;
  }
  if (actionId === 'share-result' && !viewingHub) {
    const s = gameState();
    if (!won(currentGameId(), level, s)) return true;
    const round = dailyFromKey(save.active);
    const [, value, seed] = save.active.split(':');
    const phase = round
      ? `${round.date} · ${t(round.difficulty ?? 'menu-daily')}`
      : seed !== undefined
        ? t(value)
        : `${t('level')} ${campaignPosition(currentGameId(), Number(value))} · ${t(campaignEntry(currentGameId(), Number(value))?.difficulty)}`;
    const mode =
      s.assistanceUsed === true
        ? 'share-help'
        : save.completed[save.active] === 'unassisted'
          ? 'share-solo'
          : save.completed[save.active] === 'assisted'
            ? 'share-help'
            : 'share-legacy';
    openShareResult({
      game: gameFor(currentGameId()),
      phase,
      mode: t(mode),
      link: location.origin + location.pathname,
      t,
      opener: pressed
    });
    return true;
  }
  return false;
}

// Após os controles anteriores, aplica a jogada e restaura o foco.
function handleBoardClick(actionId, event) {
  const panelBeforeAction = openPanel;
  openPanel = null;
  const s = gameState(),
    game = currentGameId();
  if (randomGeneration.pending && !['theme', 'generate', 'again'].includes(actionId)) {
    randomGeneration.cancel();
    if (actionId === 'tutorial') render();
  }
  if (actionId === 'tutorial') {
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
  if (!/^(?:c\d+|rotate-[0-3])$/.test(actionId)) clearPendingMove();
  const changesLevel =
    /^l\d+$/.test(actionId) || actionId === 'advance' || actionId === 'back-level';
  const changesScreen = changesLevel || actionId === 'campaign';
  let moved = false;
  if (actionId === 'assist') save.assisted = !save.assisted;
  else if (changesLevel) {
    const n = /^l/.test(actionId)
      ? Number(actionId.slice(1))
      : campaignNeighbor(game, Number(save.active.split(':')[1]), actionId === 'advance' ? 1 : -1);
    if (!campaignEntry(game, n)) return;
    save.lastCampaign[game] = n;
    go(campaignKey(game, n));
  } else if (actionId === 'random') {
    randomOpen = !randomOpen;
    openPanel = null;
  } else if (actionId === 'campaign') goGame(game);
  else if (actionId === 'generate' || actionId === 'again')
    randomGeneration.generate(
      actionId === 'generate' ? randomDifficulty : save.active.split(':')[1],
      event.detail === 0
    );
  else if (actionId === 'undo') undo(s);
  else if (game === '14' && /^rotate-[0-3]$/.test(actionId))
    moved = applyMove(game, s, 'cell', Number(actionId.at(-1)));
  else if (game === '16' && /^fold-(full|left|right)$/.test(actionId)) s.zoom = actionId.slice(5);
  else if (/^c\d+$/.test(actionId)) {
    moved = applyMove(game, s, usesCellCycle(game) ? 'cycle' : 'cell', Number(actionId.slice(1)));
  }
  if (changesScreen) renderScreen();
  else render();
  // Só o controle da jogada efetivamente aplicada recebe o efeito, nunca o tabuleiro inteiro.
  if (moved)
    root.querySelector(`[data-action="${actionId}"]`)?.setAttribute('data-piece-arrive', '');
  if (event.detail === 0) {
    const destination = /^l\d+$/.test(actionId)
      ? root.querySelector('[data-action="levels"]')
      : changesScreen
        ? root.querySelector('h1')
        : actionId === 'random'
          ? root.querySelector(randomOpen ? '#difficulty' : '[data-action="options"]')
          : panelBeforeAction === 'options'
            ? root.querySelector('[data-action="options"]')
            : focusAfterAction(root, { action: actionId, menu: viewingHub });
    (destination ?? root.querySelector('h1'))?.focus({
      preventScroll: changesScreen || actionId === 'hint'
    });
  }
}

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
  const actionId = pressed.dataset.action.replace(/^featured-daily-(\d{2})$/, 'g$1');
  if (handleCommonClick(actionId, event)) return;
  if (handleHubClick(actionId, event)) return;
  if (handleGameControlsClick(actionId, event, pressed)) return;
  handleBoardClick(actionId, event);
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
    !viewingHub &&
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
    const mark = directKey(currentGameId(), key);
    if (mark !== undefined && cell && /^c\d+$/.test(cell.dataset.action) && !cell.disabled) {
      event.preventDefault();
      message = null;
      clearPendingMove();
      const a = cell.dataset.action,
        moved = applyMove(currentGameId(), gameState(), 'direct', Number(a.slice(1)), mark);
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
  if (!viewingHub) render();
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

root.addEventListener('input', ({ target }) => {
  if (!viewingHub || hub !== 'paper' || target.id !== 'paper-name') return;
  paperController.handleNameInput(target);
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
  if (!viewingHub || hub !== 'settings') return;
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
    if (!viewingHub && e.target.id === 'quick-rules-card') quickRulesExpanded = e.target.open;
    if (viewingHub && hub === 'progress' && e.target.id === 'personal-best-details')
      recordExpanded = e.target.open;
    if (viewingHub && hub === 'progress' && e.target.id === 'game-progress-details')
      progressExpanded = e.target.open;
  },
  true
);
root.addEventListener('change', (e) => {
  if (viewingHub && hub === 'progress' && ['record-game', 'record-mode'].includes(e.target.id)) {
    const { id, value } = e.target;
    recordExpanded = true;
    if (id === 'record-game' && (value === 'all' || gameFor(value))) recordGame = value;
    else if (id === 'record-mode' && ['all', 'solo', 'help'].includes(value)) recordMode = value;
    render();
    root.querySelector('#' + id)?.focus({ preventScroll: true });
    return;
  }
  if (viewingHub && hub === 'progress' && e.target.id === 'progress-tier') {
    progressTier = e.target.value;
    progressExpanded = true;
    render();
    root.querySelector('#progress-tier')?.focus({ preventScroll: true });
    return;
  }
  if (viewingHub && hub === 'paper' && e.target.id.startsWith('paper-')) {
    paperController.handleChange(e);
    return;
  }
  if (viewingHub && hub === 'settings' && e.target.id === 'menu-language')
    changeMenuPreference('lang', e.target.value, '#menu-language');
  if (viewingHub && hub === 'settings' && e.target.id === 'backup-file') {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) void importPlayerBackup(file);
    return;
  }
  if (
    viewingHub &&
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
    viewingHub &&
    hub === 'settings' &&
    e.target.id === 'menu-quickRulesOpen' &&
    ['true', 'false'].includes(e.target.value)
  )
    changeMenuPreference('quickRulesOpen', e.target.value === 'true', '#menu-quickRulesOpen');
  if (viewingHub && hub === 'settings' && e.target.id === 'menu-paperLayout')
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
    if (randomGeneration.pending) {
      randomGeneration.cancel();
      render();
      root.querySelector('#difficulty')?.focus();
    }
  }
});
// O histórico do navegador também deve abrir o destino no topo.
history.scrollRestoration = 'manual';
window.addEventListener('popstate', () => {
  const wasMenu = viewingHub,
    previousHub = hub;
  const outgoing = wasMenu && !dailyCalendar?.dialog.open ? motion.capture() : null;
  restartDialog?.close('cancel');
  hintController.close();
  randomGeneration.cancel();
  routeFromLocation();
  renderScreen(true);
  if (wasMenu && viewingHub && hub !== previousHub) motion.play(outgoing, previousHub, hub);
});
function refreshDailyMenu() {
  if (dailyCalendar?.dialog.open) {
    dailyCalendar.refresh();
    return;
  }
  if (!viewingHub || ((hub === 'menu' || hub === 'progress') && catalogDate !== dailyStamp())) {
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
    if (save.timer && !viewingHub && !won(currentGameId(), level, gameState())) clock.resume();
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
if (viewingHub && hub === 'menu') showOpening(root);
scheduleDailyRefresh();
