// Texto único usado pelas quatro traduções, exemplos e folhas de papel.
export const newRules = {
  '31': [
    'Place exactly the number of crowns shown in the centre. Each number on an edge gives the number of steps along that section between consecutive crowns. × marks a seat without a crown.',
    'Coloque exatamente o total de coroas indicado no centro. Cada número em uma aresta indica a quantidade de passos naquele trecho entre duas coroas consecutivas. O × marca um assento sem coroa.',
    'Coloca exactamente el total de coronas indicado en el centro. Cada número en una arista indica los pasos de ese tramo entre dos coronas consecutivas. × marca un asiento sin corona.',
    'Placez exactement le nombre de couronnes indiqué au centre. Chaque nombre sur une arête indique le nombre de pas de ce tronçon entre deux couronnes consécutives. × marque un siège sans couronne.'
  ],
  '32': [
    'Fill every cell with two independent threads: cross (straight), curves (top–right, left–bottom), or mirrored curves (top–left, bottom–right). Each thread connects identical symbols anywhere on the border; no internal loops. Easy puzzles use the first two pieces.',
    'Preencha todas as casas com dois fios independentes: cruz (reto), curvas (cima–direita, esquerda–baixo) ou curvas espelhadas (cima–esquerda, baixo–direita). Cada fio une símbolos iguais nas bordas, sem ciclos internos. Nos fáceis, use as duas primeiras peças.',
    'Llena cada casilla con dos hilos independientes: cruz (recto), curvas (arriba–derecha, izquierda–abajo) o curvas reflejadas (arriba–izquierda, abajo–derecha). Cada hilo une símbolos iguales en los bordes, sin ciclos internos. En fácil, usa las dos primeras piezas.',
    'Remplissez chaque case de deux fils indépendants : croix (tout droit), courbes (haut–droite, gauche–bas) ou courbes miroir (haut–gauche, bas–droite). Chaque fil relie des symboles identiques aux bords, sans boucle interne. Le niveau facile utilise les deux premières pièces.'
  ]
};
export const silkEasyRules = [
  'Fill each cell with two independent threads: cross (straight) or curves (top–right, left–bottom). Join identical border symbols without internal loops.',
  'Preencha cada casa com dois fios independentes: cruz (reto) ou curvas (cima–direita, esquerda–baixo). Una símbolos iguais nas bordas, sem ciclos internos.',
  'Llena cada casilla con dos hilos independientes: cruz (recto) o curvas (arriba–derecha, izquierda–abajo). Une símbolos iguales de los bordes, sin ciclos internos.',
  'Remplissez chaque case de deux fils indépendants : croix (tout droit) ou courbes (haut–droite, gauche–bas). Reliez des symboles identiques aux bords, sans boucle interne.'
];
export const silkStrategy = [
  'Follow one thread from any edge. Rule out routes that connect different shapes or close a loop without reaching a border.',
  'Siga um fio a partir de qualquer borda. Descarte caminhos que liguem formas diferentes ou fechem um ciclo sem alcançar a margem.',
  'Sigue un hilo desde cualquier borde. Descarta caminos que unan formas distintas o cierren un ciclo sin llegar al borde.',
  'Suivez un fil depuis n’importe quel bord. Écartez les chemins qui relient des formes différentes ou ferment une boucle sans atteindre un bord.'
];
export const silkDetail = [
  'Threads can cross in a cross tile but never touch: each keeps its own two ends. Every cell needs a piece, and fixed pieces cannot change.',
  'Os fios podem se cruzar na peça cruz, mas nunca se misturam: cada fio mantém suas duas pontas. Todas as casas precisam de uma peça; as fixas não mudam.',
  'Los hilos pueden cruzarse en la cruz, pero nunca se mezclan: cada hilo conserva sus dos extremos. Toda casilla necesita una pieza; las fijas no cambian.',
  'Les fils peuvent se croiser dans la croix mais ne se mélangent jamais : chacun garde ses deux extrémités. Chaque case reçoit une pièce ; les pièces fixes ne changent pas.'
];
export const silkEasyCaptions = [
  [
    silkEasyRules[0],
    'Matching symbols',
    'Different symbols connected',
    'Follow each thread separately.'
  ],
  [
    silkEasyRules[1],
    'Símbolos iguais ligados',
    'Símbolos diferentes ligados',
    'Siga cada fio separadamente.'
  ],
  [
    silkEasyRules[2],
    'Símbolos iguales unidos',
    'Símbolos distintos unidos',
    'Sigue cada hilo por separado.'
  ],
  [
    silkEasyRules[3],
    'Symboles identiques reliés',
    'Symboles différents reliés',
    'Suivez chaque fil séparément.'
  ]
];
export const newGameCopy = {
  'rule-31': newRules['31'],
  'rule-32': newRules['32'],
  'guide-31': [
    'Tap to crown, cross out or clear.',
    'Toque para coroar, riscar ou apagar.',
    'Toca para coronar, tachar o borrar.',
    'Touchez pour couronner, barrer ou effacer.'
  ],
  'guide-32': [
    'Tap to cycle cross, curves, mirrored curves or empty.',
    'Toque para alternar cruz, curvas, curvas espelhadas ou vazio.',
    'Toca para alternar cruz, curvas, curvas reflejadas o vacío.',
    'Touchez pour alterner croix, courbes, courbes miroir ou vide.'
  ],
  'guide-32-easy': [
    'Tap to cycle cross, curves or empty.',
    'Toque para alternar cruz, curvas ou vazio.',
    'Toca para alternar cruz, curvas o vacío.',
    'Touchez pour alterner croix, courbes ou vide.'
  ],
  'rule-32-easy': silkEasyRules,
  'crown-edge': [
    'edge between seats',
    'aresta entre assentos',
    'arista entre asientos',
    'arête entre sièges'
  ],
  'crown-piece': ['crown', 'coroa', 'corona', 'couronne'],
  'silk-straight': ['straight crossing', 'cruz', 'cruce recto', 'croix'],
  'silk-bend': ['curves', 'curvas', 'curvas', 'courbes'],
  'silk-mirror': ['mirrored curves', 'curvas espelhadas', 'curvas reflejadas', 'courbes miroir'],
  'silk-top': ['top', 'topo', 'arriba', 'haut'],
  'silk-left': ['left', 'esquerda', 'izquierda', 'gauche'],
  'silk-bottom': ['bottom', 'baixo', 'abajo', 'bas'],
  'silk-right': ['right', 'direita', 'derecha', 'droite'],
  'circle': ['circle', 'círculo', 'círculo', 'cercle'],
  'bh-why-31': [
    'The crown count and section lengths must all agree.',
    'O total de coroas e as comprimentos dos trechos precisam coincidir.',
    'El total de coronas y las longitudes de los tramos deben coincidir.',
    'Le nombre de couronnes et les longueurs des tronçons doivent correspondre.'
  ],
  'bh-why-32': [
    'Each independent thread must reach an identical border symbol.',
    'Cada fio independente precisa ligar dois símbolos iguais da borda.',
    'Cada hilo independiente debe unir dos símbolos iguales del borde.',
    'Chaque fil indépendant doit relier deux symboles identiques du bord.'
  ]
};
export const newCaptions = {
  '31': [
    [
      'Match the crown total and every section length.',
      'Distances agree',
      'Wrong crown position',
      'Count steps between consecutive crowns, through the numbered edge.'
    ],
    [
      'Respeite o total de coroas e as distâncias.',
      'Distâncias certas',
      'Coroa deslocada',
      'Conte os passos entre coroas consecutivas, passando pela aresta numerada.'
    ],
    [
      'Respeta el total de coronas y las distancias.',
      'Distancias correctas',
      'Corona desplazada',
      'Cuenta los pasos entre coronas consecutivas por la arista numerada.'
    ],
    [
      'Respectez le total des couronnes et les distances.',
      'Distances correctes',
      'Couronne déplacée',
      'Comptez les pas entre les couronnes consécutives par l’arête numérotée.'
    ]
  ],
  '32': [
    [
      newRules['32'][0],
      'Matching symbols',
      'Different symbols connected',
      'Follow each thread separately, without transforming symbols.'
    ],
    [
      newRules['32'][1],
      'Símbolos iguais ligados',
      'Símbolos diferentes ligados',
      'Siga cada fio separadamente, sem transformar símbolos.'
    ],
    [
      newRules['32'][2],
      'Símbolos iguales unidos',
      'Símbolos distintos unidos',
      'Sigue cada hilo por separado, sin transformar símbolos.'
    ],
    [
      newRules['32'][3],
      'Symboles identiques reliés',
      'Symboles différents reliés',
      'Suivez chaque fil séparément, sans transformer les symboles.'
    ]
  ]
};
// Reutiliza a explicação completa nas regras rápidas, sem duplicar o texto.
for (const id of ['31', '32'])
  newCaptions[id].forEach((caption, i) => {
    caption[0] = newRules[id][i];
  });

const reasons = {
  'silk-wire-constraint': [
    'The other connections would mix different symbols or close a loop.',
    'As outras conexões ligariam símbolos diferentes ou fechariam um ciclo.',
    'Las otras conexiones unirían símbolos distintos o cerrarían un ciclo.',
    'Les autres connexions relieraient des symboles différents ou fermeraient une boucle.'
  ],
  'silk-global-constraint': [
    'Every other piece would prevent some thread from reaching a matching symbol.',
    'As outras peças impediriam algum fio de ligar símbolos iguais.',
    'Las demás piezas impedirían que algún hilo uniera símbolos iguales.',
    'Les autres pièces empêcheraient un fil de relier des symboles identiques.'
  ],
  'crown-count': [
    'The required crown count forces this seat.',
    'O total indicado de coroas determina este assento.',
    'El total indicado de coronas determina este asiento.',
    'Le nombre indiqué de couronnes détermine ce siège.'
  ],
  'crown-clue': [
    'The length of the section forces this seat.',
    'A distância da pista determina este assento.',
    'La distancia de la pista determina este asiento.',
    'La distance de l’indice détermine ce siège.'
  ],
  'crown-contradiction': [
    'The other choice contradicts a distance or the crown total.',
    'A outra escolha contradiz uma distância ou o total de coroas.',
    'La otra elección contradice una distancia o el total de coronas.',
    'L’autre choix contredit une distance ou le total des couronnes.'
  ]
};
for (const [key, value] of Object.entries(reasons)) newGameCopy['bh-why-' + key] = value;
