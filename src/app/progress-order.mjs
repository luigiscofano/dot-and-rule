import { catalogIcon } from './catalog-icons.mjs';

const key = 'dot-and-rule.progress-order.v1';

// A preferência contém somente IDs ativos; novos jogos entram na ordem editorial.
export function normalizeProgressOrder(value, defaults) {
  const allowed = new Set(defaults);
  const ordered = Array.isArray(value) ? [...new Set(value.filter((id) => allowed.has(id)))] : [];
  return [...ordered, ...defaults.filter((id) => !ordered.includes(id))];
}

export function readProgressOrder(storage, defaults) {
  try {
    return normalizeProgressOrder(JSON.parse(storage.getItem(key)), defaults);
  } catch {
    return [...defaults];
  }
}

export function writeProgressOrder(storage, order) {
  try {
    storage.setItem(key, JSON.stringify(order));
    return true;
  } catch {
    return false;
  }
}

export function moveProgressGame(order, id, target) {
  const from = order.indexOf(id);
  if (
    from < 0 ||
    !Number.isInteger(target) ||
    target < 0 ||
    target >= order.length ||
    target === from
  )
    return [...order];
  const next = [...order];
  next.splice(from, 1);
  next.splice(target, 0, id);
  return next;
}

const grip =
  '<svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><circle cx="7" cy="5" r="1.4"/><circle cx="13" cy="5" r="1.4"/><circle cx="7" cy="10" r="1.4"/><circle cx="13" cy="10" r="1.4"/><circle cx="7" cy="15" r="1.4"/><circle cx="13" cy="15" r="1.4"/></svg>';

export function openProgressOrder({ order, defaults, games, t, onSave, onClose }) {
  let draft = normalizeProgressOrder(order, defaults),
    drag = null,
    frame = 0;
  const dialog = document.createElement('dialog');
  dialog.className = 'progress-order-dialog';
  dialog.setAttribute('aria-labelledby', 'progress-order-title');
  dialog.innerHTML = `<header><h2 id="progress-order-title">${t('progress-reorder')}</h2><button type="button" data-order-close aria-label="${t('close')}">×</button></header>
    <p>${t('progress-reorder-help')}</p><ol class="progress-order-list"></ol>
    <p class="progress-order-status" role="status"></p>
    <footer><button type="button" data-order-reset>${t('progress-order-reset')}</button><button type="button" class="primary" data-order-save>${t('progress-order-save')}</button></footer>`;
  const list = dialog.querySelector('ol');
  const status = dialog.querySelector('[role="status"]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Map();
  const rows = new Map(
    games.map((game) => {
      const row = document.createElement('li');
      row.dataset.orderId = game.id;
      row.innerHTML = `<span class="extra-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span><strong>${game.title}</strong>
      <button type="button" data-order-up aria-label="${t('progress-up')} · ${game.title}">↑</button>
      <button type="button" data-order-down aria-label="${t('progress-down')} · ${game.title}">↓</button>
      <button type="button" class="progress-order-grip" tabindex="-1" aria-label="${t('progress-drag')} · ${game.title}">${grip}</button>`;
      return [game.id, row];
    })
  );
  function showOrder() {
    // Move os nós existentes, sem perder o foco durante a edição por teclado.
    const focused = document.activeElement;
    draft.forEach((id, index) => {
      const row = rows.get(id);
      if (list.children[index] !== row) list.insertBefore(row, list.children[index] ?? null);
      row.querySelector('[data-order-up]').disabled = index === 0;
      row.querySelector('[data-order-down]').disabled = index === draft.length - 1;
    });
    if (focused?.isConnected && !focused.disabled && dialog.contains(focused))
      focused.focus({ preventScroll: true });
  }
  // FLIP: mantém a posição visível anterior e anima até o novo espaço na lista.
  function animateRows(before, skip) {
    if (reducedMotion.matches) return;
    for (const [id, oldTop] of before) {
      if (id === skip) continue;
      const row = rows.get(id);
      animations.get(id)?.cancel();
      const delta = oldTop - row.getBoundingClientRect().top;
      if (Math.abs(delta) < 0.5) continue;
      const animation = row.animate(
        [{ transform: `translateY(${delta}px)` }, { transform: 'translateY(0)' }],
        { duration: 160, easing: 'cubic-bezier(.2,.75,.25,1)' }
      );
      animations.set(id, animation);
      animation.finished
        .catch(() => {})
        .finally(() => {
          if (animations.get(id) === animation) animations.delete(id);
        });
    }
  }
  function move(id, target) {
    const before = new Map(draft.map((key) => [key, rows.get(key).getBoundingClientRect().top]));
    draft = moveProgressGame(draft, id, target);
    showOrder();
    animateRows(before, drag?.id);
    status.textContent =
      games.find((game) => game.id === id).title +
      ' · ' +
      (draft.indexOf(id) + 1) +
      ' / ' +
      draft.length;
  }
  function placeDrag() {
    if (!drag) return;
    const bounds = list.getBoundingClientRect(),
      y = drag.y;
    const top = Math.max(bounds.top, Math.min(y - drag.offset, bounds.bottom - drag.height));
    drag.ghost.style.top = top + 'px';
    // As posições de layout, e não as transformações animadas, definem os cruzamentos.
    const center = top + drag.height / 2;
    const rowCenter = (id) =>
      bounds.top + rows.get(id).offsetTop - list.scrollTop + rows.get(id).offsetHeight / 2;
    let index = draft.indexOf(drag.id);
    while (index < draft.length - 1 && center >= rowCenter(draft[index + 1]) - 0.5) index++;
    while (index > 0 && center <= rowCenter(draft[index - 1]) + 0.5) index--;
    if (index !== draft.indexOf(drag.id)) move(drag.id, index);
  }
  function updateDrag() {
    if (!drag) return;
    const bounds = list.getBoundingClientRect(),
      y = drag.y;
    const delta = y < bounds.top + 32 ? -9 : y > bounds.bottom - 32 ? 9 : 0;
    if (delta) list.scrollTop += delta;
    placeDrag();
    frame = requestAnimationFrame(updateDrag);
  }
  function stopDrag(event, cancel = false) {
    if (!drag || (event?.pointerId != null && drag.pointer !== event.pointerId)) return;
    if (!cancel && event?.type === 'pointerup') {
      drag.y = event.clientY;
      placeDrag();
    }
    const current = drag;
    drag = null;
    cancelAnimationFrame(frame);
    if (cancel) {
      draft = current.original;
      showOrder();
    }
    const row = rows.get(current.id),
      oldTop = current.ghost.getBoundingClientRect().top;
    current.ghost.remove();
    row.classList.remove('is-dragging');
    if (!cancel && !reducedMotion.matches && dialog.open) {
      const delta = oldTop - row.getBoundingClientRect().top;
      row.animate(
        [
          { transform: `translateY(${delta}px) scale(1.025)` },
          { transform: 'translateY(0) scale(1)' }
        ],
        { duration: 140, easing: 'ease-out' }
      );
    }
    if (dialog.hasPointerCapture(current.pointer)) dialog.releasePointerCapture(current.pointer);
  }
  dialog.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('.progress-order-grip');
    if (!handle || event.button !== 0 || drag) return;
    event.preventDefault();
    const row = handle.closest('li'),
      id = row.dataset.orderId;
    for (const animation of row.getAnimations()) animation.cancel();
    const rect = row.getBoundingClientRect(),
      ghost = row.cloneNode(true);
    ghost.removeAttribute('data-order-id');
    ghost.className = 'progress-order-float';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.inert = true;
    Object.assign(ghost.style, {
      left: rect.left + 'px',
      top: rect.top + 'px',
      width: rect.width + 'px',
      height: rect.height + 'px'
    });
    drag = {
      id,
      pointer: event.pointerId,
      y: event.clientY,
      offset: event.clientY - rect.top,
      height: rect.height,
      ghost,
      original: [...draft]
    };
    row.classList.add('is-dragging');
    dialog.append(ghost);
    dialog.setPointerCapture(event.pointerId);
    frame = requestAnimationFrame(updateDrag);
  });
  dialog.addEventListener('pointermove', (event) => {
    if (drag?.pointer === event.pointerId) drag.y = event.clientY;
  });
  dialog.addEventListener('pointerup', (event) => stopDrag(event));
  dialog.addEventListener('pointercancel', (event) => stopDrag(event, true));
  dialog.addEventListener('lostpointercapture', (event) => stopDrag(event, true));
  dialog.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-order-close')) dialog.close();
    else if (button.hasAttribute('data-order-reset')) {
      draft = [...defaults];
      showOrder();
      status.textContent = t('progress-order-reset');
    } else if (button.hasAttribute('data-order-save')) {
      if (onSave(draft)) dialog.close();
      else status.textContent = t('progress-order-error');
    } else {
      const id = button.closest('li')?.dataset.orderId;
      if (id && (button.hasAttribute('data-order-up') || button.hasAttribute('data-order-down'))) {
        move(id, draft.indexOf(id) + (button.hasAttribute('data-order-up') ? -1 : 1));
        if (button.disabled)
          rows
            .get(id)
            .querySelector(
              button.hasAttribute('data-order-up') ? '[data-order-down]' : '[data-order-up]'
            )
            .focus({ preventScroll: true });
      }
    }
  });
  dialog.addEventListener(
    'close',
    () => {
      stopDrag(null, true);
      for (const animation of animations.values()) animation.cancel();
      dialog.remove();
      onClose();
    },
    { once: true }
  );
  showOrder();
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
