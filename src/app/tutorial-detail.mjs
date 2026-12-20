// Exemplo de raciocínio para cada jogo, na ordem en, pt-BR, es, fr.
export const tutorialDetail={
 '01':[
  'If a printed dot is two spaces from the axis, place its partner two spaces away on the opposite side. For a vertical axis the row stays the same; for a horizontal axis the column stays the same. Leave cells without a partner unmarked.',
  'Se o ponto impresso está a duas casas do eixo, coloque seu reflexo a duas casas do outro lado. No eixo vertical, a linha não muda; no horizontal, a coluna não muda. Não marque casas sem um ponto correspondente.',
  'Si el punto impreso está a dos casillas del eje, coloca su reflejo a dos casillas del otro lado. Con eje vertical, conserva la fila; con eje horizontal, la columna. No marques casillas sin un punto correspondiente.',
  'Si un point imprimé est à deux cases de l’axe, placez son reflet à deux cases de l’autre côté. Avec un axe vertical, gardez la ligne ; avec un axe horizontal, gardez la colonne. Ne marquez pas les cases sans point correspondant.'],
 '02':[
  'For each address, a dot on the first sheet only or on the second only means mark the answer grid. Two dots or two blanks mean leave it empty. The dots do not need to be adjacent.',
  'Na mesma posição das duas cópias, marque a grade de resposta se houver ponto só na primeira ou só na segunda. Dois pontos ou duas casas vazias deixam a resposta em branco. A posição vizinha não entra nessa comparação.',
  'En la misma posición de las dos copias, marca la cuadrícula de respuesta si hay un punto solo en la primera o solo en la segunda. Dos puntos o dos casillas vacías dejan la respuesta en blanco. Las casillas vecinas no cuentan.',
  'À la même position sur les deux tirages, marquez la grille de réponse s’il y a un point sur un seul des deux. Deux points ou deux cases vides donnent une case vide. Les cases voisines n’interviennent pas.'],
 '03':[
  'A clue of 2 forbids dots in the four side-adjacent cells and requires at least one dot exactly two steps away. One step right plus one down is two steps, not one. Repeat for every clue and respect the total number of dots.',
  'Uma pista 2 proíbe pontos nas quatro vizinhas de lado e exige pelo menos um ponto a dois passos. Andar uma casa à direita e uma para baixo conta como dois passos, não um. Confira todas as pistas e o total de pontos.',
  'Una pista 2 prohíbe puntos en las cuatro vecinas laterales y exige al menos uno a dos pasos. Una casilla a la derecha y otra hacia abajo son dos pasos, no uno. Comprueba todas las pistas y el total de puntos.',
  'Un indice 2 interdit les points dans les quatre cases voisines par un côté et exige au moins un point à deux pas. Une case à droite puis une en bas font deux pas, pas un. Vérifiez tous les indices et le total de points.'],
 '04':[
  'A 1 above a gap means the next dot can be one row higher or lower. Cross out blocked cells mentally, then check the row quotas: a row labelled 0 accepts no dots, even when the height change would fit.',
  'Um 1 acima de um intervalo permite que o próximo ponto fique uma linha acima ou abaixo. Descarte as casas bloqueadas e confira os totais das linhas: uma linha com 0 não aceita pontos, mesmo se o desnível servir.',
  'Un 1 encima de un intervalo permite que el siguiente punto esté una fila arriba o abajo. Descarta las casillas bloqueadas y comprueba los totales de fila: una fila con 0 no admite puntos aunque el desnivel encaje.',
  'Un 1 au-dessus d’un intervalle autorise le point suivant une ligne plus haut ou plus bas. Écartez les cases barrées puis vérifiez les totaux : une ligne marquée 0 n’accepte aucun point, même si l’écart convient.'],
 '06':[
  'Each node other than 0 needs one arrow along a printed channel. A route like 2 → 1 → 0 uses two arrows. A cycle never gets to 0, so it is invalid even if every node has an arrow.',
  'Cada nó, exceto o 0, precisa de uma seta em um canal desenhado. Uma rota como 2 → 1 → 0 usa duas setas. Se a rota voltar a um nó já visitado, ela não chega ao 0 e é inválida.',
  'Cada nodo salvo el 0 necesita una flecha en un canal dibujado. Una ruta como 2 → 1 → 0 usa dos flechas. Si la ruta vuelve a un nodo ya visitado, no llega al 0 y no es válida.',
  'Chaque nœud sauf le 0 doit avoir une flèche sur un canal tracé. Un trajet comme 2 → 1 → 0 utilise deux flèches. Si le trajet revient à un nœud déjà visité, il n’atteint pas le 0 et n’est pas valable.'],
 '07':[
  'A gap immediately left of a clue contributes only with a horizontal bar; a gap immediately above contributes only with a vertical bar. Diagonal neighbours never count. Fill every gap, even if a bar does not touch a clue.',
  'O espaço à esquerda da pista conta só com barra horizontal; o espaço acima conta só com barra vertical. Vizinhas na diagonal nunca contam. Preencha todos os espaços, mesmo se alguma barra não encostar em uma pista.',
  'El hueco a la izquierda de una pista solo cuenta con barra horizontal; el de arriba, solo con barra vertical. Las diagonales no cuentan. Rellena todos los huecos aunque alguna barra no toque una pista.',
  'La case à gauche d’un indice ne compte qu’avec une barre horizontale ; la case au-dessus, qu’avec une barre verticale. Les diagonales ne comptent pas. Remplissez chaque case libre, même si sa barre ne touche aucun indice.'],
 '08':[
  'Two different shapes above a space leave just one possibility: the third shape. If the two shapes match, follow the cycle: ● → △ → ■ → ●. Keep the printed shapes and test the rule at every position below the top row.',
  'Duas peças diferentes acima de uma casa deixam uma única possibilidade: a terceira peça. Se forem iguais, siga o ciclo: ● → △ → ■ → ●. Não altere as peças impressas e confira cada posição abaixo da fileira de cima.',
  'Dos piezas distintas encima de una casilla dejan una única posibilidad: la tercera pieza. Si coinciden, sigue el ciclo: ● → △ → ■ → ●. Conserva las piezas impresas y comprueba cada posición bajo la fila superior.',
  'Deux pièces différentes au-dessus d’une case imposent la troisième pièce. Si elles sont identiques, suivez le cycle : ● → △ → ■ → ●. Gardez les pièces imprimées et vérifiez chaque case sous la rangée du haut.'],
 '10':[
  'Read each angle as a rotation of the original, not a reflection. Compare the same location after mentally undoing that rotation. If the other prints agree and one does not, mark the disagreement, whether it is a dot or an empty spot. Find one error in every print.',
  'Leia cada ângulo como uma rotação do original, não como um espelho. Compare a mesma casa depois de desfazer essa rotação mentalmente. Se as outras cópias concordarem e uma destoar, marque a diferença, seja ponto extra ou casa vazia. Encontre um erro por cópia.',
  'Lee cada ángulo como una rotación del original, no como un reflejo. Compara la misma casilla tras deshacer mentalmente la rotación. Si las otras copias coinciden y una difiere, marca el punto sobrante o la casilla vacía. Encuentra un error por copia.',
  'Lisez chaque angle comme une rotation de l’original, pas comme un reflet. Comparez la même case après avoir annulé mentalement la rotation. Si les autres tirages concordent sauf un, marquez le point en trop ou la case vide. Trouvez une erreur par tirage.'],
 '11':[
  'If the first step goes up one cell, the second must land two cells to the left or right, where the board allows it. The diamond counts only if you land on it. Plan the turns so you can still reach the remaining diamond and finish.',
  'Se o primeiro passo sobe uma casa, o segundo precisa terminar duas casas à esquerda ou à direita, se houver espaço. O losango só conta se você parar nele. Planeje as curvas para ainda alcançar o outro losango e a chegada.',
  'Si el primer paso sube una casilla, el segundo debe terminar dos casillas a la izquierda o a la derecha, si hay sitio. Un rombo solo cuenta si aterrizas en él. Planea los giros para llegar al otro rombo y a la meta.',
  'Si le premier pas monte d’une case, le second doit arriver deux cases à gauche ou à droite, si le plateau le permet. Un losange ne compte que si vous vous y arrêtez. Prévoyez les virages pour atteindre l’autre losange et l’arrivée.'],
 '12':[
  'When you activate a position, add one pulse to each of its three destinations; overlapping pulses add up. A target 0 rules out all senders that reach it. Once four emitters are on, every printed target must match its received total.',
  'Ao ativar uma posição, some um pulso a cada um dos três destinos. Pulsos que chegam juntos se somam. Um alvo 0 elimina todo emissor que o alcança. Com quatro emissores ativos, cada alvo precisa receber exatamente o total impresso.',
  'Al activar una posición, suma un pulso en cada uno de los tres destinos. Los pulsos coincidentes se suman. Un objetivo 0 descarta los emisores que lo alcanzan. Con cuatro emisores activos, cada objetivo debe recibir el total impreso.',
  'En activant une position, ajoutez une impulsion à chacune des trois destinations. Les impulsions se cumulent. Une cible 0 exclut les émetteurs qui l’atteignent. Avec quatre émetteurs actifs, chaque cible doit recevoir le total imprimé.'],
 '13':[
  'A pair counts for a clue only when both dots are inside its four-cell block. For example, a link crossing the block boundary does not count. Each dot belongs to exactly one pair; diagonal pairs are not permitted.',
  'Uma dupla só conta para a pista quando os dois pontos ficam no bloco de quatro casas. Se a ligação cruza a borda do bloco, não conta. Cada ponto pertence a uma única dupla; não é permitido unir na diagonal.',
  'Una pareja solo cuenta para la pista si sus dos puntos están en el bloque de cuatro casillas. Un enlace que cruza el borde no cuenta. Cada punto pertenece a una sola pareja y no se puede unir en diagonal.',
  'Une paire ne compte que si ses deux points sont dans le bloc de quatre cases. Un lien qui franchit le bord du bloc ne compte pas. Chaque point appartient à une seule paire et les liaisons en diagonale sont interdites.'],
 '17':[
  'If the row dot is three steps from a clue and the column dot is two steps away, the clue reads 2 + 1 = 3. Neither endpoint counts. Place exactly one dot in every row and every column, never on a clue.',
  'Se o ponto da linha está a três passos da pista e o da coluna a dois, a pista vale 2 + 1 = 3. Nenhuma das pontas entra na conta. Coloque exatamente um ponto em cada linha e coluna, nunca sobre uma pista.',
  'Si el punto de la fila está a tres pasos de la pista y el de la columna a dos, la pista vale 2 + 1 = 3. Los extremos no cuentan. Pon un solo punto en cada fila y columna, nunca sobre una pista.',
  'Si le point de la ligne est à trois pas de l’indice et celui de la colonne à deux pas, l’indice vaut 2 + 1 = 3. Les extrémités ne comptent pas. Placez exactement un point par ligne et par colonne, jamais sur un indice.'],
 '20':[
  'For a target of 9, a position showing 4 needs a partner showing 5. Use each position exactly once and make one pair for every listed target, including repeats. Two otherwise valid sums cannot be used if their lines cross.',
  'Para formar uma soma 9 com uma ponta 4, a outra precisa ser 5. Use cada posição uma única vez e forme uma dupla por soma pedida, inclusive se um total aparecer mais de uma vez. Duas somas corretas não servem se as linhas se cruzarem.',
  'Para una suma de 9, una posición con 4 necesita otra con 5. Usa cada posición una sola vez y forma una pareja por objetivo, incluso si se repite. Dos sumas correctas no sirven si sus líneas se cruzan.',
  'Pour obtenir 9 avec une extrémité de valeur 4, l’autre doit valoir 5. Utilisez chaque position une seule fois et formez une paire par cible, même répétée. Deux sommes correctes ne conviennent pas si leurs lignes se croisent.'],
 '21':[
  'Vertical, vertical, horizontal has one change, not two. Check each adjacent pair in order; compare complete rows and complete columns separately. Fixed strokes are included, and every cell needs a stroke.',
  'Vertical, vertical, horizontal tem uma mudança, não duas. Compare cada par vizinho na ordem e confira todas as linhas e colunas separadamente. Os traços fixos também contam, e toda casa precisa de um traço.',
  'Vertical, vertical, horizontal tiene un cambio, no dos. Compara cada pareja contigua en orden y comprueba las filas y columnas por separado. Los trazos fijos cuentan y cada casilla necesita un trazo.',
  'Vertical, vertical, horizontal donne un changement, pas deux. Comparez chaque paire voisine dans l’ordre et vérifiez séparément chaque ligne et colonne. Les traits fixes comptent et toutes les cases doivent être remplies.'],
 '22':[
  'The two marks define the full rectangle, including every cell between them. Reject it if it encloses a third mark or overlaps another rectangle. At the end, every cell belongs to exactly one rectangle, even in parts of the board with no marks.',
  'As duas marcas definem o retângulo inteiro, incluindo as casas entre elas. Descarte se ele contiver uma terceira marca ou sobrepuser outro retângulo. No fim, toda casa tem que pertencer a exatamente um retângulo, mesmo longe de uma marca.',
  'Las dos marcas definen el rectángulo completo, incluidas las casillas intermedias. Descártalo si contiene una tercera marca o se superpone a otro. Al final, cada casilla pertenece a un solo rectángulo, incluso lejos de las marcas.',
  'Les deux marques définissent tout le rectangle, cases intermédiaires comprises. Écartez-le s’il contient une troisième marque ou chevauche un autre rectangle. À la fin, chaque case appartient à un seul rectangle, même loin des marques.'],
 '23':[
  'If the next distance is 2, the destination must be two grid steps away in the same row or column, with no dot in the middle. Take the distances in the printed order and visit all dots from the hollow start.',
  'Se a próxima distância é 2, o destino precisa estar a dois passos na mesma linha ou coluna, sem ponto no meio. Siga as distâncias na ordem impressa e visite todos os pontos a partir do círculo vazio.',
  'Si la siguiente distancia es 2, el destino debe quedar a dos pasos en la misma fila o columna, sin puntos en medio. Sigue las distancias en el orden impreso y visita todos los puntos desde el círculo vacío.',
  'Si la prochaine distance vaut 2, la destination doit être à deux pas sur la même ligne ou colonne, sans point intermédiaire. Suivez l’ordre des distances imprimées et visitez tous les points depuis le cercle vide.'],
 '24':[
  'From a diamond, trace the same displacement in opposite directions. If one end lies two cells right and one up, the other must lie two left and one down. Use one filled and one hollow end, and do not reuse a diamond.',
  'A partir do losango, conte o mesmo deslocamento em sentidos opostos. Se uma ponta está duas casas à direita e uma acima, a outra fica duas à esquerda e uma abaixo. Use uma ponta cheia e outra vazia, sem reutilizar losangos.',
  'Desde un rombo, mide el mismo desplazamiento en sentidos opuestos. Si un extremo está dos casillas a la derecha y una arriba, el otro va dos a la izquierda y una abajo. Usa un extremo relleno y otro vacío, sin reutilizar rombos.',
  'Depuis le losange, mesurez le même déplacement dans les deux sens. Si une extrémité est à deux cases à droite et une en haut, l’autre est à deux à gauche et une en bas. Reliez un point plein à un cercle vide, sans réutiliser de losange.'],
 '25':[
  'A corner clue of 1 needs exactly one diagonal end. Once a slash reaches that corner, the other diagonals around it must point away. Use the two diagonal directions to fill every cell while satisfying the numbered corners.',
  'Um vértice com 1 precisa de exatamente uma ponta de diagonal. Assim que um traço chegar nele, os demais traços ao redor têm que apontar para longe dele. Use as duas diagonais possíveis para preencher cada casa e atender todos os vértices numerados.',
  'Una esquina con 1 necesita exactamente un extremo de diagonal. Cuando llegue el primer trazo, los demás deben apuntar lejos de esa esquina. Usa las dos diagonales posibles para rellenar cada casilla y respetar las esquinas numeradas.',
  'Un sommet portant 1 attend exactement une extrémité de diagonale. Dès qu’un trait y arrive, les autres doivent l’éviter. Utilisez les deux sens de diagonale pour remplir toutes les cases et respecter tous les sommets numérotés.'],
 '26':[
  'An empty circle needs an odd number of flips to become filled; one that starts filled needs an even number, including zero. Inspect where horizontal and vertical tracks overlap before turning either on.',
  'Um círculo que começa vazio precisa de um número ímpar de inversões; um que começa cheio precisa de um número par, inclusive zero. Veja onde as faixas horizontais e verticais se cruzam antes de acionar qualquer uma.',
  'Un círculo que empieza vacío necesita un número impar de inversiones; uno que empieza lleno, un número par, incluso cero. Mira dónde se cruzan los recorridos horizontales y verticales antes de activar alguno.',
  'Un cercle initialement vide demande un nombre impair d’inversions ; un cercle déjà plein demande un nombre pair, zéro compris. Repérez les intersections des pistes horizontales et verticales avant de les activer.'],
 '27':[
  'An arrow with 2 pointing right needs two dots on its ray to the right before the board edge. Neither a dot on the left nor a diagonal dot counts. A dot can satisfy more than one arrow; verify every arrow and the overall dot total.',
  'Uma seta com 2 apontando à direita exige dois pontos no seu raio à direita até a borda. Um ponto à esquerda ou na diagonal não conta. Um mesmo ponto pode servir a várias setas; confira todas elas e o total de pontos do tabuleiro.',
  'Una flecha con 2 hacia la derecha necesita dos puntos en su rayo derecho hasta el borde. Un punto a la izquierda o en diagonal no cuenta. Un punto puede servir a varias flechas; revisa todas y el total del tablero.',
  'Une flèche portant 2 vers la droite demande deux points le long de son rayon jusqu’au bord. Un point à gauche ou en diagonale ne compte pas. Un même point peut satisfaire plusieurs flèches ; vérifiez-les toutes et le total du plateau.'],
 '28':[
  'Join dots horizontally or vertically inside the same outlined region. Two dots touching across the border would break the rule if they share a side, even if both regions already have their pairs. A corner touch is allowed.',
  'Junte pontos na horizontal ou na vertical dentro da mesma região contornada. Dois pontos de regiões diferentes não podem dividir uma lateral, mesmo se as duas duplas já estiverem prontas. Encostar só pela quina é permitido.',
  'Une puntos horizontal o verticalmente dentro de la misma región delimitada. Dos puntos de regiones diferentes no pueden compartir un lado, aunque ambas parejas estén completas. Tocarse por una esquina sí se permite.',
  'Associez les points horizontalement ou verticalement dans la même région délimitée. Deux points de régions différentes ne peuvent partager un côté, même si les deux paires sont terminées. Un contact par un coin est permis.'],
 '29':[
  'Around a triangular clue, place three triangles and one dot. Around an equals sign, place two of each. A shared cell must satisfy every clue touching it; when three corners of a clue are known, use its count to deduce the fourth.',
  'Ao redor de uma pista triangular, coloque três triângulos e um ponto. Ao redor de um sinal de igualdade, coloque dois de cada. Uma casa compartilhada precisa respeitar todas as pistas que a tocam; com três cantos preenchidos, use a contagem para deduzir o quarto.',
  'Alrededor de una pista triangular, pon tres triángulos y un punto. Alrededor del signo igual, pon dos de cada. Una casilla compartida debe respetar todas las pistas que la tocan; con tres esquinas conocidas, deduce la cuarta.',
  'Autour d’un indice triangulaire, placez trois triangles et un point. Autour du signe égal, placez deux de chaque. Une case partagée doit respecter tous les indices qui la touchent ; trois coins connus permettent de déduire le quatrième.'],
 '30':[
  'Beats in columns 1, 3 and 5 have equal gaps; beats in 1, 2 and 4 do not. A column target of 2 needs exactly two beats in that column across all rows. Crosses are not beats, but every non-beat cell must carry a cross to finish.',
  'Batidas nas colunas 1, 3 e 5 têm intervalos iguais; em 1, 2 e 4, não têm. Um total 2 no topo da coluna exige exatamente duas batidas nela, somando todas as linhas. O × não é batida, mas toda casa sem batida precisa dele para concluir.',
  'Los pulsos en las columnas 1, 3 y 5 tienen intervalos iguales; en 1, 2 y 4 no. Un 2 encima de una columna exige exactamente dos pulsos en esa columna entre todas las filas. Una × no es un pulso, pero cada casilla sin pulso necesita una para terminar.',
  'Les points dans les colonnes 1, 3 et 5 ont des écarts égaux, contrairement à 1, 2 et 4. Un 2 en haut d’une colonne impose exactement deux points sur toutes ses lignes. Une croix n’est pas un point, mais chaque case sans point doit porter une croix pour terminer.'],
};
