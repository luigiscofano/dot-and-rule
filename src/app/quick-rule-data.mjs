import { newCaptions, silkEasyCaptions } from './new-game-copy.mjs';
import { newRuleExample } from './new-game-tutorials.mjs';
import { ruleExamples } from './rule-examples.mjs';
import { won } from './session.mjs';

// Ordem: objetivo, rótulo correto, rótulo incorreto, lembrete. Os rótulos
// dizem qual condição do exemplo muda, em vez de apenas "certo" e "errado".
const captions = {
  ...newCaptions,
  '01': [
    [
      'Reflect every printed dot at the same distance from the axis.',
      'Same distance',
      'Shifted reflection',
      'Each dot needs its partner; no extra dots.'
    ],
    [
      'Reflita todos os pontos impressos à mesma distância do eixo.',
      'Mesma distância',
      'Reflexo deslocado',
      'Cada ponto precisa do seu par, sem pontos extras.'
    ],
    [
      'Refleja cada punto impreso a la misma distancia del eje.',
      'Misma distancia',
      'Reflejo desplazado',
      'Cada punto necesita su pareja, sin puntos extra.'
    ],
    [
      'Reflétez chaque point imprimé à la même distance de l’axe.',
      'Même distance',
      'Reflet décalé',
      'Chaque point a son reflet, sans point supplémentaire.'
    ]
  ],
  '03': [
    [
      'Place the fewest dots that satisfy every distance.',
      'Correct distances',
      'Dot too close',
      'Count side steps to the nearest dot.'
    ],
    [
      'Coloque o mínimo de pontos que satisfaça todas as distâncias.',
      'Distâncias certas',
      'Ponto muito perto',
      'Conte passos pelos lados até o ponto mais próximo.'
    ],
    [
      'Coloca el mínimo de puntos que cumpla todas las distancias.',
      'Distancias correctas',
      'Punto demasiado cerca',
      'Cuenta pasos laterales hasta el punto más cercano.'
    ],
    [
      'Placez le minimum de points satisfaisant toutes les distances.',
      'Distances correctes',
      'Point trop proche',
      'Comptez les pas latéraux jusqu’au point le plus proche.'
    ]
  ],
  '28': [
    [
      'Place two side-adjacent dots in each region.',
      'Separate pairs',
      'Pairs touch by a side',
      'Pairs in different regions may touch only diagonally.'
    ],
    [
      'Coloque dois pontos vizinhos pelo lado em cada região.',
      'Duplas separadas',
      'Duplas se tocam',
      'Entre regiões diferentes, só o contato diagonal é permitido.'
    ],
    [
      'Coloca dos puntos vecinos por lado en cada región.',
      'Parejas separadas',
      'Parejas se tocan',
      'Entre regiones distintas solo se permite tocar en diagonal.'
    ],
    [
      'Placez deux points voisins par un côté dans chaque région.',
      'Paires séparées',
      'Paires se touchant',
      'Entre régions différentes, seul le contact diagonal est permis.'
    ]
  ],
  '24': [
    [
      'Join each filled dot to a hollow circle with a diamond at its exact midpoint. Use each diamond once.',
      'Diamond in the middle',
      'Diamond off-centre',
      'Campaign: no crossings in levels 1–25.'
    ],
    [
      'Ligue cada ponto cheio a um círculo vazio, com um losango no meio exato. Use cada losango uma vez.',
      'Losango no meio',
      'Losango fora do meio',
      'Campanha: sem cruzamentos nas fases 1–25.'
    ],
    [
      'Une cada punto lleno a un círculo vacío, con un rombo en el centro exacto. Usa cada rombo una vez.',
      'Rombo en el centro',
      'Rombo descentrado',
      'Campaña: sin cruces en los niveles 1–25.'
    ],
    [
      'Reliez chaque point plein à un cercle vide, avec un losange au milieu exact. Utilisez chaque losange une fois.',
      'Losange au milieu',
      'Losange décentré',
      'Campagne : pas de croisements aux niveaux 1–25.'
    ]
  ],
  '25': [
    [
      'Draw one diagonal per cell. Each number counts the ends at its vertex.',
      'Zero has no ends',
      'One end at zero',
      'Both vertices touched by each diagonal count.'
    ],
    [
      'Desenhe uma diagonal por casa. Cada número conta as pontas que chegam ao vértice.',
      'Zero sem pontas',
      'Uma ponta no zero',
      'Os dois vértices tocados por cada diagonal contam.'
    ],
    [
      'Dibuja una diagonal por casilla. Cada número cuenta los extremos que llegan al vértice.',
      'Cero sin extremos',
      'Un extremo en cero',
      'Cuentan los dos vértices que toca cada diagonal.'
    ],
    [
      'Tracez une diagonale par case. Chaque nombre compte les extrémités qui atteignent le sommet.',
      'Zéro sans extrémité',
      'Une extrémité au zéro',
      'Les deux sommets touchés par chaque diagonale comptent.'
    ]
  ],
  '07': [
    [
      'Fill every empty cell with a vertical or horizontal bar.',
      'Two ends at 2',
      'Only one end at 2',
      'Clues count only ends pointing at them, not sideways bars.'
    ],
    [
      'Preencha todas as casas livres com barras verticais ou horizontais.',
      'Duas pontas no 2',
      'Só uma ponta no 2',
      'A pista conta apenas as pontas voltadas para ela; não barras de lado.'
    ],
    [
      'Rellena todas las casillas libres con barras verticales u horizontales.',
      'Dos extremos en 2',
      'Solo un extremo en 2',
      'La pista cuenta los extremos orientados hacia ella, no las barras laterales.'
    ],
    [
      'Remplissez chaque case libre d’un trait vertical ou horizontal.',
      'Deux extrémités au 2',
      'Une seule extrémité au 2',
      'Seules les extrémités dirigées vers l’indice comptent.'
    ]
  ],
  '06': [
    [
      'Direct every node to zero. Each number gives the distance in edges.',
      'All reach zero',
      'Closed cycle',
      'Each node except zero needs one exit. Routes may merge, never form cycles.'
    ],
    [
      'Oriente cada nó até o zero. Cada número indica a distância em arestas.',
      'Todas chegam ao zero',
      'Ciclo fechado',
      'Cada nó, exceto zero, tem uma saída. Rotas podem se unir, nunca formar ciclos.'
    ],
    [
      'Orienta cada nodo hacia cero. Cada número indica la distancia en aristas.',
      'Todas llegan al cero',
      'Ciclo cerrado',
      'Cada nodo excepto cero tiene una salida. Las rutas pueden unirse, nunca formar ciclos.'
    ],
    [
      'Orientez chaque nœud vers zéro. Chaque nombre indique la distance en arêtes.',
      'Tout mène au zéro',
      'Cycle fermé',
      'Chaque nœud sauf zéro a une sortie. Les trajets peuvent se rejoindre, jamais former un cycle.'
    ]
  ],
  '13': [
    [
      'Join each dot to one side neighbour. The clue counts complete pairs in the four surrounding cells.',
      '1 complete pair, as required',
      '2 complete pairs, but clue is 1',
      'Every dot belongs to exactly one pair. Only complete pairs inside the block count.',
      '1 pair inside = 1.',
      'Pairs crossing the boundary do not count.',
      '2 pairs inside ≠ 1.',
      'The second pair exceeds the clue.'
    ],
    [
      'Ligue cada ponto a um único vizinho pelo lado. A pista conta os pares inteiros dentro das quatro casas ao seu redor.',
      '1 par inteiro, como pede a pista',
      '2 pares inteiros, mas a pista pede 1',
      'Cada ponto deve pertencer a exatamente uma dupla; conte só pares completos.',
      '1 dupla interna = 1.',
      'Duplas que cruzam a borda não contam.',
      '2 duplas internas ≠ 1.',
      'A segunda dupla excede a pista.'
    ],
    [
      'Une cada punto a un único vecino por lado. La pista cuenta las parejas enteras dentro de sus cuatro casillas.',
      '1 pareja entera, como pide la pista',
      '2 parejas enteras, pero pide 1',
      'Cada punto pertenece a una única pareja. Solo cuentan parejas completas.',
      '1 pareja interna = 1.',
      'Las parejas que cruzan el borde no cuentan.',
      '2 parejas internas ≠ 1.',
      'La segunda pareja supera la pista.'
    ],
    [
      'Reliez chaque point à un seul voisin par un côté. L’indice compte les paires entières dans les quatre cases autour.',
      '1 paire entière, comme demandé',
      '2 paires entières, mais indice 1',
      'Chaque point appartient à une seule paire. Seules les paires complètes comptent.',
      '1 paire interne = 1.',
      'Les paires franchissant la bordure ne comptent pas.',
      '2 paires internes ≠ 1.',
      'La seconde paire dépasse l’indice.'
    ]
  ],
  '22': [
    [
      'Make rectangles with a filled dot and a hollow circle at opposite corners. Cover every cell without overlaps.',
      'Every cell covered',
      'One cell left empty',
      'Each area has 1 filled dot and 1 hollow circle, without gaps, overlaps or extra marks.',
      'Both rectangles fill the grid.',
      '',
      'The pairs are linked, but one cell is missing.',
      ''
    ],
    [
      'Forme retângulos com um ponto cheio e um círculo vazio em cantos opostos. Preencha todas as casas sem sobrepor áreas.',
      'Todas as casas cobertas',
      'Uma casa ficou vazia',
      'Cada área tem 1 ponto cheio e 1 círculo vazio, sem sobreposições nem lacunas.',
      'Os dois retângulos preenchem a grade.',
      '',
      'Mesmo ligando os pares, falta uma casa.',
      ''
    ],
    [
      'Forma rectángulos con un punto lleno y un círculo vacío en esquinas opuestas. Cubre todas las casillas sin solapar áreas.',
      'Todas las casillas cubiertas',
      'Una casilla quedó vacía',
      'Cada área tiene 1 punto lleno y 1 círculo vacío, sin huecos, solapes ni marcas extra.',
      'Los dos rectángulos cubren la cuadrícula.',
      '',
      'Aunque los pares estén unidos, falta una casilla.',
      ''
    ],
    [
      'Formez des rectangles avec un point plein et un cercle vide aux coins opposés. Couvrez toutes les cases sans chevauchements.',
      'Toutes les cases couvertes',
      'Une case reste vide',
      'Chaque zone a 1 point plein et 1 cercle vide, sans trou, chevauchement ni marque en trop.',
      'Les deux rectangles couvrent la grille.',
      '',
      'Les paires sont reliées, mais il manque une case.',
      ''
    ]
  ],
  '27': [
    [
      'Place the stated number of dots. Each arrow counts dots on its ray to the edge.',
      'Dot in the direction',
      'Dot off the ray',
      'Other clues do not block the ray.'
    ],
    [
      'Coloque o total indicado de pontos. Cada seta conta os pontos em seu raio até a borda.',
      'Ponto na direção',
      'Ponto fora da direção',
      'Outras pistas não bloqueiam o raio.'
    ],
    [
      'Coloca el total indicado de puntos. Cada flecha cuenta los puntos de su rayo hasta el borde.',
      'Punto en la dirección',
      'Punto fuera del rayo',
      'Otras pistas no bloquean el rayo.'
    ],
    [
      'Placez le nombre de points indiqué. Chaque flèche compte les points sur son rayon jusqu’au bord.',
      'Point dans la direction',
      'Point hors du rayon',
      'Les autres indices ne bloquent pas le rayon.'
    ]
  ],
  '20': [
    [
      'Join numbers into pairs to make the listed sums, without crossing lines.',
      'Listed sums',
      'Invalid sum',
      'Use every endpoint and every sum occurrence once.'
    ],
    [
      'Una números em pares para formar as somas listadas, sem cruzar linhas.',
      'Somas da lista',
      'Soma não permitida',
      'Use cada ponta e cada ocorrência de soma uma vez.'
    ],
    [
      'Une números por parejas para formar las sumas de la lista, sin cruzar líneas.',
      'Sumas de la lista',
      'Suma no permitida',
      'Usa cada extremo y cada suma requerida una vez.'
    ],
    [
      'Reliez les nombres par paires pour obtenir les sommes de la liste sans croiser les traits.',
      'Sommes de la liste',
      'Somme interdite',
      'Utilisez chaque extrémité et occurrence de somme une fois.'
    ]
  ],
  '08': [
    [
      'Fill each lower symbol using the two directly above it.',
      'Missing third symbol',
      'Repeated symbol',
      'Different: use the missing one. Same: advance ● → △ → □ → ●.'
    ],
    [
      'Preencha cada símbolo de baixo com o resultado dos dois de cima.',
      'Terceiro símbolo',
      'Símbolo repetido',
      'Diferentes: use o que falta. Iguais: avance ● → △ → □ → ●.'
    ],
    [
      'Rellena cada símbolo inferior con el resultado de los dos superiores.',
      'Tercer símbolo',
      'Símbolo repetido',
      'Distintos: usa el que falta. Iguales: avanza ● → △ → □ → ●.'
    ],
    [
      'Remplissez chaque symbole du bas à partir des deux du dessus.',
      'Troisième symbole',
      'Symbole répété',
      'Différents : le symbole manquant. Égaux : avancez ● → △ → □ → ●.'
    ]
  ],
  '21': [
    [
      'Fill the grid with bars. Numbers count changes between neighbouring bars.',
      '2 changes',
      '1 change',
      'Count changes in rows and columns, not the number of bars.'
    ],
    [
      'Preencha a grade com barras. Os números contam mudanças entre barras vizinhas.',
      '2 mudanças',
      '1 mudança',
      'Conte as mudanças nas linhas e nas colunas, não o número de barras.'
    ],
    [
      'Rellena la cuadrícula con barras. Los números cuentan cambios entre barras vecinas.',
      '2 cambios',
      '1 cambio',
      'Cuenta los cambios en filas y columnas, no el número de barras.'
    ],
    [
      'Remplissez la grille de traits. Les nombres comptent les changements entre traits voisins.',
      '2 changements',
      '1 changement',
      'Comptez les changements des lignes et colonnes, pas les traits.'
    ]
  ],
  '26': [
    [
      'Toggle the arrows to fill every circle.',
      'All filled',
      'Empty track',
      'An arrow flips its entire track; two flips cancel each other.'
    ],
    [
      'Acione as setas para preencher todos os círculos.',
      'Todos preenchidos',
      'Faixa ficou vazia',
      'Uma seta inverte a faixa inteira; duas inversões se anulam.'
    ],
    [
      'Acciona las flechas para llenar todos los círculos.',
      'Todos llenos',
      'Franja vacía',
      'Una flecha invierte toda su franja; dos inversiones se anulan.'
    ],
    [
      'Actionnez les flèches pour remplir tous les cercles.',
      'Tous remplis',
      'Piste vide',
      'Une flèche inverse toute sa piste ; deux inversions s’annulent.'
    ]
  ],
  '29': [
    [
      'Fill every cell with ● or △. Each clue covers the four surrounding cells.',
      '2 dots + 2 triangles',
      '3 triangles with clue =',
      'The = clue asks for 2 of each; ● or △ asks for 3 or 4 of that symbol.'
    ],
    [
      'Preencha tudo com ● e △. Cada pista rege as quatro casas ao redor.',
      '2 pontos + 2 triângulos',
      '3 triângulos com pista =',
      'A pista = pede 2 de cada; ● ou △ pede 3 ou 4 do símbolo mostrado.'
    ],
    [
      'Rellena todo con ● y △. Cada pista abarca sus cuatro casillas.',
      '2 puntos + 2 triángulos',
      '3 triángulos con pista =',
      'La pista = pide 2 de cada; ● o △ pide 3 o 4 del símbolo indicado.'
    ],
    [
      'Remplissez tout de ● ou △. Chaque indice couvre les quatre cases autour.',
      '2 points + 2 triangles',
      '3 triangles avec indice =',
      'L’indice = exige 2 de chaque ; ● ou △ exige 3 ou 4 du symbole indiqué.'
    ]
  ],
  '30': [
    [
      'Place three equally spaced dots per row. Match each column total.',
      'Equal spacing',
      'Unequal spacing',
      'Mark every other cell with ×.'
    ],
    [
      'Marque três pontos igualmente espaçados por linha. Respeite o total de cada coluna.',
      'Intervalos iguais',
      'Intervalos desiguais',
      'Todas as outras casas recebem ×.'
    ],
    [
      'Coloca tres puntos equidistantes por fila. Respeta el total de cada columna.',
      'Intervalos iguales',
      'Intervalos desiguales',
      'Marca las demás casillas con ×.'
    ],
    [
      'Placez trois points régulièrement espacés par ligne. Respectez le total de chaque colonne.',
      'Intervalles égaux',
      'Intervalles inégaux',
      'Marquez toutes les autres cases d’une ×.'
    ]
  ]
};
export const quickRuleCopy = (id, lang, silkEasy = false) =>
  (id === '32' && silkEasy ? silkEasyCaptions : captions[id])?.[
    Math.max(0, ['en', 'pt-BR', 'es', 'fr'].indexOf(lang))
  ];

// Os demais jogos reaproveitam contrastes já verificados no tutorial; os três
// exemplos mínimos abaixo foram aprovados em prévias e isolam a condição central.
const selection = { '28': 1, '25': 1 };
const miniature = {
  '03': {
    level: { w: 3, count: 1, c: { 0: 2, 5: 1, 8: 2, 7: 3 } },
    good: { dots: [2] },
    bad: { dots: [3] },
    focus: [0, 1, 2],
    badFocus: [0, 3]
  },
  '13': {
    level: { w: 4, h: 2, c: [[0, 1, 1]] },
    good: { shapes: { 0: 1, 2: 6, 3: 7, 4: 5 } },
    bad: { shapes: { 0: 4, 1: 5, 2: 6, 3: 7 } },
    focus: [1, 2, 5, 6],
    badFocus: [1, 2, 5, 6]
  },
  '22': {
    level: { w: 3, h: 2, solid: [0, 4], hollow: [2, 3] },
    good: { shapes: { 0: 3, 4: 2 } },
    bad: { shapes: { 0: 2, 4: 3 } },
    focus: [0, 1, 2, 3, 4, 5],
    badFocus: [5]
  }
};
const cache = new Map();
export function quickRuleExample(id, silkEasy = false) {
  if (id === '31' || id === '32') return newRuleExample(id, 0, silkEasy);
  if (!cache.has(id)) {
    let example = ruleExamples(id)[selection[id] ?? 0];
    if (miniature[id]) {
      const m = miniature[id],
        session = (board) => ({
          ...structuredClone(example.good),
          board: { links: [], dots: [], notes: [], shapes: {}, ...structuredClone(board) }
        });
      example = {
        level: m.level,
        good: session(m.good),
        bad: session(m.bad),
        focus: m.focus,
        badFocus: m.badFocus
      };
    }
    if (!won(id, example.level, example.good) || won(id, example.level, example.bad))
      throw new Error('Exemplo de regra rápida inválido: ' + id);
    cache.set(id, example);
  }
  return cache.get(id);
}
