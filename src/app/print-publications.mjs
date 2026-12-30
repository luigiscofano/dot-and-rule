// Composição de folhas, capas, revistas, cadernos e numeração de páginas.
import { campaignPosition } from './campaign-order.mjs';
import { gameFor } from './session.mjs';
import { editionCover, editionRules, editionCopy } from './print-edition.mjs';
import {
  extraGames,
  printGameIds,
  copyFor,
  printRules,
  escapeText,
  canPrintPhase
} from './print-catalog.mjs';
import { solutionForPrint, drawBoard } from './print-board-render.mjs';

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
