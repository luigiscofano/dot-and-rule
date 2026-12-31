// Fachada do renderizador: encaminha cada ID à família de tabuleiro correspondente.
import { crownwakeBoard, silkMillBoard, crownGlyph, silkGlyph } from './new-game-boards.mjs';
import { ringIds } from '../logic/rings.mjs';
import { coverIds } from '../logic/covers.mjs';
import { trailIds } from '../logic/trails.mjs';
import { patternIds } from '../logic/pattern-grids.mjs';
import { placementIds } from '../logic/placement.mjs';
import { symbol, stroke, arrowsByDirection, crossed, slash } from './board-primitives.mjs';
import { tandem, printGrid, clueGrid, placement } from './board-position.mjs';
import { split, cascade, patternGrid, backbeatBoard } from './board-patterns.mjs';
import { flow, slant, pathBoard, trailBoard, coverBoard } from './board-connections.mjs';
import { copiesBoard, quarterBoard, overprintBoard } from './board-rotations.mjs';
import { circularBoard } from './board-circular.mjs';

// O cartão reutiliza o desenho da peça, mas não acrescenta controles ao tabuleiro.
export function renderHintPiece(name, id) {
  if (name === 'crown-piece') return crownGlyph;
  if (name.startsWith('silk-'))
    return silkGlyph(['silk-straight', 'silk-bend', 'silk-mirror'].indexOf(name) + 1);
  const index = ['dot', 'triangle', 'square'].indexOf(name);
  if (index >= 0) return symbol(index);
  if (name === 'cross') return crossed;
  if (name === 'horizontal' || name === 'vertical')
    return id === '21' ? (name === 'vertical' ? '┃' : '━') : stroke(name);
  if (name === 'downward' || name === 'upward') return slash(name === 'upward');
  return arrowsByDirection[name] ?? '';
}

// O renderizador é somente uma projeção das pistas e da jogada atual.
// Cada família mantém sua geometria; aceitação de jogadas e vitória ficam nos motores.
export function renderBoard(id, level, session, t, done) {
  if (id === '31') return crownwakeBoard(level, session, t, done);
  if (id === '32') return silkMillBoard(level, session, t, done);
  if (id === '30') return backbeatBoard(level, session, t, done);
  if (ringIds.includes(id)) return circularBoard(id, level, session, t, done);
  if (coverIds.includes(id)) return coverBoard(id, level, session, t, done);
  if (id === '10') return copiesBoard(level, session, t, done);
  if (id === '14') return quarterBoard(level, session, t, done);
  if (id === '15') return overprintBoard(level, session, t, done);
  if (trailIds.includes(id)) return trailBoard(id, level, session, t, done);
  if (['04', '23', '24'].includes(id)) return pathBoard(id, level, session, t, done);
  if (patternIds.includes(id)) return patternGrid(id, level, session, t, done);
  if (placementIds.includes(id)) return placement(id, level, session, t, done);
  const board = { '01': printGrid, '02': printGrid };
  if (id === '03' || id === '27') return clueGrid(id, level, session, t, done);
  if (id === '08' || id === '25') return (id === '08' ? cascade : slant)(level, session, t, done);
  if (board[id]) return board[id](id, level, session, t, done);
  return (id === '06' ? flow : id === '28' ? tandem : split)(level, session, t, done);
}
