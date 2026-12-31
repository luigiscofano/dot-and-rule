export const hubPages = ['menu', 'progress', 'paper', 'settings'];
export const hubHashes = {
  menu: '',
  progress: '#progress',
  paper: '#paper',
  settings: '#settings'
};

const ease = 'cubic-bezier(.22,.75,.25,1)';
const shift = (x) => `translateX(${x}px)`;
const direction = (from, to) => Math.sign(hubPages.indexOf(to) - hubPages.indexOf(from));

export function hubMotion(root, currentPage, navigate) {
  const mobile = matchMedia('(max-width: 919px) and (pointer: coarse)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motionReduced = () =>
    reduced.matches || document.documentElement.dataset.reduceMotion === 'true';
  let gesture, transition;
  const main = () => root.querySelector(':scope > main');

  function clear() {
    if (!transition) return;
    const { layer, animations } = transition;
    transition = null;
    layer?.remove();
    for (const animation of animations) animation.cancel();
  }
  // Apenas a nova página se move; não duplicamos nem sobrepomos o conteúdo.
  function capture() {
    return true;
  }
  function play(snapshot, from, to) {
    if (!snapshot) return;
    playSwipe(from, to);
  }
  function playSwipe(from, to) {
    const page = main();
    if (!page?.animate || motionReduced()) return;
    clear();
    // Só a página nova desliza após soltar o dedo, sem sobrepor a anterior.
    track([
      page.animate([{ transform: shift(direction(from, to) * 24) }, { transform: shift(0) }], {
        duration: 185,
        easing: ease
      })
    ]);
  }
  function track(animations, layer) {
    const active = { layer, animations };
    transition = active;
    Promise.allSettled(animations.map((a) => a.finished)).then(() => {
      if (transition === active) clear();
    });
  }
  function release() {
    const old = gesture;
    gesture = null;
    if (!old?.offset) return;
    old.node.style.removeProperty('translate');
    if (old.node.isConnected && !motionReduced()) {
      clear();
      track([
        old.node.animate([{ transform: shift(old.offset) }, { transform: shift(0) }], {
          duration: 160,
          easing: ease
        })
      ]);
    }
  }

  // A página de Configurações é curta; o espaço até a barra também recebe o gesto.
  document.addEventListener(
    'touchstart',
    (event) => {
      release();
      const finger = event.touches[0];
      const page = currentPage(),
        node = main();
      if (
        !mobile.matches ||
        !page ||
        !node ||
        event.touches.length !== 1 ||
        event.target.closest('select,input,dialog,.hub-navigation,#app-update-panel,.opening') ||
        finger.clientX <= 24 ||
        finger.clientX >= innerWidth - 24
      )
        return;
      clear();
      gesture = { page, node, x: finger.clientX, y: finger.clientY, offset: 0, axis: null };
    },
    { passive: true }
  );
  document.addEventListener(
    'touchmove',
    (event) => {
      if (!gesture) return;
      if (event.touches.length !== 1 || currentPage() !== gesture.page) {
        release();
        return;
      }
      const finger = event.touches[0];
      const dx = finger.clientX - gesture.x,
        dy = finger.clientY - gesture.y;
      if (!gesture.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 10)
        gesture.axis = Math.abs(dx) > Math.abs(dy) * 1.4 ? 'x' : 'y';
      if (gesture.axis !== 'x' || motionReduced()) return;
      const target = hubPages[hubPages.indexOf(gesture.page) - Math.sign(dx)];
      gesture.offset =
        Math.sign(dx) * Math.min(target ? 36 : 12, Math.abs(dx) * (target ? 0.35 : 0.15));
      gesture.node.style.translate = `${gesture.offset}px 0`;
    },
    { passive: true }
  );
  document.addEventListener('touchcancel', release, { passive: true });
  document.addEventListener(
    'touchend',
    (event) => {
      if (!gesture) return;
      const { page, x, y, axis } = gesture;
      const finger = event.changedTouches[0];
      const dx = finger.clientX - x,
        dy = finger.clientY - y;
      const next = hubPages[hubPages.indexOf(page) - Math.sign(dx)];
      if (
        mobile.matches &&
        currentPage() === page &&
        !event.touches.length &&
        axis !== 'y' &&
        next &&
        Math.abs(dx) >= 65 &&
        Math.abs(dx) >= Math.abs(dy) * 1.7 &&
        navigate(next, true)
      ) {
        gesture = null;
        if (event.cancelable) event.preventDefault();
      } else release();
    },
    { passive: false }
  );
  reduced.addEventListener('change', () => {
    clear();
    release();
  });
  return { capture, play, playSwipe, clear };
}
