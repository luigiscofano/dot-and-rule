import { newRules, silkStrategy } from './new-game-copy.mjs';
// Ordem fixa: en, pt-BR, es, fr. Cada nota orienta uma dedução e distingue
// a pista de uma interpretação que daria uma jogada incorreta.
export const technique = {
  ...newRules,
  '32': silkStrategy,
  '01': [
    'Trace a perpendicular to the axis. Count the same distance on the other side; do not rotate the pattern.',
    'Trace uma perpendicular ao eixo. Conte a mesma distância do outro lado; não gire o padrão.',
    'Traza una perpendicular al eje. Cuenta la misma distancia al otro lado; no gires el patrón.',
    'Tracez une perpendiculaire à l’axe. Reportez la même distance de l’autre côté ; ne tournez pas le motif.'
  ],
  '02': [
    'Compare the same position on both sheets. Ink in both cancels; only a difference leaves a mark.',
    'Compare a mesma posição nas duas folhas. Tinta nas duas se anula; só uma diferença deixa marca.',
    'Compara la misma posición en ambas hojas. La tinta en las dos se anula; solo una diferencia deja marca.',
    'Comparez la même position sur les deux feuilles. Deux marques s’annulent ; seule une différence laisse une trace.'
  ],
  '03': [
    'Use distance along rows and columns, not diagonals. Compare the possible locations nearest to each numbered clue.',
    'Conte a distância por linhas e colunas, não pelas diagonais. Compare as posições possíveis mais próximas de cada pista numérica.',
    'Cuenta la distancia por filas y columnas, no en diagonal. Compara las posiciones posibles más cercanas a cada pista numérica.',
    'Comptez la distance par lignes et colonnes, sans diagonale. Comparez les positions possibles les plus proches de chaque indice chiffré.'
  ],
  '04': [
    'A height difference of zero puts both dots on the same row. For nonzero differences, consider both directions before placing a dot.',
    'Desnível zero coloca os pontos na mesma linha. Se não for zero, teste subir e descer antes de marcar.',
    'Un desnivel de cero deja ambos puntos en la misma fila. Si no es cero, considera subir o bajar antes de marcar.',
    'Un écart nul place les deux points sur la même ligne. Sinon, envisagez de monter ou de descendre avant de marquer.'
  ],
  '05': [
    'Count the route’s contacts at each clue as you extend it. Leave room for clues you have not reached yet.',
    'Conte os contatos da rota em cada pista enquanto avança. Deixe espaço para as pistas que ainda não alcançou.',
    'Cuenta los contactos de la ruta con cada pista al avanzar. Deja espacio para las pistas a las que aún no llegas.',
    'Comptez les contacts du trajet avec chaque indice en avançant. Gardez des possibilités pour les indices encore éloignés.'
  ],
  '06': [
    'Establish the route to zero from nearby nodes first. If two routes merge, they share every remaining edge.',
    'Resolva primeiro a rota dos nós próximos do zero. Se duas rotas se unem, elas compartilham todas as arestas restantes.',
    'Resuelve primero la ruta de los nodos cercanos al cero. Si dos rutas se unen, comparten todas las aristas restantes.',
    'Trouvez d’abord la route des nœuds proches du zéro. Deux routes qui se rejoignent partagent toutes les arêtes restantes.'
  ],
  '07': [
    'Test which neighbouring slots can contribute to a clue. An orientation that does not touch it contributes nothing.',
    'Teste quais posições vizinhas podem contribuir para a pista. Uma orientação que não a toca não conta.',
    'Comprueba qué posiciones vecinas pueden contribuir a la pista. Una orientación que no la toca no cuenta.',
    'Vérifiez quelles positions voisines peuvent compter pour l’indice. Une orientation qui ne le touche pas ne compte pas.'
  ],
  '08': [
    'Read two parents and the child directly below them. Equal parents cycle to the next symbol; different parents produce the missing symbol.',
    'Leia os dois pais e a peça abaixo deles. Pais iguais avançam para o próximo símbolo; diferentes produzem o símbolo que falta.',
    'Lee los dos padres y la pieza de abajo. Si coinciden, pasa al símbolo siguiente; si no, usa el símbolo que falta.',
    'Lisez les deux parents et la pièce juste dessous. S’ils sont identiques, prenez le symbole suivant ; sinon, prenez le symbole manquant.'
  ],
  '09': [
    'Apply the row and column constraints independently. A spot that fits a row can still contradict its column.',
    'Aplique as restrições de linha e coluna separadamente. Uma casa que cabe na linha ainda pode contrariar a coluna.',
    'Aplica por separado las restricciones de filas y columnas. Una casilla válida en su fila puede contradecir su columna.',
    'Appliquez séparément les contraintes de ligne et de colonne. Une case valable pour sa ligne peut contredire sa colonne.'
  ],
  '10': [
    'Compare matching positions across all four prints. Prefer the common motif to an isolated mark made by one impression.',
    'Compare as mesmas posições nas quatro impressões. Distinga o motivo comum de uma marca isolada de uma só impressão.',
    'Compara las mismas posiciones en las cuatro impresiones. Distingue el motivo común de una marca aislada de una impresión.',
    'Comparez les mêmes positions dans les quatre impressions. Distinguez le motif commun d’une marque isolée d’une impression.'
  ],
  '11': [
    'Check the intermediate cell on every two-cell move. A longer step cannot skip a diamond or the finish.',
    'Confira a casa intermediária a cada passo de duas casas. O passo longo não pode pular losango nem chegada.',
    'Comprueba la casilla intermedia en cada paso de dos casillas. El paso largo no puede saltar un rombo ni la meta.',
    'Vérifiez la case intermédiaire à chaque pas de deux cases. Un pas long ne peut sauter ni un losange ni l’arrivée.'
  ],
  '12': [
    'A zero target rules out every switch that would send it a pulse. Count incoming signals, not switches next to the target.',
    'Uma meta zero elimina todos os interruptores que enviariam pulso a ela. Conte os sinais recebidos, não os interruptores vizinhos.',
    'Un objetivo cero descarta todo interruptor que le envíe un pulso. Cuenta las señales recibidas, no los interruptores vecinos.',
    'Une cible à zéro exclut tout interrupteur qui lui enverrait une impulsion. Comptez les impulsions reçues, pas les interrupteurs voisins.'
  ],
  '13': [
    'A clue counts whole pairs inside its four cells, not single endpoints. Check that your pair does not take away space needed by another seam.',
    'A pista conta pares inteiros nas quatro casas, não pontas soltas. Confira se o par não tira espaço de outra emenda necessária.',
    'La pista cuenta parejas enteras dentro de sus cuatro casillas, no extremos sueltos. Verifica que la pareja no quite espacio a otra unión necesaria.',
    'L’indice compte les paires entières dans ses quatre cases, pas les extrémités seules. Vérifiez que votre paire ne bloque pas une autre jointure nécessaire.'
  ],
  '14': [
    'Track where the marks move when a tile turns. A half-turn is two quarter-turns; a rotation is not a reflection.',
    'Acompanhe as marcas quando a peça gira. Meia-volta são dois quartos de volta; girar não é espelhar.',
    'Sigue las marcas al girar la pieza. Media vuelta son dos cuartos de vuelta; girar no es reflejar.',
    'Suivez les marques quand la tuile tourne. Un demi-tour vaut deux quarts de tour ; tourner n’est pas réfléchir.'
  ],
  '15': [
    'A mark prints at its own position and at its rotated copy. Two hits can overlap without erasing the ink.',
    'Uma marca imprime na própria posição e na cópia girada. Duas impressões podem coincidir sem apagar a tinta.',
    'Una marca imprime en su posición y en su copia rotada. Dos impresiones pueden superponerse sin borrar la tinta.',
    'Une marque s’imprime à sa place et dans sa copie tournée. Deux marques superposées ne s’effacent pas.'
  ],
  '16': [
    'Compare corresponding positions across the fold. Measure the gap after folding, not the distance across the unfolded board.',
    'Compare as posições correspondentes ao dobrar. Meça a distância depois da dobra, não na grade aberta.',
    'Compara las posiciones correspondientes al doblar. Mide la distancia después de doblar, no con el tablero abierto.',
    'Comparez les positions correspondantes au pli. Mesurez l’écart après le pli, pas sur le plateau ouvert.'
  ],
  '17': [
    'Find the scope of each clue before counting. A zero can rule out several spots at once.',
    'Identifique o alcance de cada pista antes de contar. Um zero pode descartar várias casas de uma vez.',
    'Identifica el alcance de cada pista antes de contar. Un cero puede descartar varias casillas a la vez.',
    'Repérez la zone de chaque indice avant de compter. Un zéro peut exclure plusieurs cases à la fois.'
  ],
  '18': [
    'Compare the last two circles, not the next one. Equal means straight; different means a right-angle turn.',
    'Compare os dois últimos círculos, não o próximo. Iguais: siga reto; diferentes: vire em ângulo reto.',
    'Compara los dos últimos círculos, no el siguiente. Iguales: sigue recto; distintos: gira en ángulo recto.',
    'Comparez les deux derniers cercles, pas le suivant. Égaux : allez tout droit ; différents : tournez à angle droit.'
  ],
  '19': [
    'In a clue’s four-cell block, exclude both copies of a repeated digit. Still check each full row and column for repetition.',
    'No bloco de quatro casas da pista, exclua as duas cópias de um número repetido. Ainda confira repetições nas linhas e colunas completas.',
    'En el bloque de cuatro casillas, excluye ambas copias de un número repetido. Comprueba también las filas y columnas completas.',
    'Dans le bloc de quatre cases, excluez les deux copies d’un chiffre répété. Vérifiez aussi les lignes et colonnes entières.'
  ],
  '20': [
    'Subtract a chosen end value from a pending target to find its partner. Check whether that chord would cross another.',
    'Subtraia o valor de uma ponta do alvo pendente para encontrar a outra. Confira se a corda cruzaria outra.',
    'Resta al objetivo el valor de un extremo para hallar el otro. Comprueba si la cuerda cruzaría otra.',
    'Soustrayez la valeur d’une extrémité de la cible pour trouver l’autre. Vérifiez si la corde en croiserait une autre.'
  ],
  '21': [
    'Count changes between consecutive strokes, not the number pointing in one direction. A zero forces the whole line to match.',
    'Conte as mudanças entre traços consecutivos, não os traços numa direção. Um zero obriga a linha inteira a ser uniforme.',
    'Cuenta los cambios entre trazos consecutivos, no los trazos en una dirección. Un cero obliga a que toda la línea sea igual.',
    'Comptez les changements entre traits consécutifs, pas les traits d’un seul sens. Un zéro impose une ligne uniforme.'
  ],
  '22': [
    'Read each proposed pair as part of a rectangle. Check the space it reserves before choosing another pair.',
    'Leia cada par proposto como parte de um retângulo. Confira o espaço que ele reserva antes de escolher outro.',
    'Lee cada pareja propuesta como parte de un rectángulo. Comprueba el espacio que reserva antes de elegir otra.',
    'Lisez chaque paire proposée comme partie d’un rectangle. Vérifiez l’espace qu’il réserve avant de choisir une autre paire.'
  ],
  '23': [
    'Count centre-to-centre gaps in order. A visited dot still blocks a jump.',
    'Conte os intervalos de centro a centro, na ordem. Um ponto visitado ainda bloqueia o salto.',
    'Cuenta los intervalos de centro a centro, en orden. Un punto visitado sigue bloqueando el salto.',
    'Comptez les intervalles de centre à centre, dans l’ordre. Un point déjà visité bloque encore le saut.'
  ],
  '24': [
    'A diamond must be exactly halfway along the link, not merely somewhere on it. The link may be diagonal.',
    'O losango precisa estar no meio exato do segmento, não só sobre ele. A ligação pode ser diagonal.',
    'El rombo debe estar en el centro exacto del segmento, no solo sobre él. La conexión puede ser diagonal.',
    'Le losange doit se trouver au milieu exact du segment, pas seulement dessus. Le segment peut être diagonal.'
  ],
  '25': [
    'A zero corner excludes every diagonal that would touch it. Check each new slash against both endpoints.',
    'Um vértice com zero elimina toda diagonal que o tocaria. Confira as duas pontas de cada novo traço.',
    'Un vértice con cero descarta toda diagonal que lo tocaría. Comprueba ambos extremos de cada trazo nuevo.',
    'Un sommet à zéro exclut toute diagonale qui le toucherait. Vérifiez les deux extrémités de chaque nouveau trait.'
  ],
  '26': [
    'Follow an arrow all the way to the edge. Tracks can overlap; two flips restore a circle’s previous state.',
    'Siga a seta até a borda. Faixas podem se sobrepor; duas inversões restauram o estado anterior do círculo.',
    'Sigue la flecha hasta el borde. Los recorridos pueden superponerse; dos inversiones restauran el estado anterior del círculo.',
    'Suivez la flèche jusqu’au bord. Les pistes peuvent se superposer ; deux inversions rétablissent l’état précédent du cercle.'
  ],
  '27': [
    'Trace each ray in the direction of its arrow. Follow it to the edge: other clues do not block the ray.',
    'Siga cada raio na direção da seta. Siga até a borda: outras pistas não bloqueiam o raio.',
    'Sigue cada rayo en la dirección de la flecha. Sigue hasta el borde: las otras pistas no bloquean el rayo.',
    'Suivez chaque rayon dans le sens de sa flèche. Allez jusqu’au bord : les autres indices ne bloquent pas le rayon.'
  ],
  '28': [
    'Treat neighbouring cells as pairs in each region. Before adding a dot, check that it does not block the next region across the boundary.',
    'Considere os vizinhos como pares em cada região. Antes de marcar, confira se o ponto não bloqueia um par na região do outro lado da borda.',
    'Considera las casillas vecinas como parejas en cada región. Antes de marcar, verifica que el punto no bloquee la región del otro lado del borde.',
    'Considérez les cases voisines par paires dans chaque région. Avant de marquer, vérifiez que le point ne bloque pas la région de l’autre côté de la frontière.'
  ],
  '30': [
    'List the equally spaced triples that fit a row, then compare the columns they use.',
    'Liste os trios igualmente espaçados que cabem numa linha e compare as colunas que ocupam.',
    'Enumera los tríos equidistantes de una fila y compara sus columnas.',
    'Listez les triplets régulièrement espacés d’une ligne et comparez leurs colonnes.'
  ],
  '29': [
    'Compare the allowed ranges in overlapping clues. Establish which symbols are still forced, without treating a majority as an exact count.',
    'Compare os intervalos permitidos em pistas sobrepostas. Veja quais símbolos são obrigatórios, sem tratar maioria como contagem exata.',
    'Compara los intervalos permitidos de pistas superpuestas. Busca símbolos obligatorios, sin tratar la mayoría como cuenta exacta.',
    'Comparez les intervalles permis par des indices superposés. Repérez les symboles obligatoires sans traiter la majorité comme un compte exact.'
  ]
};

export const tutorialCopy = {
  'tutorial': ['How to play', 'Como jogar', 'Cómo jugar', 'Comment jouer'],
  'tutorial-goal': ['1. Goal', '1. Objetivo', '1. Objetivo', '1. Objectif'],
  'tutorial-actions': [
    '2. Controls',
    '2. Como fazer as jogadas',
    '2. Cómo jugar cada movimiento',
    '2. Comment jouer un coup'
  ],
  'tutorial-example': [
    '3. Read the clues',
    '3. Como ler as pistas',
    '3. Cómo leer las pistas',
    '3. Comment lire les indices'
  ],
  'tutorial-before': [
    'Starting board',
    'Tabuleiro inicial',
    'Tablero inicial',
    'Plateau de départ'
  ],
  'tutorial-after': [
    'After the first move.',
    'Depois da primeira jogada.',
    'Después de la primera jugada.',
    'Après le premier coup.'
  ],
  'tutorial-start': [
    'Study the clues on this separate practice board.',
    'Observe as pistas neste tabuleiro separado de demonstração.',
    'Observa las pistas en este tablero de práctica separado.',
    'Observez les indices sur ce plateau d’entraînement séparé.'
  ],
  'tutorial-align': [
    'Here the tutorial aligns the prints to show which cells match. In a game, use the angles below the prints.',
    'Aqui o tutorial alinha as cópias para mostrar quais casas correspondem. Na partida, use os ângulos nas legendas.',
    'Aquí el tutorial alinea las copias para mostrar qué casillas se corresponden. En la partida, usa los ángulos indicados.',
    'Ici, le tutoriel aligne les tirages pour montrer les cases correspondantes. En partie, utilisez les angles indiqués.'
  ],
  'tutorial-mark': [
    'Mark the highlighted position.',
    'Marque a posição destacada.',
    'Marca la posición resaltada.',
    'Marquez la position mise en évidence.'
  ],
  'tutorial-place': [
    'Select a cell and add the indicated symbol.',
    'Selecione a casa e coloque o símbolo indicado.',
    'Selecciona la casilla y añade el símbolo indicado.',
    'Sélectionnez la case et placez le symbole indiqué.'
  ],
  'tutorial-move': [
    'Move the route to the highlighted destination.',
    'Prolongue a rota até o destino destacado.',
    'Prolonga la ruta hasta el destino resaltado.',
    'Prolongez le trajet jusqu’à la destination mise en évidence.'
  ],
  'tutorial-link': [
    'Choose both ends to create the connection.',
    'Escolha as duas pontas para criar a ligação.',
    'Elige ambos extremos para crear la conexión.',
    'Sélectionnez les deux extrémités pour créer le lien.'
  ],
  'tutorial-turn': [
    'Turn the highlighted tile by a quarter turn.',
    'Gire a peça destacada um quarto de volta.',
    'Gira la pieza resaltada un cuarto de vuelta.',
    'Tournez la tuile mise en évidence d’un quart de tour.'
  ],
  'tutorial-pulse': [
    'Activate one switch; its three recipients update together.',
    'Ative um interruptor; os três destinos do pulso mudam juntos.',
    'Activa un interruptor; sus tres receptores cambian a la vez.',
    'Activez un interrupteur ; ses trois destinataires changent ensemble.'
  ],
  'tutorial-track': [
    'Toggle the arrow to flip its entire track.',
    'Acione a seta para inverter toda a faixa.',
    'Activa la flecha para invertir todo su recorrido.',
    'Activez la flèche pour inverser toute sa piste.'
  ],
  'tutorial-done': [
    'The practice board now satisfies every rule.',
    'O tabuleiro de prática agora satisfaz todas as regras.',
    'El tablero de práctica ya cumple todas las reglas.',
    'Le plateau d’entraînement respecte maintenant toutes les règles.'
  ]
};
