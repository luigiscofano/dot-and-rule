// Chamadas curtas do menu: não substituem as regras completas do jogo.
const descriptions = {
  '31': [
    'Measure the gaps between crowns.',
    'Meça os trechos entre coroas.',
    'Mide los tramos entre coronas.',
    'Mesurez les tronçons entre les couronnes.'
  ],
  '32': [
    'Connect matching shapes with threads.',
    'Una formas iguais com fios.',
    'Une formas iguales con hilos.',
    'Reliez des formes identiques par des fils.'
  ],
  '01': [
    'Reflect the marks across the axis.',
    'Reflita as marcas no eixo.',
    'Refleja las marcas en el eje.',
    'Reflétez les marques par rapport à l’axe.'
  ],
  '02': [
    'Mark what doesn’t overlap.',
    'Marque o que não coincide.',
    'Marca lo que no coincide.',
    'Marquez ce qui ne coïncide pas.'
  ],
  '03': [
    'Find the hidden dots.',
    'Descubra onde vão os pontos.',
    'Encuentra los puntos ocultos.',
    'Trouvez les points cachés.'
  ],
  '04': [
    'Place one dot per column.',
    'Um ponto por coluna.',
    'Un punto por columna.',
    'Un point par colonne.'
  ],
  '06': [
    'Direct the paths to zero.',
    'Aponte os caminhos para o zero.',
    'Dirige los caminos hacia el cero.',
    'Dirigez les chemins vers le zéro.'
  ],
  '07': [
    'Orient each stroke using the clues.',
    'Oriente as barras pelas pistas.',
    'Orienta los trazos según las pistas.',
    'Orientez les traits d’après les indices.'
  ],
  '08': [
    'Complete the pyramid.',
    'Complete a pirâmide.',
    'Completa la pirámide.',
    'Complétez la pyramide.'
  ],
  '10': [
    'Find the errors in the prints.',
    'Encontre os erros nas cópias.',
    'Encuentra los errores en las copias.',
    'Trouvez les erreurs dans les copies.'
  ],
  '11': [
    'Alternate short and long steps.',
    'Alterne passos curtos e longos.',
    'Alterna pasos cortos y largos.',
    'Alternez les pas courts et longs.'
  ],
  '12': [
    'Choose four pulse emitters.',
    'Escolha quatro emissores.',
    'Elige cuatro emisores de pulsos.',
    'Choisissez quatre émetteurs.'
  ],
  '13': [
    'Pair neighbouring dots.',
    'Una pontos vizinhos.',
    'Une puntos vecinos.',
    'Reliez les points voisins.'
  ],
  '17': [
    'Follow the clues at the edges.',
    'Respeite as pistas das bordas.',
    'Sigue las pistas de los bordes.',
    'Suivez les indices en bordure.'
  ],
  '20': [
    'Match pairs without crossing.',
    'Una pares sem cruzar linhas.',
    'Une parejas sin cruzar líneas.',
    'Reliez les paires sans croiser les traits.'
  ],
  '21': [
    'Count changes between strokes.',
    'Conte mudanças entre traços.',
    'Cuenta los cambios entre trazos.',
    'Comptez les changements de tracé.'
  ],
  '22': [
    'Cover the grid with rectangles.',
    'Cubra o tabuleiro com retângulos.',
    'Cubre el tablero con rectángulos.',
    'Couvrez la grille de rectangles.'
  ],
  '23': [
    'Follow the sequence of distances.',
    'Siga a sequência de distâncias.',
    'Sigue la secuencia de distancias.',
    'Suivez la suite des distances.'
  ],
  '24': [
    'Join through the exact midpoint.',
    'Ligue passando pelo ponto médio.',
    'Une pasando por el punto medio.',
    'Reliez en passant par le milieu.'
  ],
  '25': [
    'Fit the diagonals to the clues.',
    'Encaixe as diagonais pelas pistas.',
    'Ajusta las diagonales a las pistas.',
    'Tracez les diagonales selon les indices.'
  ],
  '26': [
    'Flip circles by following arrows.',
    'Inverta círculos seguindo setas.',
    'Invierte círculos siguiendo flechas.',
    'Inversez les cercles en suivant les flèches.'
  ],
  '27': [
    'Count the dots seen by each arrow.',
    'Conte pontos na direção das setas.',
    'Cuenta los puntos que ve cada flecha.',
    'Comptez les points dans le sens des flèches.'
  ],
  '28': [
    'Make a pair in each region.',
    'Forme pares em cada região.',
    'Forma parejas en cada región.',
    'Formez une paire par région.'
  ],
  '29': [
    'Place dots and triangles.',
    'Distribua pontos e triângulos.',
    'Distribuye puntos y triángulos.',
    'Disposez les points et les triangles.'
  ],
  '30': [
    'Three equally spaced beats.',
    'Três batidas igualmente espaçadas.',
    'Tres pulsos equidistantes.',
    'Trois points à intervalles égaux.'
  ]
};
export const catalogDescription = (id, language) => descriptions[id]?.[language];
