// Celebração E2 aprovada: três pontos se aproximam da assinatura da marca,
// o ponto final pinga e as formas do jogo celebram em volta. Tudo é decorativo
// e usa uma camada independente do motor, sem modificar as peças do tabuleiro.
const svgNS = 'http://www.w3.org/2000/svg';
const logoURL = new URL('../../assets/ampersand.svg', import.meta.url).href;
const totalMs = 2250;
const colors = ['#A52F1B', '#346BAC', '#D4A030'];
const particles = [
  [-26, -18, 'triangle', 1],
  [-15, -29, 'ring', 0],
  [2, -33, 'dot', 2],
  [18, -27, 'square', 1],
  [28, -12, 'dash', 0],
  [-30, 5, 'dot', 2],
  [29, 8, 'triangle', 0],
  [-20, 24, 'dash', 1],
  [5, 28, 'ring', 2],
  [23, 24, 'square', 0],
  [-5, -37, 'diamond', 1],
  [34, -1, 'dot', 2]
];
const clamp = (n) => Math.min(1, Math.max(0, n));
const smooth = (n) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const easeOut = (n) => 1 - (1 - clamp(n)) ** 3;
const spring = (n) => {
  const t = clamp(n);
  return 1 + 2.05 * (t - 1) ** 3 + 1.05 * (t - 1) ** 2;
};
const number = (n) => n.toFixed(3);

function pieceMarkup(kind, color) {
  const fill = colors[color];
  if (kind === 'dot') return `<circle r=".50" fill="${fill}"/>`;
  if (kind === 'ring') return `<circle r=".46" fill="none" stroke="${fill}" stroke-width=".16"/>`;
  if (kind === 'triangle') return `<path d="M0 -.6 L.62 .48 H-.62Z" fill="${fill}"/>`;
  if (kind === 'square')
    return `<rect x="-.49" y="-.49" width=".98" height=".98" rx=".04" fill="${fill}"/>`;
  if (kind === 'dash')
    return `<rect x="-.60" y="-.15" width="1.20" height=".30" rx=".09" fill="${fill}"/>`;
  return `<path d="M0 -.64 L.35 0 0 .64 -.35 0Z" fill="${fill}"/>`;
}

// A marca pequena fica no cartão mesmo depois da animação central.
export function victoryBadge() {
  return (
    '<svg class="victory-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false">' +
    '<circle class="victory-disk" cx="18" cy="18" r="12"/>' +
    '<path class="victory-check" d="m10.8 18 4.7 4.7 9.7-10.4" pathLength="1"/>' +
    '</svg>'
  );
}
function makeLayer() {
  const stage = document.createElementNS(svgNS, 'svg');
  stage.classList.add('victory-celebration');
  stage.setAttribute('viewBox', '0 0 100 100');
  stage.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  stage.setAttribute('aria-hidden', 'true');
  stage.setAttribute('focusable', 'false');
  // A assinatura usa o próprio SVG vetorial da marca. A máscara é exclusiva
  // desta camada, não um desenho aproximado do ampersand.
  stage.innerHTML = `<defs><clipPath id="victory-signature-clip"><rect data-signature-reveal x="42.8" y="57.4" width="13.1" height="0"/></clipPath></defs>
    <g data-celebration-particles>${particles.map(([, , kind, color]) => `<g opacity="0">${pieceMarkup(kind, color)}</g>`).join('')}</g>
    <g data-celebration-orbit>${colors.map((color) => `<circle fill="${color}" r="1" opacity="0"/>`).join('')}</g>
    <g class="victory-celebration-medallion" data-celebration-medallion opacity="0">
      <circle cx="50" cy="50" r="12.2" fill="#FFFDF6" stroke="#A52F1B" stroke-width=".7"/>
      <image href="${logoURL}" x="42.8" y="41.8" width="13.1" height="15.6" clip-path="url(#victory-signature-clip)"/>
      <circle data-signature-dot cx="56.15" cy="55.61" r="0" fill="#A52F1B"/>
    </g>`;
  return stage;
}
const set = (el, attrs) =>
  Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, number(val)));

function drawCelebration(time, orbit, confetti, badge, reveal, finalDot) {
  orbit.forEach((dot, i) => {
    const f = clamp((time - 0.02 - i * 0.055) / 0.66);
    const a = ((-140 + i * 120) * Math.PI) / 180 + f * Math.PI * 1.4;
    const radius = 27 - 18 * easeOut(f);
    set(dot, {
      cx: 50 + Math.cos(a) * radius,
      cy: 50 + Math.sin(a) * radius,
      r: 1 + 0.55 * Math.sin(Math.PI * f),
      opacity: f > 0 && f < 1 ? Math.sin(Math.PI * f) ** 0.35 : 0
    });
  });
  particles.forEach(([vx, vy], i) => {
    const u = clamp((time - 0.86 - i * 0.012) / 0.99);
    const travel = easeOut(u);
    const opacity = u > 0 && u < 1 ? Math.sin(Math.PI * u) ** 0.58 : 0;
    const size = (2.73 + 0.55 * (i % 3)) * Math.sin(Math.PI * u) ** 0.45;
    const angle = ((-0.8 + i * 0.31 + u * (i % 2 ? 2.7 : -2.7)) * 180) / Math.PI;
    const x = 50 + vx * travel,
      y = 50 + vy * travel + 12 * u * u;
    const el = confetti[i];
    set(el, { opacity });
    el.setAttribute(
      'transform',
      `translate(${number(x)} ${number(y)}) rotate(${number(angle)}) scale(${number(size)})`
    );
  });
  const exit = smooth((time - 1.63) / 0.5);
  const scale = Math.max(0, spring((time - 0.31) / 0.37) * (1 - 0.27 * exit));
  set(badge, { opacity: time > 0.31 ? 1 - exit : 0 });
  badge.setAttribute('transform', `translate(50 50) scale(${number(scale)}) translate(-50 -50)`);
  const draw = smooth((time - 0.44) / 0.4);
  set(reveal, { y: 57.4 - 15.6 * draw, height: 15.6 * draw });
  set(finalDot, { r: 1.22 * Math.max(0, spring((time - 0.81) / 0.27)) });
}

// Todos os tabuleiros reais compartilham estes cinco contêineres; o Backbeat
// mantém os totais externos fora do plano da animação. A camada permanece no
// centro da grade mesmo se a janela ou o tamanho do tabuleiro mudar.
function boardHost(root) {
  const field = root.querySelector('.play-layout .field');
  return field?.querySelector(
    ':scope > .board, :scope > .graph, :scope > .cascade, :scope > .game-ring, :scope > .backbeat > .board, :scope > .crownwake-board, :scope > .silk-board'
  );
}
export function celebrateVictory(root, { reducedMotion = false } = {}) {
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion || prefersReduced.matches || document.hidden) return;
  const host = boardHost(root);
  if (!host || host.querySelector('.victory-celebration')) return;
  const stage = makeLayer();
  host.classList.add('victory-celebration-host');
  host.append(stage);
  const orbit = Array.from(stage.querySelector('[data-celebration-orbit]').children);
  const confetti = Array.from(stage.querySelector('[data-celebration-particles]').children);
  const badge = stage.querySelector('[data-celebration-medallion]');
  const reveal = stage.querySelector('[data-signature-reveal]');
  const finalDot = stage.querySelector('[data-signature-dot]');
  const started = performance.now();
  let frame = 0,
    timer = 0,
    finished = false;
  const cancel = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    stage.remove();
    host.classList.remove('victory-celebration-host');
    document.removeEventListener('visibilitychange', visible);
    prefersReduced.removeEventListener?.('change', reduce);
  };
  const visible = () => {
    if (document.hidden) cancel();
  };
  const reduce = () => {
    if (prefersReduced.matches) cancel();
  };
  const step = (now) => {
    if (
      !stage.isConnected ||
      document.hidden ||
      prefersReduced.matches ||
      now - started >= totalMs
    ) {
      cancel();
      return;
    }
    drawCelebration((now - started) / 1000, orbit, confetti, badge, reveal, finalDot);
    frame = requestAnimationFrame(step);
  };
  document.addEventListener('visibilitychange', visible);
  prefersReduced.addEventListener?.('change', reduce);
  drawCelebration(0, orbit, confetti, badge, reveal, finalDot);
  // O limite de tempo remove a camada mesmo quando o navegador atrasa quadros.
  timer = setTimeout(cancel, totalMs);
  frame = requestAnimationFrame(step);
}
