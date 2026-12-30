// API pública do motor: mantém os mesmos contratos para aplicação, geradores e testes.
export {
  deductionIds,
  dotGames,
  arrowGlyphs,
  distance,
  childShape,
  cascadeTrios,
  cornerTerms,
  sightRay,
  deductionWaves,
  solveDeduction,
  certifyRipple,
  deductionStatus,
  deductionHint,
  isRippleBlocked
} from './deductions-core.mjs';
export { generateDeduction } from './deductions-generation.mjs';
