// Tempo monotônico da tentativa; mudar de tela, reiniciar ou vencer nunca
// modifica a conclusão histórica. O tempo em aba oculta não é contado.
export function attemptClock(now = () => performance.now()) {
  let elapsed = 0,
    started = null;
  const value = () => elapsed + (started === null ? 0 : Math.max(0, now() - started));
  const pause = () => {
    if (started !== null) {
      elapsed = value();
      started = null;
    }
  };
  return {
    reset(initial = 0) {
      elapsed = Number.isFinite(initial) ? Math.max(0, initial) : 0;
      started = null;
    },
    resume() {
      if (started === null) started = now();
    },
    pause,
    value
  };
}
export function timerText(ms) {
  const seconds = Math.floor(Math.max(0, ms) / 1000);
  const h = Math.floor(seconds / 3600),
    m = Math.floor(seconds / 60) % 60,
    s = seconds % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
export function resetAttempt(save, key) {
  delete save.sessions[key];
}
