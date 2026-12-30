import { perforateDragPair, rect } from '../logic/covers.mjs';
import { dashedRectangle } from './dash-outline.mjs';

const selector = '.play-layout .cover-22 .printed-pin:not(:disabled)';
const cell = (pin) => Number(pin.dataset.action.slice(1));
const svg = 'http://www.w3.org/2000/svg';
const dragThreshold = 7;

// O mesmo ponteiro pode arrastar uma marca ou apenas tocá-la. Não simulamos
// cliques para confirmar o retângulo: isso poderia apagar ligações existentes.
export function installPerforateDrag(root, { current, commit }) {
  const doc = root.ownerDocument,
    win = doc.defaultView,
    touches = new Set();
  let drag = null,
    suppressClick = false,
    recoverSession = null,
    pendingTap = null;
  // Alguns navegadores suprimem o primeiro click de toque depois de um
  // arrasto. Comprovamos esse toque pelo ponteiro e só o completamos se o
  // evento nativo não chegar; o clique nativo continua tendo prioridade.
  function clearTap() {
    if (pendingTap?.timer) win.clearTimeout(pendingTap.timer);
    pendingTap = null;
  }
  function startTap(event) {
    clearTap();
    if (
      !recoverSession ||
      event.pointerType !== 'touch' ||
      event.isPrimary === false ||
      event.button !== 0 ||
      doc.querySelector('dialog[open]')
    )
      return;
    const button = event.target.closest?.(
      '.play-layout button[data-action]:not(:disabled):not([aria-disabled="true"])'
    );
    if (!button || !root.contains(button) || current()?.session !== recoverSession) return;
    pendingTap = {
      button,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      session: recoverSession,
      timer: null,
      fired: false
    };
  }
  function finishTap(event, aborted) {
    const tap = pendingTap;
    if (!tap || tap.pointerId !== event.pointerId) return;
    const target = doc.elementFromPoint(event.clientX, event.clientY);
    if (
      aborted ||
      !tap.button.contains(target) ||
      Math.hypot(event.clientX - tap.x, event.clientY - tap.y) >= dragThreshold
    ) {
      clearTap();
      return;
    }
    tap.timer = win.setTimeout(() => {
      if (
        pendingTap !== tap ||
        !tap.button.isConnected ||
        tap.button.disabled ||
        tap.button.getAttribute('aria-disabled') === 'true' ||
        doc.querySelector('dialog[open]') ||
        current()?.session !== tap.session
      ) {
        clearTap();
        return;
      }
      tap.fired = true;
      recoverSession = null;
      // A ação foi iniciada pelo toque curto real, não por um arrasto ou por
      // uma solução automática. O click tardio deste mesmo toque é filtrado.
      tap.button.dispatchEvent(
        new win.MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, view: win })
      );
    }, 60);
  }
  function sameTap(event, tap) {
    const control = event.target.closest?.('button[data-action]');
    return (
      tap.button.contains(event.target) ||
      (tap.fired &&
        control?.dataset.action === tap.button.dataset.action &&
        Math.hypot(event.clientX - tap.x, event.clientY - tap.y) < dragThreshold)
    );
  }
  function clearPreview() {
    drag?.preview?.remove();
    if (drag) drag.preview = null;
  }
  function cancel() {
    if (!drag) return;
    clearPreview();
    drag.cancelled = true;
    suppressClick = true;
  }
  function pinAt(event, active) {
    const pin = doc.elementFromPoint(event.clientX, event.clientY)?.closest(selector);
    return pin && active.board.contains(pin) ? pin : null;
  }
  function pairAt(event) {
    if (!drag || drag.cancelled || !drag.board.isConnected) return null;
    const to = pinAt(event, drag),
      state = current();
    if (!to || !state || state.session !== drag.session) return null;
    const from = cell(drag.pin),
      target = cell(to);
    const pair = perforateDragPair(state.level, state.session.board.shapes, from, target, {
      free: true
    });
    return pair ? { pair, from, to: target, level: state.level } : null;
  }
  function preview(event) {
    clearPreview();
    const result = pairAt(event);
    if (!result?.pair.next) return;
    const { x, y, w, h } = rect(result.level.w, result.from, result.to);
    const shape = doc.createElementNS(svg, 'g');
    shape.setAttribute('class', 'perforate-preview');
    const fill = doc.createElementNS(svg, 'rect'),
      edge = doc.createElementNS(svg, 'path');
    // A área colorida não tem borda: os segmentos desenham cada canto uma vez.
    const bounds = { x: x + 0.1, y: y + 0.1, width: w - 0.2, height: h - 0.2 };
    for (const [key, value] of Object.entries(bounds)) fill.setAttribute(key, String(value));
    fill.setAttribute('class', 'perforate-preview-fill');
    edge.setAttribute('class', 'perforate-preview-edge');
    edge.setAttribute(
      'd',
      dashedRectangle(bounds.x, bounds.y, bounds.width, bounds.height, { dash: 0.12, gap: 0.08 })
    );
    shape.append(fill, edge);
    drag.board.querySelector('.drawing')?.append(shape);
    drag.preview = shape;
  }
  doc.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType === 'touch') touches.add(event.pointerId);
      // Qualquer segundo contato cancela o gesto existente sem aplicar jogadas.
      if (touches.size > 1 || (drag && drag.pointerId !== event.pointerId)) {
        cancel();
        clearTap();
        if (current()) suppressClick = true;
        return;
      }
      if (drag) return;
      suppressClick = false;
      startTap(event);
      if (event.button !== 0 || event.isPrimary === false) return;
      const pin = event.target.closest?.(selector);
      if (!pin || !root.contains(pin) || doc.querySelector('dialog[open]')) return;
      const state = current();
      if (!state) return;
      drag = {
        pin,
        board: pin.closest('.cover-22'),
        session: state.session,
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        moved: false,
        cancelled: false,
        preview: null
      };
      // Preserva a entrega de pointerup inclusive fora da grade. Em toques
      // curtos a captura continua sobre o botão, portanto o clique é normal.
      try {
        pin.setPointerCapture(event.pointerId);
      } catch {
        /* Eventos sintéticos podem não ter captura. */
      }
    },
    true
  );
  doc.addEventListener(
    'pointermove',
    (event) => {
      if (
        pendingTap?.pointerId === event.pointerId &&
        Math.hypot(event.clientX - pendingTap.x, event.clientY - pendingTap.y) >= dragThreshold
      )
        clearTap();
      if (drag?.pointerId !== event.pointerId || drag.cancelled) return;
      if (!drag.board.isConnected) {
        cancel();
        return;
      }
      if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < dragThreshold)
        return;
      drag.moved = true;
      preview(event);
    },
    true
  );
  function finish(event, aborted = false) {
    touches.delete(event.pointerId);
    if (drag?.pointerId !== event.pointerId) return;
    const moved =
      drag.moved || Math.hypot(event.clientX - drag.x, event.clientY - drag.y) >= dragThreshold;
    const result = moved && !aborted ? pairAt(event) : null;
    if (moved || drag.cancelled || aborted) {
      suppressClick = true;
      if (event.pointerType === 'touch') recoverSession = drag.session;
    }
    clearPreview();
    drag = null;
    // O modo assistido continua a decidir se a peça é possível. Uma região
    // inválida mostra a mesma mensagem de revisão dos dois toques.
    if (result) commit(result.from, result.to);
  }
  doc.addEventListener(
    'pointerup',
    (event) => {
      finish(event);
      finishTap(event, false);
    },
    true
  );
  doc.addEventListener(
    'pointercancel',
    (event) => {
      finish(event, true);
      finishTap(event, true);
    },
    true
  );
  doc.addEventListener(
    'lostpointercapture',
    (event) => {
      if (drag?.pointerId === event.pointerId) {
        cancel();
        drag = null;
      }
    },
    true
  );
  win.addEventListener('blur', () => {
    cancel();
    clearTap();
    recoverSession = null;
    touches.clear();
    drag = null;
  });
  // Navegadores podem sintetizar click sobre a marca capturada após o arrasto.
  // O gesto seguinte volta a liberar cliques; teclado e AT não são interceptados.
  root.addEventListener(
    'click',
    (event) => {
      if (pendingTap && event.isTrusted && event.detail !== 0 && sameTap(event, pendingTap)) {
        const late = pendingTap.fired;
        clearTap();
        recoverSession = null;
        if (late) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
      }
      if (
        suppressClick &&
        event.detail !== 0 &&
        current() &&
        event.target.closest?.('.play-layout')
      ) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );
}
