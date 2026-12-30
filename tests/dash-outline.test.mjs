import assert from 'node:assert/strict';
import test from 'node:test';
import {
  outlineSegments,
  dashedPolygon,
  dashedRectangle,
  solidPolygon
} from '../src/app/dash-outline.mjs';

const close = (a, b) => Math.abs(a - b) < 1e-8;
const length = ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]);

// Cada vértice tem exatamente uma junção; a projeção dos traços na aresta
// comprova espaçamento uniforme sem sobreposição, inclusive no fechamento.
function checkPolygon(points, options) {
  const segments = outlineSegments(points, options),
    n = points.length;
  for (const [i, a] of points.entries()) {
    const b = points[(i + 1) % n],
      L = length([a, b]);
    const project = (p) => ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L;
    const lies = (p) =>
      Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) < 1e-7 &&
      project(p) >= -1e-7 &&
      project(p) <= L + 1e-7;
    assert.deepEqual(segments[i][1], a);
    const intervals = [
      [0, project(segments[i][2])],
      [project(segments[(i + 1) % n][0]), L],
      ...segments
        .slice(n)
        .filter((seg) => seg.every(lies))
        .map((seg) => seg.map(project).sort((x, y) => x - y))
    ].sort((x, y) => x[0] - y[0]);
    assert.ok(close(intervals[0][1] - intervals[0][0], intervals.at(-1)[1] - intervals.at(-1)[0]));
    const gaps = intervals.slice(1).map((range, j) => range[0] - intervals[j][1]);
    assert.ok(
      gaps.every((gap) => gap > 0 && close(gap, gaps[0])),
      'espaçamento uniforme e positivo'
    );
    assert.ok(
      intervals.slice(1, -1).every((r) => close(r[1] - r[0], 2 * intervals[0][1])),
      'traços internos iguais'
    );
  }
  const d = dashedPolygon(points, options);
  assert.equal((d.match(/M/g) ?? []).length, segments.length);
  assert.equal((d.match(/Z/g) ?? []).length, 0, 'sem fechamento de traço interrompido');
}

test('contornos Perforate de todas as larguras e alturas têm cantos simétricos e espaços uniformes', () => {
  for (let w = 1; w <= 12; w++)
    for (let h = 1; h <= 12; h++) {
      const points = [
          [0.1, 0.1],
          [w - 0.1, 0.1],
          [w - 0.1, h - 0.1],
          [0.1, h - 0.1]
        ],
        options = { dash: 0.12, gap: 0.08 };
      checkPolygon(points, options);
      assert.equal(
        dashedRectangle(0.1, 0.1, w - 0.2, h - 0.2, options),
        dashedPolygon(points, options)
      );
    }
});

test('losangos e as duas partes de cada eixo do Mirror Line têm junções únicas', () => {
  const polygons = [
    [
      [20, 2],
      [38, 20],
      [20, 38],
      [2, 20]
    ],
    [
      [14, 14],
      [40, 14],
      [40, 86],
      [14, 86]
    ],
    [
      [60, 14],
      [86, 14],
      [86, 86],
      [60, 86]
    ],
    [
      [14, 14],
      [86, 14],
      [86, 40],
      [14, 40]
    ],
    [
      [14, 60],
      [86, 60],
      [86, 86],
      [14, 86]
    ],
    [
      [38, 14],
      [86, 14],
      [86, 62]
    ],
    [
      [14, 38],
      [14, 86],
      [62, 86]
    ],
    [
      [14, 14],
      [62, 14],
      [14, 62]
    ],
    [
      [86, 38],
      [86, 86],
      [38, 86]
    ]
  ];
  for (const polygon of polygons) {
    checkPolygon(polygon, { dash: 9, gap: 5 });
    assert.match(solidPolygon(polygon), /^M.*Z$/);
  }
  checkPolygon(polygons[0], { dash: 5, gap: 5 });
});
