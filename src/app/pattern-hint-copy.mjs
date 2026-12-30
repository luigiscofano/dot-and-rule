// Mensagens na ordem EN, PT-BR, ES e FR. Falam sobre a regra, não a próxima jogada.
export const patternHintCopy = {
  'mirror-same-side-conflict': [
    'A mark repeats a printed dot rather than reflecting it. Check which side of the axis each member of a pair belongs on.',
    'Uma marca repete um ponto impresso em vez de refletir. Confira de que lado do eixo fica cada ponto da dupla.',
    'Una marca repite un punto impreso en lugar de reflejarlo. Comprueba en qué lado del eje va cada punto de la pareja.',
    'Une marque répète un point imprimé au lieu de le refléter. Vérifiez de quel côté de l’axe se place chaque point de la paire.'
  ],
  'mirror-both-sides': [
    'Some unpaired printed dots are on each side of the axis. Treat each as a separate reflection, not the whole group as one shape.',
    'Há pontos impressos sem par nos dois lados do eixo. Reflita cada um separadamente, sem tratar o grupo como um bloco só.',
    'Hay puntos impresos sin pareja a ambos lados del eje. Refleja cada uno por separado, en lugar de tratar el grupo como un solo bloque.',
    'Des points imprimés sans paire se trouvent des deux côtés de l’axe. Réfléchissez chacun séparément plutôt que de traiter le groupe comme un seul bloc.'
  ],
  'mirror-distance': [
    'Compare the unpaired dots by distance from the axis. It is easier to check the ones close to the axis before working out the farther reflections.',
    'Compare a distância dos pontos sem par até o eixo. Comece pelos mais próximos do eixo antes de conferir os reflexos mais afastados.',
    'Compara la distancia al eje de los puntos sin pareja. Empieza por los más cercanos antes de comprobar los reflejos más alejados.',
    'Comparez la distance à l’axe des points sans paire. Commencez par les plus proches avant de vérifier les reflets plus éloignés.'
  ],
  'mirror-unpaired': [
    'Match the existing marks to their printed partners first. Then compare the perpendicular distances of the printed dots left over.',
    'Encontre primeiro os pares das marcas que já fez. Depois compare a distância perpendicular dos pontos impressos que ficaram sem par.',
    'Empareja primero las marcas que ya pusiste con sus puntos impresos. Luego compara la distancia perpendicular de los puntos aún sin pareja.',
    'Associez d’abord les marques déjà posées à leur point imprimé. Comparez ensuite la distance perpendiculaire des points restés sans paire.'
  ],
  'blackout-cancelled-conflict': [
    'A mark has ink in both prints. Two dots at the same position cancel instead of leaving ink.',
    'Uma marca tem tinta nas duas impressões. Dois pontos na mesma posição se anulam em vez de deixar tinta.',
    'Una marca tiene tinta en ambas impresiones. Dos puntos en la misma posición se cancelan en vez de dejar tinta.',
    'Une marque a de l’encre dans les deux impressions. Deux points au même endroit s’annulent au lieu de laisser une trace.'
  ],
  'blackout-unprinted-conflict': [
    'A mark has no ink in either print. A position needs ink in exactly one print to be marked.',
    'Uma marca não tem tinta em nenhuma das impressões. Para marcar uma posição, precisa haver tinta em apenas uma delas.',
    'Una marca no tiene tinta en ninguna impresión. Para marcar una posición, debe haber tinta en una sola de ellas.',
    'Une marque n’a d’encre dans aucune impression. Pour marquer une position, il faut de l’encre dans une seule des deux.'
  ],
  'blackout-partial-line': [
    'One row already has some, but not all, of its differences marked. Compare that row across both prints before moving on.',
    'Uma linha já tem algumas diferenças marcadas, mas ainda não todas. Compare a linha nas duas impressões antes de seguir.',
    'Una fila ya tiene algunas diferencias marcadas, pero no todas. Compara esa fila en ambas impresiones antes de seguir.',
    'Une ligne présente déjà quelques différences marquées, mais pas toutes. Comparez cette ligne dans les deux impressions avant de poursuivre.'
  ],
  'blackout-two-ways': [
    'A row can contain both kinds of difference. Compare ink found only in the first print and ink found only in the second.',
    'Uma linha pode ter os dois tipos de diferença. Compare o que só aparece na primeira impressão e o que só aparece na segunda.',
    'Una fila puede tener ambos tipos de diferencia. Compara lo que solo sale en la primera impresión con lo que solo sale en la segunda.',
    'Une ligne peut réunir les deux types de différence. Comparez l’encre qui n’apparaît que dans la première impression et celle qui n’apparaît que dans la seconde.'
  ],
  'pattern-19-line-conflict': [
    'A row or column cannot use each digit once. Check its repeated digits or the places left for missing ones.',
    'Uma linha ou coluna não consegue usar cada número uma vez. Confira os números repetidos e o espaço para os que faltam.',
    'Una fila o columna no puede usar cada número una vez. Revisa los números repetidos y el espacio para los que faltan.',
    'Une ligne ou colonne ne peut pas utiliser chaque chiffre une fois. Vérifiez les chiffres répétés et la place des chiffres manquants.'
  ],
  'pattern-19-block-conflict': [
    'A block cannot reach its printed sum with the digits already present. Count only digits that would remain unpaired.',
    'Um bloco não consegue atingir a soma impressa com os números presentes. Conte apenas os números que ficariam sem par.',
    'Un bloque no puede alcanzar la suma impresa con los números que ya contiene. Cuenta solo los números que quedarían sin pareja.',
    'Un bloc ne peut pas atteindre la somme imprimée avec les chiffres présents. Comptez seulement ceux qui resteraient sans paire.'
  ],
  'pattern-19-compare-totals': [
    'A block sum rules out some candidate digits. Compare which numbers would appear only once in each possible arrangement.',
    'A soma de um bloco exclui alguns números candidatos. Compare quais números apareceriam uma única vez em cada arranjo possível.',
    'La suma de un bloque descarta algunos números candidatos. Compara cuáles aparecerían una sola vez en cada combinación posible.',
    'La somme d’un bloc exclut certains chiffres possibles. Comparez ceux qui n’apparaîtraient qu’une fois dans chaque disposition.'
  ],
  'pattern-19-only-gap': [
    'A row or column has just one blank. Check its missing digit against the crossing line.',
    'Há uma linha ou coluna com uma única lacuna. Confira o número que falta com a faixa que cruza a casa vazia.',
    'Hay una fila o columna con una sola casilla vacía. Comprueba el número que falta en la línea que la cruza.',
    'Une ligne ou une colonne n’a plus qu’une case libre. Vérifiez le chiffre manquant avec la ligne perpendiculaire.'
  ],
  'pattern-21-no-changes-left': [
    'One line already has all its changes. Check which neighbouring strokes must now match.',
    'Uma faixa já tem todas as trocas pedidas. Confira quais traços vizinhos precisam ser iguais agora.',
    'Una línea ya tiene todos los cambios pedidos. Comprueba qué trazos vecinos deben coincidir ahora.',
    'Une ligne a déjà tous les changements demandés. Vérifiez quels traits voisins doivent maintenant se ressembler.'
  ],
  'pattern-21-all-change': [
    'A line needs a change at every undecided gap. Follow the remaining neighbours one pair at a time.',
    'Uma faixa precisa de uma troca em cada intervalo ainda indefinido. Siga os vizinhos restantes um par de cada vez.',
    'Una línea necesita un cambio en cada intervalo por decidir. Revisa los vecinos restantes un par a la vez.',
    'Une ligne a besoin d’un changement à chaque intervalle encore indécis. Suivez les voisins restants paire par paire.'
  ],
  'pattern-21-narrow-line': [
    'The known strokes and change count rule out some orientations. Compare the arrangements that still fit one line.',
    'Os traços conhecidos e o número de trocas excluem algumas orientações. Compare os arranjos que ainda cabem em uma faixa.',
    'Los trazos conocidos y el número de cambios descartan algunas orientaciones. Compara las combinaciones que aún caben en una línea.',
    'Les traits connus et le nombre de changements écartent certaines orientations. Comparez les dispositions encore possibles sur une ligne.'
  ],
  'pattern-26-cancel-shared': [
    'A full circle and a hollow one share most of their tracks. Set those shared flips aside and compare the tracks that affect just one of them.',
    'Um círculo cheio e um vazio compartilham quase todas as faixas. Desconte as inversões em comum e compare as faixas que atingem só um deles.',
    'Un círculo lleno y uno vacío comparten casi todas las trayectorias. Descuenta las inversiones compartidas y compara las que afectan a uno solo.',
    'Un cercle plein et un cercle vide partagent presque toutes leurs trajectoires. Écartez les inversions communes et comparez celles qui ne touchent que l’un des deux.'
  ],
  'pattern-26-review': [
    'Check whether any hollow circle still needs a flip. Tracks that meet twice leave no net change.',
    'Confira se ainda há um círculo vazio que precisa de inversão. Duas faixas que atingem o mesmo círculo não mudam seu estado final.',
    'Comprueba si algún círculo vacío aún necesita una inversión. Dos trayectorias que cruzan el mismo círculo no cambian su estado final.',
    'Vérifiez si un cercle vide a encore besoin d’une inversion. Deux trajectoires qui passent par le même cercle ne changent pas son état final.'
  ]
};
