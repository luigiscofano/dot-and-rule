// Catálogo de impressão, conteúdo localizado e autorização de impressão de cada nível.
import { printCrown, printSilk } from './new-game-boards.mjs';
import { newRules, silkEasyRules } from './new-game-copy.mjs';
import { solveCrownwake } from '../logic/crownwake.mjs';
import { solveSilkMill } from '../logic/silkmill.mjs';
import { campaignEntry } from './campaign-order.mjs';
import { games } from './session.mjs';
import { printGrids } from './print-grids.mjs';
import { printPatterns } from './print-patterns.mjs';
import { printRoutes } from './print-routes.mjs';

export const extraGames = Object.freeze({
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

export const copyFor = (language) => content[language] ?? content[0];

export const printRules = Object.freeze({ '25': 4, '27': 5, '28': 6 });

export const escapeText = (text) =>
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
