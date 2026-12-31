// Primitivas vetoriais e paleta do exemplo. Cada chamada possui sua própria lista de fragmentos.
export function createQuickRuleDrawing() {
  const ink = 'var(--ink)',
    red = 'var(--red)',
    blue = 'var(--rule-link)',
    teal = 'var(--rule-positive)',
    paper = 'var(--paper)',
    faint = 'var(--fine)',
    shade = 'var(--wash)';
  const fragments = [];
  const appendSvg = (s) => fragments.push(s);
  const escapeText = (s) =>
    String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const drawText = (
    x,
    y,
    s,
    size = 15,
    color = ink,
    weight = 400,
    anchor = 'start',
    family = 'Arial'
  ) =>
    appendSvg(
      `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${escapeText(s)}</text>`
    );
  const drawLine = (x, y, X, Y, color = ink, width = 2, dash = '') =>
    appendSvg(
      `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`
    );
  const drawRectangle = (x, y, w, h, fill = 'none', stroke = 'none', width = 1, r = 0, cls = '') =>
    appendSvg(
      `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
    );
  const drawCircle = (x, y, r, fill = ink, stroke = 'none', width = 1, cls = '') =>
    appendSvg(
      `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
    );
  const drawTriangle = (x, y, r) =>
    appendSvg(
      `<path d="M${x} ${y - r} L${x - r} ${y + r * 0.8} L${x + r} ${y + r * 0.8} Z" fill="${ink}"/>`
    );
  const drawSymbol = (x, y, v, r) =>
    v === 0
      ? drawCircle(x, y, r)
      : v === 1
        ? drawTriangle(x, y, r)
        : drawRectangle(x - r, y - r, r * 2, r * 2, 'none', ink, 2.4);
  const highlightCell = (x, y, w, h, c) => {
    drawRectangle(x + 3, y + 3, w - 6, h - 6, 'none', c, 2, 3, 'quick-change');
  };
  const drawArrow = (x, y, X, Y, c = blue, width = 3, head = 0.42, wing = 6) => {
    drawLine(x, y, X, Y, c, width);
    let dx = X - x,
      dy = Y - y,
      L = Math.hypot(dx, dy),
      cx = x + dx * head,
      cy = y + dy * head;
    dx /= L;
    dy /= L;
    drawLine(cx - dx * 7 + dy * wing, cy - dy * 7 - dx * wing, cx, cy, c, width);
    drawLine(cx - dx * 7 - dy * wing, cy - dy * 7 + dx * wing, cx, cy, c, width);
  };
  // Setas desenhadas como vetores, inclusive diagonais; não dependem dos glifos
  // disponíveis no aparelho e permanecem legíveis nos cartões pequenos.
  const drawDirection = (x, y, d, color, size = 7) => {
    const angle = (d * Math.PI) / 4,
      dx = Math.cos(angle),
      dy = Math.sin(angle);
    const X = x + dx * size,
      Y = y + dy * size;
    drawLine(x - dx * size, y - dy * size, X, Y, color, 1.7);
    drawLine(
      X - dx * size * 0.72 + dy * size * 0.55,
      Y - dy * size * 0.72 - dx * size * 0.55,
      X,
      Y,
      color,
      1.7
    );
    drawLine(
      X - dx * size * 0.72 - dy * size * 0.55,
      Y - dy * size * 0.72 + dx * size * 0.55,
      X,
      Y,
      color,
      1.7
    );
  };
  return {
    ink,
    red,
    blue,
    teal,
    paper,
    faint,
    shade,
    fragments,
    appendSvg,
    drawText,
    drawLine,
    drawRectangle,
    drawCircle,
    drawSymbol,
    highlightCell,
    drawArrow,
    drawDirection
  };
}
