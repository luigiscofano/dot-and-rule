// As duas faixas são os contornos de assets/ampersand.svg separados entre
// suas duas pontas. Cada lado é uma sequência de Béziers quadráticas.
const contours = [
  [
    [
      [0.31, 3.96, -0.22, 3.96, -0.575, 3.545],
      [-0.575, 3.545, -0.93, 3.13, -0.94, 2.27],
      [-0.94, 2.27, -0.94, 1.16, -0.28, 0.075],
      [-0.28, 0.075, 0.38, -1.01, 1.83, -2.1],
      [1.83, -2.1, 6.69, -5.895, 11.55, -9.69],
      [11.55, -9.69, 12.13, -10.18, 12.47, -10.59],
      [12.47, -10.59, 12.81, -11.0, 12.96, -11.395],
      [12.96, -11.395, 13.11, -11.79, 13.1, -12.22],
      [13.1, -12.22, 13.1, -12.61, 12.93, -12.895],
      [12.93, -12.895, 12.76, -13.18, 12.59, -13.44],
      [12.59, -13.44, 12.42, -13.7, 12.42, -14.01],
      [12.42, -14.01, 12.41, -14.39, 12.69, -14.675],
      [12.69, -14.675, 12.97, -14.96, 13.45, -14.97]
    ],
    [
      [0.31, 3.96, 0.76, 3.95, 1.05, 3.675],
      [1.05, 3.675, 1.34, 3.4, 1.34, 3.03],
      [1.34, 3.03, 1.34, 2.71, 1.155, 2.475],
      [1.155, 2.475, 0.97, 2.24, 0.785, 1.95],
      [0.785, 1.95, 0.6, 1.66, 0.6, 1.21],
      [0.6, 1.21, 0.6, 0.71, 0.77, 0.205],
      [0.77, 0.205, 0.94, -0.3, 1.34, -0.815],
      [1.34, -0.815, 1.74, -1.33, 2.43, -1.87],
      [2.43, -1.87, 7.215, -5.605, 12.0, -9.34],
      [12.0, -9.34, 13.01, -10.12, 13.605, -10.77],
      [13.605, -10.77, 14.2, -11.42, 14.465, -12.045],
      [14.465, -12.045, 14.73, -12.67, 14.73, -13.36],
      [14.73, -13.36, 14.72, -14.11, 14.355, -14.54],
      [14.355, -14.54, 13.99, -14.97, 13.45, -14.97]
    ]
  ],
  [
    [
      [11.14, -6.24, 11.67, -6.24, 11.975, -5.91],
      [11.975, -5.91, 12.28, -5.58, 12.27, -4.94],
      [12.27, -4.94, 12.25, -3.92, 11.825, -2.99],
      [11.825, -2.99, 11.4, -2.06, 10.615, -1.34],
      [10.615, -1.34, 9.83, -0.62, 8.73, -0.2],
      [8.73, -0.2, 7.63, 0.22, 6.26, 0.22],
      [6.26, 0.22, 4.58, 0.22, 3.435, -0.47],
      [3.435, -0.47, 2.29, -1.16, 1.81, -2.405],
      [1.81, -2.405, 1.33, -3.65, 1.63, -5.32],
      [1.63, -5.32, 1.86, -6.57, 2.445, -7.605],
      [2.445, -7.605, 3.03, -8.64, 3.89, -9.395],
      [3.89, -9.395, 4.75, -10.15, 5.815, -10.565],
      [5.815, -10.565, 6.88, -10.98, 8.06, -10.98],
      [8.06, -10.98, 9.05, -10.98, 9.775, -10.65],
      [9.775, -10.65, 10.5, -10.32, 10.89, -9.755],
      [10.89, -9.755, 11.28, -9.19, 11.26, -8.51],
      [11.26, -8.51, 11.25, -8.16, 11.11, -7.935],
      [11.11, -7.935, 10.97, -7.71, 10.67, -7.69],
      [10.67, -7.69, 10.2, -7.67, 9.715, -7.465],
      [9.715, -7.465, 9.23, -7.26, 8.61, -6.83]
    ],
    [
      [11.14, -6.24, 10.78, -6.24, 10.51, -6.08],
      [10.51, -6.08, 10.24, -5.92, 10.095, -5.665],
      [10.095, -5.665, 9.95, -5.41, 9.94, -5.13],
      [9.94, -5.13, 9.93, -4.82, 10.01, -4.56],
      [10.01, -4.56, 10.09, -4.3, 10.17, -4.03],
      [10.17, -4.03, 10.25, -3.76, 10.24, -3.39],
      [10.24, -3.39, 10.23, -2.81, 9.97, -2.295],
      [9.97, -2.295, 9.71, -1.78, 9.26, -1.38],
      [9.26, -1.38, 8.81, -0.98, 8.22, -0.75],
      [8.22, -0.75, 7.63, -0.52, 6.95, -0.52],
      [6.95, -0.52, 5.88, -0.52, 5.13, -1.08],
      [5.13, -1.08, 4.38, -1.64, 4.07, -2.75],
      [4.07, -2.75, 3.76, -3.86, 4.0, -5.5],
      [4.0, -5.5, 4.22, -7.02, 4.76, -8.105],
      [4.76, -8.105, 5.3, -9.19, 6.035, -9.77],
      [6.035, -9.77, 6.77, -10.35, 7.58, -10.35],
      [7.58, -10.35, 8.33, -10.35, 8.685, -9.84],
      [8.685, -9.84, 9.04, -9.33, 9.01, -8.37],
      [9.01, -8.37, 8.98, -7.87, 8.87, -7.485],
      [8.87, -7.485, 8.76, -7.1, 8.61, -6.83]
    ]
  ]
];

// A barra sobe primeiro; o laço entra pelo lado oposto, contorna o vazio e
// termina perto do cruzamento. O corpo se estende pelas mesmas curvas.
const rhythm = [
  [
    [330, 0.025, 0.025, -5, 2.1],
    [490, 0.07, 0.26, -3.2, 1.3],
    [775, 0.31, 0.61, -1, 0.42],
    [1030, 0.49, 0.91, 0, 0],
    [1250, 0.3, 1, 0, 0],
    [1510, 0, 1, 0, 0]
  ],
  [
    [440, 0.025, 0.025, 4.4, -1.7],
    [625, 0.05, 0.23, 3.1, -0.95],
    [860, 0.24, 0.56, 1.15, -0.32],
    [1100, 0.43, 0.87, 0, 0],
    [1335, 0.2, 1, 0, 0],
    [1540, 0, 1, 0, 0]
  ]
];

const lerp = (a, b, t) => a + (b - a) * t;
function point(q, t) {
  return [
    lerp(lerp(q[0], q[2], t), lerp(q[2], q[4], t), t),
    lerp(lerp(q[1], q[3], t), lerp(q[3], q[5], t), t)
  ];
}
function measure(side) {
  // A associação entre os lados usa distância, não a quantidade de nós do SVG.
  // Assim o corpo mantém a espessura mesmo nos trechos com mais curvas curtas.
  let length = 0;
  const cuts = side.map((q) => {
    const a = length;
    let p = point(q, 0);
    for (let i = 1; i <= 12; i++) {
      const n = point(q, i / 12);
      length += Math.hypot(n[0] - p[0], n[1] - p[1]);
      p = n;
    }
    return { q, a, b: length };
  });
  return cuts.map(({ q, a, b }) => ({ q, a: a / length, b: b / length }));
}
const outlines = contours.map((sides) => sides.map(measure));

function trim(side, start, end) {
  const sections = [];
  for (const { q, a, b } of side) {
    if (b <= start || a >= end) continue;
    const lo = Math.max(0, (start - a) / (b - a)),
      hi = Math.min(1, (end - a) / (b - a));
    const first = point(q, lo),
      last = point(q, hi);
    const middle = [
      first[0] + (hi - lo) * lerp(q[2] - q[0], q[4] - q[2], lo),
      first[1] + (hi - lo) * lerp(q[3] - q[1], q[5] - q[3], lo)
    ];
    sections.push([first, middle, last]);
  }
  return sections;
}

const numeric = (n) => Number(n.toFixed(5));
const xy = (p) => p.map(numeric).join(' ');
function ribbon(sides, start, end) {
  if (end <= start) return '';
  const [outer, inner] = sides.map((side) => trim(side, start, end));
  if (!outer.length || !inner.length) return '';
  const curve = ([, control, to]) => 'Q' + xy(control) + ' ' + xy(to);
  // O retorno pelo lado oposto fecha a mesma faixa. No último quadro, as
  // pontas coincidem e o contorno coincide integralmente com a matriz.
  return (
    'M' +
    xy(outer[0][0]) +
    outer.map(curve).join('') +
    'L' +
    xy(inner.at(-1)[2]) +
    inner
      .reverse()
      .map(([a, c, b]) => curve([b, c, a]))
      .join('') +
    'Z'
  );
}
function pose(keys, milliseconds) {
  const i = keys.findIndex((k) => milliseconds < k[0]);
  if (i <= 0) return i === 0 ? keys[0].slice(1) : keys.at(-1).slice(1);
  const prior = keys[i - 1],
    next = keys[i],
    weight = (milliseconds - prior[0]) / (next[0] - prior[0]);
  return prior.slice(1).map((p, k) => lerp(p, next[k + 1], weight));
}

export function openingInkFrame(milliseconds) {
  return outlines.map((sides, i) => {
    const [start, end, x, y] = pose(rhythm[i], milliseconds);
    return { d: ribbon(sides, start, end), x: numeric(x), y: numeric(y) };
  });
}

export function paintOpeningInk(paths, milliseconds) {
  openingInkFrame(milliseconds).forEach(({ d, x, y }, i) => {
    paths[i].setAttribute('d', d);
    paths[i].setAttribute('transform', 'translate(' + x + ' ' + y + ')');
  });
}
