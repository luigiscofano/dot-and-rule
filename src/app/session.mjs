// Fachada pública da sessão: mantém os imports existentes sem acoplar persistência, regras e geração.
export {
  games,
  legacyDifficulties,
  difficulties,
  languages,
  gameFor,
  campaignKey,
  campaignRevision,
  validSavedKey,
  getLevel
} from './session-catalog.mjs';
export {
  defaultPlayPreferences,
  readPlayPreferences,
  readSave,
  recordCompletion,
  mergeLatestPersonalBests,
  writeSave
} from './session-storage.mjs';
export { newSession, undo, redo } from './session-history.mjs';
export { tandemPairs, tandemBlocked } from './session-tandem.mjs';
export { choosePerforateDrag } from './session-pairing.mjs';
export { setDotMark, chooseCell, chooseShape } from './session-moves.mjs';
export { hint, won } from './session-evaluation.mjs';
