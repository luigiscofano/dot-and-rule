const holdDelay = 360;
const moveTolerance = 10;

export function enableButtonMotion(doc = document) {
  let press;
  function clear() {
    if (!press) return;
    clearTimeout(press.timer);
    press.button.classList.remove('button-held');
    press = undefined;
  }
  doc.addEventListener(
    'pointerdown',
    (event) => {
      clear();
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      const button = event.target.closest?.('button:not(:disabled):not([aria-disabled="true"])');
      if (!button || button.closest('.field')) return;
      const current = { id: event.pointerId, button, x: event.clientX, y: event.clientY };
      // O toque mantém o comportamento nativo; o timer só muda a aparência.
      current.timer = setTimeout(() => {
        if (
          button.isConnected &&
          !button.disabled &&
          button.getAttribute('aria-disabled') !== 'true'
        )
          button.classList.add('button-held');
        else clear();
      }, holdDelay);
      press = current;
    },
    { passive: true }
  );
  doc.addEventListener(
    'pointermove',
    (event) => {
      if (
        press?.id === event.pointerId &&
        Math.hypot(event.clientX - press.x, event.clientY - press.y) > moveTolerance
      )
        clear();
    },
    { passive: true }
  );
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    doc.addEventListener(
      type,
      (event) => {
        if (press?.id === event.pointerId) clear();
      },
      { passive: true, capture: true }
    );
  }
  doc.addEventListener('scroll', clear, { passive: true, capture: true });
  doc.addEventListener('visibilitychange', () => {
    if (doc.hidden) clear();
  });
}
