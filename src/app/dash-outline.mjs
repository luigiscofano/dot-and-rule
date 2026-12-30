// Um único segmento em L por vértice, com braços proporcionais e traços
// intermediários centrados. O SVG não precisa fechar um padrão interrompido
// em um vértice: isso evita a emenda dupla e os pequenos degraus no canto.
const pointAt = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const format = (point) => point.map((v) => Number(v.toFixed(5))).join(' ');

export function outlineSegments(points, { dash = 9, gap = 5 } = {}) {
  if (points.length < 3 || !(dash > 0) || !(gap > 0)) throw new RangeError('Contorno inválido');
  const edges = points.map((a, i) => {
    const b = points[(i + 1) % points.length],
      length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!length) throw new RangeError('Aresta sem comprimento');
    // O mesmo número de intervalos e a mesma proporção em arestas opostas.
    const intervals = Math.max(1, Math.round(length / (dash + gap))),
      fraction = dash / (dash + gap) / intervals;
    return { a, b, intervals, fraction };
  });
  const corners = edges.map((edge, i) => {
    const previous = edges[(i + edges.length - 1) % edges.length];
    return [
      pointAt(previous.a, previous.b, 1 - previous.fraction / 2),
      edge.a,
      pointAt(edge.a, edge.b, edge.fraction / 2)
    ];
  });
  const middle = edges.flatMap(({ a, b, intervals, fraction }) =>
    Array.from({ length: intervals - 1 }, (_, j) => {
      const center = (j + 1) / intervals;
      return [pointAt(a, b, center - fraction / 2), pointAt(a, b, center + fraction / 2)];
    })
  );
  return [...corners, ...middle];
}

export const dashedPolygon = (points, options) =>
  outlineSegments(points, options)
    .map((segment) => 'M' + segment.map(format).join('L'))
    .join(' ');
export const dashedRectangle = (x, y, w, h, options) =>
  dashedPolygon(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h]
    ],
    options
  );
export const solidPolygon = (points) => 'M' + points.map(format).join('L') + 'Z';
