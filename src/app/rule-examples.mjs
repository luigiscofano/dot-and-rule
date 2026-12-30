import { newRuleExample } from './new-game-tutorials.mjs';
import { newRules, silkEasyRules } from './new-game-copy.mjs';
import { tutorials } from './tutorial-data.mjs';
import { makeTutorialFrames } from './tutorial-frames.mjs';
import { renderBoard } from './boards.mjs';
import { won } from './session.mjs';
import { trackCells } from '../logic/pattern-grids.mjs';

// Cada contraste usa a mesma fase de ensino em ambos os desenhos. O primeiro
// estado é uma solução verificada; a alteração no segundo viola a regra descrita.
// Textos em en, pt-BR, es, fr; não dependem das fases reais nem do progresso.
const c = (focus, patch, copy, extra = {}) => ({ focus, patch, copy, ...extra });
const dots = (remove, add) => (b) => {
  b.dots = b.dots.filter((i) => !remove.includes(i)).concat(add);
};
const shapes = (changes) => (b) => {
  for (const [k, v] of Object.entries(changes)) v === null ? delete b.shapes[k] : (b.shapes[k] = v);
};
const links = (changes) => (b) => {
  Object.assign(b.links, changes);
};
const cases = {
  '01': [
    c([0, 1, 3], dots([0], [1]), [
      'Reflect at the same distance from the axis; shifting one square breaks the reflection.',
      'Reflita à mesma distância do eixo; deslocar uma casa quebra o espelho.',
      'Refleja a la misma distancia del eje; desplazar una casilla rompe el reflejo.',
      'Reflétez à la même distance de l’axe ; décaler d’une case brise le reflet.'
    ]),
    c([6, 5, 4], dots([], [4]), [
      'Each printed dot has exactly one reflected partner; the extra dot has none.',
      'Cada ponto impresso tem exatamente um reflexo; o ponto extra não tem correspondente.',
      'Cada punto impreso tiene un solo reflejo; el punto extra no tiene pareja.',
      'Chaque point imprimé possède un seul reflet ; le point en trop n’en a aucun.'
    ]),
    c(
      [0, 1, 3],
      dots([3], [0]),
      [
        'The same reflection applies to a diagonal axis; do not slide or rotate the pattern.',
        'O espelho também vale para eixo diagonal; não desloque nem gire o desenho.',
        'El mismo reflejo se aplica al eje diagonal; no desplaces ni gires el dibujo.',
        'Le même reflet s’applique à un axe diagonal ; ne décalez ni ne tournez le motif.'
      ],
      { fixture: { level: { w: 3, axis: 'd', g: [1] }, board: { dots: [3] } } }
    )
  ],
  '03': [
    c([2, 3, 7], dots([2], [3]), [
      'Clue 2 requires a nearest dot exactly two orthogonal steps away, not one.',
      'A pista 2 exige ponto mais próximo a dois passos ortogonais, não a um.',
      'El 2 exige un punto más cercano a dos pasos ortogonales, no a uno.',
      'L’indice 2 exige un point le plus proche à deux pas orthogonaux, et non un.'
    ]),
    c([2, 9, 10], dots([10], []), [
      'All clues must match and the board needs the minimum number of dots (3 here).',
      'Todas as pistas precisam bater e a grade exige o mínimo indicado de pontos (aqui, 3).',
      'Todas las pistas deben coincidir y la cuadrícula exige el mínimo de puntos indicado (3 aquí).',
      'Tous les indices doivent correspondre et le plateau exige le minimum indiqué (3 ici).'
    ])
  ],
  '06': [
    c(
      [0, 1, 4, 5],
      links({ 5: 8, 8: 5 }),
      [
        'Each arrow follows a printed channel toward 0; two routes may merge, but a cycle can never reach 0.',
        'Cada seta segue um canal impresso rumo ao 0; duas rotas podem se unir, mas um ciclo nunca chega ao 0.',
        'Cada flecha sigue un canal impreso hacia el 0; dos rutas pueden unirse, pero un ciclo nunca llega al 0.',
        'Chaque flèche suit un canal imprimé vers le 0 ; deux routes peuvent se rejoindre, mais un cycle n’atteint jamais 0.'
      ],
      { badFocus: [5, 8] }
    ),
    c(
      [0, 1, 2],
      links({ 2: 5 }),
      [
        'A node numbered 2 needs exactly two arrows to reach 0; a longer route violates the number.',
        'Um nó 2 precisa de exatamente duas setas até o 0; uma rota mais longa viola a pista.',
        'Un nodo 2 necesita exactamente dos flechas hasta el 0; un recorrido más largo incumple la pista.',
        'Un nœud 2 exige exactement deux flèches jusqu’à 0 ; un trajet plus long ne satisfait pas l’indice.'
      ],
      {
        badFocus: [0, 2, 3, 4, 5],
        fixture: {
          level: {
            w: 3,
            h: 2,
            root: 0,
            channels: [
              [0, 1],
              [0, 3],
              [1, 2],
              [1, 4],
              [2, 5],
              [3, 4],
              [4, 5]
            ],
            clues: { 2: 2 }
          },
          board: { links: [-1, 0, 1, 0, 3, 4] }
        }
      }
    ),
    c([0, 1, 2], links({ 1: -1 }), [
      'Every nonzero node needs one outgoing arrow; do not leave an interrupted route.',
      'Todo nó diferente de zero precisa de uma saída; não deixe uma rota interrompida.',
      'Todo nodo distinto de cero necesita una salida; no dejes una ruta interrumpida.',
      'Chaque nœud non nul doit avoir une flèche sortante ; ne laissez pas un trajet interrompu.'
    ])
  ],
  '07': [
    c([1, 4, 5, 9], shapes({ 1: 0 }), [
      'Count bar ends pointing toward the clue: at 2, exactly two ends must touch.',
      'Conte pontas de barras voltadas para a pista: no 2, exatamente duas pontas devem encostar.',
      'Cuenta los extremos orientados hacia la pista: en el 2 deben tocar exactamente dos.',
      'Comptez les extrémités dirigées vers l’indice : avec 2, deux extrémités doivent le toucher.'
    ]),
    c([2, 3, 7], shapes({ 2: 1 }), [
      'Horizontal bars count left or right; vertical bars count above or below. A sideways bar does not touch the clue.',
      'Barras horizontais contam à esquerda ou direita; verticais, acima ou abaixo. Barra de lado não toca a pista.',
      'Las barras horizontales cuentan a izquierda o derecha; las verticales arriba o abajo. Una barra lateral no toca la pista.',
      'Les traits horizontaux comptent à gauche ou à droite ; les verticaux en haut ou en bas. Un trait de côté ne touche pas l’indice.'
    ]),
    c([12, 13, 15], shapes({ 12: null }), [
      'Fill all non-clue cells with one bar, including those that do not touch a clue.',
      'Preencha todas as casas livres com uma barra, inclusive as que não encostam em pista.',
      'Rellena todas las casillas libres con una barra, incluso las que no tocan una pista.',
      'Remplissez chaque case libre par un trait, même sans contact avec un indice.'
    ])
  ],
  '08': [
    c([0, 1, 4], shapes({ 4: 2 }), [
      'Different parents produce the missing third symbol: square + triangle → dot.',
      'Pais diferentes produzem o terceiro símbolo: quadrado + triângulo → ponto.',
      'Figuras distintas producen la tercera: cuadrado + triángulo → punto.',
      'Deux formes différentes donnent la troisième : carré + triangle → point.'
    ]),
    c([7, 8, 9], shapes({ 9: 1 }), [
      'Equal parents advance one step in the cycle: triangle + triangle → square, never triangle.',
      'Pais iguais avançam no ciclo: triângulo + triângulo → quadrado, nunca triângulo.',
      'Figuras iguales avanzan en el ciclo: triángulo + triángulo → cuadrado, nunca triángulo.',
      'Deux formes identiques avancent dans le cycle : triangle + triangle → carré, jamais triangle.'
    ]),
    ...[
      [
        0,
        0,
        1,
        0,
        [
          'Two dots produce a triangle.',
          'Dois pontos produzem triângulo.',
          'Dos puntos producen triángulo.',
          'Deux points donnent un triangle.'
        ]
      ],
      [
        2,
        2,
        0,
        2,
        [
          'Two squares produce a dot.',
          'Dois quadrados produzem ponto.',
          'Dos cuadrados producen punto.',
          'Deux carrés donnent un point.'
        ]
      ],
      [
        0,
        1,
        2,
        1,
        [
          'A dot and triangle produce a square.',
          'Ponto e triângulo produzem quadrado.',
          'Punto y triángulo producen cuadrado.',
          'Un point et un triangle donnent un carré.'
        ]
      ],
      [
        0,
        2,
        1,
        2,
        [
          'A dot and square produce a triangle.',
          'Ponto e quadrado produzem triângulo.',
          'Punto y cuadrado producen triángulo.',
          'Un point et un carré donnent un triangle.'
        ]
      ]
    ].map(([a, b, result, wrong, copy]) =>
      c([0, 1, 2], shapes({ 2: wrong }), copy, {
        fixture: { level: { w: 2, givens: { 0: a, 1: b } }, board: { shapes: { 2: result } } }
      })
    ),
    c([1, 2, 5], shapes({ 5: null }), [
      'Every triangle of three cells must obey the rule; no cell may remain empty when finished.',
      'Todo trio de casas deve obedecer à regra; nenhuma casa pode ficar vazia ao terminar.',
      'Cada trío de casillas debe obedecer la regla; no puede quedar una casilla vacía al terminar.',
      'Chaque trio de cases obéit à la règle ; aucune case ne doit rester vide à la fin.'
    ])
  ],
  '13': [
    c([0, 1, 4, 5], shapes({ 0: 5, 4: 1 }), [
      'Pair every dot with exactly one side-adjacent dot. Diagonal links are not allowed.',
      'Ligue cada ponto a um único vizinho pelo lado. Ligações diagonais não valem.',
      'Une cada punto con un único vecino lateral. No valen enlaces diagonales.',
      'Reliez chaque point à un seul voisin par un côté. Les diagonales sont interdites.'
    ]),
    c([1, 2, 5, 6], shapes({ 0: 4, 1: 5, 4: null }), [
      'A numbered 2×2 block counts complete pairs wholly inside it; crossing its boundary does not count.',
      'Um bloco 2×2 numerado conta apenas pares inteiros dentro dele; cruzar a borda não conta.',
      'Un bloque numerado de 2×2 cuenta solo las parejas enteras dentro; cruzar el borde no cuenta.',
      'Un bloc 2×2 chiffré compte les paires entièrement dedans ; franchir la limite ne compte pas.'
    ]),
    c([13, 14], shapes({ 13: null }), [
      'Every dot must belong to a pair; there cannot be two unpaired dots at the end.',
      'Cada ponto precisa pertencer a uma dupla; não podem sobrar pontos soltos no final.',
      'Cada punto debe pertenecer a una pareja; no pueden quedar puntos sueltos al final.',
      'Chaque point doit appartenir à une paire ; aucun point isolé ne peut rester à la fin.'
    ])
  ],
  '20': [
    c([0, 1, 2, 3], shapes({ 0: 1, 2: 3, 1: null }), [
      'Join two positions whose values sum to one requested target; here 5 + 2 = 7 and 3 + 6 = 9.',
      'Una duas pontas cujos valores somem uma meta pedida; aqui 5 + 2 = 7 e 3 + 6 = 9.',
      'Une dos extremos cuya suma sea un objetivo; aquí 5 + 2 = 7 y 3 + 6 = 9.',
      'Reliez deux valeurs dont la somme est une cible ; ici 5 + 2 = 7 et 3 + 6 = 9.'
    ]),
    c(
      [0, 1, 2, 3],
      shapes({ 0: 2, 1: 3, 2: null }),
      [
        'Connections must not cross, even when both sums are valid. Use each endpoint and target occurrence once.',
        'As ligações não podem se cruzar, mesmo com somas válidas. Use cada ponta e cada ocorrência de meta uma vez.',
        'Las conexiones no pueden cruzarse, aunque ambas sumas sean válidas. Usa cada extremo y objetivo una vez.',
        'Les liens ne doivent pas se croiser, même si les sommes sont valides. Utilisez chaque extrémité et occurrence de cible une fois.'
      ],
      {
        fixture: { level: { w: 4, v: [4, 5, 5, 4], c: [9, 9] }, board: { shapes: { 0: 1, 2: 3 } } }
      }
    )
  ],
  '21': [
    c([0, 1, 2], shapes({ 0: 1 }), [
      'The first row requires two changes: vertical, horizontal, vertical. Count changes, not strokes.',
      'A primeira linha exige duas mudanças: vertical, horizontal, vertical. Conte mudanças, não traços.',
      'La primera fila exige dos cambios: vertical, horizontal, vertical. Cuenta cambios, no trazos.',
      'La première ligne exige deux changements : vertical, horizontal, vertical. Comptez les changements, pas les traits.'
    ]),
    c([0, 3, 6], shapes({ 6: 0 }), [
      'Read the column independently: this column needs one change. No clue may be missed.',
      'Leia também a coluna: ela exige uma mudança. Nenhuma pista pode ser desrespeitada.',
      'Lee también la columna: requiere un cambio. No se puede incumplir ninguna pista.',
      'Lisez aussi la colonne : elle exige un changement. Aucun indice ne doit être manqué.'
    ]),
    c([3, 4, 5], shapes({ 5: null }), [
      'A zero means every stroke in that line matches. Fill every square and preserve printed strokes.',
      'Zero exige que todos os traços da linha sejam iguais. Preencha todas as casas e preserve os traços impressos.',
      'Cero exige que todos los trazos de la línea coincidan. Rellena todas las casillas y conserva los trazos impresos.',
      'Zéro impose des traits identiques sur la ligne. Remplissez chaque case et gardez les traits imprimés.'
    ])
  ],
  '22': [
    c(
      [0, 1, 4, 5],
      shapes({ 1: 4, 7: 0 }),
      [
        'One filled dot and one hollow circle define a rectangle containing exactly those two marks; the whole interior counts.',
        'Um ponto cheio e um círculo vazio definem um retângulo com exatamente essas duas marcas; todo o interior conta.',
        'Un punto lleno y un círculo vacío definen un rectángulo con solo esas dos marcas; cuenta todo el interior.',
        'Un point plein et un cercle vide définissent un rectangle ne contenant que ces deux marques ; tout l’intérieur compte.'
      ],
      { badFocus: [0, 1, 2, 3, 4, 5, 6, 7] }
    ),
    c([12, 13, 14, 15], shapes({ 12: null }), [
      'The rectangles must cover every cell exactly once: neither gaps nor overlapping rectangles are allowed.',
      'Os retângulos devem cobrir toda casa exatamente uma vez: sem lacunas nem sobreposições.',
      'Los rectángulos cubren cada casilla exactamente una vez: sin huecos ni solapes.',
      'Les rectangles couvrent chaque case exactement une fois : ni trous ni chevauchements.'
    ]),
    c(
      [0, 1, 4, 5, 6, 7],
      shapes({ 1: 8, 11: 0 }),
      [
        'Rectangles can share a border, but their interiors must never overlap.',
        'Retângulos podem compartilhar a borda, mas nunca o interior.',
        'Los rectángulos pueden compartir borde, pero nunca su interior.',
        'Les rectangles peuvent partager un bord, mais jamais leur intérieur.'
      ],
      { badFocus: [0, 1, 4, 5, 8, 9] }
    )
  ],
  '24': [
    c(
      [2, 4],
      shapes({ 2: 7 }),
      [
        'The diamond must be at the exact midpoint of the straight segment, not simply nearby. Diagonal segments are allowed.',
        'O losango deve ficar no meio exato do segmento reto, não apenas próximo. Segmentos diagonais valem.',
        'El rombo debe estar exactamente en el punto medio del segmento recto, no solo cerca. Se permiten diagonales.',
        'Le losange doit être exactement au milieu du segment droit, non simplement proche. Les diagonales sont permises.'
      ],
      { badFocus: [2, 7] }
    ),
    c([10, 14, 13, 7], shapes({ 13: 14 }), [
      'Connect one filled and one hollow end. Use every endpoint and every diamond exactly once.',
      'Ligue uma ponta cheia a uma vazia. Use cada ponta e cada losango exatamente uma vez.',
      'Une un extremo lleno y uno vacío. Usa cada extremo y cada rombo exactamente una vez.',
      'Reliez un point plein à un point vide. Utilisez chaque extrémité et losange exactement une fois.'
    ]),
    c(
      [0, 3, 12, 14],
      shapes({ 0: 12, 3: 14 }),
      [
        'From hard campaign levels, segments may cross: what matters is that they have different diamonds exactly at their midpoints.',
        'Nas fases difíceis ou superiores da campanha, segmentos podem se cruzar: o importante é que cada um tenha seu próprio losango no ponto médio exato.',
        'Desde los niveles difíciles de la campaña, los segmentos pueden cruzarse; lo importante es que tengan rombos distintos en sus puntos medios.',
        'À partir des niveaux difficiles de la campagne, les segments peuvent se croiser ; chacun doit avoir son propre losange exactement au milieu.'
      ],
      {
        fixture: {
          level: {
            w: 4,
            solid: [0, 3],
            hollow: [12, 14],
            c: [
              [2, 3],
              [3, 3]
            ]
          },
          board: { shapes: { 0: 14, 3: 12 } }
        }
      }
    )
  ],
  '25': [
    c([0, 1, 3, 4], shapes({ 0: 1 }), [
      'A numbered vertex counts diagonal ends that actually reach it. At the corner numbered 1, exactly one line must meet it.',
      'O vértice numerado conta pontas de diagonal que realmente chegam nele. No canto 1, exatamente um traço deve chegar.',
      'El vértice numerado cuenta los extremos diagonales que llegan a él. En la esquina 1 debe llegar exactamente uno.',
      'Le sommet numéroté compte les extrémités qui l’atteignent. Au coin 1, un seul trait doit arriver.'
    ]),
    c([2, 5], shapes({ 2: 0 }), [
      'At a zero vertex, every diagonal must face away. Lines can meet at other vertices if their clues permit it.',
      'Em um vértice zero, todas as diagonais devem apontar para longe. Em outros vértices podem se encontrar se a pista permitir.',
      'En un vértice cero, todas las diagonales deben alejarse. En otros vértices pueden juntarse si el número lo permite.',
      'Au sommet zéro, tous les traits doivent s’en éloigner. Ailleurs ils peuvent se rencontrer si l’indice le permet.'
    ]),
    c([7, 8], shapes({ 8: null }), [
      'Put exactly one diagonal in each cell (/ or reverse slash). No blank cells at the end.',
      'Coloque exatamente uma diagonal em cada casa (/ ou barra invertida). Não deixe casas vazias.',
      'Pon exactamente una diagonal en cada casilla (/ o barra inversa). No dejes huecos.',
      'Placez une seule diagonale dans chaque case (/ ou barre inverse). Aucune case vide à la fin.'
    ])
  ],
  '26': [
    c(
      [0],
      dots([0], []),
      [
        'One printed arrow switches every circle along its entire track: filled becomes hollow, hollow becomes filled. All circles must end filled.',
        'Uma seta impressa inverte todos os círculos da faixa inteira: cheio vira vazio, vazio vira cheio. Todos devem terminar cheios.',
        'Una flecha impresa invierte todos los círculos de su recorrido: lleno pasa a vacío y viceversa. Todos deben acabar llenos.',
        'Une flèche imprimée inverse tous les cercles de sa piste : plein devient vide, et inversement. Tous doivent finir pleins.'
      ],
      { tracks: [0] }
    ),
    c(
      [0, 1],
      dots([0, 1], []),
      [
        'Two overlapping tracks flip their shared circle twice, restoring its original state. Toggle arrows, never individual circles.',
        'Duas faixas sobrepostas invertem o círculo comum duas vezes, restaurando seu estado. Acione setas, nunca círculos isolados.',
        'Dos recorridos superpuestos invierten su círculo común dos veces, restaurando su estado. Acciona flechas, nunca círculos sueltos.',
        'Deux pistes superposées inversent leur cercle commun deux fois, rétablissant son état. Actionnez les flèches, jamais un cercle seul.'
      ],
      { tracks: [0, 1] }
    )
  ],
  '27': [
    c(
      [4, 1, 5],
      dots([1], [0]),
      [
        'Follow each arrow in its exact direction; only dots on that ray count, even beyond other clues.',
        'Siga cada seta na direção exata; só contam pontos nesse raio, inclusive além de outras pistas.',
        'Sigue cada flecha en su dirección exacta; solo cuentan puntos de su rayo, incluso tras otras pistas.',
        'Suivez chaque flèche dans sa direction exacte ; seuls comptent les points sur le rayon, même au-delà d’autres indices.'
      ],
      { badFocus: [4, 0, 1] }
    ),
    c([13, 14, 15], dots([], [15]), [
      'A clue 1 counts exactly one dot on its ray. Respect every number and the global dot total.',
      'Uma pista 1 conta exatamente um ponto no raio. Respeite todos os números e o total global de pontos.',
      'Una pista 1 cuenta exactamente un punto en su rayo. Respeta todos los números y el total global.',
      'Un indice 1 compte exactement un point sur son rayon. Respectez chaque chiffre et le total global.'
    ])
  ],
  '28': [
    c([0, 2, 3], dots([3], [0]), [
      'Exactly two dots in each region, including printed dots, must share a side. Two separated dots do not make a valid pair.',
      'Exatamente dois pontos em cada região, incluindo os impressos, precisam compartilhar um lado. Dois pontos separados não formam dupla.',
      'Exactamente dos puntos por región, incluidos los impresos, comparten un lado. Dos puntos separados no forman pareja.',
      'Deux points par région, y compris les points donnés, doivent partager un côté. Deux points séparés ne forment pas une paire.'
    ]),
    c(
      [2, 3, 4, 5],
      dots([2, 3], [0, 1]),
      [
        'Pairs in different regions may touch diagonally, never by a side. Each region still needs exactly two dots.',
        'Duplas de regiões diferentes podem encostar pela diagonal, nunca pelo lado. Cada região ainda precisa de dois pontos.',
        'Las parejas de distintas regiones pueden tocarse en diagonal, nunca por un lado. Cada región aún necesita dos puntos.',
        'Des paires de régions différentes peuvent se toucher en diagonale, jamais par un côté. Chaque région exige deux points.'
      ],
      { badFocus: [0, 1, 4, 5] }
    ),
    c([0, 2, 3], dots([], [0]), [
      'A third dot in a region is forbidden, even if it lies beside a valid pair. An × is an optional note, not a dot.',
      'Um terceiro ponto na região é proibido, mesmo ao lado de uma dupla correta. O × é só anotação, não ponto.',
      'Un tercer punto en una región está prohibido, incluso al lado de una pareja válida. × es solo una nota.',
      'Un troisième point dans une région est interdit, même à côté d’une paire valide. × est une note facultative.'
    ])
  ],
  '29': [
    c(
      [0, 1, 2, 3],
      shapes({ 3: 1 }),
      [
        'An = clue means two dots and two triangles in its four-cell block, including given shapes.',
        'Uma pista = significa dois pontos e dois triângulos em seu bloco de quatro casas, incluindo os fixos.',
        'Una pista = significa dos puntos y dos triángulos en su bloque de cuatro casillas, incluidos los fijos.',
        'Un indice = signifie deux points et deux triangles dans son bloc de quatre cases, données comprises.'
      ],
      {
        fixture: {
          level: { w: 2, q: { 0: 2 }, givens: {} },
          board: { shapes: { 0: 1, 1: 1, 2: 0, 3: 0 } }
        }
      }
    ),
    c(
      [0, 1, 2, 3],
      shapes({ 2: 1, 3: 1 }),
      [
        'A dot clue accepts three or four dots. Two dots do not form a majority.',
        'Uma pista de ponto aceita três ou quatro pontos. Dois pontos não formam maioria.',
        'Una pista de punto admite tres o cuatro puntos. Dos puntos no son mayoría.',
        'Un indice point accepte trois ou quatre points. Deux points ne sont pas majoritaires.'
      ],
      {
        fixture: {
          level: { w: 2, q: { 0: 1 }, givens: {} },
          board: { shapes: { 0: 0, 1: 0, 2: 0, 3: 0 } }
        }
      }
    ),
    c(
      [0, 1, 2, 3],
      shapes({ 2: 0, 3: 0 }),
      [
        'A triangle clue accepts three or four triangles. Fill every square with one of the two shapes.',
        'Uma pista de triângulo aceita três ou quatro triângulos. Preencha toda casa com uma das duas formas.',
        'Una pista de triángulo admite tres o cuatro triángulos. Rellena cada casilla con una de las dos figuras.',
        'Un indice triangle accepte trois ou quatre triangles. Remplissez chaque case avec une des deux formes.'
      ],
      {
        fixture: {
          level: { w: 2, q: { 0: 3 }, givens: {} },
          board: { shapes: { 0: 1, 1: 1, 2: 1, 3: 1 } }
        }
      }
    )
  ],
  '30': [
    c([0, 1, 2, 3, 4], shapes({ 2: 1, 4: 0 }), [
      'Each row must have three equally spaced dots: same number of gaps between consecutive dots.',
      'Cada linha precisa de três pontos igualmente espaçados: mesmos intervalos entre pontos consecutivos.',
      'Cada fila necesita tres puntos equidistantes: mismos intervalos entre puntos consecutivos.',
      'Chaque ligne exige trois points régulièrement espacés : mêmes écarts entre deux points successifs.'
    ]),
    c([2, 7, 12], shapes({ 12: 1 }), [
      'The column numbers count dots, including printed ones. A column marked 3 needs three dots; use × everywhere else.',
      'Os números das colunas contam pontos, incluindo os impressos. Coluna 3 precisa de três pontos; use × nas demais casas.',
      'Los números de columna cuentan puntos, incluidos los impresos. La columna 3 necesita tres puntos; usa × en el resto.',
      'Les chiffres des colonnes comptent les points, données comprises. La colonne 3 exige trois points ; marquez les autres cases ×.'
    ])
  ]
};

export const ruleLabels = [
  ['Correct', 'Correto', 'Correcto', 'Correct'],
  ['Incorrect', 'Incorreto', 'Incorrecto', 'Incorrect'],
  ['Solved example', 'Exemplo resolvido', 'Ejemplo resuelto', 'Exemple résolu']
];
const solved = new Map();
function solvedFor(id) {
  if (!solved.has(id)) {
    const { level, steps } = tutorials[id],
      frame = makeTutorialFrames(id, level, steps).at(-1);
    solved.set(id, { level, session: frame.session });
  }
  return structuredClone(solved.get(id));
}

// As duas variantes são independentes do estado de jogo. Checa a solução com
// o mesmo validador utilizado pela partida, inclusive para os exemplos mínimos.
export function ruleExamples(id, { silkEasy = false } = {}) {
  if (['31', '32'].includes(id))
    return [0, 1].map((variant) => ({
      ...newRuleExample(id, variant, silkEasy && id === '32'),
      copy: silkEasy && id === '32' ? silkEasyRules : newRules[id]
    }));
  return (cases[id] ?? []).map(({ focus, patch, copy, fixture, badFocus, tracks }) => {
    const initial = fixture
      ? {
          level: structuredClone(fixture.level),
          session: {
            ...structuredClone(solvedFor(id).session),
            board: { links: [], dots: [], notes: [], shapes: {}, ...structuredClone(fixture.board) }
          }
        }
      : solvedFor(id);
    const { level, session: good } = initial;
    good.selected = null;
    good.unassisted = true;
    const bad = structuredClone(good);
    patch(bad.board);
    if (!won(id, level, good) || won(id, level, bad))
      throw new Error('Contraste de regra inválido: ' + id + ' ' + copy[0]);
    return { level, good, bad, focus, badFocus: badFocus ?? focus, tracks, copy };
  });
}
export function completedRuleExample(id) {
  return solvedFor(id);
}

// Ilustração estática: reutiliza as peças reais; nenhum controle, leitura de
// armazenamento ou evento do tabuleiro permanece dentro do exemplo.
export function ruleBoard(id, level, session, t, { focus = [], kind = 'good', tracks = [] } = {}) {
  const selected = new Set(focus);
  const markup = renderBoard(id, level, { ...session, unassisted: true }, t, true)
    .replace(/<button\b([^>]*)>/g, (_, attrs) => {
      const cls = /\bclass="([^"]*)"/.exec(attrs)?.[1] ?? '';
      const cell = /\bdata-action="c(\d+)"/.exec(attrs)?.[1];
      const pressed = /\baria-pressed="([^"]*)"/.exec(attrs)?.[1];
      const marked = cell !== undefined && selected.has(+cell);
      return (
        '<span class="' +
        cls +
        (marked ? ' rule-mark quick-change' : '') +
        '"' +
        (pressed !== undefined ? ' aria-pressed="' + pressed + '"' : '') +
        (cell !== undefined ? ' data-example-cell="' + cell + '"' : '') +
        '>'
      );
    })
    .replace(/<\/button>/g, '</span>')
    .replace(/\s(?:aria-label|title|role|tabindex)="[^"]*"/g, '');
  // Também realça pistas numéricas sem botão e células da faixa de Odd Tracks.
  const cells = tracks.length ? tracks.flatMap((i) => trackCells(level.w, level.g[i])) : focus;
  if (id === '08') return markup;
  const scope = id + '-' + kind + '-' + cells.join('-');
  const selectors = cells
    .map((i) => '[data-rule-plate="' + scope + '"] .board > .cell:nth-child(' + (i + 1) + ')')
    .join(',');
  const arrows =
    id === '06'
      ? focus
          .map((i) => '[data-rule-plate="' + scope + '"] [data-arrow-from="' + i + '"]')
          .join(',')
      : '';
  const rays =
    id === '27'
      ? focus
          .filter((i) => Object.hasOwn(level.c, i))
          .map(
            (i) =>
              '[data-rule-plate="' +
              scope +
              '"] .sight-clue:nth-child(' +
              (i + 1) +
              ') .sight-ray-cell'
          )
          .join(',')
      : '';
  return (
    '<div class="rule-plate" data-rule-plate="' +
    scope +
    '">' +
    '<style>' +
    (selectors ? selectors + '{box-shadow:inset 0 0 0 2px var(--rule-mark);}' : '') +
    (arrows ? arrows + '{stroke:var(--rule-mark);stroke-width:.075;}' : '') +
    (rays
      ? rays + '{display:block;background:color-mix(in srgb,var(--rule-mark) 9%,transparent);}'
      : '') +
    '</style>' +
    markup +
    '</div>'
  );
}
