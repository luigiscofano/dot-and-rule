// O aviso fica fora do tabuleiro para não alterar o foco ou o progresso da partida.
export function installation(onChange) {
  const platform = window.navigator;
  const state = { ready: false, update: false };
  let worker,
    requestedUpdate = false;
  const emit = () => onChange(state);
  // A instalação fica a cargo do navegador; este módulo cuida do cache e das atualizações.
  if ('serviceWorker' in platform) {
    const check = () => {
      state.ready = !!platform.serviceWorker.controller;
      state.update = Boolean(worker?.waiting && state.ready);
      emit();
    };
    platform.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((registration) => {
        worker = registration;
        worker.addEventListener('updatefound', () => {
          worker.installing?.addEventListener('statechange', check);
        });
        check();
      })
      .catch(emit);
    let lastCheck = -Infinity;
    function refresh() {
      if (!worker || !platform.onLine || document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastCheck < 30_000) return;
      lastCheck = now;
      // Ao voltar ao app, peça a atualização sem interromper a partida atual.
      worker
        .update()
        .then(check)
        .catch(() => {});
    }
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    platform.serviceWorker.addEventListener('controllerchange', () => {
      if (requestedUpdate) window.location.reload();
      else check();
    });
  }
  return {
    state,
    update() {
      if (!worker?.waiting) return;
      requestedUpdate = true;
      worker.waiting.postMessage({ type: 'apply-update' });
    }
  };
}
