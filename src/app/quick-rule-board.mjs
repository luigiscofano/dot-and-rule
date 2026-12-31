import { trackCells } from '../logic/pattern-grids.mjs';
import {
  drawCoverExample,
  drawCircularConnections,
  drawInflowExample,
  drawCascadeExample
} from './quick-rule-special-boards.mjs';
import {
  drawHalfwayExample,
  drawDotClues,
  drawTandemExample,
  drawConnectionsExample,
  drawGridSymbols,
  drawCornerCounts,
  drawTracksExample,
  drawSplitVoteExample,
  drawQuotaExample
} from './quick-rule-grid-content.mjs';
// Monta a geometria comum, delegando apenas o desenho que depende da regra.
export function drawQuickRuleBoard(
  gameId,
  example,
  session,
  kind,
  boxX,
  boxY,
  focus,
  lang,
  drawing
) {
  const { ink, red, teal, paper, faint, shade, drawRectangle, highlightCell } = drawing;
  const level = example.level,
    board = session.board,
    columns = level.w,
    rows = level.h ?? columns,
    highlightColor = kind === 'good' ? teal : red;
  const maxWidth = 184,
    maxHeight = 174;
  let gridX = boxX + (260 - maxWidth) / 2,
    gridY = boxY + 5;
  const baseContext = {
    ...drawing,
    gameId,
    kind,
    boxX,
    boxY,
    focus,
    lang,
    level,
    board,
    columns,
    rows,
    highlightColor,
    gridX,
    gridY
  };
  // Os exemplos mínimos aprovados isolam uma única condição das regras.
  if (gameId === '13' || gameId === '22') return drawCoverExample(baseContext);
  if (gameId === '20') return drawCircularConnections(baseContext);
  if (gameId === '06') return drawInflowExample(baseContext);
  if (gameId === '08') return drawCascadeExample(baseContext);
  let cellSize = Math.min(maxWidth / columns, maxHeight / rows);
  if (['25', '26', '21', '03', '27'].includes(gameId)) cellSize -= 4;
  const boardWidth = columns * cellSize,
    boardHeight = rows * cellSize;
  gridX = boxX + (260 - boardWidth) / 2;
  gridY = boxY + 10 + (174 - boardHeight) / 2 + (gameId === '30' ? 12 : 3);
  const cellCenter = (i) => [
    gridX + ((i % columns) + 0.5) * cellSize,
    gridY + (Math.floor(i / columns) + 0.5) * cellSize
  ];
  const fixed = (i) =>
    gameId === '01'
      ? level.g.includes(i)
      : gameId === '28'
        ? level.g.includes(i)
        : gameId === '03' || gameId === '27'
          ? Object.hasOwn(level.c, i)
          : Object.hasOwn(level.givens ?? {}, i);
  for (let i = 0; i < columns * rows; i++) {
    let [x, y] = cellCenter(i);
    drawRectangle(
      x - cellSize / 2,
      y - cellSize / 2,
      cellSize,
      cellSize,
      fixed(i) ? shade : paper,
      faint,
      0.8
    );
  }
  if (gameId === '26')
    focus = (example.tracks ?? []).flatMap((i) => trackCells(columns, level.g[i]));
  if (['25', '13', '29', '26'].includes(gameId))
    for (const i of focus) {
      if (i >= columns * rows) continue;
      let [x, y] = cellCenter(i);
      highlightCell(x - cellSize / 2, y - cellSize / 2, cellSize, cellSize, highlightColor);
    }
  drawRectangle(gridX, gridY, boardWidth, boardHeight, 'none', ink, 1.6);
  const gridContext = {
    ...baseContext,
    focus,
    gridX,
    gridY,
    cellSize,
    boardWidth,
    boardHeight,
    cellCenter
  };
  if (gameId === '01') drawHalfwayExample(gridContext);
  if (gameId === '03' || gameId === '27') drawDotClues(gridContext);
  if (gameId === '28') drawTandemExample(gridContext);
  if (gameId === '24') drawConnectionsExample(gridContext);
  if (gameId === '07' || gameId === '21') drawGridSymbols(gridContext);
  if (gameId === '25') drawCornerCounts(gridContext);
  if (gameId === '26') drawTracksExample(gridContext);
  if (gameId === '29') drawSplitVoteExample(gridContext);
  if (gameId === '30') drawQuotaExample(gridContext);
  if (!['25', '29', '26'].includes(gameId))
    for (let i of focus) {
      if (i >= columns * rows) continue;
      let [x, y] = cellCenter(i);
      highlightCell(x - cellSize / 2, y - cellSize / 2, cellSize, cellSize, highlightColor);
    }
}
