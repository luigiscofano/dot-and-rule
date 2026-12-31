// EN, PT-BR, ES e FR: uma dedução local verificável, ou o foco da prova global.
export const hintEvidenceCopy = {
  'slant-zero': [
    'The highlighted 0 cannot receive any diagonal.',
    'O vértice 0 não pode receber nenhuma barra.',
    'El vértice 0 no puede recibir ninguna diagonal.',
    'Le sommet 0 ne peut recevoir aucun trait.'
  ],
  'slant-full': [
    'Vertex {n} needs a diagonal from every adjacent cell.',
    'O vértice {n} exige uma barra de cada casa vizinha.',
    'El vértice {n} exige una diagonal de cada casilla vecina.',
    'Le sommet {n} exige un trait de chaque case voisine.'
  ],
  'slant-saturated': [
    'Vertex {n} already has {placed} ends; this diagonal must point away.',
    'O vértice {n} já tem {placed} pontas; esta barra fica de fora.',
    'El vértice {n} ya tiene {placed} extremos; esta diagonal no debe tocarlo.',
    'Le sommet {n} a déjà {placed} extrémités ; ce trait ne doit pas le toucher.'
  ],
  'slant-last': [
    'Vertex {n} needs one more end and only this cell remains.',
    'Falta uma ponta no vértice {n}; só resta esta casa.',
    'Falta un extremo en el vértice {n}; solo queda esta casilla.',
    'Il manque une extrémité au sommet {n} ; seule cette case reste libre.'
  ],
  'slant-fill': [
    'Vertex {n} still needs {missing} ends, one from each free cell.',
    'Faltam {missing} pontas no vértice {n}, uma por casa livre.',
    'Faltan {missing} extremos en el vértice {n}, uno por casilla libre.',
    'Il manque {missing} extrémités au sommet {n}, une par case libre.'
  ],
  'underpass-full': [
    'The clue at {at} already has {n} ends.',
    'A pista em {at} já tem {n} pontas.',
    'La pista en {at} ya tiene {n} extremos.',
    'L’indice en {at} a déjà {n} extrémités.'
  ],
  'underpass-all': [
    'The clue at {at} needs every remaining end to reach {n}.',
    'A pista em {at} precisa de todas as pontas restantes para chegar a {n}.',
    'La pista en {at} necesita todos los extremos restantes para llegar a {n}.',
    'L’indice en {at} a besoin de toutes les extrémités restantes pour atteindre {n}.'
  ],
  'backbeat-column': [
    'Column {col} already has all {n} beats.',
    'A coluna {col} já tem o total de batidas ({n}).',
    'La columna {col} ya tiene sus {n} pulsos.',
    'La colonne {col} a déjà ses {n} points.'
  ],
  'backbeat-row': [
    'All equally spaced triples in row {row} agree here.',
    'Todas as trincas equidistantes possíveis da linha {row} concordam aqui.',
    'Todos los tríos equidistantes posibles de la fila {row} coinciden aquí.',
    'Tous les trios équidistants possibles de la ligne {row} concordent ici.'
  ],
  'flow-only': [
    'This cell has only one exit toward zero.',
    'Esta casa tem uma única saída para o zero.',
    'Esta casilla tiene una única salida hacia cero.',
    'Cette case n’a qu’une sortie vers le zéro.'
  ],
  'flow-one': [
    'The one-step clue requires a direct arrow to zero.',
    'A pista de um passo exige uma seta direta para o zero.',
    'La pista de un paso exige una flecha directa al cero.',
    'L’indice d’un pas impose une flèche directe vers le zéro.'
  ],
  'tandem-local': [
    'Every possible pair in this region uses this cell.',
    'Toda dupla possível desta região usa esta casa.',
    'Toda pareja posible de esta región usa esta casilla.',
    'Toute paire possible de cette zone utilise cette case.'
  ],
  'rigid-local': [
    'Only this cell can hold a dot in column {col}.',
    'Só esta casa comporta o ponto da coluna {col}.',
    'Solo esta casilla puede contener el punto de la columna {col}.',
    'Seule cette case peut contenir le point de la colonne {col}.'
  ],
  'path-only': [
    'It is the only allowed next step from {at}.',
    'É o único próximo passo permitido a partir de {at}.',
    'Es el único siguiente paso permitido desde {at}.',
    'C’est le seul prochain pas permis depuis {at}.'
  ],
  'wave-row': [
    'Row {row} has no changes, so all its bars match.',
    'A linha {row} não muda de orientação, então seus traços são iguais.',
    'La fila {row} no cambia de orientación, así que sus trazos son iguales.',
    'La ligne {row} ne change pas d’orientation : ses traits sont identiques.'
  ],
  'wave-column': [
    'Column {col} has no changes, so all its bars match.',
    'A coluna {col} não muda de orientação, então seus traços são iguais.',
    'La columna {col} no cambia de orientación, así que sus trazos son iguales.',
    'La colonne {col} ne change pas d’orientation : ses traits sont identiques.'
  ],
  // Em casos sem regra local suficiente, a prova considera também as demais
  // restrições e só afirma unicidade se o solucionador a demonstrou.
  'only-start': [
    'It is needed to satisfy {focus} and the other clues.',
    'É necessária para respeitar {focus} e as demais pistas.',
    'Este paso es necesario para respetar {focus} y las demás pistas.',
    'Ce coup est nécessaire pour respecter {focus} et les autres indices.'
  ],
  'only-current': [
    'With your marks, this move is required by {focus} and the other clues.',
    'Com suas marcas, esta jogada é necessária para respeitar {focus} e as demais pistas.',
    'Con tus marcas, este paso es necesario para respetar {focus} y las demás pistas.',
    'Avec vos marques, ce coup est nécessaire pour respecter {focus} et les autres indices.'
  ],
  'option': [
    'A verified option, not necessarily the only one, satisfying {focus}.',
    'Opção verificada, não necessariamente a única, que respeita {focus}.',
    'Opción comprobada, no necesariamente la única, que respeta {focus}.',
    'Possibilité vérifiée, pas forcément la seule, qui respecte {focus}.'
  ],
  '03': [
    'the indicated distances',
    'as distâncias indicadas',
    'las distancias indicadas',
    'les distances indiquées'
  ],
  '04': [
    'the stripes and row totals',
    'as listras e os totais das linhas',
    'las rayas y los totales de fila',
    'les hachures et les totaux des lignes'
  ],
  '06': [
    'the step counts to zero',
    'as distâncias até o zero',
    'las distancias hasta cero',
    'les nombres de pas jusqu’au zéro'
  ],
  '07': [
    'the neighbouring tip counts',
    'as contagens de pontas vizinhas',
    'los recuentos de extremos vecinos',
    'les comptes des extrémités voisines'
  ],
  '08': [
    'the surrounding shape cycles',
    'os ciclos de símbolos próximos',
    'los ciclos de figuras cercanos',
    'les cycles de formes voisins'
  ],
  '10': [
    'the differences between rotated prints',
    'as diferenças entre as cópias giradas',
    'las diferencias entre las copias giradas',
    'les différences entre les tirages tournés'
  ],
  '11': [
    'the next step of {n}',
    'o próximo passo de {n}',
    'el siguiente paso de {n}',
    'le prochain pas de {n}'
  ],
  '12': [
    'the pulse totals',
    'os totais de pulsos',
    'los totales de pulsos',
    'les totaux d’impulsions'
  ],
  '13': [
    'the nearby pair counts',
    'as contagens de pares próximas',
    'los recuentos de parejas cercanos',
    'les comptes des paires voisines'
  ],
  '17': [
    'the row and column gap clues',
    'as pistas de distância da linha e coluna',
    'las pistas de distancia de fila y columna',
    'les indices d’écart de ligne et de colonne'
  ],
  '20': [
    'the required sum of {n} without crossings',
    'a soma {n} sem cruzar ligações',
    'la suma {n} sin cruzar enlaces',
    'la somme {n} sans croiser les liens'
  ],
  '21': [
    'the row and column direction changes',
    'as mudanças de orientação na linha e coluna',
    'los cambios de orientación en fila y columna',
    'les changements d’orientation de ligne et de colonne'
  ],
  '22': [
    'the rectangle boundaries without overlap',
    'os limites dos retângulos sem sobreposição',
    'los límites de los rectángulos sin solaparse',
    'les limites des rectangles sans chevauchement'
  ],
  '23': [
    'the next distance of {n}',
    'a próxima distância de {n}',
    'la siguiente distancia de {n}',
    'la prochaine distance de {n}'
  ],
  '24': [
    'the midpoint and non-crossing links',
    'os pontos médios e as ligações sem cruzamentos',
    'los puntos medios y los enlaces sin cruces',
    'les milieux et les liens sans croisement'
  ],
  '25': [
    'the corner counts',
    'as contagens dos vértices',
    'los recuentos de vértices',
    'les comptes des sommets'
  ],
  '26': [
    'the target flips on the tracks',
    'o padrão-alvo das inversões',
    'el patrón objetivo de inversiones',
    'le motif cible des inversions'
  ],
  '27': [
    'the crossing arrow counts',
    'as contagens das setas que passam por aqui',
    'los recuentos de flechas que pasan por aquí',
    'les comptes des flèches qui passent ici'
  ],
  '28': [
    'the pairs and their region borders',
    'as duplas e os limites das regiões',
    'las parejas y los límites de las regiones',
    'les paires et les frontières des zones'
  ],
  '29': [
    'the 3–1 or 2–2 splits nearby',
    'as divisões 3–1 ou 2–2 próximas',
    'los repartos 3–1 o 2–2 cercanos',
    'les répartitions 3–1 ou 2–2 voisines'
  ],
  '30': [
    'the equally spaced triples and column totals',
    'as trincas equidistantes e os totais das colunas',
    'los tríos equidistantes y los totales de columna',
    'les trios équidistants et les totaux des colonnes'
  ]
};
