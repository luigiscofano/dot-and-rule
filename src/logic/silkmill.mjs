// API pública do motor: mantém os mesmos contratos para aplicação, geradores e testes.
export { silkMillTiles, silkMillConnections } from './silkmill-core.mjs';
export {
  solveSilkMill,
  silkMillFlow,
  silkMillVictory,
  silkMillDeduction,
  silkMillHint
} from './silkmill-solver.mjs';
export { SILK_SIZES, generateSilkMill } from './silkmill-generation.mjs';
export {
  silkMillFingerprint,
  silkMillSolutionFingerprint,
  silkMillEvidence
} from './silkmill-certification.mjs';
