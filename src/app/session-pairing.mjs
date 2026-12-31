// Operações atômicas de ligações e arrastos.
import { perforateDragPair } from '../logic/covers.mjs';
import { commit } from './session-history.mjs';

// Remover uma ligação por qualquer ponta preserva as outras ligações e é
// sempre uma jogada de relaxamento, inclusive no modo assistido.
export function removePair(session, cellIndex) {
  const pair = Object.entries(session.board.shapes).find(
    ([a, b]) => +a === cellIndex || b === cellIndex
  );
  if (!pair) return false;
  const shapes = { ...session.board.shapes };
  delete shapes[pair[0]];
  commit(session, { shapes });
  session.selected = null;
  return true;
}

// Uma única confirmação e uma única entrada no histórico para todo o arrasto;
// a pré-seleção de dois toques não interfere nem é apagada por uma soltura inválida.
export function choosePerforateDrag(level, session, from, to, options) {
  const pair = perforateDragPair(level, session.board.shapes, from, to, options);
  if (!pair) return null;
  if (pair.error) return pair.error;
  commit(session, { shapes: pair.next });
  session.selected = null;
  return null;
}
