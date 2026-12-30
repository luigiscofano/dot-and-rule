// API pública do motor: mantém os mesmos contratos para aplicação, geradores e testes.
export {
  crownwakeDistance,
  solveCrownwake,
  crownwakeWon,
  crownwakeDeduction,
  crownwakeHint
} from './crownwake-core.mjs';
export { crownwakeFingerprint, crownwakeSolutionFingerprint } from './crownwake-certification.mjs';
export { generateCrownwake } from './crownwake-generation.mjs';
