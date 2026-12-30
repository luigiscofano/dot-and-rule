// Fachada da impressão: mantém a API existente e separa catálogo, renderização, publicação e saída.
export {
  printGameIds,
  canPrintPhase,
  canPrintFromBoard,
  printPhaseLabel
} from './print-catalog.mjs';
export { solutionForPrint } from './print-board-render.mjs';
export {
  printablePhase,
  printableBooklet,
  magazineLabels,
  magazineKeys,
  mixedMagazineIds,
  mixedMagazine,
  printableMagazine
} from './print-publications.mjs';
export { printPhase, printSheets } from './print-output.mjs';
