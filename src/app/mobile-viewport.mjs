// Safari no iPad pode anunciar o ponteiro ou o agente de um Mac. A detecção
// combina o dispositivo, os recursos de toque e a largura física da tela.
export function touchDevice(win) {
  const nav = win.navigator;
  const touch = Number(nav.maxTouchPoints ?? 0);
  const mobile =
    /iPhone|iPad|iPod|Android/i.test(nav.userAgent ?? '') ||
    (nav.platform === 'MacIntel' && touch > 1);
  const coarse = win.matchMedia('(pointer: coarse)').matches;
  const anyCoarse = win.matchMedia('(any-pointer: coarse)').matches;
  return (
    mobile ||
    coarse ||
    (touch > 0 &&
      (win.innerWidth < 920 ||
        (anyCoarse &&
          Math.max(win.screen?.width ?? win.innerWidth, win.screen?.height ?? win.innerWidth) <
            1024)))
  );
}
const multi = (e) => e.type.startsWith('gesture') || (e.touches?.length ?? 0) > 1;
const lockedContent = (base) =>
  base
    .split(',')
    .map((value) => value.trim())
    .filter((value) => !/^(minimum-scale|maximum-scale|user-scalable)\s*=/i.test(value))
    .concat('minimum-scale=1', 'maximum-scale=1', 'user-scalable=no')
    .join(',');

// Três proteções complementares: meta viewport (inclusive PWA), touch-action
// no documento e cancelamento explícito dos eventos nativos de gesto do iOS.
// Nunca transformamos o tabuleiro para simular a volta ao zoom normal.
export function installPlayViewport(win, doc, isPlaying) {
  const viewport = doc.querySelector('meta[name="viewport"]');
  const base =
    viewport?.getAttribute('content') ?? 'width=device-width,initial-scale=1,viewport-fit=cover';
  const locked = lockedContent(base);
  const root = doc.documentElement;
  let active = false;
  function sync() {
    const next = isPlaying() && touchDevice(win);
    if (next !== active) {
      active = next;
      root.toggleAttribute('data-touch-play', active);
      // A escala 1 também pede ao navegador que reenquadre uma página já
      // ampliada no menu. O nível de zoom real continua sendo do navegador.
      viewport?.setAttribute('content', active ? locked : base);
    }
    return active;
  }
  function block(event) {
    if (sync() && multi(event) && event.cancelable) event.preventDefault();
  }
  for (const target of [win, doc]) {
    for (const type of ['touchstart', 'touchmove', 'gesturestart', 'gesturechange', 'gestureend'])
      target.addEventListener(type, block, { capture: true, passive: false });
  }
  for (const query of ['(pointer: coarse)', '(any-pointer: coarse)', '(max-width: 919px)'])
    win.matchMedia(query).addEventListener?.('change', sync);
  for (const type of ['pageshow', 'orientationchange', 'resize']) win.addEventListener(type, sync);
  return sync;
}
