// Mesmas observações, na ordem de idiomas do seletor; nenhuma identifica uma casa.
export const positionHintCopy = {
  'position-04-quota': [
    'Look for a row that needs every remaining eligible column. Ignore striped cells and columns that already have a dot.',
    'Procure uma linha que precise de todas as colunas ainda disponíveis. Ignore casas listradas e colunas que já têm ponto.',
    'Busca una fila que necesite todas las columnas aún disponibles. Ignora las casillas rayadas y las columnas que ya tengan un punto.',
    'Cherchez une ligne qui a besoin de toutes les colonnes encore admissibles. Écartez les cases hachurées et les colonnes déjà occupées.'
  ],
  'position-04-flat': [
    'A zero gap ties adjacent columns to the same row. Only consider rows with two places left and no stripe in either column.',
    'Um desnível zero prende as duas colunas vizinhas à mesma linha. Considere só linhas que ainda comportem os dois pontos e não tenham listra nessas colunas.',
    'Un desnivel cero obliga a las dos columnas vecinas a compartir fila. Considera solo filas con sitio para ambos puntos y sin rayas en esas columnas.',
    'Un écart nul impose la même ligne à deux colonnes voisines. Gardez seulement les lignes où les deux points tiennent et où ces colonnes ne sont pas hachurées.'
  ],
  'position-04-gap': [
    'Start next to a column you have placed. Compare the heights above and below its dot, eliminating stripes and full rows.',
    'Comece ao lado de uma coluna já preenchida. Compare as alturas acima e abaixo do ponto, eliminando listras e linhas completas.',
    'Empieza junto a una columna ya rellenada. Compara las alturas por encima y por debajo de su punto, descartando las rayas y las filas completas.',
    'Partez d’une colonne déjà remplie. Comparez les hauteurs au-dessus et au-dessous de son point, en écartant les hachures et les lignes pleines.'
  ],
  'position-09-one-gap': [
    'Use a point already placed. In the adjacent line, test both directions of the printed gap and discard the positions whose other line is already occupied.',
    'Use um ponto já marcado. Na linha ou coluna vizinha, teste os dois sentidos da distância indicada e descarte posições cujo outro eixo já esteja ocupado.',
    'Usa un punto ya marcado. En la fila o columna vecina, prueba ambos sentidos de la distancia indicada y descarta las posiciones cuyo otro eje ya esté ocupado.',
    'Partez d’un point déjà placé. Dans la ligne ou colonne voisine, testez l’écart indiqué dans les deux sens et éliminez les positions dont l’autre axe est déjà occupé.'
  ],
  'position-09-crossed-gap': [
    'An adjacent pair is still empty, but the occupied perpendicular lines already remove some placements. Compare the printed gap using only free perpendicular lines.',
    'Um par vizinho ainda está vazio, mas as linhas perpendiculares ocupadas já eliminam opções. Compare a distância indicada usando só linhas perpendiculares livres.',
    'Un par vecino sigue vacío, pero las líneas perpendiculares ocupadas ya descartan opciones. Comprueba la distancia indicada usando solo líneas perpendiculares libres.',
    'Deux lignes voisines sont encore vides, mais les perpendiculaires occupées éliminent déjà des placements. Comparez l’écart indiqué en ne gardant que les perpendiculaires libres.'
  ],
  'position-16-one-half': [
    'Find a row with a point in only one half. Reflect it, then compare the given distance with the columns still free in the other half.',
    'Procure uma linha com ponto em apenas uma metade. Reflita o ponto e compare a distância da pista com as colunas ainda livres na outra metade.',
    'Busca una fila con un punto en una sola mitad. Refléjalo y compara la distancia de la pista con las columnas libres de la otra mitad.',
    'Cherchez une ligne qui ne porte un point que d’un côté. Reflétez-le, puis comparez l’écart demandé avec les colonnes encore libres de l’autre moitié.'
  ],
  'position-16-both-halves': [
    'In a wholly empty row, pair free columns across the fold. Measure from the fold in each half, not from the outer edges.',
    'Numa linha inteira vazia, combine as colunas livres dos dois lados da dobra. Meça a partir da dobra em cada metade, não a partir das bordas externas.',
    'En una fila totalmente vacía, empareja columnas libres de ambos lados del pliegue. Mide desde el pliegue en cada mitad, no desde los bordes exteriores.',
    'Dans une ligne entièrement vide, associez les colonnes libres des deux côtés du pli. Mesurez depuis le pli dans chaque moitié, et non depuis les bords extérieurs.'
  ],
  'position-17-one-arm': [
    'Find a clue with just one of its two dots already placed. Subtract the intervening squares on that arm and check what remains along the other.',
    'Procure uma pista com só um dos dois pontos já marcado. Subtraia as casas intermediárias desse braço e confira o que resta no outro.',
    'Busca una pista con solo uno de sus dos puntos ya marcado. Resta las casillas intermedias de ese brazo y comprueba qué queda para el otro.',
    'Cherchez un indice dont un seul point est déjà placé. Retranchez les cases intermédiaires de ce côté et examinez ce qui reste pour l’autre.'
  ],
  'position-17-both-arms': [
    'For a clue whose row and column are both open, split its total into two distances. Discard splits that require an occupied line or a clue cell as an endpoint.',
    'Numa pista cuja linha e coluna ainda estão livres, divida o total em duas distâncias. Descarte divisões que peçam uma linha ocupada ou uma casa com pista como ponta.',
    'Para una pista con fila y columna aún libres, divide el total en dos distancias. Descarta las divisiones que requieran una línea ocupada o una casilla con pista como extremo.',
    'Pour un indice dont la ligne et la colonne sont libres, partagez le total en deux distances. Éliminez les partages qui exigent une ligne occupée ou une case-indice comme extrémité.'
  ]
};
