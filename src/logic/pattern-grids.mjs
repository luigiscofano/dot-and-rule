// API pública do motor: mantém os mesmos contratos para aplicação, geradores e testes.
export {
  patternIds,
  changes,
  singletonSum,
  solveGrid,
  trackCells,
  trackDots,
  solveTracks,
  patternStatus,
  patternHint
} from './pattern-grids-core.mjs';
export { generatePattern } from './pattern-grids-generation.mjs';
