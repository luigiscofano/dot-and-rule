import { gameFor, newSession, won } from './session.mjs';
import { pickCalibrated } from '../logic/random-bands.mjs';

self.addEventListener('message', ({ data: { id, difficulty, seed } }) => {
  try {
    const result = pickCalibrated(gameFor(id), difficulty, seed, (level) =>
      won(id, level, newSession(level))
    );
    self.postMessage(result);
  } catch {
    self.postMessage(null);
  }
});
