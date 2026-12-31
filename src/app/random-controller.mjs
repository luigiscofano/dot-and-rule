import { gameFor, won, newSession } from './session.mjs';

// Cada pedido tem uma identidade própria. Ao mudar de partida, o resultado
// tardio do worker é descartado; o fallback usa a mesma calibração e semente.
export function createRandomController({
  root,
  save,
  currentGame,
  acceptLevel,
  setMessage,
  render
}) {
  let generation;
  function cancelGeneration() {
    generation?.worker?.terminate();
    generation = null;
  }
  function newRandom(difficulty, keyboard) {
    cancelGeneration();
    const game = currentGame(),
      active = save.active;
    const seed = crypto.getRandomValues(new Uint32Array(1))[0],
      request = { worker: null };
    generation = request;
    function finish(result) {
      if (generation !== request) return;
      cancelGeneration();
      if (save.active !== active) return;
      if (result) {
        // Guardamos a semente aprovada: reabrir ou reiniciar não filtra novamente.
        const k = game + ':' + difficulty + ':' + result.seed;
        acceptLevel(k, result.level, keyboard);
        return;
      }
      setMessage(['review', 'cannotGenerate']);
      render();
      if (keyboard)
        (
          root.querySelector(
            '[data-action="generate"]:not(:disabled),[data-action="again"]:not(:disabled)'
          ) ?? root.querySelector('h1')
        )?.focus();
    }
    async function runLocally() {
      try {
        const { pickCalibrated } = await import('../logic/random-bands.mjs');
        if (generation !== request) return;
        finish(pickCalibrated(gameFor(game), difficulty, seed, (l) => won(game, l, newSession(l))));
      } catch {
        finish(null);
      }
    }
    try {
      const worker = new Worker(new URL('./random-worker.mjs', import.meta.url), {
        type: 'module'
      });
      request.worker = worker;
      worker.addEventListener('message', ({ data }) => finish(data), { once: true });
      worker.addEventListener(
        'error',
        (event) => {
          event.preventDefault();
          runLocally();
        },
        { once: true }
      );
      worker.postMessage({ id: game, difficulty, seed });
    } catch {
      runLocally();
    }
  }
  return {
    get pending() {
      return generation;
    },
    cancel: cancelGeneration,
    generate: newRandom
  };
}
