// API pública do motor: mantém os mesmos contratos para aplicação, geradores e testes.
export {
  coverIds,
  underpassTerms,
  underpassClue,
  rect,
  seamCells,
  seamCount,
  solveCovers,
  coversWon,
  coversHint,
  chooseCoverPair,
  perforateDragPair,
  pieces as coverPieces
} from './covers-core.mjs';
export { generateCovers } from './covers-generation.mjs';
