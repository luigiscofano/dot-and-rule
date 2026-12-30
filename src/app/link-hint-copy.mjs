export const linkHintCopy = {
  'seams-inconsistent': [
    'Review the last pair. It must join free cells that share a side.',
    'Reveja o último par. Ele precisa ligar casas livres que compartilhem um lado.',
    'Revisa la última pareja. Debe unir casillas libres que compartan un lado.',
    'Revoyez la dernière paire. Elle doit relier des cases libres qui partagent un côté.'
  ],
  'seams-quota-conflict': [
    'Recount the pairs wholly inside each clue block. Does a block already have too many, or no room for enough?',
    'Reconte os pares inteiros dentro de cada bloco numerado. Algum já tem pares demais ou não tem espaço para o total?',
    'Vuelve a contar las parejas enteras dentro de cada bloque numerado. ¿Alguno ya tiene demasiadas o no tiene sitio para el total?',
    'Recomptez les paires entièrement dans chaque bloc numéroté. Un bloc en a-t-il trop, ou manque-t-il de place pour atteindre son total ?'
  ],
  'seams-isolated': [
    'Check for a free cell that cannot share a side with a partner without breaking a clue.',
    'Procure uma casa livre que não consegue formar um par pelo lado sem contrariar uma pista.',
    'Busca una casilla libre que no pueda formar pareja por un lado sin incumplir una pista.',
    'Cherchez une case libre qui ne peut former de paire par un côté sans contredire un indice.'
  ],
  'seams-quota-tight': [
    'A clue has just enough room for its remaining internal pairs. Compare what happens if a free cell is paired outside it.',
    'Uma pista tem espaço justo para os pares internos que ainda faltam. Compare o que acontece se uma casa livre fizer par com outra de fora.',
    'Una pista tiene justo el espacio para las parejas internas que faltan. Compara qué pasa si una casilla libre se empareja con otra de fuera.',
    'Un indice a tout juste assez de place pour ses paires internes restantes. Comparez ce qui se passe si une case libre est appariée à l’extérieur.'
  ],
  'seams-quota-met': [
    'A clue has its full count. Any other pair touching that block must not lie wholly inside it.',
    'Uma pista já atingiu o total. Nenhum outro par que toque esse bloco pode ficar inteiro dentro dele.',
    'Una pista ya alcanzó su total. Ninguna otra pareja que toque ese bloque puede quedar entera dentro de él.',
    'Un indice a atteint son total. Aucune autre paire touchant ce bloc ne peut y être entièrement contenue.'
  ],
  'seams-only-edge': [
    'After excluding places already used or ruled out by clues, can you find a free cell with only one possible partner?',
    'Depois de excluir as casas ocupadas ou descartadas pelas pistas, você encontra uma casa livre com um único parceiro possível?',
    'Tras excluir las casillas ocupadas o descartadas por las pistas, ¿ves una casilla libre con una única pareja posible?',
    'Après avoir écarté les cases occupées ou exclues par les indices, voyez-vous une case libre avec un seul partenaire possible ?'
  ],
  'perforate-inconsistent': [
    'Review the rectangles already drawn for overlapping cells or extra marks inside.',
    'Reveja os retângulos desenhados: há casas sobrepostas ou marcas a mais dentro de algum?',
    'Revisa los rectángulos dibujados: ¿hay casillas superpuestas o marcas de más dentro de alguno?',
    'Revoyez les rectangles tracés : des cases se chevauchent-elles, ou un rectangle contient-il trop de marques ?'
  ],
  'perforate-uncovered': [
    'One remaining cell has no legal rectangle. Check which earlier rectangle blocks the coverage.',
    'Uma das casas restantes não cabe em nenhum retângulo válido. Confira se um retângulo anterior bloqueou a cobertura.',
    'Ningún rectángulo válido puede cubrir una de las casillas restantes. Comprueba si un rectángulo anterior bloqueó la cobertura.',
    'Aucun rectangle valide ne couvre l’une des cases restantes. Vérifiez si un rectangle précédent bloque la couverture.'
  ],
  'perforate-single-cover': [
    'Look for an uncovered cell that fits in just one rectangle after excluding overlaps and extra marks.',
    'Procure uma casa descoberta que só caiba em um retângulo depois de excluir sobreposições e marcas a mais.',
    'Busca una casilla sin cubrir que solo encaje en un rectángulo tras excluir los solapamientos y las marcas de más.',
    'Cherchez une case non couverte qui ne rentre que dans un rectangle après avoir écarté les chevauchements et les marques en trop.'
  ],
  'perforate-compare': [
    'A rectangle can fit by itself and still block all coverage of another cell. Compare the space left over.',
    'Um retângulo pode caber sozinho e ainda impedir que outra casa seja coberta. Compare o espaço que sobra.',
    'Un rectángulo puede encajar por sí solo y aun así impedir que se cubra otra casilla. Compara el espacio que queda.',
    'Un rectangle peut convenir seul tout en empêchant de couvrir une autre case. Comparez l’espace restant.'
  ],
  'stride-local-blocked': [
    'The current distance fits, but no choice keeps the next distances possible. Review the latest turn and the dots in the way.',
    'A distância atual cabe, mas nenhuma escolha permite as próximas. Reveja a última curva e os pontos no caminho.',
    'La distancia actual encaja, pero ninguna elección permite las siguientes. Revisa el último giro y los puntos que se interponen.',
    'La distance actuelle convient, mais aucun choix ne permet les suivantes. Revoyez le dernier virage et les points sur le trajet.'
  ],
  'stride-local-choice': [
    'More than one dot fits now, but not every choice allows the next distances. Compare before taking a step.',
    'Mais de um ponto serve agora, mas nem toda escolha permite as próximas distâncias. Compare antes de avançar.',
    'Ahora encajan varios puntos, pero no todas las opciones permiten las siguientes distancias. Compara antes de avanzar.',
    'Plusieurs points conviennent maintenant, mais certains choix bloquent les prochaines distances. Comparez avant d’avancer.'
  ],
  'stride-complete': [
    'All distances have been used. Check that each dot was visited once.',
    'Todas as distâncias foram usadas. Confira se cada ponto foi visitado uma vez.',
    'Ya se usaron todas las distancias. Comprueba que se haya visitado cada punto una sola vez.',
    'Toutes les distances ont été utilisées. Vérifiez que chaque point a été visité une seule fois.'
  ],
  'halfway-no-domain': [
    'An unused circle or diamond no longer has any link available. Check whether a previous pair took its last option.',
    'Um círculo ou losango livre ficou sem ligação possível. Confira se um par anterior usou a última opção.',
    'Un círculo o rombo libre se quedó sin enlace posible. Comprueba si una pareja anterior usó su última opción.',
    'Un cercle ou un losange libre n’a plus de lien possible. Vérifiez si une paire précédente a pris sa dernière option.'
  ],
  'halfway-single-midpoint': [
    'Work from the diamonds as well as the circles. One unused diamond has only one possible pair left.',
    'Comece pelos losangos também, não só pelos círculos. Um losango livre só tem um par possível.',
    'Empieza también por los rombos, no solo por los círculos. A un rombo libre solo le queda una pareja posible.',
    'Partez aussi des losanges, pas seulement des cercles. Un losange libre n’a plus qu’une paire possible.'
  ]
};
