// Textos na ordem EN, PT-BR, ES e FR; não contêm valores nem coordenadas.
const countReached = [
  'The dot quota is already met or fixed by other constraints. Check which unfilled cells must stay empty.',
  'O total de pontos já está atingido ou garantido por outras restrições. Confira quais casas livres devem ficar vazias.',
  'El total de puntos ya se ha alcanzado o está garantizado por otras restricciones. Comprueba qué casillas deben quedar vacías.',
  'Le total de points est déjà atteint ou garanti par d’autres contraintes. Vérifiez quelles cases libres doivent rester vides.',
];
const countNeedsAll = [
  'Compare the dots still needed with the eligible squares. Can any of those squares be left empty?',
  'Compare os pontos que faltam com as casas disponíveis. Alguma dessas casas pode ficar vazia?',
  'Compara los puntos que faltan con las casillas disponibles. ¿Puede quedar vacía alguna de ellas?',
  'Comparez les points encore nécessaires aux cases disponibles. L’une de ces cases peut-elle rester vide ?',
];

export const deductionHintCopy = {
  'reason-03-total-exclude': countReached,
  'reason-03-total-require': countNeedsAll,
  'reason-27-total-exclude': countReached,
  'reason-27-total-require': countNeedsAll,
  'reason-08-trio-down': [
    'Find a trio whose upper shapes are already set. Does the cycle or the missing-shape rule apply below them?',
    'Procure um trio com os dois símbolos de cima definidos. Embaixo vale o ciclo ou a regra do símbolo que falta?',
    'Busca un trío con las dos figuras superiores definidas. ¿Se aplica abajo el ciclo o la regla de la figura que falta?',
    'Repérez un trio dont les deux formes du haut sont fixées. Faut-il appliquer le cycle ou la règle de la forme manquante en dessous ?',
  ],
  'reason-08-trio-up': [
    'Use a known lower shape to rule out upper pairs that could not produce it.',
    'Use um símbolo de baixo já definido para excluir as duplas de cima que não poderiam produzi-lo.',
    'Usa una figura inferior ya definida para descartar las parejas de arriba que no podrían producirla.',
    'Utilisez une forme du bas déjà fixée pour écarter les paires du haut qui ne pourraient pas la produire.',
  ],
  'reason-08-trio-link': [
    'Compare a trio with a known shape. Some choices in the other positions cannot go together.',
    'Compare as combinações de um trio com um símbolo conhecido. Algumas escolhas nas outras posições não podem coexistir.',
    'Compara las combinaciones de un trío con una figura conocida. Algunas opciones en las demás posiciones no pueden coexistir.',
    'Comparez les combinaisons d’un trio avec une forme connue. Certains choix aux autres positions sont incompatibles.',
  ],
  'tandem-note-review': [
    'In one region, every viable pair would need a crossed-out square. Review those crosses as hypotheses, not as marks imposed by the board.',
    'Em uma região, toda dupla viável precisaria de uma casa riscada. Reveja esses riscos como hipóteses, não como regras do tabuleiro.',
    'En una región, todas las parejas viables necesitarían una casilla tachada. Revisa esas tachaduras como hipótesis, no como reglas del tablero.',
    'Dans une région, chaque paire viable aurait besoin d’une case barrée. Revoyez ces marques comme des hypothèses, pas comme des règles de la grille.',
  ],
  'tandem-pair-constrained': [
    'Look for a region with only one side-by-side pair left after checking its borders.',
    'Procure a região em que só resta uma dupla lado a lado depois de conferir as bordas.',
    'Busca una región en la que solo quede una pareja contigua después de revisar sus bordes.',
    'Cherchez une région où il ne reste qu’une seule paire côte à côte après avoir vérifié les limites.',
  ],
  'split-overlap-conflict': [
    'Two overlapping clues cannot agree on the shapes in their shared squares. Subtract the known shapes and compare what remains.',
    'Duas pistas sobrepostas não conseguem concordar sobre os símbolos das casas compartilhadas. Desconte os símbolos já marcados e compare o restante.',
    'Dos pistas superpuestas no pueden coincidir en las figuras de las casillas comunes. Resta las figuras ya marcadas y compara lo que queda.',
    'Deux indices qui se recouvrent ne peuvent s’accorder sur les formes des cases communes. Déduisez les formes déjà placées et comparez le reste.',
  ],
  'split-chain-conflict': [
    'The surrounding counts cannot all be satisfied together. Recheck a marked shape that contributes to more than one clue.',
    'Os totais em volta das pistas não podem ser satisfeitos juntos. Reveja um símbolo marcado que contribui para mais de uma pista.',
    'Los totales alrededor de las pistas no pueden cumplirse a la vez. Revisa una figura marcada que cuente para más de una pista.',
    'Les totaux autour des indices ne peuvent pas tous être satisfaits. Revoyez une forme placée qui contribue à plusieurs indices.',
  ],
};
