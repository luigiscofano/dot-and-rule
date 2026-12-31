import { rotate, solveRotation } from '../logic/rotation-prints.mjs';
import { solveRings } from '../logic/rings.mjs';
import { solveGrid, solveTracks } from '../logic/pattern-grids.mjs';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const step = 22;
const at = (i, w) => [((i % w) + 0.5) * step, (Math.floor(i / w) + 0.5) * step];
const segment = (x1, y1, x2, y2, width = 1) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#151515" stroke-width="${width}"/>`;
const circle = (x, y, r, fill = '#fff', stroke = '#151515', weight = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${weight}"/>`;
const box = (x, y, w, h, fill = 'none', stroke = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}"/>`;
const label = (x, y, value, size = 10, bold = false) =>
  `<text x="${x}" y="${y}" dy=".34em" text-anchor="middle" font-size="${size}" font-weight="${bold ? 'bold' : 'normal'}">${value}</text>`;
const translate = (x, y, markup) => `<g transform="translate(${x} ${y})">${markup}</g>`;
const figure = (x, y, w, h, markup) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true" fill="#151515" font-family="Arial,sans-serif">${markup}</svg>`;

function grid(w) {
  const edge = w * step;
  return range(w + 1)
    .map((i) => {
      const p = i * step,
        weight = i === 0 || i === w ? 1.25 : 0.6;
      return segment(p, 0, p, edge, weight) + segment(0, p, edge, p, weight);
    })
    .join('');
}

function drawMisprint({ w, prints }, solution) {
  const edge = w * step,
    across = edge + 14,
    down = edge + 24;
  const copies = prints
    .map((ink, j) => {
      const dots = ink.map((i) => circle(...at(i, w), step * 0.25, '#151515', 'none')).join('');
      // O motor guarda o erro no eixo original; o papel aponta a casa na cópia girada.
      const error = solution
        ? circle(...at(rotate(solution[j], w, j), w), step * 0.4, 'none', '#151515', 1.8)
        : '';
      return translate(
        (j % 2) * across,
        Math.floor(j / 2) * down,
        grid(w) + dots + error + label(edge / 2, edge + 10, j * 90 + '°', 12, true)
      );
    })
    .join('');
  return figure(-3, -3, 2 * edge + 20, 2 * edge + 46, copies);
}

function drawDial({ w, v, c }, solution) {
  const radius = Math.max(58, w * 5);
  const positions = range(w).map((i) => {
    const angle = (i * 2 * Math.PI) / w - Math.PI / 2;
    return [+(radius * Math.cos(angle)).toFixed(3), +(radius * Math.sin(angle)).toFixed(3)];
  });
  const ring = circle(0, 0, radius, 'none', '#888', 0.6);
  const links = Object.entries(solution ?? {})
    .map(([a, b]) => segment(...positions[+a], ...positions[b], 1.8))
    .join('');
  const nodes = positions.map(([x, y], i) => circle(x, y, 9) + label(x, y, v[i], 9, true)).join('');
  const sums = c
    .map((value, j) => {
      const x = (j - (c.length - 1) / 2) * 24;
      return (
        box(x - 10, radius + 17, 20, 14, '#eee', '#777') + label(x, radius + 24, value, 10, true)
      );
    })
    .join('');
  const extent = Math.max(radius + 12, c.length * 12 + 2);
  return figure(-extent, -radius - 12, 2 * extent, 2 * radius + 46, ring + links + nodes + sums);
}

function drawWave({ w, c, givens }, solution) {
  const edge = w * step;
  const cells = range(w * w)
    .map((i) => {
      const preset = Object.hasOwn(givens, i),
        value = preset ? givens[i] : solution?.[i];
      if (value === undefined) return '';
      const [x, y] = at(i, w);
      return (
        (preset
          ? box(x - step / 2 + 0.8, y - step / 2 + 0.8, step - 1.6, step - 1.6, '#e9e9e9')
          : '') + label(x, y, value, 12, preset)
      );
    })
    .join('');
  const clues = range(w)
    .map(
      (i) =>
        label(-10, at(i * w, w)[1], c[i], 10, true) + label(at(i, w)[0], -10, c[w + i], 10, true)
    )
    .join('');
  return figure(-22, -22, edge + 25, edge + 25, cells + grid(w) + clues);
}

function drawTracks({ w, g, v }, solution) {
  const edge = w * step,
    active = new Set(solution ?? []);
  const dots = v
    .map((bit, i) => (bit ? circle(...at(i, w), step * 0.22, '#151515', 'none') : ''))
    .join('');
  const switches = g
    .map((track, i) => {
      const slot = track % w,
        middle = (slot + 0.5) * step;
      const [x, y] =
        track < w ? [middle, -11] : track < 2 * w ? [-11, middle] : [middle, edge + 11];
      // O quadrado na borda vira caixa de seleção; embaixo indica a diagonal ↗.
      const checkbox = box(x - 6.5, y - 6.5, 13, 13, '#fff', '#151515');
      const mark = active.has(i)
        ? segment(x - 3.5, y - 3.5, x + 3.5, y + 3.5, 1.6) +
          segment(x - 3.5, y + 3.5, x + 3.5, y - 3.5, 1.6)
        : '';
      return checkbox + mark;
    })
    .join('');
  return figure(-22, -22, edge + 25, edge + 44, grid(w) + dots + switches);
}

export const printPatterns = Object.freeze({
  '10': {
    solve: (level) => solveRotation('10', level, { limit: 1 })[0] ?? null,
    draw: drawMisprint,
    rules: [
      'Circle the one printing error on each copy, whether a dot was added or omitted. The copies are turned clockwise by the angles shown. Compare corresponding squares: three copies agree wherever one differs.',
      'Circule o único erro de impressão em cada cópia, seja um ponto a mais ou a menos. Os giros indicados são no sentido horário. Compare as casas correspondentes: onde uma cópia diverge, as outras três concordam.',
      'Rodea el único error de impresión de cada copia, ya sea un punto añadido u omitido. Los giros indicados son en sentido horario. Compara las casillas correspondientes: donde una copia difiere, las otras tres coinciden.',
      'Entourez l’unique erreur d’impression de chaque copie, un point en trop ou manquant. Les angles indiquent des rotations horaires. Comparez les cases correspondantes : là où une copie diffère, les trois autres concordent.'
    ]
  },
  '20': {
    solve: (level) => solveRings('20', level, { limit: 1 })[0] ?? null,
    draw: drawDial,
    rules: [
      'Join every number to one other number with a straight line. Lines must not cross. The two numbers on each line add to one of the totals below; use every listed total exactly once.',
      'Ligue cada número a um único outro com um segmento reto. Os segmentos não podem se cruzar. A soma dos números nas pontas deve ser um dos totais abaixo; use cada ocorrência da lista uma vez.',
      'Une cada número con otro mediante un segmento recto. Los segmentos no pueden cruzarse. La suma de los dos extremos debe ser uno de los totales de abajo; usa cada total de la lista una vez.',
      'Reliez chaque nombre à un autre par un segment droit. Les segments ne se croisent pas. La somme des deux extrémités doit figurer dans la liste du bas ; utilisez chaque total indiqué une fois.'
    ]
  },
  '21': {
    solve: (level) => solveGrid('21', level, {}, { limit: 1, budget: 90000 }).solutions[0] ?? null,
    draw: drawWave,
    rules: [
      'Fill the blank squares with 0 or 1 and keep the printed numbers. The clue at each row or column counts how many times two consecutive squares in that line differ.',
      'Preencha as casas vazias com 0 ou 1, sem alterar os números impressos. A pista na borda indica quantas vezes duas casas consecutivas daquela linha ou coluna têm números diferentes.',
      'Rellena las casillas vacías con 0 o 1 sin cambiar los números impresos. La pista del borde indica cuántas veces dos casillas consecutivas de esa fila o columna tienen números distintos.',
      'Remplissez les cases vides avec 0 ou 1 sans modifier les nombres imprimés. L’indice au bord indique combien de paires de cases consécutives de cette ligne ou colonne contiennent des nombres différents.'
    ]
  },
  '26': {
    solve: (level) => solveTracks(level).solution,
    draw: drawTracks,
    rules: [
      'Mark the border boxes of the tracks you choose. A box at the top flips a column, one at the left flips a row, and one below flips the upward-right diagonal from the square immediately above it. Each flip adds a dot where absent and removes it where present. After all selected flips, every square must have a dot.',
      'Marque as caixas das faixas escolhidas. Uma caixa no topo inverte uma coluna, à esquerda inverte uma linha e abaixo inverte a diagonal que sobe para a direita a partir da casa imediatamente acima. Cada inversão põe um ponto onde não havia e tira onde havia. Ao final, todas as casas devem ter um ponto.',
      'Marca las casillas de las pistas elegidas. Arriba se invierte una columna, a la izquierda una fila y abajo la diagonal que sube a la derecha desde la casilla justo encima. Cada inversión añade un punto donde no lo hay y lo borra donde lo hay. Al final, todas las casillas deben tener un punto.',
      'Cochez les cases des pistes choisies. En haut, on inverse une colonne ; à gauche, une ligne ; en bas, la diagonale qui monte à droite depuis la case juste au-dessus. Chaque inversion ajoute un point s’il manque et l’enlève sinon. À la fin, chaque case doit contenir un point.'
    ]
  }
});
