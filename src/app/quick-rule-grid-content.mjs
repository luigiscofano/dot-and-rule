// Camadas de pistas e marcas específicas de cada família, sobre a grade comum.
import { tandemPairs } from './session.mjs';
import { trackDots } from '../logic/pattern-grids.mjs';
export function drawHalfwayExample({
  board,
  drawCircle,
  cellSize,
  gridX,
  gridY,
  boardHeight,
  level,
  drawLine,
  cellCenter,
  red,
  boardWidth
}) {
  level.g.forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.17));
  board.dots.forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.17, red));
  if (level.axis === 'v')
    drawLine(gridX + boardWidth / 2, gridY, gridX + boardWidth / 2, gridY + boardHeight, red, 3);
  else if (level.axis === 'h')
    drawLine(gridX, gridY + boardHeight / 2, gridX + boardWidth, gridY + boardHeight / 2, red, 3);
}

export function drawDotClues({
  board,
  boxX,
  drawCircle,
  cellSize,
  drawDirection,
  gridY,
  boardHeight,
  gameId,
  ink,
  level,
  lang,
  cellCenter,
  red,
  drawText
}) {
  for (const [k, v] of Object.entries(level.c)) {
    let [x, y] = cellCenter(+k);
    if (gameId === '03') drawText(x, y + 5, v, cellSize * 0.32, ink, 600, 'middle');
    else {
      drawDirection(x - cellSize * 0.16, y, v[0], ink, cellSize * 0.13);
      drawText(x + cellSize * 0.18, y + 5, v[1], cellSize * 0.31, ink, 600, 'middle');
    }
  }
  board.dots.forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.18, red));
  drawText(
    boxX + 130,
    gridY + boardHeight + 18,
    ({ en: 'Dots', 'pt-BR': 'Pontos', es: 'Puntos', fr: 'Points' }[lang] ?? 'Dots') +
      ': ' +
      board.dots.length +
      ' / ' +
      level.count,
    13,
    ink,
    500,
    'middle'
  );
}

export function drawTandemExample({
  board,
  drawCircle,
  cellSize,
  rows,
  ink,
  level,
  drawLine,
  cellCenter,
  red,
  columns
}) {
  for (let i = 0; i < columns * rows; i++) {
    let [x, y] = cellCenter(i);
    if (i % columns < columns - 1 && level.z[i] !== level.z[i + 1])
      drawLine(x + cellSize / 2, y - cellSize / 2, x + cellSize / 2, y + cellSize / 2, ink, 2.8);
    if (i + columns < columns * rows && level.z[i] !== level.z[i + columns])
      drawLine(x - cellSize / 2, y + cellSize / 2, x + cellSize / 2, y + cellSize / 2, ink, 2.8);
  }
  const dots = new Set([...level.g, ...board.dots]);
  tandemPairs(level, board.dots).forEach(([a, v]) =>
    drawLine(...cellCenter(a), ...cellCenter(v), red, 5)
  );
  dots.forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.16, ink));
}

export function drawConnectionsExample({
  appendSvg,
  board,
  blue,
  drawCircle,
  cellSize,
  gridX,
  gridY,
  ink,
  level,
  drawLine,
  paper,
  cellCenter
}) {
  for (const [a, v] of Object.entries(board.shapes)) {
    let [x, y] = cellCenter(+a),
      [X, Y] = cellCenter(v);
    drawLine(x, y, X, Y, blue, 3.4);
  }
  level.solid.forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.13));
  (level.hollow ?? []).forEach((i) => drawCircle(...cellCenter(i), cellSize * 0.13, paper, ink, 2));
  level.c.forEach(([j, r]) => {
    let x = gridX + (j * cellSize) / 2 + cellSize / 2,
      y = gridY + (r * cellSize) / 2 + cellSize / 2;
    appendSvg(
      `<path d="M${x} ${y - 7} L${x - 7} ${y} L${x} ${y + 7} L${x + 7} ${y}Z" fill="none" stroke="${paper}" stroke-width="4"/><path d="M${x} ${y - 7} L${x - 7} ${y} L${x} ${y + 7} L${x + 7} ${y}Z" fill="none" stroke="${ink}" stroke-width="1.8"/>`
    );
  });
}

export function drawGridSymbols({
  board,
  cellSize,
  gridX,
  gridY,
  rows,
  gameId,
  ink,
  level,
  drawLine,
  cellCenter,
  drawText,
  columns
}) {
  for (let i = 0; i < columns * rows; i++) {
    let [x, y] = cellCenter(i);
    if (gameId === '07' && Object.hasOwn(level.c, i)) {
      drawText(x, y + 6, level.c[i], 17, ink, 600, 'middle');
      continue;
    }
    let v = level.givens?.[i] ?? board.shapes[i];
    if (v === undefined) continue;
    let vertical = gameId === '07' ? v === 1 : v === 0;
    drawLine(
      x - (vertical ? 0 : cellSize * 0.31),
      y - (vertical ? cellSize * 0.31 : 0),
      x + (vertical ? 0 : cellSize * 0.31),
      y + (vertical ? cellSize * 0.31 : 0),
      ink,
      4.3
    );
  }
  if (gameId === '21')
    level.c.forEach((n, i) =>
      i < columns
        ? drawText(gridX - 9, gridY + (i + 0.5) * cellSize + 5, n, 13, ink, 600, 'middle')
        : drawText(gridX + (i - columns + 0.5) * cellSize, gridY - 6, n, 13, ink, 600, 'middle')
    );
}

export function drawCornerCounts({
  board,
  drawCircle,
  cellSize,
  gridX,
  gridY,
  ink,
  level,
  drawLine,
  paper,
  cellCenter,
  drawText,
  columns
}) {
  for (let i = 0; i < columns * columns; i++) {
    let [x, y] = cellCenter(i),
      v = board.shapes[i];
    if (v !== undefined)
      drawLine(
        x - cellSize / 2,
        y + (v ? cellSize / 2 : -cellSize / 2),
        x + cellSize / 2,
        y + (v ? -cellSize / 2 : cellSize / 2),
        ink,
        2.5
      );
  }
  for (const [i, v] of Object.entries(level.c)) {
    let x = gridX + (i % (columns + 1)) * cellSize,
      y = gridY + Math.floor(i / (columns + 1)) * cellSize;
    drawCircle(x, y, 9, paper, ink, 1);
    drawText(x, y + 4, v, 11, ink, 600, 'middle');
  }
}

export function drawTracksExample({
  board,
  drawCircle,
  cellSize,
  drawDirection,
  gridX,
  gridY,
  boardHeight,
  ink,
  level,
  paper,
  cellCenter,
  columns
}) {
  const values = trackDots(level, board.dots);
  values.forEach((v, i) =>
    drawCircle(...cellCenter(i), cellSize * 0.18, v ? ink : paper, ink, 1.5)
  );
  level.g.forEach((d, i) => {
    let loc = d % columns,
      dir = d < columns ? 2 : d < 2 * columns ? 0 : 7,
      x =
        d < columns
          ? gridX + (loc + 0.5) * cellSize
          : d < 2 * columns
            ? gridX - 13
            : gridX + (loc + 0.5) * cellSize,
      y =
        d < columns
          ? gridY - 13
          : d < 2 * columns
            ? gridY + (loc + 0.5) * cellSize
            : gridY + boardHeight + 13;
    drawCircle(x, y, 11, board.dots.includes(i) ? ink : paper, ink, 1);
    drawDirection(x, y, dir, board.dots.includes(i) ? paper : ink, 6);
  });
}

export function drawSplitVoteExample({
  board,
  drawCircle,
  cellSize,
  gridX,
  gridY,
  rows,
  ink,
  level,
  paper,
  cellCenter,
  drawSymbol,
  drawText,
  columns
}) {
  for (let i = 0; i < columns * rows; i++)
    drawSymbol(...cellCenter(i), level.givens[i] ?? board.shapes[i], cellSize * 0.16);
  Object.entries(level.q).forEach(([i, n]) => {
    let x = gridX + ((+i % columns) + 1) * cellSize,
      y = gridY + (Math.floor(+i / columns) + 1) * cellSize;
    drawCircle(x, y, 9, paper, ink, 1);
    drawText(x, y + 4, ['', '●', '=', '△'][n], 11, ink, 700, 'middle');
  });
}

export function drawQuotaExample({
  board,
  drawCircle,
  cellSize,
  gridX,
  gridY,
  rows,
  ink,
  level,
  cellCenter,
  drawText,
  columns,
  boardWidth
}) {
  for (let i = 0; i < columns * rows; i++) {
    let v = level.givens[i] ?? board.shapes[i];
    if (v === 0) drawCircle(...cellCenter(i), cellSize * 0.17);
    else if (v === 1)
      drawText(cellCenter(i)[0], cellCenter(i)[1] + 5, '×', 18, 'var(--fade)', 700, 'middle');
  }
  level.quotas.forEach((n, i) =>
    drawText(gridX + (i + 0.5) * cellSize, gridY - 8, n, 12, ink, 600, 'middle')
  );
  for (let r = 0; r < rows; r++) {
    let count = 0;
    for (let j = 0; j < columns; j++)
      if ((level.givens[r * columns + j] ?? board.shapes[r * columns + j]) === 0) count++;
    drawText(gridX + boardWidth + 8, gridY + (r + 0.5) * cellSize + 4, count + '/3', 11, ink, 600);
  }
}
