import { boardHint } from '../logic/board-hints.mjs';
import { applyHintRecovery } from '../logic/hint-recovery.mjs';
import { won } from './session.mjs';
import { revealHintNotice } from './hint-viewport.mjs';
import { action, hintIcon } from './ui-controls.mjs';

// A dica é ligada à tentativa atual: cancelar, trocar de fase e confirmar
// permanecem operações distintas, preservando o cooldown e o histórico.
export function createHintController({
  root,
  save,
  t,
  wideGame,
  currentSession,
  currentGame,
  currentLevel,
  isMenu,
  prepareHint,
  clearPendingMove,
  setMessage,
  render
}) {
  let hintDialog;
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
      if (isMenu() || save.sessions[save.active] !== s) return;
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
    if (isMenu() || hintDialog?.open) return;
    const session = currentSession(),
      key = save.active,
      game = currentGame();
    if (hintRemaining(session) > 0 || won(game, currentLevel(), session)) return;
    const valid = () =>
      !isMenu() &&
      save.active === key &&
      save.sessions[key] === session &&
      hintRemaining(session) === 0 &&
      !won(game, currentLevel(), session);
    const apply = () => {
      if (!valid()) return;
      prepareHint();
      clearPendingMove();
      const hint = boardHint(game, currentLevel(), session, { recover: true });
      if (hint.status === 'restored') applyHintRecovery(session, hint);
      setMessage(['reasoning', hint]);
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
        if (isMenu() || save.active !== key || save.sessions[key] !== session) return;
        if (dialog.returnValue === 'hint') apply();
        else root.querySelector('[data-action="hint"]')?.focus({ preventScroll: true });
      },
      { once: true }
    );
    dialog.showModal();
  }
  return {
    render: renderHint,
    request: requestHint,
    close() {
      hintDialog?.close('cancel');
    }
  };
}
