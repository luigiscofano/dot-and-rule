import { printCrown, printSilk } from './new-game-boards.mjs';
import { newRules, silkEasyRules } from './new-game-copy.mjs';
import { solveCrownwake } from '../logic/crownwake.mjs';
import { solveSilkMill } from '../logic/silkmill.mjs';
import { campaignEntry, campaignPosition } from './campaign-order.mjs';
import { solveDeduction } from '../logic/deductions.mjs';
import { solveTandem } from '../logic/tandem.mjs';
import { gameFor, games } from './session.mjs';
import { printGrids } from './print-grids.mjs';
import { printPatterns } from './print-patterns.mjs';
import { printRoutes } from './print-routes.mjs';
import { editionCover, editionRules, editionCopy } from './print-edition.mjs';

const extraGames = Object.freeze({
  ...printGrids,
  ...printPatterns,
  ...printRoutes,
  '31': {
    rules: newRules['31'],
    draw: printCrown,
    solve: (l) => solveCrownwake(l, { limit: 1 })[0]
  },
  '32': {
    rules: (l) => (l.tiles?.length === 2 ? silkEasyRules : newRules['32']),
    draw: printSilk,
    solve: (l) => solveSilkMill(l, {}, { limit: 1 }).solutions[0]
  }
});
const originalIds = ['25', '28', '27'];
export const printGameIds = Object.freeze(games.map(({ id }) => id));

const content = [
  [
    'Print level',
    'Level',
    'Worksheet',
    'One valid solution',
    'Put one diagonal in every square. The number at an intersection tells how many diagonals must touch it.',
    'Place exactly {count} dots in empty squares. Each arrow counts the dots on its entire straight path to the edge, even beyond other clues.',
    'Put two dots sharing a side in every region. Dots in different regions may not share a side. Start with the dots already printed.'
  ],
  [
    'Imprimir fase',
    'Fase',
    'Folha de jogo',
    'Uma solução válida',
    'Desenhe uma diagonal em cada casa. O número em cada cruzamento indica quantas diagonais devem tocar nele.',
    'Coloque exatamente {count} pontos em casas vazias. Cada seta conta os pontos em linha reta até a borda, inclusive após outras pistas.',
    'Coloque dois pontos que compartilhem um lado em cada região. Pontos de regiões diferentes não podem compartilhar um lado. Comece pelos pontos já impressos.'
  ],
  [
    'Imprimir nivel',
    'Nivel',
    'Hoja de juego',
    'Una solución válida',
    'Dibuja una diagonal en cada casilla. El número en cada cruce indica cuántas diagonales deben tocarlo.',
    'Coloca exactamente {count} puntos en casillas vacías. Cada flecha cuenta los puntos en línea recta hasta el borde, incluso después de otras pistas.',
    'Coloca dos puntos que compartan un lado en cada región. Los puntos de regiones distintas no pueden compartir un lado. Empieza con los puntos ya impresos.'
  ],
  [
    'Imprimer le niveau',
    'Niveau',
    'Grille de jeu',
    'Une solution valide',
    'Trace une diagonale dans chaque case. Le nombre à chaque intersection indique combien de diagonales doivent la toucher.',
    'Place exactement {count} points dans les cases vides. Chaque flèche compte les points en ligne droite jusqu’au bord, même après d’autres indices.',
    'Place deux points qui partagent un côté dans chaque région. Les points de régions différentes ne peuvent pas partager de côté. Pars des points déjà imprimés.'
  ]
];

const copyFor = (language) => content[language] ?? content[0];
const printRules = Object.freeze({ '25': 4, '27': 5, '28': 6 });
const escapeText = (text) =>
  text.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
export function canPrintPhase(key) {
  const match = typeof key === 'string' && /^(\d{2}):([1-9]\d*)$/.exec(key);
  return Boolean(
    match && printGameIds.includes(match[1]) && campaignEntry(match[1], Number(match[2]))
  );
}

// A ampliação do catálogo está no caderno; os atalhos internos existentes não mudam.
export const canPrintFromBoard = (key) =>
  canPrintPhase(key) && originalIds.includes(key.split(':')[0]);
export const printPhaseLabel = (language) => copyFor(language)[0];

const cell = (index, width) => [index % width, Math.floor(index / width)];
const line = (x1, y1, x2, y2, weight = 1.2) =>
  '<line x1="' +
  x1 +
  '" y1="' +
  y1 +
  '" x2="' +
  x2 +
  '" y2="' +
  y2 +
  '" stroke="#000" stroke-width="' +
  weight +
  '"/>';
const mark = (x, y, r, fill = '#000', stroke = 'none') =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="1.2"/>';
const textAt = (x, y, n, size = 12) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" dy=".34em" text-anchor="middle" font-size="' +
  size +
  '">' +
  n +
  '</text>';
const size = 32;
const point = (index, width, offset = size / 2) => cell(index, width).map((n) => n * size + offset);

function grid(width) {
  const end = width * size;
  return Array.from({ length: width + 1 }, (_, i) => {
    const p = i * size,
      weight = i === 0 || i === width ? 1.2 : 0.45;
    return line(0, p, end, p, weight) + line(p, 0, p, end, weight);
  }).join('');
}

function slantBoard(level, solution) {
  const diagonals =
    solution
      ?.map((v, i) => {
        const [x, y] = point(i, level.w, 0);
        return line(x, y + (v ? size : 0), x + size, y + (v ? 0 : size), 1.7);
      })
      .join('') ?? '';
  const clues = Object.entries(level.c)
    .map(([i, n]) => {
      const [x, y] = point(+i, level.w + 1, 0);
      return mark(x, y, 6.5, '#fff', '#000') + textAt(x, y, n, 8.5);
    })
    .join('');
  return diagonals + clues;
}

function sightBoard(level, solution) {
  const clues = Object.entries(level.c)
    .map(([i, [direction, count]]) => {
      const [x, y] = point(+i, level.w);
      // A seta vetorial mantém a direção mesmo sem instalar fontes ou imprimir cores.
      const arrow =
        '<path d="M -4 0 H 4 M 1 -3 L 4 0 L 1 3" transform="translate(' +
        (x - 7) +
        ' ' +
        y +
        ') rotate(' +
        direction * 45 +
        ')" fill="none" stroke="#000" stroke-width="1.1"/>';
      return arrow + textAt(x + 5, y, count);
    })
    .join('');
  const dots =
    solution
      ?.map((v, i) => (v === 1 && !Object.hasOwn(level.c, i) ? mark(...point(i, level.w), 4) : ''))
      .join('') ?? '';
  return clues + dots;
}

function tandemBoard(level, solution) {
  const borders = level.z
    .map((region, i) => {
      const [x, y] = point(i, level.w, 0);
      return (
        (i % level.w < level.w - 1 && region !== level.z[i + 1]
          ? line(x + size, y, x + size, y + size, 2)
          : '') +
        (i + level.w < level.z.length && region !== level.z[i + level.w]
          ? line(x, y + size, x + size, y + size, 2)
          : '')
      );
    })
    .join('');
  const pairs =
    solution?.map(([a, b]) => line(...point(a, level.w), ...point(b, level.w), 1.35)).join('') ??
    '';
  const dots = [...new Set((solution?.flat() ?? []).concat(level.g))]
    .map((i) => {
      const pos = point(i, level.w);
      return (level.g.includes(i) ? mark(...pos, 6, '#fff', '#000') : '') + mark(...pos, 4);
    })
    .join('');
  return borders + pairs + dots;
}

const drawGame = Object.freeze({ '25': slantBoard, '27': sightBoard, '28': tandemBoard });

const solvedBoards = new Map();
export function solutionForPrint(id, level) {
  if (!printGameIds.includes(id) || !level) return null;
  if (!solvedBoards.has(id)) solvedBoards.set(id, new WeakMap());
  const cache = solvedBoards.get(id);
  if (cache.has(level)) return cache.get(level);
  // Revisitar um PDF não recalcula a solução do mesmo tabuleiro imutável.
  const solution = extraGames[id]
    ? extraGames[id].solve(level)
    : ((id === '28'
        ? solveTandem(level, [], { limit: 1 })
        : solveDeduction(id, level, undefined, { limit: 1 })
      ).solutions[0] ?? null);
  cache.set(level, solution);
  return solution;
}

function drawBoard(id, level, solution) {
  if (extraGames[id]) return extraGames[id].draw(level, solution);
  const end = level.w * size + 20;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 ' +
    end +
    ' ' +
    end +
    '" aria-hidden="true" fill="#000" font-family="Arial,sans-serif">' +
    grid(level.w) +
    drawGame[id](level, solution) +
    '</svg>'
  );
}

function printableSheets(key, level, language, onlyPuzzle = false, withRules = true) {
  if (!canPrintPhase(key)) return null;
  const [id, number] = key.split(':');
  const phase = campaignPosition(id, Number(number));
  const solution = onlyPuzzle ? null : solutionForPrint(id, level);
  if (!onlyPuzzle && solution == null) return null;
  const [, phaseLabel, worksheet, answer] = copyFor(language);
  const game = extraGames[id];
  const lines = typeof game?.rules === 'function' ? game.rules(level) : game?.rules;
  const rules = lines
    ? (lines[language] ?? lines[0])
    : copyFor(language)[printRules[id]].replace('{count}', level.count);
  // Ripple e Sight Line precisam do total da fase, mesmo sem o parágrafo de regras.
  const total =
    !withRules && ['03', '27'].includes(id)
      ? '<p class="paper-puzzle-count">● × ' + level.count + '</p>'
      : '';
  return (
    onlyPuzzle
      ? [[worksheet, null]]
      : [
          [worksheet, null],
          [answer, solution]
        ]
  ).map(
    ([label, board]) =>
      '<article class="paper-print-sheet"><p class="paper-print-kicker">Dot and Rule. / ' +
      label +
      '</p>' +
      '<h1>' +
      gameFor(id).title +
      ' · ' +
      phaseLabel +
      ' ' +
      phase +
      '</h1>' +
      (withRules ? '<p class="paper-print-rules">' + escapeText(rules) + '</p>' : total) +
      drawBoard(id, level, board) +
      (withRules
        ? '<p class="paper-print-credit">© Luigi Scofano de Araujo · luigiscofano.github.io/dot-and-rule/</p>'
        : '') +
      '</article>'
  );
}

export function printablePhase(key, level, language) {
  return printableSheets(key, level, language)?.join('') ?? null;
}

export function printableBooklet(entries, language, onlyPuzzle = false, layout = 1, title = '') {
  if (!entries.length) return null;
  const [, subtitle] = editionCopy(language);
  return renderEdition(entries, language, onlyPuzzle, layout, {
    title: title || subtitle,
    subtitle
  });
}

const magazineCopy = [
  [
    'Ready-made editions',
    'Puzzle magazine',
    'Contents',
    'Solutions',
    '10 easy · 10 medium · 10 hard · 10 very hard',
    '40 puzzles with solutions at the end',
    'For a clear print, select one or two puzzles per page for large grids.',
    'Page'
  ],
  [
    'Edições prontas',
    'Revista de puzzles',
    'Conteúdo',
    'Gabaritos',
    '10 fáceis · 10 médias · 10 difíceis · 10 muito difíceis',
    '40 puzzles com gabaritos no final',
    'Para uma impressão legível, selecione um ou dois puzzles por página nas grades grandes.',
    'Página'
  ],
  [
    'Ediciones preparadas',
    'Revista de puzzles',
    'Contenido',
    'Soluciones',
    '10 fáciles · 10 medios · 10 difíciles · 10 muy difíciles',
    '40 puzzles con soluciones al final',
    'Para una impresión legible, elige uno o dos puzzles por página en las cuadrículas grandes.',
    'Página'
  ],
  [
    'Éditions prêtes',
    'Revue de grilles',
    'Sommaire',
    'Solutions',
    '10 faciles · 10 moyennes · 10 difficiles · 10 très difficiles',
    '40 grilles avec les solutions à la fin',
    'Pour une impression lisible, choisissez une ou deux grilles par page pour les grandes grilles.',
    'Page'
  ]
];
export const magazineLabels = (language) => magazineCopy[language] ?? magazineCopy[0];

// A revista usa números estáveis, e não a posição antiga da campanha.
export function magazineKeys(id, levels) {
  if (!printGameIds.includes(id)) return [];
  return ['easy', 'medium', 'hard', 'expert'].flatMap((tier) =>
    levels
      .filter((level) => level.difficulty === tier)
      .slice(0, 10)
      .map((level) => id + ':' + level.number)
  );
}
// Edições variadas para começar, praticar durante uma semana ou desafiar especialistas.
const mixedEditions = {
  intro: {
    name: ['First steps', 'Primeiros passos', 'Primeros pasos', 'Premiers pas'],
    tiers: ['easy', 'easy'],
    description: [
      `${2 * printGameIds.length} easy puzzles`,
      `${2 * printGameIds.length} puzzles fáceis`,
      `${2 * printGameIds.length} puzzles fáciles`,
      `${2 * printGameIds.length} grilles faciles`
    ]
  },
  week: {
    name: ['Weekly challenge', 'Desafio da semana', 'Reto de la semana', 'Défi de la semaine'],
    tiers: ['easy', 'medium', 'hard', 'expert'],
    description: [
      '28 puzzles · 7 days',
      '28 puzzles · 7 dias',
      '28 puzzles · 7 días',
      '28 grilles · 7 jours'
    ]
  },
  experts: {
    name: ['For experts', 'Para especialistas', 'Para expertos', 'Pour experts'],
    tiers: ['expert', 'extreme'],
    description: [
      `${2 * printGameIds.length} advanced puzzles`,
      `${2 * printGameIds.length} puzzles avançados`,
      `${2 * printGameIds.length} puzzles avanzados`,
      `${2 * printGameIds.length} grilles avancées`
    ]
  }
};
export const mixedMagazineIds = Object.freeze(Object.keys(mixedEditions));
export function mixedMagazine(id, language, levelsFor) {
  const edition = mixedEditions[id];
  if (!edition) return null;
  const keys = edition.tiers.flatMap((tier, i) => {
    const ids =
      id === 'week'
        ? Array.from({ length: 7 }, (_, j) => printGameIds[(i * 7 + j) % printGameIds.length])
        : printGameIds;
    return ids
      .map((game) => ({
        game,
        entry: levelsFor(game).filter((entry) => entry.difficulty === tier)[id === 'intro' ? i : 3]
      }))
      .filter((x) => x.entry)
      .map(({ game, entry }) => game + ':' + entry.number);
  });
  return {
    title: edition.name[language] ?? edition.name[0],
    description: edition.description[language] ?? edition.description[0],
    keys
  };
}
function numberedPages(sheets, layout, kind, start, language) {
  const [, , , answer, , , , page] = magazineLabels(language);
  return Array.from(
    { length: Math.ceil(sheets.length / layout) },
    (_, index) =>
      '<div class="paper-print-page magazine-page ' +
      kind +
      '" data-per-page="' +
      layout +
      '">' +
      (kind === 'magazine-answers' ? '<h2 class="magazine-answer-title">' + answer + '</h2>' : '') +
      sheets.slice(index * layout, (index + 1) * layout).join('') +
      '<footer class="magazine-page-number">' +
      page +
      ' ' +
      (start + index) +
      '</footer></div>'
  ).join('');
}

export function printableMagazine(
  entries,
  language,
  onlyPuzzle = false,
  layout = 1,
  mixedEdition = null
) {
  if (
    !entries.length ||
    new Set(entries.map((e) => e.key)).size !== entries.length ||
    (!mixedEdition && entries.length !== 40)
  )
    return null;
  const id = entries[0].key.split(':')[0];
  if (!mixedEdition && !entries.every((e) => e.key.startsWith(id + ':'))) return null;
  const title = mixedEdition?.title ?? gameFor(id)?.title;
  if (!title) return null;
  const [, magazine, , , distribution, summary] = magazineLabels(language);
  return renderEdition(entries, language, onlyPuzzle, layout, {
    title,
    subtitle: magazine,
    description: mixedEdition?.description ?? summary,
    distribution: mixedEdition ? null : distribution
  });
}

function renderEdition(entries, language, onlyPuzzle, layout, cover) {
  const sheets = entries.map(({ key, level }) =>
    printableSheets(key, level, language, onlyPuzzle, false)
  );
  if (sheets.some((sheet) => !sheet)) return null;
  const perPage = [2, 4].includes(layout) ? layout : 1;
  // Capa e referência de 16 jogos ocupam exatamente três folhas; desafios
  // e gabaritos começam separadamente, com quatro soluções por folha.
  return (
    editionCover({ ...cover, count: entries.length, language }) +
    editionRules(language) +
    numberedPages(
      sheets.map(([puzzle]) => puzzle),
      perPage,
      'magazine-puzzles',
      4,
      language
    ) +
    (onlyPuzzle
      ? ''
      : numberedPages(
          sheets.map(([, answer]) => answer),
          4,
          'magazine-answers',
          4 + Math.ceil(entries.length / perPage),
          language
        ))
  );
}

const printCSS = [
  '.paper-print { display:none }',
  '@page { size:A4; margin:14mm }',
  '@media print {',
  'html:has(body.paper-print-active), body.paper-print-active { background:#fff!important; color:#000!important; margin:0!important; color-scheme:light; display:block!important; height:auto!important; overflow:visible!important }',
  'body.paper-print-active > :not(.paper-print) { display:none!important }',
  'body.paper-print-active > .paper-print { display:block; color:#000; background:#fff; font:12pt/1.45 Arial,sans-serif }',
  '.paper-print-sheet { break-inside:avoid; color:#000; background:#fff }',
  '.paper-print-sheet + .paper-print-sheet { break-before:page; page-break-before:always }',
  '.paper-print-sheet h1 { font:700 26pt Georgia,serif; margin:4mm 0; color:#000 }',
  '.paper-print-kicker { font:700 10pt Arial,sans-serif; letter-spacing:.06em; text-transform:uppercase }',
  '.paper-print-rules { max-width:160mm; margin:0 0 6mm }',
  '.paper-print-sheet svg { display:block; width:135mm; max-width:100%; max-height:175mm; margin:0 0 6mm }',
  '.paper-print-page { break-inside:avoid; background:#fff; color:#000 }',
  '.paper-print-page + .paper-print-page { break-before:page }',
  '.paper-print-page[data-per-page="2"], .paper-print-page[data-per-page="4"] { display:grid; gap:5mm }',
  '.paper-print-page[data-per-page="4"] { grid-template-columns:repeat(2,minmax(0,1fr)) }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) .paper-print-sheet { break-before:auto; page-break-before:auto; border:1px solid #999; padding:3mm }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) h1 { font-size:15pt; margin:1mm 0 }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) p { font-size:9pt; line-height:1.25; margin:0 0 2mm }',
  '.paper-print-page[data-per-page]:not([data-per-page="1"]) svg { width:min(78mm,100%); max-height:75mm; margin:0 auto 2mm }',
  '.paper-print-credit { font-size:9pt }',
  '.magazine-cover { height:245mm; padding:7mm 4mm 5mm; box-sizing:border-box; display:flex; flex-direction:column; justify-content:space-between; print-color-adjust:exact; --red:#a52f1b }',
  '.edition-brand { display:grid; justify-items:center; color:#000; gap:2mm; border:0; padding:0 }',
  '.edition-brand .brand { font-size:31pt; color:#000 }',
  '.edition-brand > span:last-child { font:12pt Georgia,serif; letter-spacing:.1em }',
  '.edition-cover-title { border-top:1px solid #b5b5b5; padding-top:12mm }',
  '.edition-cover-title h1 { font:700 36pt/1.08 Georgia,serif; margin:3mm 0; overflow-wrap:anywhere }',
  '.edition-kicker { font:700 10pt Arial,sans-serif; text-transform:uppercase; letter-spacing:.08em }',
  '.edition-cover-title p { margin:2mm 0; font-size:11pt }',
  '.edition-cover-art { display:block; width:100%; max-height:92mm; margin:0 auto }',
  '.magazine-cover-credit { color:#000; font:9pt/1.5 Arial,sans-serif; border:0; display:block; padding:0 }',
  '.magazine-rules { --ink:#000; --red:#111; --paper:#fff; --fine:#999; --wash:#eee; --structure:#888; --fade:#555; --rule-link:#000; --rule-positive:#000; --rule-good-wash:#fff; --rule-bad-wash:#fff; --rule-link-wash:#fff; box-sizing:border-box; height:256mm; display:flex; flex-direction:column; font:9pt/1.23 Arial,sans-serif; print-color-adjust:exact }',
  '.magazine-rules > h2 { font:700 21pt Georgia,serif; margin:0 0 3mm; border-bottom:1px solid #999; padding-bottom:2mm }',
  '.magazine-rules > h2 small { font:10pt Arial,sans-serif; float:right }',
  '.edition-rule-grid { flex:1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); grid-template-rows:repeat(5,minmax(0,1fr)); column-gap:6mm; min-height:0 }',
  '.edition-rule { min-width:0; min-height:0; display:flex; flex-direction:column; border-bottom:1px solid #ddd; padding:2mm 0 1.5mm; break-inside:avoid }',
  '.edition-rule h3 { font:700 13pt Georgia,serif; margin:0 0 1mm }',
  '.edition-rule p { font:8.5pt/1.24 Arial,sans-serif; margin:0 0 1mm }',
  '.edition-rule-diagrams { flex:1; min-height:0; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2mm; align-items:center }',
  '.edition-rule-diagrams figure { display:flex; flex-direction:column; align-items:center; margin:0; min-width:0; min-height:0; height:100% }',
  '.edition-rule-diagrams figcaption { font:700 10pt/1 Arial,sans-serif; margin:0 }',
  '.edition-rule-diagrams svg { display:block; width:100%; height:0; flex:1; max-height:38mm; background:#fff; overflow:visible }',
  '.paper-puzzle-count { font:700 12pt/1.2 Arial,sans-serif; margin:1mm 0 2mm }',
  '.magazine-page { position:relative; padding-bottom:8mm; box-sizing:border-box }',
  '.magazine-page-number { grid-column:1/-1; display:block; color:#000; border:0; padding:0; text-align:right; font-size:9pt; margin-top:3mm }',
  '.magazine-answer-title { grid-column:1/-1; font:700 18pt Georgia,serif; margin:0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet { padding:2mm; border:0; margin:0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet svg { width:60mm; max-width:100%; max-height:60mm; margin:0 auto }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-sheet h1 { font-size:11pt; margin:1mm 0 }',
  '.paper-print-page.magazine-answers[data-per-page] .paper-print-kicker { font-size:8pt }',
  '.paper-print-page.magazine-puzzles[data-per-page="4"] .paper-print-sheet svg { max-height:68mm }',
  '.magazine-puzzles .paper-print-sheet svg,.magazine-answers .paper-print-sheet svg { background:#fff }',
  '}'
].join('\n');

export function printPhase(key, level, language) {
  return printSheets(printablePhase(key, level, language));
}

export function printSheets(markup) {
  if (!markup) return false;
  document.querySelector('body > .paper-print')?.remove();
  const paper = document.createElement('section');
  paper.className = 'paper-print';
  paper.innerHTML = '<style>' + printCSS + '</style>' + markup;
  document.body.append(paper);
  document.body.classList.add('paper-print-active');
  const clean = () => {
    paper.remove();
    document.body.classList.remove('paper-print-active');
  };
  window.addEventListener('afterprint', clean, { once: true });
  try {
    window.print();
  } catch {
    window.removeEventListener('afterprint', clean);
    clean();
    return false;
  }
  return true;
}
