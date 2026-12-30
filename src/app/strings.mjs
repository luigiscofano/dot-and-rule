import { newGameCopy } from './new-game-copy.mjs';
import { boardHintCopy } from './board-hint-copy.mjs';
import { junctionHintCopy } from './junction-hint-copy.mjs';
import { positionHintCopy } from './position-hint-copy.mjs';
import { linkHintCopy } from './link-hint-copy.mjs';
import { ringHintCopy } from './ring-hint-copy.mjs';
import { patternHintCopy } from './pattern-hint-copy.mjs';
import { deductionHintCopy } from './deduction-hint-copy.mjs';

// Use chaves iguais em todos os idiomas; nomes de jogos são dados invariáveis.
export const copy = {
  ...newGameCopy,
  'about-project': [
    'About the project',
    'Sobre o projeto',
    'Sobre el proyecto',
    'À propos du projet'
  ],
  'about-project-text': [
    'Luigi Scofano de Araujo created “Dot and Rule.” to bring pencil puzzles to the screen without losing what makes them work on paper. You can solve them digitally or with a pencil and paper, just like a sudoku.',
    'Luigi Scofano de Araujo criou o “Dot and Rule.” para levar os passatempos de lápis e papel à tela sem perder a graça de resolvê-los no papel. São jogos que você pode resolver no celular, no computador ou com lápis e papel, como um sudoku.',
    'Luigi Scofano de Araujo creó «Dot and Rule.» para llevar los pasatiempos de lápiz y papel a la pantalla sin perder el encanto de resolverlos en papel. Puedes resolverlos en el móvil, en el ordenador o con lápiz y papel, como un sudoku.',
    'Luigi Scofano de Araujo a créé « Dot and Rule. » pour faire passer les jeux de logique du papier à l’écran sans perdre le plaisir de les résoudre sur papier. On peut y jouer sur téléphone, sur ordinateur ou avec un crayon et du papier, comme au sudoku.'
  ],
  'about-project-purpose': [
    'The goal is to exercise creativity, logical thinking and problem-solving: spot patterns, test ideas and use one deduction to find the next move.',
    'A proposta é exercitar a criatividade, o raciocínio lógico e a resolução de problemas: reconhecer padrões, testar ideias e usar cada dedução para descobrir a próxima jogada.',
    'La idea es ejercitar la creatividad, el razonamiento lógico y la resolución de problemas: reconocer patrones, probar ideas y usar cada deducción para descubrir la siguiente jugada.',
    'Le but est de stimuler la créativité, le raisonnement logique et la résolution de problèmes : repérer des régularités, tester des idées et s’appuyer sur chaque déduction pour trouver le prochain coup.'
  ],
  'copyright': ['Copyright', 'Direitos autorais', 'Derechos de autor', 'Droits d’auteur'],
  ...boardHintCopy,
  ...junctionHintCopy,
  ...positionHintCopy,
  ...linkHintCopy,
  ...ringHintCopy,
  ...patternHintCopy,
  ...deductionHintCopy,
  'route-05-blocked': [
    'This route cannot satisfy all beacons. Backtrack and check where a beacon became impossible to satisfy.',
    'A rota não consegue satisfazer todos os faróis. Volte e confira onde um farol deixou de poder ser atendido.',
    'La ruta no puede cumplir todos los faros. Retrocede y comprueba dónde uno dejó de poder cumplirse.',
    'Ce trajet ne peut satisfaire toutes les balises. Revenez en arrière et cherchez où une balise est devenue impossible à satisfaire.'
  ],
  'route-05-compare': [
    'Compare the exits: would passing through one make a beacon exceed its count or prevent you from reaching it enough times?',
    'Compare as saídas: passar por uma delas faria um farol estourar a contagem ou tiraria a chance de completá-la?',
    'Compara las salidas: ¿pasar por alguna haría superar la cuenta de un faro o impediría completarla?',
    'Comparez les sorties : l’une d’elles ferait-elle dépasser le compte d’une balise ou empêcherait-elle de l’atteindre ?'
  ],
  'route-11-blocked': [
    'No continuation fits the remaining diamonds and step lengths. Check the last turn and which squares a long step must cross.',
    'Não há como continuar respeitando os losangos restantes e os comprimentos dos passos. Reveja a última curva e as casas atravessadas pelo salto.',
    'No hay continuación compatible con los rombos restantes y la longitud de los pasos. Revisa el último giro y las casillas cruzadas en el salto.',
    'Aucune suite ne respecte les losanges restants et les longueurs de pas. Revoyez le dernier virage et les cases traversées par le saut.'
  ],
  'route-11-compare': [
    'A landing can fit the current step and still strand a diamond. Check which side keeps the long and short steps alternating.',
    'Um pouso pode servir para o passo atual e ainda deixar um losango isolado. Confira qual lado mantém a alternância entre passos longos e curtos.',
    'Un destino puede servir para el paso actual y aun así dejar aislado un rombo. Comprueba qué lado mantiene la alternancia entre pasos largos y cortos.',
    'Une arrivée peut convenir au pas actuel mais laisser un losange inaccessible. Vérifiez quel côté permet de poursuivre l’alternance des pas.'
  ],
  'route-18-blocked': [
    'The route cannot reach the exit from here. Revisit the last turn or straight segment that left no unvisited continuation.',
    'A rota não consegue chegar à saída a partir daqui. Reveja a última curva ou reta que ficou sem continuação por casas livres.',
    'La ruta no puede llegar a la salida desde aquí. Revisa el último giro o tramo recto que quedó sin continuación por casillas libres.',
    'Le trajet ne peut atteindre la sortie depuis ici. Revoyez le dernier virage ou segment droit qui n’a plus de suite par des cases libres.'
  ],
  'route-18-compare': [
    'Compare the consequences of the next move. Matching circles can force a straight segment that ends at the edge or an old square.',
    'Compare as consequências do próximo passo. Círculos iguais podem forçar uma reta que termina na borda ou numa casa já visitada.',
    'Compara las consecuencias del siguiente paso. Los círculos iguales pueden forzar una recta que termina en el borde o en una casilla visitada.',
    'Comparez les conséquences du prochain pas. Des cercles identiques peuvent imposer une ligne droite qui finit au bord ou sur une case visitée.'
  ],
  'route-23-blocked': [
    'No route from here can use every remaining distance in order. Undo a step and check which dots block later segments.',
    'A partir daqui não dá para usar todas as distâncias restantes na ordem. Desfaça um passo e confira quais pontos bloqueiam os trechos seguintes.',
    'Desde aquí no se pueden usar todas las distancias restantes en orden. Deshaz un paso y comprueba qué puntos bloquean los tramos siguientes.',
    'Il est impossible d’utiliser toutes les distances restantes dans l’ordre depuis ici. Annulez un pas et repérez les points qui bloquent la suite.'
  ],
  'route-23-compare': [
    'Several dots fit the current distance. Check whether each choice leaves enough stops for the remaining distances in order.',
    'Mais de um ponto serve para a distância atual. Confira se cada escolha deixa paradas suficientes para cumprir as distâncias restantes na ordem.',
    'Varios puntos encajan con la distancia actual. Comprueba si cada opción deja suficientes paradas para las distancias restantes en orden.',
    'Plusieurs points conviennent à la distance actuelle. Vérifiez si chaque choix laisse assez d’arrêts pour les distances restantes, dans l’ordre.'
  ],
  'halfway-single-free': [
    'Ignore circles and diamonds already used. Look for an endpoint with only one free midpoint and an available opposite endpoint.',
    'Ignore círculos e losangos já usados. Procure uma ponta com um único ponto médio livre e outra ponta disponível do tipo oposto.',
    'Descarta círculos y rombos ya usados. Busca un extremo con un solo punto medio libre y un extremo opuesto disponible.',
    'Écartez les cercles et les losanges déjà utilisés. Cherchez une extrémité avec un seul milieu libre et une extrémité opposée disponible.'
  ],
  'halfway-compare': [
    'Compare two candidate links before using either. Does one take the last free circle or midpoint needed by a different link?',
    'Compare dois pares possíveis antes de escolher. Algum deles toma o último círculo ou ponto médio livre necessário a outro par?',
    'Compara dos enlaces posibles antes de elegir. ¿Alguno consume el último círculo o punto medio libre que necesita otro enlace?',
    'Comparez deux liens possibles avant de choisir. L’un prend-il le dernier cercle ou milieu libre nécessaire à un autre lien ?'
  ],
  'app-update': [
    'Apply update',
    'Aplicar atualização',
    'Aplicar actualización',
    'Appliquer la mise à jour'
  ],
  'rule-12': [
    'Activate four positions. Each sends a pulse to the next two clockwise and the opposite position. Match the targets.',
    'Ative quatro posições. Cada uma envia um pulso às duas seguintes no sentido horário e à posição oposta. Alcance as metas.',
    'Activa cuatro posiciones. Cada una envía un pulso a las dos siguientes en sentido horario y a la opuesta. Alcanza las metas.',
    'Activez quatre positions. Chacune envoie une impulsion aux deux suivantes dans le sens horaire et à l’opposée. Atteignez les cibles.'
  ],
  'guide-12': [
    'Choose up to four emitters. The fraction shows received pulses over the target.',
    'Escolha até quatro emissores. A fração mostra os pulsos recebidos sobre a meta.',
    'Elige hasta cuatro emisores. La fracción muestra los pulsos recibidos respecto al objetivo.',
    'Choisissez au plus quatre émetteurs. La fraction indique les impulsions reçues sur le total visé.'
  ],
  'rule-20': [
    'Pair the numbers to make the listed sums without crossing any lines.',
    'Una os números em pares para obter as somas da lista, sem cruzar linhas.',
    'Une los números por parejas para obtener las sumas de la lista sin cruzar líneas.',
    'Reliez les nombres par paires pour obtenir les sommes de la liste sans croiser de lignes.'
  ],
  'guide-20': [
    'Tap two positions to join them. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection.',
    'Toque em duas posições para ligá-las. Toque de novo na primeira para cancelar. Toque em qualquer ponta ligada para remover a ligação.',
    'Toca dos posiciones para unirlas. Vuelve a tocar la primera para cancelar. Toca cualquiera de los extremos unidos para eliminar la conexión.',
    'Touchez deux positions pour les relier. Touchez à nouveau la première pour annuler. Touchez l’une des extrémités reliées pour supprimer la liaison.'
  ],
  'ring-active': ['Active positions', 'Posições ativas', 'Posiciones activas', 'Positions actives'],
  'ring-position': ['Position', 'Posição', 'Posición', 'Position'],
  'dial-goals': ['Target sums', 'Somas-alvo', 'Sumas objetivo', 'Sommes cibles'],
  'pulse-four': [
    'Switch one position off before activating a fifth.',
    'Desative uma posição antes de ativar uma quinta.',
    'Desactiva una posición antes de activar una quinta.',
    'Désactivez une position avant d’en activer une cinquième.'
  ],
  'pulse-over': [
    'Check the targets that already receive too many pulses.',
    'Confira as metas que já recebem pulsos demais.',
    'Revisa las metas que ya reciben demasiados pulsos.',
    'Vérifiez les cibles qui reçoivent trop d’impulsions.'
  ],
  'pulse-limits': [
    'A target of zero rules out all three pulse sources. A target of three needs all of them.',
    'Uma meta zero exclui as três origens do pulso. Uma meta três exige todas elas.',
    'Una meta de cero descarta los tres orígenes del pulso. Una meta de tres requiere todos.',
    'Une cible de zéro exclut les trois sources possibles ; une cible de trois les exige toutes.'
  ],
  'pulse-sources': [
    'Compare the three possible sources for each unfilled target. A source can serve more than one target.',
    'Compare as três origens possíveis de cada meta incompleta. Uma origem pode atender mais de uma meta.',
    'Compara los tres orígenes posibles de cada meta pendiente. Un origen puede alcanzar varias metas.',
    'Comparez les trois sources possibles pour chaque cible incomplète. Une source peut desservir plusieurs cibles.'
  ],
  'dial-cross': [
    'That connection crosses a line already on the dial.',
    'Essa ligação cruza uma linha já traçada no mostrador.',
    'Esa conexión cruza una línea ya trazada en el círculo.',
    'Ce lien croise un trait déjà tracé sur le cadran.'
  ],
  'dial-sum': [
    'That pair does not use a remaining target sum.',
    'Esse par não usa uma soma que ainda falta.',
    'Ese par no produce una suma pendiente.',
    'Cette paire ne donne aucune somme restante.'
  ],
  'dial-parity': [
    'Other pairs cannot be completed with that connection. Check the free positions on both sides.',
    'Os outros pares não podem ser concluídos com essa ligação. Confira as posições livres nos dois lados.',
    'No se pueden completar las demás parejas con esa conexión. Revisa las posiciones libres a ambos lados.',
    'Les autres paires ne peuvent plus être achevées avec ce lien. Vérifiez les positions libres de chaque côté.'
  ],
  'dial-divide': [
    'A line splits the free positions into two groups. Each group needs an even number of positions to pair internally.',
    'Uma linha separa as posições livres em dois grupos. Cada grupo precisa de uma quantidade par para formar seus próprios pares.',
    'Una línea divide las posiciones libres en dos grupos. Cada grupo necesita una cantidad par para emparejarse por dentro.',
    'Un trait sépare les positions libres en deux groupes. Il faut un nombre pair de positions dans chacun pour former les paires à l’intérieur.'
  ],
  'dial-compare': [
    'Start with a sum that has few possible pairs. Compare which connections leave an even number of free positions on each side.',
    'Comece por uma soma com poucos pares possíveis. Veja quais ligações deixam um número par de posições livres de cada lado.',
    'Empieza por una suma con pocas parejas posibles. Comprueba qué conexiones dejan un número par de posiciones libres a cada lado.',
    'Commencez par une somme qui admet peu de paires. Voyez quels liens laissent un nombre pair de positions libres de chaque côté.'
  ],

  'rule-07': [
    'Fill the gaps with horizontal or vertical strokes. Each clue counts adjacent ends pointing at it.',
    'Preencha as casas vazias com traços horizontais ou verticais. Cada pista conta as pontas vizinhas voltadas para ela.',
    'Llena las casillas vacías con trazos horizontales o verticales. Cada pista cuenta los extremos vecinos que apuntan hacia ella.',
    'Remplissez les cases vides de traits horizontaux ou verticaux. Chaque indice compte les extrémités voisines pointées vers lui.'
  ],
  'guide-07': [
    'One stroke can meet two clues.',
    'Um traço pode alcançar duas pistas.',
    'Un trazo puede tocar dos pistas.',
    'Un trait peut toucher deux indices.'
  ],
  'rule-13': [
    'Pair every dot with a side neighbour. Each clue counts complete pairs in the four surrounding cells.',
    'Una cada ponto a um vizinho pelo lado. Cada pista conta pares inteiros nas quatro casas ao redor.',
    'Une cada punto con un vecino por un lado. Cada pista cuenta parejas enteras en las cuatro casillas vecinas.',
    'Reliez chaque point à un voisin par un côté. Chaque indice compte les paires entières dans les quatre cases voisines.'
  ],
  'guide-13': [
    'Tap two side neighbours to connect them. Tap the first one again to cancel. Tap either linked endpoint to remove the connection.',
    'Toque em dois vizinhos pelo lado para ligá-los. Toque de novo no primeiro para cancelar. Toque em qualquer ponta ligada para remover a ligação.',
    'Toca dos vecinos por un lado para unirlos. Vuelve a tocar el primero para cancelar. Toca cualquiera de los extremos unidos para eliminar la conexión.',
    'Touchez deux voisins par un côté pour les relier. Touchez le premier à nouveau pour annuler. Touchez l’une des extrémités reliées pour supprimer la liaison.'
  ],
  'rule-22': [
    'Use a solid dot and a hollow circle as opposite corners. Cover the board with rectangles that do not overlap or contain extra marks.',
    'Use um ponto cheio e um círculo vazio como cantos opostos. Cubra a grade com retângulos sem sobreposição nem marcas extras.',
    'Usa un punto lleno y un círculo vacío como esquinas opuestas. Cubre el tablero con rectángulos sin solapes ni marcas adicionales.',
    'Utilisez un point plein et un cercle vide comme coins opposés. Couvrez la grille de rectangles sans chevauchement ni marque supplémentaire.'
  ],
  'guide-22': [
    'Tap the two opposite marks in either order, or drag from one to the other to preview and place the rectangle. A rectangle may be one cell wide or high. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection.',
    'Toque nas duas marcas opostas em qualquer ordem, ou arraste de uma à outra para pré-visualizar e formar o retângulo. Um retângulo pode ter só uma casa de largura ou altura. Toque de novo na primeira escolha para cancelar. Toque em qualquer ponta ligada para remover a ligação.',
    'Toca las dos marcas opuestas en cualquier orden o arrastra de una a otra para previsualizar y formar el rectángulo. Un rectángulo puede medir una sola casilla de ancho o de alto. Vuelve a tocar la primera elección para cancelar. Toca cualquiera de los extremos unidos para eliminar la conexión.',
    'Touchez les deux marques opposées dans n’importe quel ordre ou faites glisser de l’une à l’autre pour prévisualiser et former le rectangle. Un rectangle peut faire une seule case de large ou de haut. Touchez à nouveau le premier choix pour annuler. Touchez l’une des extrémités reliées pour supprimer la liaison.'
  ],
  'underpass-full': [
    'When a clue has enough ends, any remaining stroke beside it must run past it.',
    'Quando uma pista já tem pontas suficientes, todo traço vizinho que falta deve passar de lado.',
    'Si una pista ya tiene suficientes extremos, todo trazo vecino pendiente debe pasar de lado.',
    'Lorsqu’un indice a assez d’extrémités, tout trait voisin restant doit le longer.'
  ],
  'underpass-all': [
    'Compare the missing ends with the empty neighbours. If they match, every empty neighbour must contribute an end.',
    'Compare as pontas que faltam com as vizinhas vazias. Se os números baterem, cada vizinha livre precisa contribuir.',
    'Compara los extremos pendientes con las vecinas vacías. Si coinciden, todas deben aportar un extremo.',
    'Comparez les extrémités manquantes aux voisines vides. Si les nombres concordent, toutes doivent contribuer.'
  ],
  'underpass-share': [
    'Try both orientations in a cell shared by two clues; a stroke may influence both counts.',
    'Compare as duas orientações numa casa vizinha de duas pistas; o traço pode mudar as duas contagens.',
    'Compara ambas orientaciones en una casilla vecina de dos pistas; un trazo puede influir en las dos cifras.',
    'Comparez les deux orientations dans une case voisine de deux indices : un trait peut influer sur les deux comptes.'
  ],
  'seams-edge': [
    'A zero sends every connection out of its block; a two keeps both pairs inside.',
    'Um zero manda todas as ligações para fora do bloco; um dois mantém os dois pares dentro.',
    'Un cero envía todas las conexiones fuera del bloque; un dos mantiene las dos parejas dentro.',
    'Un zéro impose des liens vers l’extérieur du bloc ; un deux garde les deux paires à l’intérieur.'
  ],
  'seams-count': [
    'Count only pairs with both ends inside the same clue block. A pair crossing its edge does not count.',
    'Conte só pares com as duas pontas no bloco da pista. Um par que cruza a borda não conta.',
    'Cuenta solo las parejas con ambos extremos en el bloque de la pista. Una que cruza el borde no cuenta.',
    'Comptez uniquement les paires dont les deux extrémités sont dans le bloc. Une paire qui franchit son bord ne compte pas.'
  ],
  'perforate-edge': [
    'Check the uncovered cells near an edge. A valid rectangle must reach them without enclosing a third mark.',
    'Confira as casas descobertas perto da borda. Um retângulo válido precisa alcançá-las sem incluir uma terceira marca.',
    'Revisa las casillas sin cubrir junto a un borde. Un rectángulo válido debe alcanzarlas sin encerrar una tercera marca.',
    'Vérifiez les cases non couvertes près d’un bord. Un rectangle valide doit les atteindre sans enfermer une troisième marque.'
  ],
  'cover-conflict': [
    'Review the marked choices: the remaining clues or cells can no longer all be satisfied.',
    'Revise as escolhas marcadas: já não é possível satisfazer todas as pistas ou cobrir todas as casas.',
    'Revisa las jugadas marcadas: ya no es posible satisfacer todas las pistas o cubrir todas las casillas.',
    'Revérifiez les choix marqués : il n’est plus possible de satisfaire tous les indices ou de couvrir toutes les cases.'
  ],
  'cover-overlap': [
    'This piece would overlap one already placed.',
    'Essa peça ficaria por cima de outra já marcada.',
    'Esta pieza se solaparía con una ya colocada.',
    'Cette pièce chevaucherait une pièce déjà posée.'
  ],
  'seams-neighbor': [
    'Choose a dot that shares a side.',
    'Escolha um ponto vizinho pelo lado.',
    'Elige un punto que comparta un lado.',
    'Choisissez un point voisin par un côté.'
  ],
  'perforate-rect': [
    'Choose one dot and one hollow circle without including a third mark in the rectangle.',
    'Escolha um ponto cheio e um círculo vazio sem incluir uma terceira marca no retângulo.',
    'Elige un punto lleno y un círculo vacío sin incluir una tercera marca en el rectángulo.',
    'Choisissez un point plein et un cercle vide sans inclure une troisième marque dans le rectangle.'
  ],
  'paired': ['Paired', 'Em par', 'Emparejado', 'En paire'],

  'rule-10': [
    'Each rotated print gained or lost one dot. Mark the error in each.',
    'Cada cópia girada ganhou ou perdeu um ponto. Marque o erro em cada uma.',
    'Cada copia girada ganó o perdió un punto. Marca el error en cada una.',
    'Chaque tirage tourné a gagné ou perdu un point. Marquez l’erreur de chacun.'
  ],
  'misprint-original': ['Original', 'Original', 'Original', 'Original'],
  'misprint-rotation': [
    '{angle}° turn',
    'Giro de {angle}°',
    'Giro de {angle}°',
    'Rotation de {angle}°'
  ],
  'misprint-aligned-caption': [
    '{angle}° print, aligned',
    'Cópia de {angle}° alinhada',
    'Copia de {angle}° alineada',
    'Tirage à {angle}° aligné'
  ],
  'guide-10': [
    'Use the angle below each print to compare corresponding cells. Tap the extra dot or its blank position.',
    'Use o ângulo abaixo de cada cópia para comparar as casas correspondentes. Toque no ponto excedente ou na casa vazia.',
    'Usa el ángulo debajo de cada copia para comparar las casillas correspondientes. Toca el punto sobrante o la casilla vacía.',
    'Utilisez l’angle sous chaque tirage pour comparer les cases correspondantes. Touchez le point en trop ou la case vide.'
  ],
  'misprint-majority': [
    'Compare the same position in the four prints: three agree and one may differ.',
    'Compare a mesma posição nas quatro cópias: três cópias concordam e uma pode destoar.',
    'Compara la misma posición en las cuatro copias: tres copias coinciden y una puede diferir.',
    'Comparez une même position dans les quatre tirages : trois tirages concordent, le quatrième peut différer.'
  ],
  'misprint-recheck': [
    'Check your marked cells across the four prints. A mark needs to be the exception, not part of the majority.',
    'Confira suas marcas comparando as quatro cópias. A marca deve ser a exceção, não a maioria.',
    'Revisa tus marcas comparando las cuatro copias. Una marca debe ser la excepción, no la mayoría.',
    'Revérifiez vos cases en comparant les quatre tirages : la marque doit être l’exception, et non la majorité.'
  ],
  'rule-14': [
    'Rotate the tiles. Use each quarter turn once and match the full row and column totals.',
    'Gire as peças. Use cada ângulo uma vez e respeite os totais das linhas e colunas inteiras.',
    'Gira las piezas. Usa cada ángulo una vez y respeta los totales de las filas y columnas completas.',
    'Tournez les pièces. Utilisez chaque angle une fois et respectez les totaux des lignes et colonnes entières.'
  ],
  'guide-14': [
    'Tap a tile or its angle to turn it 90° clockwise. A matching total is underlined.',
    'Toque na peça ou no ângulo para girar 90° à direita. Totais que batem ficam sublinhados.',
    'Toca una pieza o su ángulo para girarla 90° a la derecha. Los totales correctos se subrayan.',
    'Touchez une pièce ou son angle pour la tourner de 90° vers la droite. Un total atteint est souligné.'
  ],
  'quarter-repeat': [
    'Two tiles still share an angle. Check how turning either tile affects the clues along both sides.',
    'Há peças com o mesmo ângulo. Veja como o giro de cada uma afeta as pistas dos dois lados.',
    'Hay piezas con el mismo ángulo. Comprueba cómo girar cada una afecta las pistas de ambos lados.',
    'Des pièces partagent un angle. Vérifiez l’effet de leur rotation sur les indices des deux côtés.'
  ],
  'quarter-count': [
    'The angles are distinct. Recount each unsatisfied line across both tiles before swapping turns.',
    'Os ângulos são distintos. Antes de trocar os giros, reconte cada linha incompleta nas duas peças.',
    'Los ángulos son distintos. Antes de intercambiarlos, vuelve a contar cada línea pendiente en ambas piezas.',
    'Les angles sont distincts. Recomptez chaque ligne incomplète dans les deux pièces avant d’échanger leurs angles.'
  ],
  'rule-15': [
    'Recover the original using its totals. The print is the union of the original and its 90° clockwise copy.',
    'Recupere o original pelos totais. A impressão é a união do original com a cópia girada 90° à direita.',
    'Recupera el original con sus totales. La impresión es la unión del original y su copia girada 90° a la derecha.',
    'Retrouvez l’original à partir des totaux. L’impression réunit l’original et sa copie tournée de 90° vers la droite.'
  ],
  'guide-15': [
    'Tap the original grid; both dots appear in the print. An empty circle still needs ink.',
    'Toque na grade original; as duas marcas aparecem na impressão. Um círculo vazio ainda precisa de tinta.',
    'Toca la cuadrícula original; ambas marcas aparecen en la impresión. Un círculo vacío aún necesita tinta.',
    'Touchez la grille originale : les deux marques apparaissent dans l’impression. Un cercle vide reste à encrer.'
  ],
  'overprint-support': [
    'For an empty ring, compare two possible sources: its own cell and the cell a quarter turn before it.',
    'Para um círculo vazio, compare duas origens possíveis: a própria casa e a que fica um quarto de giro antes.',
    'Para un círculo vacío, compara dos orígenes posibles: su propia casilla y la que está un cuarto de vuelta antes.',
    'Pour un cercle vide, comparez deux sources possibles : sa case et celle située un quart de tour avant.'
  ],
  'overprint-conflict': [
    'An ink mark would fall outside the print, or the totals cannot work with the dots already placed.',
    'Uma marca cairia fora da impressão ou os totais não são possíveis com os pontos já marcados.',
    'Una marca quedaría fuera de la impresión o los totales son imposibles con los puntos marcados.',
    'Une marque sortirait de l’impression, ou les totaux sont incompatibles avec les points placés.'
  ],
  'rotation-tile': ['Tile', 'Peça', 'Pieza', 'Pièce'],

  'trail-start': ['Start', 'Início', 'Inicio', 'Départ'],
  'trail-finish': ['Finish', 'Chegada', 'Llegada', 'Arrivée'],
  'clue': ['Clue', 'Pista', 'Pista', 'Indice'],
  'diamond': ['Diamond', 'Losango', 'Rombo', 'Losange'],
  'next-distance': [
    'Next distance',
    'Próxima distância',
    'Siguiente distancia',
    'Prochaine distance'
  ],
  'rule-05': [
    'Link the circle to the square through side neighbours. Never revisit a cell or enter a numbered cell. Each number counts its side neighbours on the route, including the endpoints.',
    'Ligue o círculo ao quadrado por casas vizinhas pelos lados. Não repita casas nem passe pelos números. Cada número conta as suas vizinhas laterais na rota, inclusive as pontas.',
    'Une el círculo al cuadrado por casillas vecinas de lado. No repitas casillas ni pises los números. Cada número cuenta sus vecinas laterales en la ruta, incluidos los extremos.',
    'Reliez le cercle au carré par les cases voisines de côté. Ne repassez pas par une case et évitez les nombres. Chaque nombre compte ses voisines latérales sur le trajet, extrémités comprises.'
  ],
  'guide-05': [
    'Tap the next cell next to the tip. Underlined clues already have enough neighbours.',
    'Toque na próxima casa ao lado da ponta. Pistas sublinhadas já têm vizinhas suficientes.',
    'Toca la siguiente casilla junto al extremo. Las pistas subrayadas ya tienen suficientes vecinas.',
    'Touchez la case suivante près de l’extrémité. Les indices soulignés ont déjà assez de voisines.'
  ],
  'rule-11': [
    'Connect the hollow circle to the dot and land on both diamonds. Alternate one-cell and two-cell steps, beginning with one. Turn 90° after each step and never reuse a point.',
    'Ligue o círculo vazio ao ponto cheio e pare nos dois losangos. Alterne passos de uma e duas casas, começando por uma. Vire 90° após cada passo e não reutilize pontos.',
    'Une el círculo vacío al punto lleno y detente en los dos rombos. Alterna pasos de una y dos casillas, empezando por una. Gira 90° después de cada paso y no reutilices puntos.',
    'Reliez le cercle vide au point plein en vous arrêtant sur les deux losanges. Alternez des pas d’une et de deux cases, en commençant par un. Tournez de 90° après chaque pas sans réutiliser de point.'
  ],
  'guide-11': [
    'Tap the landing cell. A two-cell move cannot cross the old route or skip a diamond or the finish.',
    'Toque na casa de destino. Um passo de duas casas não pode cruzar a rota anterior nem saltar um losango ou a chegada.',
    'Toca la casilla de destino. Un paso de dos casillas no puede cruzar la ruta anterior ni saltar un rombo o la llegada.',
    'Touchez la case d’arrivée du pas. Un pas de deux cases ne peut ni croiser le trajet précédent ni sauter un losange ou l’arrivée.'
  ],
  'rule-18': [
    'Go from the upper-left to the lower-right corner, one side step at a time. If the last two circles match, keep going straight; if they differ, turn 90°. Never revisit a cell.',
    'Vá do canto superior esquerdo ao inferior direito, uma casa pela lateral de cada vez. Se os dois últimos círculos forem iguais, siga reto; se forem diferentes, vire 90°. Não repita casas.',
    'Ve de la esquina superior izquierda a la inferior derecha, un paso lateral cada vez. Si los dos últimos círculos son iguales, sigue recto; si no, gira 90°. No vuelvas a una casilla.',
    'Allez du coin supérieur gauche au coin inférieur droit, un pas latéral à la fois. Si les deux derniers cercles sont identiques, continuez tout droit ; sinon, tournez de 90°. Ne repassez pas sur une case.'
  ],
  'guide-18': [
    'The marked cell is the tip. Compare its circle with the preceding one before choosing a direction.',
    'A casa contornada é a ponta. Compare seu círculo com o anterior antes de escolher uma direção.',
    'La casilla marcada es el extremo. Compara su círculo con el anterior antes de elegir una dirección.',
    'La case marquée est l’extrémité. Comparez son cercle à celui d’avant avant de choisir une direction.'
  ],
  'trail-move': [
    'Check the distance, direction and whether the step can reach an unused cell without breaking the rules.',
    'Confira a distância, a direção e se o passo chega a uma casa não usada sem violar as regras.',
    'Comprueba la distancia, la dirección y si el paso llega a una casilla libre sin quebrantar las reglas.',
    'Vérifiez la distance, la direction et si le pas atteint une case inutilisée sans enfreindre les règles.'
  ],
  'trail-deadend': [
    'Look ahead: no route can finish from there while meeting the remaining conditions.',
    'Olhe adiante: não dá para terminar por aí respeitando as condições restantes.',
    'Mira más allá: por ahí no se puede terminar y cumplir las condiciones restantes.',
    'Regardez plus loin : de là, aucun trajet ne peut finir en respectant les conditions restantes.'
  ],
  'beacon-full': [
    'When a clue already has its total, a detour through another neighbour would exceed it.',
    'Quando uma pista já atingiu o total, passar por outra vizinha faria a contagem ultrapassar o valor.',
    'Cuando una pista ya alcanza su total, pasar por otra vecina superaría la cifra.',
    'Quand un indice atteint son total, un détour par une autre voisine le dépasserait.'
  ],
  'beacon-count': [
    'Include both endpoints when you count the side neighbours of a clue. Check the clues that have very few neighbours left.',
    'Inclua as duas pontas ao contar as casas vizinhas de uma pista. Confira as pistas com poucas vizinhas ainda disponíveis.',
    'Incluye ambos extremos al contar las vecinas laterales de una pista. Revisa las que aún tienen pocas vecinas disponibles.',
    'Comptez les deux extrémités parmi les voisines d’un indice. Vérifiez les indices auxquels il reste peu de voisines disponibles.'
  ],
  'skip-short': [
    'Check the one-cell landing options and whether the following two-cell move can still turn.',
    'Confira onde cabe o passo de uma casa e se o próximo, de duas, ainda permite virar.',
    'Comprueba dónde cabe el paso de una casilla y si el siguiente, de dos, aún puede girar.',
    'Vérifiez les arrivées possibles du pas d’une case et si le pas suivant, de deux cases, permet encore de tourner.'
  ],
  'skip-long': [
    'Look past the intermediate square: a two-cell step cannot pass through a diamond or any part of the old route.',
    'Olhe a casa intermediária: um passo de duas não pode atravessar um losango nem nenhuma parte da rota já feita.',
    'Mira la casilla intermedia: un paso de dos no puede atravesar un rombo ni parte de la ruta anterior.',
    'Regardez la case intermédiaire : un pas de deux cases ne peut traverser ni un losange ni une partie du trajet déjà parcouru.'
  ],
  'reverse-start': [
    'There is no previous circle yet. Compare which first step lets the next move follow the matching rule.',
    'Ainda não há círculo anterior. Compare qual primeiro passo permite aplicar a regra dos círculos no segundo.',
    'Aún no hay un círculo anterior. Compara qué primer paso permitirá aplicar la regla de los círculos en el segundo.',
    'Il n’y a pas encore de cercle précédent. Comparez quel premier pas permettra d’appliquer la règle des cercles au deuxième.'
  ],
  'reverse-straight': [
    'Matching circles require the same direction, not just the same axis. Check for a wall or an old cell ahead.',
    'Círculos iguais exigem o mesmo sentido, não só o mesmo eixo. Confira se há uma borda ou casa visitada adiante.',
    'Los círculos iguales exigen el mismo sentido, no solo el mismo eje. Comprueba si hay un borde o una casilla visitada delante.',
    'Des cercles identiques demandent le même sens, pas seulement le même axe. Vérifiez s’il y a un bord ou une case visitée devant.'
  ],
  'reverse-turn': [
    'Different circles require a turn. Compare both sides before choosing between them.',
    'Círculos diferentes exigem uma curva. Compare as duas laterais antes de escolher.',
    'Los círculos distintos exigen un giro. Compara ambos lados antes de elegir.',
    'Des cercles différents exigent un virage. Comparez les deux côtés avant de choisir.'
  ],
  'midpoint': ['Midpoint', 'Ponto médio', 'Punto medio', 'Milieu'],
  'used-midpoint': ['Used midpoint', 'Ponto médio usado', 'Punto medio usado', 'Milieu utilisé'],
  'steps': [
    'Distances in order',
    'Distâncias em ordem',
    'Distancias en orden',
    'Distances dans l’ordre'
  ],
  'rule-04': [
    'Place one dot per column. Top clues give the change in height between neighbouring columns. Left clues count dots by row. Avoid stripes.',
    'Marque um ponto por coluna. As pistas acima indicam o desnível entre colunas vizinhas. As pistas à esquerda contam pontos por linha. Evite as listras.',
    'Marca un punto por columna. Las pistas de arriba indican el desnivel entre columnas vecinas. Las de la izquierda cuentan puntos por fila. Evita las rayas.',
    'Placez un point par colonne. En haut, les indices donnent l’écart de hauteur entre colonnes voisines. À gauche, ils comptent les points par ligne. Évitez les hachures.'
  ],
  'guide-04': [
    'Start with the columns with fewest free cells. Dots in adjoining columns are joined automatically.',
    'Comece pelas colunas com menos casas livres. Os pontos em colunas vizinhas se ligam automaticamente.',
    'Empieza por las columnas con menos casillas libres. Los puntos de columnas vecinas se unen automáticamente.',
    'Commencez par les colonnes qui ont le moins de cases libres. Les points de colonnes voisines sont reliés automatiquement.'
  ],
  'rigid-column': [
    'There is already a dot in that column.',
    'Já existe um ponto nessa coluna.',
    'Ya hay un punto en esa columna.',
    'Il y a déjà un point dans cette colonne.'
  ],
  'rigid-conflict': [
    'Check the row totals and the required vertical gap to the neighbouring columns.',
    'Confira os totais das linhas e o desnível exigido em relação às colunas vizinhas.',
    'Comprueba los totales de las filas y el desnivel con las columnas vecinas.',
    'Vérifiez les totaux des lignes et l’écart de hauteur avec les colonnes voisines.'
  ],
  'rigid-height': [
    'Ignore stripes and full rows. Is there a column with only one remaining height?',
    'Ignore listras e linhas completas. Alguma coluna ficou com uma única altura disponível?',
    'Ignora las rayas y las filas completas. ¿Hay una columna con una sola altura disponible?',
    'Écartez les hachures et les lignes pleines. Reste-t-il une seule hauteur dans une colonne ?'
  ],
  'rigid-zero': [
    'A gap of zero puts both dots on the same row. Check whether that row has room for both.',
    'Desnível zero põe os dois pontos na mesma linha. Confira se cabem os dois.',
    'Un desnivel de cero sitúa ambos puntos en la misma fila. Comprueba si caben los dos.',
    'Un écart nul place les deux points sur la même ligne. Vérifiez qu’elle peut accueillir les deux.'
  ],
  'rigid-gap': [
    'Compare possible heights in adjacent columns. Discard heights with no partner at the indicated distance.',
    'Compare as alturas possíveis em colunas vizinhas. Descarte as que não têm par à distância indicada.',
    'Compara las alturas posibles en columnas vecinas. Descarta las que no tienen pareja a la distancia indicada.',
    'Comparez les hauteurs possibles dans les colonnes voisines. Écartez celles qui n’ont pas de partenaire à la distance indiquée.'
  ],
  'rule-23': [
    'Start from the hollow circle. Visit each dot once, following the distances in order. Move along rows or columns without jumping over any dot.',
    'Comece no círculo vazio. Visite cada ponto uma vez seguindo as distâncias em ordem. Ande por linhas ou colunas sem pular nenhum ponto.',
    'Empieza en el círculo vacío. Visita cada punto una vez siguiendo las distancias en orden. Avanza por filas o columnas sin saltar ningún punto.',
    'Partez du cercle vide. Visitez chaque point une fois en suivant les distances indiquées. Avancez en ligne ou en colonne sans sauter de point.'
  ],
  'guide-23': [
    'Tap the next dot; count gaps between cell centres. Already visited dots still block a move.',
    'Toque no próximo ponto; conte intervalos entre os centros das casas. Pontos já visitados também bloqueiam a passagem.',
    'Toca el siguiente punto; cuenta los espacios entre centros de casilla. Los puntos visitados también bloquean el paso.',
    'Touchez le prochain point et comptez les écarts entre centres de cases. Les points déjà visités bloquent aussi le passage.'
  ],
  'stride-distance': [
    'Check the distance, the direction and any intervening dot.',
    'Confira a distância, a direção e se há um ponto no meio.',
    'Comprueba la distancia, la dirección y si hay un punto entre medias.',
    'Vérifiez la distance, la direction et la présence éventuelle d’un point entre les deux.'
  ],
  'stride-single': [
    'Look for a single dot at the listed distance without any intervening dot.',
    'Procure um único ponto à distância indicada sem outro no meio.',
    'Busca un solo punto a la distancia indicada sin otro entre medias.',
    'Cherchez un seul point à la distance indiquée sans point intermédiaire.'
  ],
  'stride-future': [
    'After the current distance, check which destinations still allow the next listed move.',
    'Depois da distância atual, confira quais destinos ainda permitem cumprir a próxima da lista.',
    'Tras la distancia actual, comprueba qué destinos permiten el siguiente movimiento de la lista.',
    'Après la distance actuelle, vérifiez quelles destinations permettent encore le prochain déplacement.'
  ],
  'rule-24': [
    'Pair each filled dot with an open circle. Each link must have a diamond at its exact midpoint. Use each diamond once. Campaign levels 1–25 prohibit crossings; later levels allow them.',
    'Ligue cada ponto cheio a um círculo vazio. Cada ligação precisa de um losango no seu ponto médio exato. Use cada losango uma vez. Na campanha, as fases 1–25 não permitem cruzamentos; nas demais, são permitidos.',
    'Une cada punto lleno con un círculo vacío. Cada conexión debe tener un rombo en su punto medio exacto. Usa cada rombo una vez. En la campaña, no cruces líneas en los niveles 1–25; después se permiten.',
    'Reliez chaque point plein à un cercle vide. Chaque lien doit avoir un losange en son milieu exact. Utilisez chaque losange une fois. Dans la campagne, les croisements sont interdits aux niveaux 1–25 ; ensuite ils sont permis.'
  ],
  'guide-24': [
    'Select either endpoint and then one of the opposite kind. The link can run at any angle. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection.',
    'Selecione uma ponta e depois uma do outro tipo. A ligação pode ter qualquer inclinação. Toque de novo na primeira escolha para cancelar. Toque em qualquer ponta ligada para remover a ligação.',
    'Selecciona un extremo y luego otro del tipo opuesto. La conexión puede tener cualquier inclinación. Vuelve a tocar la primera elección para cancelar. Toca cualquiera de los extremos unidos para eliminar la conexión.',
    'Sélectionnez une extrémité, puis une autre du type opposé. Le lien peut avoir n’importe quelle inclinaison. Touchez à nouveau le premier choix pour annuler. Touchez l’une des extrémités reliées pour supprimer la liaison.'
  ],
  'halfway-no-cross': [
    'Lines cannot cross in this level.',
    'Nesta fase, as linhas não podem se cruzar.',
    'En este nivel no se pueden cruzar las líneas.',
    'Dans ce niveau, les traits ne peuvent pas se croiser.'
  ],
  'halfway-conflict': [
    'Check whether the exact midpoint is an unused diamond and whether the remaining endpoints can still fit.',
    'Confira se o meio exato é um losango livre e se as pontas restantes ainda podem ser ligadas.',
    'Comprueba si el punto medio exacto es un rombo libre y si aún se pueden unir los extremos restantes.',
    'Vérifiez que le milieu exact porte un losange libre et que les autres extrémités peuvent encore être reliées.'
  ],
  'halfway-single': [
    'Find an endpoint with only one diamond that reflects it onto an endpoint of the other kind.',
    'Procure uma ponta com um único losango que a reflita numa ponta do outro tipo.',
    'Busca un extremo con un solo rombo que lo refleje en otro extremo del tipo opuesto.',
    'Cherchez une extrémité qu’un seul losange renvoie vers une extrémité de l’autre type.'
  ],
  'halfway-center': [
    'Choose a diamond and count the same horizontal and vertical steps in opposite directions to find a possible pair.',
    'Escolha um losango e conte os mesmos passos horizontais e verticais em sentidos opostos para achar um par possível.',
    'Elige un rombo y cuenta los mismos pasos horizontales y verticales en sentidos opuestos para hallar una pareja.',
    'Choisissez un losange et comptez les mêmes pas horizontaux et verticaux en sens opposés pour trouver une paire possible.'
  ],
  'vertical': ['Vertical', 'Vertical', 'Vertical', 'Vertical'],
  'horizontal': ['Horizontal', 'Horizontal', 'Horizontal', 'Horizontal'],
  'block-clue': [
    'Block clue at the top-left cell',
    'Pista de bloco na casa superior esquerda',
    'Pista de bloque en la casilla superior izquierda',
    'Indice de bloc à la case supérieure gauche'
  ],
  'solid-circle': ['Filled circles', 'Círculos cheios', 'Círculos llenos', 'Cercles pleins'],
  'hollow-circle': ['Hollow circle', 'Círculo vazio', 'Círculo vacío', 'Cercle vide'],
  'rule-19': [
    'Use each digit from 1 to the grid width once in each row and column. A circle adds only the digits that occur once in its four surrounding cells.',
    'Use cada número de 1 até a largura da grade uma vez por linha e coluna. Cada círculo soma apenas os números que aparecem uma vez nas quatro casas ao redor.',
    'Usa cada número del 1 al ancho de la cuadrícula una vez por fila y columna. Cada círculo suma solo los números que aparecen una vez en las cuatro casillas de alrededor.',
    'Utilisez chaque chiffre de 1 à la largeur de la grille une fois par ligne et colonne. Un cercle additionne seulement les chiffres présents une seule fois dans les quatre cases autour.'
  ],
  'guide-19': [
    'Equal diagonals in a block cancel out; two pairs give zero.',
    'Números iguais em diagonais se anulam; dois pares dão zero.',
    'Los números iguales en diagonal no cuentan; dos parejas dan cero.',
    'Les chiffres identiques en diagonale ne comptent pas ; deux paires donnent zéro.'
  ],
  'rule-21': [
    'Fill with vertical and horizontal strokes. Each side clue counts changes between neighbours in its row or column.',
    'Preencha com traços verticais e horizontais. Cada pista da borda conta as mudanças entre vizinhos na sua linha ou coluna.',
    'Rellena con trazos verticales y horizontales. Cada pista del borde cuenta los cambios entre vecinos de su fila o columna.',
    'Remplissez avec des traits verticaux ou horizontaux. Chaque indice du bord compte les changements entre voisins dans sa ligne ou sa colonne.'
  ],
  'guide-21': [
    'Count transitions, not the strokes themselves.',
    'Conte as trocas, não os traços.',
    'Cuenta los cambios, no los trazos.',
    'Comptez les changements, pas les traits.'
  ],
  'rule-26': [
    'Fill every circle. Each arrow flips all circles on its track up to the edge. Two flips on one circle cancel each other.',
    'Preencha todos os círculos. Cada seta inverte todos os círculos de sua faixa até a borda. Duas inversões no mesmo círculo se anulam.',
    'Llena todos los círculos. Cada flecha invierte los círculos de su recorrido hasta el borde. Dos inversiones en un círculo se anulan.',
    'Remplissez tous les cercles. Chaque flèche inverse les cercles sur sa trajectoire jusqu’au bord. Deux inversions sur un cercle s’annulent.'
  ],
  'guide-26': [
    'Toggle any arrow. A filled button means that track is active; tap again to switch it off.',
    'Toque em qualquer seta. O botão preenchido indica uma faixa ativa; toque novamente para desligá-la.',
    'Toca cualquier flecha. Un botón lleno señala una vía activa; vuelve a tocarlo para desactivarla.',
    'Touchez une flèche. Un bouton plein signale une trajectoire active ; touchez de nouveau pour l’éteindre.'
  ],
  'pattern-19-conflict': [
    'Check repeated digits in rows or columns and the sums of the digits that remain unpaired.',
    'Confira números repetidos em linhas ou colunas e as somas dos números que ficaram sem par.',
    'Comprueba los números repetidos en filas o columnas y las sumas de los números sin pareja.',
    'Vérifiez les chiffres répétés sur une ligne ou une colonne, puis les sommes des chiffres sans paire.'
  ],
  'pattern-19-single': [
    'For one block, cross out repeated diagonal pairs first. Test which remaining values give the printed sum.',
    'Em um bloco, risque primeiro os pares iguais nas diagonais. Compare quais números restantes dão a soma impressa.',
    'En un bloque, descarta primero las parejas iguales en diagonal. Comprueba qué números restantes dan la suma indicada.',
    'Dans un bloc, écartez d’abord les paires identiques en diagonale. Cherchez quels chiffres restants donnent la somme indiquée.'
  ],
  'pattern-19-line': [
    'Check which digits are still absent from a row and which cells their columns allow.',
    'Veja quais números ainda faltam na linha e em quais casas as colunas permitem colocá-los.',
    'Mira qué números faltan en una fila y en qué casillas los permiten sus columnas.',
    'Repérez les chiffres encore absents d’une ligne et les cases où leur colonne les autorise.'
  ],
  'pattern-21-conflict': [
    'Check lines where too many changes are already forced, or too few positions remain to reach the clue.',
    'Procure faixas com trocas demais já forçadas ou com poucas posições restantes para atingir a pista.',
    'Busca líneas con demasiados cambios ya forzados o con pocas posiciones libres para alcanzar la pista.',
    'Vérifiez les lignes où trop de changements sont déjà imposés ou où il reste trop peu de positions pour atteindre l’indice.'
  ],
  'pattern-21-extreme': [
    'A zero means all strokes in that line match. The largest possible count means each pair of neighbours differs.',
    'Zero significa que todos os traços da faixa são iguais. Na maior contagem possível, todos os vizinhos são diferentes.',
    'Cero significa que todos los trazos de la línea son iguales. Con la cuenta máxima, cada par de vecinos es distinto.',
    'Zéro indique des traits tous identiques sur la ligne. Le compte maximal impose deux traits différents à chaque paire de voisins.'
  ],
  'pattern-21-parity': [
    'An even number of changes gives equal ends; an odd number gives different ends.',
    'Um número par de trocas deixa as pontas iguais; um número ímpar deixa as pontas diferentes.',
    'Un número par de cambios deja iguales los extremos; uno impar los deja distintos.',
    'Un nombre pair de changements donne des extrémités identiques ; un nombre impair les rend différentes.'
  ],
  'pattern-26-single': [
    'Look for a hollow circle reached by just one arrow. How many more flips does it need?',
    'Procure um círculo vazio atingido por só uma seta. Quantas inversões ainda faltam nele?',
    'Busca un círculo vacío al que llegue una sola flecha. ¿Cuántas inversiones le faltan?',
    'Cherchez un cercle vide atteint par une seule flèche. Combien d’inversions lui manque-t-il ?'
  ],
  'pattern-26-parity': [
    'Focus on one intersection. A hollow circle needs an odd number of further flips; a full circle needs an even number.',
    'Olhe uma interseção. Um círculo vazio precisa de uma quantidade ímpar de inversões a partir de agora; um cheio, de uma quantidade par.',
    'Fíjate en un cruce. Un círculo vacío necesita una cantidad impar de inversiones más; uno lleno, una cantidad par.',
    'Observez une intersection. Un cercle vide demande un nombre impair d’inversions supplémentaires ; un cercle plein, un nombre pair.'
  ],
  games: ['Games', 'Jogos', 'Juegos', 'Jeux'],
  close: ['Close', 'Fechar', 'Cerrar', 'Fermer'],
  language: ['Language', 'Idioma', 'Idioma', 'Langue'],
  theme: ['Switch theme', 'Mudar tema', 'Cambiar tema', 'Changer de thème'],
  position: ['Positions', 'Posições', 'Posiciones', 'Positions'],
  lines: ['Lines', 'Traços', 'Trazos', 'Tracés'],
  patterns: ['Patterns', 'Padrões', 'Patrones', 'Motifs'],
  level: ['Level', 'Fase', 'Nivel', 'Niveau'],
  previous: [
    'Previous available game',
    'Jogo disponível anterior',
    'Juego disponible anterior',
    'Jeu disponible précédent'
  ],
  next: [
    'Next available game',
    'Próximo jogo disponível',
    'Siguiente juego disponible',
    'Jeu disponible suivant'
  ],
  campaign: ['Campaign', 'Campanha', 'Campaña', 'Campagne'],
  random: ['Random puzzle', 'Fase aleatória', 'Nivel aleatorio', 'Grille aléatoire'],
  randomAgain: [
    'Another random puzzle',
    'Outra fase aleatória',
    'Otro nivel aleatorio',
    'Une autre grille'
  ],
  generate: ['Generate', 'Gerar', 'Generar', 'Générer'],
  easy: ['Easy', 'Fácil', 'Fácil', 'Facile'],
  medium: ['Medium', 'Médio', 'Medio', 'Moyen'],
  hard: ['Hard', 'Difícil', 'Difícil', 'Difficile'],
  expert: ['Very hard', 'Muito difícil', 'Muy difícil', 'Très difficile'],
  extreme: [
    'Extremely hard',
    'Extremamente difícil',
    'Extremadamente difícil',
    'Extrêmement difficile'
  ],
  difficulty: ['Difficulty', 'Dificuldade', 'Dificultad', 'Difficulté'],
  seed: ['Seed', 'Semente', 'Semilla', 'Graine'],
  undo: ['Undo', 'Desfazer', 'Deshacer', 'Annuler'],
  'game-options': ['Game options', 'Opções do jogo', 'Opciones del juego', 'Options du jeu'],
  'quick-cascade-example': [
    'Follow the cycle: dot → triangle → square → dot. The two triangles above match, so the cell directly below is a square.',
    'Siga o ciclo: ponto → triângulo → quadrado → ponto. Como os dois triângulos de cima são iguais, a casa logo abaixo recebe um quadrado.',
    'Sigue el ciclo: punto → triángulo → cuadrado → punto. Los dos triángulos de arriba son iguales, así que la casilla justo debajo lleva un cuadrado.',
    'Suivez le cycle : point → triangle → carré → point. Les deux triangles du haut sont identiques : la case juste en dessous reçoit un carré.'
  ],
  'quick-rules': ['Quick rules', 'Regras rápidas', 'Reglas rápidas', 'Règles rapides'],
  'quick-before': ['Before', 'Antes', 'Antes', 'Avant'],
  'quick-after': ['After', 'Depois', 'Después', 'Après'],
  'quick-beat-row': [
    'Place 3 beats in each row, equally spaced.',
    'Coloque 3 pontos por linha, à mesma distância.',
    'Coloca 3 pulsos por fila, a la misma distancia.',
    'Placez 3 points par ligne, à intervalles égaux.'
  ],
  'quick-beat-column': [
    'The number at the top tells you how many beats go in that column.',
    'O número no topo diz quantos pontos vão em cada coluna.',
    'El número de arriba indica cuántos pulsos van en esa columna.',
    'Le nombre en haut indique combien de points vont dans cette colonne.'
  ],
  'quick-beat-cross': [
    'Mark every cell without a beat with ×.',
    'Marque com × todas as casas sem ponto.',
    'Marca con × todas las casillas sin pulso.',
    'Marquez d’une × chaque case sans point.'
  ],
  redo: ['Redo', 'Refazer', 'Rehacer', 'Rétablir'],
  restart: ['Restart', 'Reiniciar', 'Reiniciar', 'Recommencer'],
  resetAsk: [
    'Restart this puzzle?',
    'Reiniciar esta fase?',
    '¿Reiniciar este nivel?',
    'Recommencer cette grille ?'
  ],
  resetDetail: [
    'Moves on this board will be cleared. Completed levels stay recorded.',
    'As jogadas deste tabuleiro serão apagadas. As fases concluídas ficam registradas.',
    'Se borrarán las jugadas de este tablero. Los niveles completados se mantienen registrados.',
    'Les coups de cette grille seront effacés. Les niveaux terminés restent enregistrés.'
  ],
  resetCancel: ['Keep playing', 'Continuar jogando', 'Seguir jugando', 'Continuer à jouer'],
  randomWorking: [
    'Generating puzzle',
    'Gerando tabuleiro',
    'Generando tablero',
    'Génération du plateau'
  ],
  randomBandSearch: [
    'Finding a board in your chosen difficulty.',
    'Buscando uma fase na dificuldade escolhida.',
    'Buscando un tablero de la dificultad elegida.',
    'Recherche d’un plateau dans la difficulté choisie.'
  ],
  cannotGenerate: [
    'No puzzle in this difficulty was found. Try again.',
    'Não encontrei uma fase nessa dificuldade. Tente de novo.',
    'No se encontró un tablero de esta dificultad. Inténtalo de nuevo.',
    'Aucun plateau de cette difficulté trouvé. Réessayez.'
  ],
  saveError: [
    'This browser could not save your progress.',
    'Este navegador não conseguiu salvar o progresso.',
    'El navegador no pudo guardar tu progreso.',
    'Ce navigateur n’a pas pu sauvegarder votre progression.'
  ],
  reasoning: ['Reasoning', 'Raciocínio', 'Razonamiento', 'Raisonnement'],
  review: ['Check the clue', 'Confira a pista', 'Revisa la pista', 'Vérifiez l’indice'],
  verified: ['Solved', 'Resolvido', 'Resuelto', 'Résolu'],
  success: [
    'All clues are satisfied. Take your time before moving on.',
    'Todas as pistas foram atendidas. Avance quando quiser.',
    'Se cumplen todas las pistas. Avanza cuando quieras.',
    'Tous les indices sont respectés. Passez à la suite quand vous voulez.'
  ],
  previousLevel: ['Previous level', 'Fase anterior', 'Nivel anterior', 'Niveau précédent'],
  'completion-unassisted': [
    'Completed without help',
    'Concluída sem ajuda',
    'Completado sin ayuda',
    'Terminé sans aide'
  ],
  'completion-assisted': [
    'Completed with a hint or assisted mode',
    'Concluída com dica ou modo assistido',
    'Completado con pista o modo asistido',
    'Terminé avec un indice ou en mode assisté'
  ],
  'completion-legacy': [
    'Completed (mode unknown)',
    'Concluída (modo não registrado)',
    'Completado (modo desconocido)',
    'Terminé (mode inconnu)'
  ],
  levelComplete: ['Level complete!', 'Fase concluída!', '¡Nivel completado!', 'Niveau terminé !'],
  nextLevel: ['Next level', 'Próxima fase', 'Siguiente nivel', 'Niveau suivant'],
  hint: ['Hint', 'Dica', 'Pista', 'Aide'],
  tools: [
    'Board tools',
    'Ferramentas do tabuleiro',
    'Herramientas del tablero',
    'Outils de la grille'
  ],
  row: ['Row', 'Linha', 'Fila', 'Ligne'],
  col: ['Column', 'Coluna', 'Columna', 'Colonne'],
  empty: ['empty', 'vazia', 'vacía', 'vide'],
  fixed: ['fixed', 'fixa', 'fija', 'fixe'],
  selected: ['selected', 'selecionada', 'seleccionada', 'sélectionnée'],
  blocked: ['ruled out', 'excluída', 'descartada', 'exclue'],
  cross: ['Cross out', 'Riscar', 'Tachar', 'Barrer'],
  dot: ['Dot', 'Ponto', 'Punto', 'Point'],
  triangle: ['Triangle', 'Triângulo', 'Triángulo', 'Triangle'],
  region: ['Region', 'Região', 'Región', 'Région'],
  threeDots: [
    'Dot majority (3 or 4)',
    'Maioria de pontos (3 ou 4)',
    'Mayoría de puntos (3 o 4)',
    'Majorité de points (3 ou 4)'
  ],
  threeTriangles: [
    'Triangle majority (3 or 4)',
    'Maioria de triângulos (3 ou 4)',
    'Mayoría de triángulos (3 o 4)',
    'Majorité de triangles (3 ou 4)'
  ],
  twoEach: ['Two of each', 'Dois de cada', 'Dos de cada', 'Deux de chaque'],
  place: ['Direction', 'Direção', 'Dirección', 'Direction'],
  link: ['Link nodes', 'Ligar nós', 'Unir nodos', 'Relier les nœuds'],
  erase: ['Erase', 'Apagar', 'Borrar', 'Effacer'],
  check: ['Check', 'Conferir', 'Comprobar', 'Vérifier'],
  noArrow: ['no arrow', 'sem seta', 'sin flecha', 'sans flèche'],
  up: ['up', 'para cima', 'arriba', 'vers le haut'],
  right: ['right', 'para a direita', 'derecha', 'vers la droite'],
  down: ['down', 'para baixo', 'abajo', 'vers le bas'],
  left: ['left', 'para a esquerda', 'izquierda', 'vers la gauche'],
  'rule-06': [
    'Direct every node to zero along the channels. A numbered node must be exactly that many edges from zero.',
    'Oriente todos os nós até o zero pelos canais. Um número indica quantas arestas separam aquele nó do zero.',
    'Orienta todos los nodos hacia el cero por los canales. Cada número indica la distancia exacta en aristas hasta el cero.',
    'Orientez tous les nœuds vers le zéro en suivant les canaux. Chaque nombre indique le nombre exact d’arêtes jusqu’au zéro.'
  ],
  'rule-28': [
    'Place one side-by-side pair of dots in each bold region. Pairs in different regions may only touch diagonally.',
    'Forme uma dupla de pontos lado a lado em cada região de contorno grosso. Duplas de regiões diferentes só podem se tocar na diagonal.',
    'Coloca una pareja de puntos contiguos en cada región de borde grueso. Las parejas de regiones distintas solo pueden tocarse en diagonal.',
    'Placez deux points côte à côte dans chaque région délimitée par un trait épais. Les paires de régions différentes ne peuvent se toucher qu’en diagonale.'
  ],
  'rule-30': [
    'Place exactly three equally spaced beats in every row. Each column must match the number above it. Mark all other cells ×.',
    'Marque exatamente três batidas igualmente espaçadas por linha. Cada coluna deve ter o total indicado acima dela. Marque as demais casas com ×.',
    'Coloca exactamente tres pulsos equidistantes en cada fila. Cada columna debe cumplir el total indicado arriba. Marca las demás casillas con ×.',
    'Placez exactement trois points régulièrement espacés par ligne. Chaque colonne doit respecter le total inscrit au-dessus. Marquez les autres cases d’une ×.'
  ],
  'guide-30': [
    'Tap to cycle: beat → × (empty) → undecided. Fixed cells cannot change.',
    'Toque para alternar: batida → × (vazia) → indecisa. As casas fixas não mudam.',
    'Toca para alternar: pulso → × (vacía) → indecisa. Las casillas fijas no cambian.',
    'Touchez pour alterner : point → × (vide) → indécise. Les cases fixes ne changent pas.'
  ],
  'backbeat-spacing': [
    'A row has no equally spaced triple left. Compare both gaps and check the cells marked ×.',
    'Uma linha ficou sem trios possíveis. Compare os dois intervalos e confira as casas marcadas com ×.',
    'En una fila ya no cabe ningún trío equidistante. Compara los intervalos y revisa las ×.',
    'Une ligne n’a plus de triplet possible. Comparez les écarts et vérifiez les croix.'
  ],
  'backbeat-capacity': [
    'A column quota cannot fit the remaining patterns. Check the smallest and largest totals each column could still hold.',
    'Uma cota de coluna não cabe nos trios restantes. Confira o mínimo e o máximo de batidas ainda possíveis.',
    'Un total de columna no encaja con los tríos restantes. Comprueba el mínimo y el máximo posibles.',
    'Un total de colonne ne peut plus être atteint. Vérifiez le minimum et le maximum encore possibles.'
  ],
  'backbeat-conflict': [
    'Some rows fit separately but not together. Undo a recent mark and compare the columns both rows need.',
    'Algumas escolhas cabem sozinhas, mas não juntas. Desfaça uma marca recente e compare as colunas que os trios disputam.',
    'Algunas opciones encajan por separado, pero no juntas. Deshaz una marca reciente y compara las columnas que comparten.',
    'Certains choix fonctionnent séparément, mais pas ensemble. Annulez une marque récente et comparez les colonnes partagées.'
  ],
  'backbeat-fixed-row': [
    'Find a row with just one triple left after taking the column quotas into account. Check beats and empty cells.',
    'Procure uma linha com um único trio possível depois de considerar as cotas. Confira as batidas e as casas vazias.',
    'Busca una fila con un solo trío posible dadas las cuotas. Comprueba pulsos y casillas vacías.',
    'Repérez une ligne n’ayant plus qu’un triplet compatible avec les totaux. Vérifiez points et cases vides.'
  ],
  'backbeat-overlap': [
    'Compare two possible triples. Drop one if it takes a place another row needs to meet a quota.',
    'Compare dois trios possíveis. Descarte um se ele ocupar uma casa de que outra linha depende para fechar a cota.',
    'Compara dos tríos posibles. Descarta el que use una columna necesaria para que otra fila cumpla su cuota.',
    'Comparez deux triplets possibles. Écartez celui qui prend une place indispensable à une autre ligne.'
  ],
  'rule-29': [
    'Fill with ● and △. Each clue covers the four surrounding cells: three or four of the symbol shown, or exactly two of each for =.',
    'Preencha com ● e △. Cada pista vale para as quatro casas ao redor: três ou quatro do símbolo mostrado, ou exatamente dois de cada para =.',
    'Rellena con ● y △. Cada pista abarca las cuatro casillas de alrededor: tres o cuatro del símbolo indicado, o exactamente dos de cada para =.',
    'Remplissez la grille avec ● et △. Chaque indice concerne les quatre cases voisines : trois ou quatre du symbole indiqué, ou exactement deux de chaque pour =.'
  ],
  'guide-06': [
    'Tap a node repeatedly to cycle through the arrows and back to blank. Follow the arrows to count the steps to zero.',
    'Toque no mesmo nó para alternar as setas até voltar a ficar sem seta. Siga as setas e conte os passos até o zero.',
    'Toca el mismo nodo para recorrer las flechas y volver a dejarlo sin flecha. Sigue las flechas y cuenta los pasos hasta cero.',
    'Touchez plusieurs fois le même nœud pour faire défiler les flèches puis les effacer. Suivez-les pour compter les étapes jusqu’au zéro.'
  ],
  'guide-28': [
    'Fixed dots count; the line joins a complete pair.',
    'Pontos fixos contam; a linha une uma dupla completa.',
    'Los puntos fijos cuentan; una línea une cada pareja completa.',
    'Les points fixes comptent ; un trait relie une paire complète.'
  ],
  'guide-29': [
    'Use clues that touch only one unfilled corner first.',
    'Comece pelas pistas que tocam apenas um canto ainda vazio.',
    'Empieza por las pistas que solo tocan una esquina vacía.',
    'Commencez par les indices qui ne touchent qu’un seul coin vide.'
  ],
  'flow-channel-conflict': [
    'An arrow must use a channel between neighbouring nodes.',
    'Uma seta deve usar um canal entre dois nós vizinhos.',
    'Una flecha debe seguir un canal entre dos nodos vecinos.',
    'Une flèche doit suivre un canal entre deux nœuds voisins.'
  ],
  'flow-cycle': [
    'A loop prevents a route from reaching zero. Follow its arrows to find where it closes.',
    'Uma volta fechada impede a rota de chegar ao zero. Siga as setas para descobrir onde ela fecha.',
    'Un bucle impide que una ruta llegue al cero. Sigue las flechas para localizar dónde se cierra.',
    'Une boucle empêche d’atteindre le zéro. Suivez les flèches pour voir où elle se referme.'
  ],
  'flow-distance-conflict': [
    'A finished route has the wrong length. Count the edges, not the nodes.',
    'Uma rota completa está com o comprimento errado. Conte as arestas, não os nós.',
    'Una ruta completa tiene una longitud incorrecta. Cuenta las aristas, no los nodos.',
    'Un trajet terminé n’a pas la bonne longueur. Comptez les arêtes, pas les nœuds.'
  ],
  'flow-single-channel': [
    'Which nodes have only one channel to join the rest of the network?',
    'Quais nós têm apenas um canal para entrar no restante da rede?',
    '¿Qué nodos tienen un único canal para conectarse al resto de la red?',
    'Quels nœuds n’ont qu’un seul canal vers le reste du réseau ?'
  ],
  'flow-count-edges': [
    'For an unfinished numbered route, consider how many edges it can still use.',
    'Para uma rota numerada incompleta, veja quantas arestas ainda pode usar.',
    'Para una ruta con un número que aún no está completa, calcula cuántas aristas le quedan.',
    'Pour un trajet numéroté incomplet, estimez combien d’arêtes il peut encore emprunter.'
  ],
  'flow-join-routes': [
    'Once two routes join, their remaining distance to zero must agree.',
    'Depois que duas rotas se unem, a distância restante até o zero é a mesma.',
    'Cuando dos rutas se unen, comparten la misma distancia restante hasta el cero.',
    'Quand deux trajets se rejoignent, il leur reste la même distance jusqu’au zéro.'
  ],
  'flow-pending': [
    'Some routes still stop before zero.',
    'Algumas rotas ainda param antes do zero.',
    'Algunas rutas aún se detienen antes del cero.',
    'Certains trajets s’arrêtent encore avant le zéro.'
  ],
  'tandem-region-conflict': [
    'Look for a region whose marked dots cannot belong to one side-by-side pair.',
    'Procure uma região cujos pontos marcados não possam formar uma dupla lado a lado.',
    'Busca una región cuyos puntos marcados no puedan formar una pareja contigua.',
    'Cherchez une région où les points marqués ne peuvent pas former une paire côte à côte.'
  ],
  'tandem-border-conflict': [
    'Compare pairs across thick borders; a pair must fit inside its own region without touching another by a side.',
    'Compare as duplas dos dois lados do contorno grosso: cada uma deve caber na própria região sem tocar outra por um lado.',
    'Compara las parejas a ambos lados de un borde grueso: cada pareja debe caber en su región sin tocar a otra por un lado.',
    'Comparez les paires de part et d’autre d’un trait épais : chacune doit rester dans sa région sans en toucher une autre par un côté.'
  ],
  'tandem-border-elimination': [
    'Which possible pairs leave no room for a pair in a neighbouring region?',
    'Quais duplas possíveis deixariam uma região vizinha sem espaço para a sua?',
    '¿Qué parejas posibles dejarían a una región vecina sin espacio para la suya?',
    'Quelles paires possibles ne laissent plus de place à une paire dans une région voisine ?'
  ],
  'tandem-compare-regions': [
    'Compare the pairs that can share a fixed dot, then check the neighbouring borders.',
    'Compare as duplas possíveis com um ponto fixo e confira os contornos vizinhos.',
    'Compara las parejas posibles que incluyen un punto fijo y revisa los bordes vecinos.',
    'Comparez les paires possibles autour d’un point fixe, puis vérifiez les limites voisines.'
  ],
  'split-fixed-conflict': [
    'A fixed shape cannot be changed.',
    'Um símbolo fixo não pode ser alterado.',
    'No puedes cambiar un símbolo fijo.',
    'Un symbole fixe ne peut pas être modifié.'
  ],
  'split-count-conflict': [
    'One clue asks for a total that the four surrounding cells can no longer reach.',
    'Uma pista pede um total que as quatro casas ao redor já não conseguem atingir.',
    'Una pista pide un total que las cuatro casillas de alrededor ya no pueden alcanzar.',
    'Un indice demande un total que les quatre cases voisines ne peuvent plus atteindre.'
  ],
  'split-capacity': [
    'Compare how many shapes a clue still needs with the number of empty cells around it.',
    'Compare quantos símbolos ainda faltam para uma pista com o número de casas vazias ao redor.',
    'Compara cuántos símbolos le faltan a una pista con el número de casillas vacías que la rodean.',
    'Comparez le nombre de symboles encore nécessaires au nombre de cases libres autour de l’indice.'
  ],
  'split-overlap': [
    'Compare the possible counts in overlapping clues; the same shared cells must satisfy both.',
    'Compare as contagens possíveis de pistas sobrepostas: as casas compartilhadas devem respeitar as duas.',
    'Compara las cuentas posibles de pistas superpuestas: las casillas comunes deben cumplir ambas.',
    'Comparez les comptes possibles de deux indices qui se recouvrent : les cases communes doivent satisfaire les deux.'
  ],
  'split-count-shapes': [
    'Account for the shapes already fixed around each clue before filling any of its empty cells.',
    'Conte os símbolos já fixos em volta de cada pista antes de preencher as casas vazias.',
    'Cuenta los símbolos fijos alrededor de cada pista antes de rellenar sus casillas vacías.',
    'Tenez compte des symboles déjà fixés autour de chaque indice avant de remplir ses cases libres.'
  ],
  print: ['Print', 'Impressão', 'Impresión', 'Impression'],
  'axis-v': ['Vertical axis', 'Eixo vertical', 'Eje vertical', 'Axe vertical'],
  'axis-h': ['Horizontal axis', 'Eixo horizontal', 'Eje horizontal', 'Axe horizontal'],
  'axis-d': [
    'Diagonal from upper left to lower right',
    'Diagonal do alto à esquerda até embaixo à direita',
    'Diagonal de arriba a la izquierda a abajo a la derecha',
    'Diagonale du coin supérieur gauche au coin inférieur droit'
  ],
  'axis-a': [
    'Diagonal from upper right to lower left',
    'Diagonal do alto à direita até embaixo à esquerda',
    'Diagonal de arriba a la derecha a abajo a la izquierda',
    'Diagonale du coin supérieur droit au coin inférieur gauche'
  ],
  'rule-01': [
    'Mark the reflection of every printed dot across the red axis.',
    'Marque o reflexo de cada ponto impresso do outro lado do eixo vermelho.',
    'Marca el reflejo de cada punto impreso al otro lado del eje rojo.',
    'Marquez le reflet de chaque point imprimé de l’autre côté de l’axe rouge.'
  ],
  'rule-02': [
    'Mark the cells that have a dot in exactly one of the two prints. Matching dots cancel out.',
    'Marque as casas com ponto em apenas uma das duas impressões. Pontos coincidentes se anulam.',
    'Marca las casillas con un punto en solo una de las dos impresiones. Los puntos que coinciden se anulan.',
    'Marquez les cases qui portent un point sur une seule des deux impressions. Deux points qui coïncident s’annulent.'
  ],
  'guide-01': [
    'Tap a cell to mark it. The printed dot and its partner must be equally far from the axis.',
    'Toque para marcar. O ponto impresso e o reflexo devem ficar à mesma distância do eixo.',
    'Toca una casilla para marcarla. El punto impreso y su reflejo deben estar a la misma distancia del eje.',
    'Touchez une case pour la marquer. Le point imprimé et son reflet doivent être à la même distance de l’axe.'
  ],
  'guide-02': [
    'Compare the two prints one row at a time, then tap the cells that differ on the lower grid.',
    'Compare as impressões linha a linha e toque nas casas que diferem, na grade inferior.',
    'Compara las impresiones fila por fila y toca las casillas que difieren en la cuadrícula inferior.',
    'Comparez les impressions ligne par ligne, puis touchez les cases différentes sur la grille du bas.'
  ],
  'mirror-v': [
    'Keep the row. Compare columns from opposite edges.',
    'Mantenha a linha. Compare as colunas a partir de bordas opostas.',
    'Conserva la fila. Compara las columnas desde bordes opuestos.',
    'Gardez la ligne. Comptez les colonnes depuis les bords opposés.'
  ],
  'mirror-h': [
    'Keep the column. Compare rows from opposite edges.',
    'Mantenha a coluna. Compare as linhas a partir de bordas opostas.',
    'Conserva la columna. Compara las filas desde bordes opuestos.',
    'Gardez la colonne. Comptez les lignes depuis les bords opposés.'
  ],
  'mirror-d': [
    'Think about exchanging row and column when you reflect across this diagonal.',
    'Pense em trocar linha e coluna ao refletir nessa diagonal.',
    'Piensa en intercambiar la fila y la columna al reflejar en esta diagonal.',
    'Pensez à échanger ligne et colonne en réfléchissant par rapport à cette diagonale.'
  ],
  'mirror-a': [
    'Compare distances counted from the top and the right along this diagonal.',
    'Nessa diagonal, compare as distâncias contadas a partir de cima e da direita.',
    'En esta diagonal, compara las distancias contadas desde arriba y desde la derecha.',
    'Pour cette diagonale, comparez les distances comptées depuis le haut et la droite.'
  ],
  'mirror-conflict': [
    'A mark has no printed partner at the same distance on the other side.',
    'Uma marca não tem um ponto impresso à mesma distância do outro lado.',
    'Una marca no tiene un punto impreso a la misma distancia al otro lado.',
    'Une marque n’a pas de point imprimé à la même distance de l’autre côté.'
  ],
  'blackout-conflict': [
    'At least one mark has either two matching dots or no dots in the prints.',
    'Pelo menos uma marca corresponde a dois pontos iguais ou a duas casas vazias nas impressões.',
    'Al menos una marca coincide con dos puntos o con dos casillas vacías en las impresiones.',
    'Au moins une marque correspond à deux points ou à deux cases vides sur les impressions.'
  ],
  'blackout-compare': [
    'An overlap cancels. Check what happens when the two prints disagree in a position.',
    'Uma sobreposição se anula. Confira o que acontece quando as impressões discordam numa posição.',
    'Una coincidencia se anula. Comprueba qué ocurre cuando las impresiones difieren en una posición.',
    'Deux points superposés s’annulent. Regardez ce qui se passe quand les impressions diffèrent à un endroit.'
  ],
  'square': ['Square', 'Quadrado', 'Cuadrado', 'Carré'],
  'downward': [
    'Downward diagonal',
    'Diagonal descendente',
    'Diagonal descendente',
    'Diagonale descendante'
  ],
  'upward': ['Upward diagonal', 'Diagonal ascendente', 'Diagonal ascendente', 'Diagonale montante'],
  'cycle': [
    'Cycle: dot, triangle, square, dot',
    'Ciclo: ponto, triângulo, quadrado, ponto',
    'Ciclo: punto, triángulo, cuadrado, punto',
    'Cycle : point, triangle, carré, point'
  ],
  'corner': ['Corner', 'Canto', 'Esquina', 'Sommet'],
  'matched': ['clue satisfied', 'pista satisfeita', 'pista satisfecha', 'indice satisfait'],
  'exclusion-cycle': [
    'Tap repeatedly: mark → × (note) → empty.',
    'Toque na mesma casa para alternar: marca → × (anotação) → vazio.',
    'Toca varias veces: marca → × (nota) → vacío.',
    'Touchez plusieurs fois : marque → × (note) → vide.'
  ],
  'dotCount': ['Dots', 'Pontos', 'Puntos', 'Points'],
  'rule-03': [
    'Use the fewest hidden dots possible. A clue is its distance to the nearest dot, counting side steps even across clues.',
    'Use o menor número possível de pontos ocultos. Cada pista indica a distância ao ponto mais próximo; conte passos pelos lados, inclusive sobre pistas.',
    'Usa el menor número posible de puntos ocultos. Cada pista indica la distancia al punto más cercano; cuenta pasos por los lados, incluso sobre pistas.',
    'Utilisez le moins de points cachés possible. Chaque indice donne la distance jusqu’au point le plus proche, en passant par les côtés, même sur les indices.'
  ],
  'rule-08': [
    'Each lower shape comes from the two above. If they differ, use the missing shape. If they match, take the next shape in the cycle.',
    'Cada símbolo de baixo vem dos dois acima. Se forem diferentes, use o que falta. Se forem iguais, avance no ciclo.',
    'Cada figura de abajo depende de las dos de arriba. Si son distintas, pon la que falta. Si son iguales, avanza en el ciclo.',
    'Chaque forme dépend des deux au-dessus. Si elles diffèrent, prenez la forme manquante. Si elles sont identiques, avancez dans le cycle.'
  ],
  'rule-25': [
    'Draw one diagonal per cell. Each corner number counts the diagonal ends meeting there.',
    'Trace uma diagonal por casa. O número de cada canto conta quantas pontas chegam ali.',
    'Traza una diagonal por casilla. Cada número cuenta los extremos que llegan a esa esquina.',
    'Tracez une diagonale par case. Chaque nombre indique combien d’extrémités se rejoignent à ce sommet.'
  ],
  'rule-27': [
    'Find the hidden dots. Each arrow counts dots in its direction up to the edge, even through other clues.',
    'Encontre os pontos ocultos. Cada seta conta os pontos na sua direção até a borda, mesmo através de outras pistas.',
    'Encuentra los puntos ocultos. Cada flecha cuenta los puntos hasta el borde en su dirección, incluso a través de otras pistas.',
    'Trouvez les points cachés. Chaque flèche compte les points jusqu’au bord dans sa direction, même au-delà des autres indices.'
  ],
  'guide-03': [
    'Dots cannot be closer to a clue than the distance it shows.',
    'Um ponto não pode ficar mais perto da pista que a distância indicada.',
    'Un punto no puede estar más cerca de una pista que la distancia indicada.',
    'Un point ne peut pas être plus proche d’un indice que la distance indiquée.'
  ],
  'guide-08': [
    'Printed shapes can also give clues upwards.',
    'Os símbolos impressos também dão pistas para cima.',
    'Las figuras impresas también dan pistas hacia arriba.',
    'Les formes imprimées donnent aussi des indices vers le haut.'
  ],
  'slant-tap': [
    'Click or tap a cell to place a slash. Repeat to flip or erase it.',
    'Clique ou toque na casa para colocar a barra. Repita para virar ou apagar.',
    'Haz clic o toca la casilla para colocar la barra. Repite para girarla o borrarla.',
    'Cliquez ou touchez la case pour tracer une barre. Recommencez pour l’inverser ou l’effacer.'
  ],
  'guide-25': [
    'A diagonal touches two corners; check both before placing it.',
    'Uma diagonal toca dois cantos; confira os dois antes de traçá-la.',
    'Una diagonal toca dos esquinas; comprueba ambas antes de trazarla.',
    'Une diagonale touche deux coins ; vérifiez les deux avant de la tracer.'
  ],
  'guide-27': [
    'An outlined, tinted clue already sees the requested number of dots.',
    'Uma pista com aro colorido e fundo realçado já enxerga o número de pontos que pede.',
    'Una pista con contorno y fondo de color ya ve tantos puntos como indica.',
    'Un indice entouré et teinté voit déjà le nombre de points demandé.'
  ],
  'reason-03-conflict': [
    'A dot is too close, a distance cannot be met, or the dot count is off. Check the printed numbers.',
    'Há um ponto perto demais, uma distância que não pode ser satisfeita ou uma contagem incorreta. Confira os números.',
    'Hay un punto demasiado cerca, una distancia imposible o un total incorrecto. Revisa los números.',
    'Un point est trop proche, une distance est impossible ou le total ne convient pas. Vérifiez les nombres.'
  ],
  'reason-03-exclude': [
    'Check whether the dot total is already reached; if so, any other cell must stay empty.',
    'Confira se o total de pontos já foi atingido; nesse caso, as demais casas devem ficar vazias.',
    'Comprueba si ya alcanzaste el total de puntos; las demás casillas deben quedar vacías.',
    'Vérifiez si le total de points est atteint ; si oui, toutes les autres cases doivent rester vides.'
  ],
  'reason-03-require': [
    'Trace only the cells at a clue’s exact distance. Does an unsatisfied clue have just one candidate left?',
    'Considere só as casas à distância exata. Alguma pista ainda não satisfeita tem uma única candidata?',
    'Considera solo las casillas a la distancia exacta. ¿Alguna pista pendiente tiene una sola candidata?',
    'Ne retenez que les cases à la distance exacte. Reste-t-il une seule possibilité pour un indice non satisfait ?'
  ],
  'reason-03-compare': [
    'Compare overlaps between exact-distance rings, then check how many dots are still available.',
    'Compare as interseções entre os contornos de distância exata e veja quantos pontos ainda restam.',
    'Compara los cruces entre contornos de distancia exacta y el total de puntos restantes.',
    'Comparez les intersections entre les contours de distance exacte et le nombre de points encore disponibles.'
  ],
  'reason-08-conflict': [
    'Some trio cannot follow both the printed shapes and the shapes already placed.',
    'Algum trio não consegue respeitar ao mesmo tempo os símbolos impressos e os escolhidos.',
    'Algún trío no puede respetar a la vez las figuras impresas y las elegidas.',
    'Un trio ne peut pas respecter à la fois les formes imprimées et celles déjà placées.'
  ],
  'reason-08-trio': [
    'Take a trio with two fixed or placed shapes. Which possibilities obey the cycle and the missing-shape rule?',
    'Pegue um trio com dois símbolos fixos ou marcados. Quais possibilidades respeitam o ciclo e a regra do símbolo que falta?',
    'Elige un trío con dos figuras fijas o marcadas. ¿Qué opciones respetan el ciclo y la regla de la figura que falta?',
    'Prenez un trio avec deux formes imprimées ou placées. Quelles possibilités respectent le cycle et la règle de la forme manquante ?'
  ],
  'reason-08-compare': [
    'Compare trios that share a shape. A choice below can eliminate possibilities above.',
    'Compare trios que compartilham um símbolo. Uma escolha embaixo pode eliminar possibilidades acima.',
    'Compara tríos que comparten una figura. Una opción abajo puede descartar posibilidades arriba.',
    'Comparez les trios qui partagent une forme. Un choix en bas peut écarter des possibilités au-dessus.'
  ],
  'reason-25-conflict': [
    'A corner has too many ends or too few free neighbours to reach its target.',
    'Um canto tem pontas demais ou poucas casas livres para atingir o total.',
    'Una esquina tiene demasiados extremos o muy pocas casillas libres para alcanzar el total.',
    'Un sommet a trop d’extrémités ou trop peu de cases libres pour atteindre le total.'
  ],
  'reason-25-exclude': [
    'When a corner has all the ends it needs, the remaining diagonals must miss it.',
    'Quando um canto tem todas as pontas de que precisa, os traços restantes devem passar longe dele.',
    'Cuando una esquina tiene todos los extremos que necesita, las demás diagonales deben evitarla.',
    'Quand un sommet a toutes les extrémités demandées, les diagonales restantes doivent l’éviter.'
  ],
  'reason-25-require': [
    'When a corner needs one end from every free neighbour, each of those diagonals must reach it.',
    'Quando um canto precisa de uma ponta de cada casa livre, todas aquelas diagonais devem chegar a ele.',
    'Cuando una esquina necesita un extremo de cada casilla libre, todas esas diagonales deben llegar a ella.',
    'Quand un sommet attend une extrémité de chaque case libre, chacune de ces diagonales doit l’atteindre.'
  ],
  'reason-25-compare': [
    'Try an orientation on paper and count its effect at both corners before drawing it.',
    'Teste uma orientação mentalmente e conte o efeito nos dois cantos antes de traçar.',
    'Prueba mentalmente una orientación y cuenta su efecto en las dos esquinas antes de trazar.',
    'Essayez mentalement une orientation et comptez son effet aux deux sommets avant de la tracer.'
  ],
  'reason-27-conflict': [
    'A ray sees too many dots, cannot reach its target, or the total number of dots is off.',
    'Uma seta enxerga pontos demais, não consegue atingir o total pedido ou há pontos demais no tabuleiro.',
    'Un rayo ve demasiados puntos, no puede alcanzar su objetivo o hay demasiados puntos en el tablero.',
    'Un rayon voit trop de points, ne peut pas atteindre son total ou il y a trop de points sur la grille.'
  ],
  'reason-27-exclude': [
    'A ray at its target cannot contain another dot. Compare it with one that still needs dots.',
    'Uma seta que já atingiu o total não pode ver mais um ponto. Compare com uma que ainda precisa de pontos.',
    'Un rayo que ya alcanzó su total no puede ver otro punto. Compáralo con uno que aún necesita puntos.',
    'Un rayon qui a atteint son total ne peut pas voir un point de plus. Comparez-le à un rayon qui en attend encore.'
  ],
  'reason-27-require': [
    'Look for a ray that needs as many dots as it has available cells.',
    'Procure uma seta que precise de tantos pontos quanto casas disponíveis.',
    'Busca una flecha que necesite tantos puntos como casillas disponibles.',
    'Cherchez une flèche qui attend autant de points qu’il lui reste de cases disponibles.'
  ],
  'reason-27-compare': [
    'Trace two crossing rays. A dot at the intersection counts for both.',
    'Siga duas setas que se cruzam. Um ponto na interseção conta para as duas.',
    'Sigue dos flechas que se cruzan. Un punto en la intersección cuenta para las dos.',
    'Suivez deux rayons qui se croisent. Un point à leur intersection compte pour les deux.'
  ],
  'ray-0': ['right', 'direita', 'derecha', 'droite'],
  'ray-1': ['down-right', 'baixo e direita', 'abajo y a la derecha', 'bas à droite'],
  'ray-2': ['down', 'baixo', 'abajo', 'bas'],
  'ray-3': ['down-left', 'baixo e esquerda', 'abajo y a la izquierda', 'bas à gauche'],
  'ray-4': ['left', 'esquerda', 'izquierda', 'gauche'],
  'ray-5': ['up-left', 'cima e esquerda', 'arriba y a la izquierda', 'haut à gauche'],
  'ray-6': ['up', 'cima', 'arriba', 'haut'],
  'ray-7': ['up-right', 'cima e direita', 'arriba y a la derecha', 'haut à droite'],
  'fold-full': ['Full', 'Inteiro', 'Completo', 'Entier'],
  'fold-left': ['Left half', 'Metade esquerda', 'Mitad izquierda', 'Moitié gauche'],
  'fold-right': ['Right half', 'Metade direita', 'Mitad derecha', 'Moitié droite'],
  'folded': ['After folding', 'Após a dobra', 'Tras el pliegue', 'Après le pliage'],
  'rule-09': [
    'Place one dot per row and column. A left clue gives the column gap between dots in neighbouring rows. A top clue gives the row gap between dots in neighbouring columns.',
    'Marque um ponto por linha e coluna. À esquerda, a pista indica a diferença de colunas entre os pontos de duas linhas vizinhas. No alto, indica a diferença de linhas entre os pontos de duas colunas vizinhas.',
    'Coloca un punto por fila y columna. A la izquierda, cada pista mide la diferencia de columnas entre dos filas vecinas. Arriba, mide la diferencia de filas entre dos columnas vecinas.',
    'Placez un point par ligne et par colonne. À gauche, l’indice donne l’écart de colonnes entre les points de deux lignes voisines. En haut, il donne l’écart de lignes entre les points de deux colonnes voisines.'
  ],
  'rule-16': [
    'Place one dot per row and column in each half. Fold along the red line. The clue is the distance between the dots in that row after folding.',
    'Marque um ponto por linha e coluna em cada metade. Dobre no eixo vermelho. A pista é a distância entre os pontos daquela linha depois da dobra.',
    'Coloca un punto por fila y columna en cada mitad. Dobla por el eje rojo. Cada pista indica la distancia entre los puntos de su fila tras el pliegue.',
    'Placez un point par ligne et par colonne dans chaque moitié. Pliez le long de l’axe rouge. L’indice donne la distance entre les points de la ligne après le pliage.'
  ],
  'rule-17': [
    'Place one dot per row and column, avoiding clue cells. A clue adds the cells strictly between it and its row dot, and between it and its column dot.',
    'Marque um ponto por linha e coluna, sem cobrir pistas. Cada número soma as casas estritamente entre a pista e o ponto da linha e entre a pista e o ponto da coluna.',
    'Coloca un punto por fila y columna sin tapar pistas. Cada pista suma las casillas estrictamente intermedias hasta el punto de su fila y hasta el de su columna.',
    'Placez un point par ligne et par colonne sans couvrir les indices. Un indice additionne les cases strictement entre lui et le point de sa ligne, puis entre lui et le point de sa colonne.'
  ],
  'guide-09': [
    'Fixed dots count; compare the visible gaps across both axes.',
    'Os pontos fixos contam; compare os saltos indicados nos dois eixos.',
    'Los puntos fijos cuentan; compara las diferencias indicadas en ambos ejes.',
    'Les points imprimés comptent ; comparez les écarts indiqués sur les deux axes.'
  ],
  'guide-16': [
    'The smaller board reflects the two halves as you play. A double ring means two dots overlap.',
    'A grade menor mostra as metades refletidas conforme você joga. Um anel duplo significa que dois pontos se sobrepõem.',
    'El tablero pequeño refleja las dos mitades mientras juegas. Un anillo doble indica que dos puntos coinciden.',
    'La petite grille reflète les deux moitiés pendant la partie. Un double cercle indique que deux points se superposent.'
  ],
  'guide-17': [
    'A clue cell cannot hold a dot, but another clue can count as a cell in a gap.',
    'Não coloque um ponto sobre a pista, mas conte outras pistas que estiverem no meio de um intervalo.',
    'Una pista no puede contener un punto, pero otras pistas sí cuentan como casillas intermedias.',
    'Un indice ne peut pas porter de point, mais les autres indices peuvent compter comme cases intermédiaires.'
  ],
  'placement-09-conflict': [
    'The current dots cannot fit one per row and column at the printed gaps.',
    'Os pontos marcados não conseguem respeitar simultaneamente as diferenças indicadas e o limite por linha e coluna.',
    'Los puntos marcados no pueden cumplir a la vez las diferencias indicadas y el límite por fila y columna.',
    'Les points marqués ne peuvent pas respecter à la fois les écarts indiqués et la limite par ligne et par colonne.'
  ],
  'placement-09-extreme': [
    'The largest possible gap spans the entire width. Compare such a clue with the gaps above the grid.',
    'O maior salto possível atravessa a largura toda. Cruze uma pista assim com os saltos acima da grade.',
    'La mayor separación posible abarca todo el ancho. Cruza una pista así con las diferencias de arriba.',
    'L’écart maximal couvre toute la largeur. Comparez un tel indice avec les écarts au-dessus de la grille.'
  ],
  'placement-09-cross': [
    'Compare the next gap in a row with the columns already occupied, then check the top clues.',
    'Compare o próximo salto entre linhas com as colunas já ocupadas e depois confira as pistas de cima.',
    'Compara el siguiente salto entre filas con las columnas ocupadas y después revisa las pistas de arriba.',
    'Comparez le prochain écart entre lignes avec les colonnes occupées, puis vérifiez les indices du haut.'
  ],
  'placement-16-conflict': [
    'Look for a repeated row or column within a half, or a row whose distance can no longer match.',
    'Procure uma linha ou coluna repetida dentro de uma metade, ou uma linha que já não possa ter a distância pedida.',
    'Busca una fila o columna repetida en una mitad, o una fila que ya no pueda cumplir su distancia.',
    'Cherchez une ligne ou une colonne répétée dans une moitié, ou une ligne qui ne peut plus respecter son écart.'
  ],
  'placement-16-overlap': [
    'When a row’s clue is zero, think of a single shared lane after folding, not of neighbours in the full board.',
    'Quando a pista da linha é zero, pense em uma mesma faixa após a dobra, não em casas vizinhas no tabuleiro inteiro.',
    'Si la pista de una fila es cero, piensa en la misma franja después del pliegue, no en casillas vecinas del tablero completo.',
    'Quand l’indice vaut zéro, pensez à une même colonne après le pliage, pas à des cases voisines sur le plateau entier.'
  ],
  'placement-16-lanes': [
    'Count both positions from the fold, starting at zero, and compare their difference.',
    'Conte as duas posições a partir da dobra, começando no zero, e compare a diferença.',
    'Cuenta las dos posiciones desde el pliegue, empezando por cero, y compara su diferencia.',
    'Comptez les deux positions depuis le pli en partant de zéro, puis comparez leur écart.'
  ],
  'placement-17-conflict': [
    'Check repeated rows and columns, and recalculate each clue without counting its endpoints.',
    'Confira linhas e colunas repetidas e recalcule cada pista sem contar as pontas dos intervalos.',
    'Comprueba las filas y columnas repetidas y vuelve a contar cada pista sin incluir los extremos.',
    'Vérifiez les lignes et colonnes répétées et recalculez chaque indice sans compter les extrémités.'
  ],
  'placement-17-neighbour': [
    'A zero leaves no intervening cells along either arm. Consider which neighbouring cells are still eligible.',
    'Um zero não deixa nenhuma casa intermediária nos dois braços. Veja quais vizinhas ainda podem receber pontos.',
    'Un cero no deja casillas intermedias en ninguno de los dos brazos. Mira qué vecinas siguen disponibles.',
    'Un zéro ne laisse aucune case intermédiaire sur les deux branches. Cherchez les cases voisines encore disponibles.'
  ],
  'placement-17-between': [
    'Split a clue’s total between its row and its column. Count only the cells in between and compare the possible pairs.',
    'Divida o total da pista entre sua linha e sua coluna. Conte só as casas intermediárias e compare os pares possíveis.',
    'Divide el total de la pista entre su fila y su columna. Cuenta solo las casillas intermedias y compara las parejas posibles.',
    'Répartissez le total de l’indice entre sa ligne et sa colonne. Comptez uniquement les cases intermédiaires et comparez les paires possibles.'
  ]
};
