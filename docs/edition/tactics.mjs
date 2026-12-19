// Inglês, português brasileiro, espanhol e francês, na ordem do aplicativo.
// As estratégias avançadas complementam a regra: não descrevem gabaritos.
export const tactics={
'01':[
 'On a diagonal, a reflected dot may change both its row and column. Compare perpendicular distances, and check dots nearest the axis before transferring the outer ones.',
 'Num eixo diagonal, um ponto refletido pode mudar tanto de linha quanto de coluna. Compare as distâncias perpendiculares e confira primeiro os pontos mais próximos do eixo.',
 'En un eje diagonal, un punto reflejado puede cambiar de fila y columna. Compara las distancias perpendiculares y comprueba primero los puntos más cercanos al eje.',
 'Sur un axe diagonal, un point réfléchi peut changer de ligne et de colonne. Comparez les distances perpendiculaires et commencez par les points les plus proches de l’axe.'],
'02':[
 'If the two prints look nearly identical, inspect one horizontal band at a time. Count all marked positions in that band only after cancelling matches in pairs.',
 'Se as estampas forem muito parecidas, confira uma faixa horizontal por vez. Conte as marcas da faixa só depois de cancelar as coincidências aos pares.',
 'Si las impresiones son casi idénticas, revisa una franja horizontal a la vez. Cuenta las marcas de la franja solo después de cancelar por pares las coincidencias.',
 'Si les impressions se ressemblent, examinez une bande horizontale à la fois. Ne comptez les marques de la bande qu’après avoir annulé les coïncidences par paires.'],
'03':[
 'A large clue rules out every cell closer than its number. Cross these forbidden zones before looking for a dot that can satisfy two clues at once.',
 'Uma pista alta exclui todas as casas mais próximas que seu número. Cruze essas zonas proibidas antes de buscar um ponto que atenda duas pistas de uma vez.',
 'Una pista alta descarta todas las casillas más cercanas que su número. Cruza estas zonas prohibidas antes de buscar un punto que satisfaga dos pistas al mismo tiempo.',
 'Un grand indice exclut toute case plus proche que son nombre. Croisez ces zones interdites avant de chercher un point satisfaisant deux indices à la fois.'],
'04':[
 'When several neighbouring columns share a height, treat the group as one decision. Its whole run must fit a row quota, and one striped cell excludes that height for the entire run.',
 'Quando várias colunas vizinhas têm a mesma altura, trate o grupo como uma decisão. O trecho inteiro precisa caber no total de uma linha, e uma única listra exclui essa altura do grupo inteiro.',
 'Cuando varias columnas vecinas comparten altura, trátalas como una sola decisión. El tramo entero debe caber en el total de una fila, y una casilla rayada excluye esa altura para todo el grupo.',
 'Lorsque plusieurs colonnes voisines partagent une hauteur, traitez le groupe comme une décision. Le tronçon doit tenir dans le total d’une ligne ; une seule case hachurée exclut cette hauteur pour tout le groupe.'],
'05':[
 'If a beacon already has enough contacts, a detour cannot touch it again. Also count how many usable contacts an unfinished beacon still has before passing a narrow exit.',
 'Se um farol já tem contatos suficientes, um desvio não pode tocá-lo de novo. Antes de passar por uma saída estreita, confira quantos contatos disponíveis restam para um farol incompleto.',
 'Si un faro ya tiene suficientes contactos, un desvío no puede volver a tocarlo. Antes de pasar por una salida estrecha, comprueba cuántos contactos disponibles le quedan a un faro incompleto.',
 'Si une balise a déjà assez de contacts, un détour ne doit pas la toucher de nouveau. Avant de franchir un passage étroit, comptez les contacts encore disponibles autour d’une balise incomplète.'],
'06':[
 'At a junction work backwards from zero. After two routes merge, their remaining distance is identical; a candidate direction that violates either numbered route cannot work.',
 'Numa junção, raciocine de trás para a frente, a partir do zero. Depois que duas rotas se unem, a distância restante é a mesma; uma direção que contradiga qualquer uma das pistas não serve.',
 'En un cruce, razona hacia atrás desde el cero. Cuando dos rutas se unen, la distancia restante coincide; una dirección que contradiga cualquiera de las pistas no sirve.',
 'À une jonction, raisonnez à rebours depuis le zéro. Deux parcours réunis partagent la distance restante ; une direction qui contredit l’un des indices ne convient pas.'],
'07':[
 'When two clues share a choice, check what each stroke does at both ends. If a clue is full, none of its remaining neighbours may point into it.',
 'Quando duas pistas dividem uma escolha, confira o efeito do traço nas duas pontas. Se uma pista está completa, nenhuma vizinha ainda livre pode apontar para ela.',
 'Cuando dos pistas comparten una elección, comprueba el efecto del trazo en ambos extremos. Si una pista está completa, ninguna vecina libre puede apuntar hacia ella.',
 'Lorsque deux indices partagent un choix, vérifiez l’effet du trait à ses deux extrémités. Si un indice est satisfait, aucune case voisine libre ne doit pointer vers lui.'],
'08':[
 'When a lower symbol is fixed, list the pairs that produce it. Intersect this set with the pairs allowed by its neighbour before guessing either parent.',
 'Quando um símbolo de baixo está fixo, liste os pares que o produzem. Cruze essa lista com os pares permitidos pelo vizinho antes de tentar um dos símbolos de cima.',
 'Cuando un símbolo inferior está fijado, enumera los pares que lo producen. Cruza esa lista con los pares que permite su vecino antes de adivinar un símbolo superior.',
 'Lorsqu’un symbole inférieur est fixé, listez les paires qui le produisent. Croisez cette liste avec les paires permises par son voisin avant de proposer un symbole supérieur.'],
'09':[
 'A gap of N−1 uses the two extreme positions of that axis. Test which orientation can also fit the clues on the other axis; a gap alone does not give a direction.',
 'Um salto de N−1 usa as duas posições extremas do eixo. Confira qual orientação também cabe nas pistas do outro eixo; a distância sozinha não indica o sentido.',
 'Una diferencia de N−1 usa las dos posiciones extremas del eje. Comprueba qué orientación también satisface las pistas del otro eje; la distancia no señala el sentido.',
 'Un écart de N−1 utilise les deux positions extrêmes de l’axe. Vérifiez quelle orientation respecte aussi les indices de l’autre axe ; l’écart seul ne donne pas le sens.'],
'10':[
 'Use alignment before judging an almost-symmetric shape. A missing mark is still the error: select its empty position in that copy rather than an adjacent mark.',
 'Use o alinhamento antes de julgar um desenho quase simétrico. A marca que falta também é o erro: selecione sua casa vazia naquela cópia, não um ponto vizinho.',
 'Usa la alineación antes de juzgar un dibujo casi simétrico. La marca que falta también es el error: selecciona su casilla vacía en esa copia, no un punto vecino.',
 'Alignez les impressions avant de juger un dessin presque symétrique. Une marque manquante est aussi une erreur : sélectionnez sa case vide sur cette copie, pas un point voisin.'],
};
