import { campaignLevels, campaignPosition, campaignNeighbor } from './campaign-order.mjs';
import { hintRecoveryCopy } from './hint-recovery-copy.mjs';
import { describeBoardHint } from './board-hint-copy.mjs';
import { languages, difficulties } from './session.mjs';
import { renderBoard, renderHintPiece } from './boards.mjs';
import { usesCellCycle } from './cell-cycles.mjs';
import { firstCampaign, boardWidth, shareIcon } from './play-polish.mjs';
import { timerText } from './attempt-clock.mjs';
import { personalBestNotice } from './personal-best-ui.mjs';
import { celebrateVictory, victoryBadge } from './victory-celebration.mjs';
import { quickRules } from './quick-rules.mjs';
import { canPrintFromBoard, printPhaseLabel } from './print-phase.mjs';
import { dailyStamp } from './daily-menu.mjs';
import { action, bookIcon, assistIcon, hintIcon, restartIcon } from './ui-controls.mjs';

// A apresentação recebe uma tentativa já validada e salva. Não muda regras,
// campanha, cronômetro ou histórico; apenas atualiza a árvore visual e acessível.
export function renderPlayView({
  elements: { root, liveStatus },
  attempt: { save, session, game, level, done, clock, victoryRecord, celebrate, stored },
  phase: { value, round, daily, today, random },
  view: {
    randomOpen,
    randomDifficulty,
    generation,
    openPanel,
    message,
    wideGame,
    quickRulesExpanded,
    language,
    mast
  },
  controls: { t, id, renderHint, showGameOptions }
}) {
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
        : describeBoardHint(game.id, level, session, detail, t)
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
    session.assistanceUsed === true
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
  const controls = `<footer class="play-actions">${action('undo', '↶ ' + t('undo'), { off: !session.undo.length && session.selected === null })}${done ? '' : renderHint(session)}${action('restart', restartIcon, { label: t('restart'), className: 'restart-control', attrs: `title="${t('restart')}" aria-haspopup="dialog"` })}</footer>`;
  const paper = canPrintFromBoard(save.active)
    ? action('print-phase', printPhaseLabel(language), { className: 'print-phase-control' })
    : '';
  const keyboard = wideGame.matches
    ? `<p class="keyboard-guide">${t(usesCellCycle(game.id) ? 'keys-help' : 'keys-general')}</p>`
    : '';
  const sidebar = `<div class="play-sidebar">${controls}${victory}${note}${wideGame.matches ? '' : help}${quickRules(game.id, save.lang, t, quickRulesExpanded, level)}${paper}${keyboard}</div>`;
  root.innerHTML =
    mast +
    `<main class="play-layout layout${notice ? ' has-notice' : ''}" style="--adaptive-board:${boardWidth(level)}px">${intro}${wideGame.matches ? `<div class="play-help-slot">${help}</div>` : ''}<div class="field" data-board-contrast="${save.boardContrast}" data-board-symbols="${save.boardSymbols}" role="group" aria-label="${game.title}">${renderBoard(id(), level, { ...session, unassisted: !save.assisted }, t, done)}</div>${sidebar}${!stored ? `<p class="play-save-error" role="status">${t('saveError')}</p>` : ''}</main>`;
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
