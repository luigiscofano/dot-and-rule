// Exemplos com geometria própria, antes da grade comum.

export function drawCoverExample({
  board,
  blue,
  boxX,
  boxY,
  highlightColor,
  drawCircle,
  faint,
  gridX,
  gridY,
  rows,
  gameId,
  ink,
  kind,
  level,
  drawLine,
  paper,
  drawRectangle,
  red,
  drawText,
  columns
}) {
  const cell = 50,
    boardWidth = columns * cell,
    boardHeight = rows * cell;
  gridX = boxX + (260 - boardWidth) / 2;
  gridY = boxY + 52;
  const cellCenter = (i) => [
    gridX + ((i % columns) + 0.5) * cell,
    gridY + (Math.floor(i / columns) + 0.5) * cell
  ];
  const used = new Set();
  for (let i = 0; i < columns * rows; i++) {
    let [x, y] = cellCenter(i);
    drawRectangle(x - cell / 2, y - cell / 2, cell, cell, paper, faint, 0.8);
  }
  if (gameId === '13') {
    drawRectangle(
      gridX + cell + 2,
      gridY + 2,
      2 * cell - 4,
      2 * cell - 4,
      kind === 'good' ? 'var(--rule-good-wash)' : 'var(--rule-bad-wash)',
      highlightColor,
      2,
      4,
      'quick-change'
    );
    drawLine(gridX + 2 * cell, gridY, gridX + 2 * cell, gridY + boardHeight, faint, 0.8);
    drawLine(gridX, gridY + cell, gridX + boardWidth, gridY + cell, faint, 0.8);
    const inside = (i) => i % columns === 1 || i % columns === 2;
    for (const [a, v] of Object.entries(board.shapes))
      drawLine(
        ...cellCenter(+a),
        ...cellCenter(v),
        inside(+a) && inside(v) ? highlightColor : blue,
        4
      );
    for (let i = 0; i < columns * rows; i++) drawCircle(...cellCenter(i), 6.5);
    drawRectangle(gridX, gridY, boardWidth, boardHeight, 'none', ink, 1.6);
    drawCircle(gridX + 2 * cell, gridY + cell, 10, paper, ink, 1.4);
    drawText(gridX + 2 * cell, gridY + cell + 5, 1, 14, ink, 700, 'middle');
    return;
  }
  for (const [a, v] of Object.entries(board.shapes)) {
    const ax = +a % columns,
      ay = Math.floor(+a / columns),
      bx = v % columns,
      by = Math.floor(v / columns),
      x1 = Math.min(ax, bx),
      y1 = Math.min(ay, by),
      wide = Math.abs(ax - bx) + 1,
      high = Math.abs(ay - by) + 1;
    for (let r = y1; r < y1 + high; r++)
      for (let j = x1; j < x1 + wide; j++) used.add(r * columns + j);
    drawRectangle(
      gridX + x1 * cell + 3,
      gridY + y1 * cell + 3,
      wide * cell - 6,
      high * cell - 6,
      'var(--rule-link-wash)',
      blue,
      2.5,
      4,
      kind === 'good' ? 'quick-change' : ''
    );
    for (let j = 1; j < wide; j++)
      drawLine(
        gridX + (x1 + j) * cell,
        gridY + y1 * cell + 6,
        gridX + (x1 + j) * cell,
        gridY + (y1 + high) * cell - 6,
        faint,
        0.8
      );
    for (let j = 1; j < high; j++)
      drawLine(
        gridX + x1 * cell + 6,
        gridY + (y1 + j) * cell,
        gridX + (x1 + wide) * cell - 6,
        gridY + (y1 + j) * cell,
        faint,
        0.8
      );
  }
  if (kind === 'bad')
    for (let i = 0; i < columns * rows; i++)
      if (!used.has(i)) {
        let [x, y] = cellCenter(i);
        drawRectangle(
          x - cell / 2 + 3,
          y - cell / 2 + 3,
          cell - 6,
          cell - 6,
          'var(--rule-bad-wash)',
          red,
          2,
          4,
          'quick-change'
        );
        for (let q = -15; q <= 15; q += 8)
          drawLine(
            x - 14 + Math.max(0, q),
            y + 14 - Math.max(0, -q),
            x + 14 + Math.min(0, q),
            y - 14 + Math.max(0, q),
            red,
            0.7
          );
        drawText(x, y + 5, '×', 17, red, 700, 'middle');
      }
  for (const i of level.solid) drawCircle(...cellCenter(i), 8);
  for (const i of level.hollow) drawCircle(...cellCenter(i), 8, paper, ink, 2);
  drawRectangle(gridX, gridY, boardWidth, boardHeight, 'none', ink, 1.6);
  return;
}

export function drawCircularConnections({
  board,
  blue,
  boxX,
  boxY,
  highlightColor,
  drawCircle,
  faint,
  focus,
  ink,
  level,
  drawLine,
  paper,
  drawRectangle,
  shade,
  drawText,
  columns
}) {
  let cx = boxX + 130,
    cy = boxY + 86,
    r = 70;
  drawCircle(cx, cy, r, 'none', faint, 1.5);
  const at = (i) => [
    cx + r * Math.sin((i * 2 * Math.PI) / columns),
    cy - r * Math.cos((i * 2 * Math.PI) / columns)
  ];
  for (const [a, v] of Object.entries(board.shapes)) {
    let [x, y] = at(+a),
      [X, Y] = at(v);
    drawLine(x, y, X, Y, blue, 3);
  }
  level.v.forEach((v, i) => {
    let [x, y] = at(i);
    drawCircle(
      x,
      y,
      13,
      paper,
      focus.includes(i) ? highlightColor : ink,
      1.5,
      focus.includes(i) ? 'quick-change' : ''
    );
    drawText(x, y + 5, v, 15, ink, 700, 'middle');
  });
  level.c.forEach((v, i) => {
    const x = cx + (i - (level.c.length - 1) / 2) * 34;
    drawRectangle(x - 13, boxY + 169, 26, 22, shade, faint, 1, 5);
    drawText(x, boxY + 185, v, 14, ink, 700, 'middle');
  });
  return;
}

export function drawInflowExample({
  drawArrow,
  board,
  blue,
  boxX,
  boxY,
  highlightColor,
  drawCircle,
  focus,
  rows,
  ink,
  kind,
  level,
  drawLine,
  paper,
  red,
  drawText,
  columns
}) {
  const sz = 58,
    cellCenter = (i) => [
      boxX + 130 + ((i % columns) - (columns - 1) / 2) * sz,
      boxY + 90 + (Math.floor(i / columns) - (rows - 1) / 2) * sz
    ];
  level.channels
    .filter(([a, v]) => board.links[a] !== v && board.links[v] !== a)
    .forEach(([a, v]) => {
      let [x, y] = cellCenter(a),
        [X, Y] = cellCenter(v);
      drawLine(x, y, X, Y, 'var(--structure)', 4);
    });
  board.links.forEach((v, i) => {
    if (v < 0) return;
    let [x, y] = cellCenter(i),
      [X, Y] = cellCenter(v);
    let dx = X - x,
      dy = Y - y,
      L = Math.hypot(dx, dy);
    let both = board.links[v] === i,
      n = both ? 5.5 : 0;
    drawArrow(
      x + (dy / L) * n,
      y - (dx / L) * n,
      X + (dy / L) * n,
      Y - (dx / L) * n,
      kind === 'bad' && both ? red : blue,
      3.5,
      0.65,
      both ? 4 : 6
    );
  });
  board.links.forEach((_, i) => {
    let [x, y] = cellCenter(i);
    drawCircle(
      x,
      y,
      14,
      i === level.root ? ink : paper,
      focus.includes(i) ? highlightColor : ink,
      focus.includes(i) ? 2 : 1.5,
      focus.includes(i) ? 'quick-change' : ''
    );
    drawText(
      x,
      y + 5,
      i === level.root ? '0' : (level.clues[i] ?? '·'),
      14,
      i === level.root ? paper : ink,
      600,
      'middle'
    );
  });
  return;
}

export function drawCascadeExample({
  appendSvg,
  board,
  boxX,
  boxY,
  highlightColor,
  faint,
  focus,
  ink,
  level,
  highlightCell,
  paper,
  drawRectangle,
  shade,
  drawSymbol,
  drawText,
  columns
}) {
  let cell = 37,
    y = boxY + 31,
    i = 0;
  appendSvg('<g class="quick-cycle">');
  [0, 1, 2, 0].forEach((v, i) => {
    drawSymbol(boxX + 77 + i * 35, boxY + 14, v, 6);
    if (i < 3) drawText(boxX + 94 + i * 35, boxY + 18, '→', 15, ink, 600, 'middle');
  });
  appendSvg('</g>');
  for (let r = 0; r < columns; r++) {
    for (let j = 0; j < columns - r; j++) {
      let x = boxX + 130 - ((columns - r) * cell) / 2 + j * cell;
      drawRectangle(x, y, cell, cell, Object.hasOwn(level.givens, i) ? shade : paper, faint, 1, 2);
      if (focus.includes(i)) highlightCell(x, y, cell, cell, highlightColor);
      drawSymbol(x + cell / 2, y + cell / 2, level.givens[i] ?? board.shapes[i], 8);
      i++;
    }
    y += cell;
  }
  return;
}
