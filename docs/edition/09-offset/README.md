# 09 · Offset

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/placement.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Position</summary>

### Rules and goal
Place one dot per row and column. A left clue gives the column gap between dots in neighbouring rows. A top clue gives the row gap between dots in neighbouring columns.

### Controls
Tap repeatedly: mark → × (note) → empty. Fixed dots count; compare the visible gaps across both axes. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Apply the row and column constraints independently. A spot that fits a row can still contradict its column.

### Reasoning skill
Cross-check two permutations

### Symbols and clues
Left numbers: column gap across rows; top numbers: row gap across columns; fixed dots count.

### Common mistake
A horizontal gap in the left margin tells you nothing about which of the two dots lies farther right.

### Progression
Missing clues and greater widths leave more assignments to eliminate across both axes.

### Advanced approach
A gap of N−1 uses the two extreme positions of that axis. Test which orientation can also fit the clues on the other axis; a gap alone does not give a direction.

### Practice board
Before and after · 347852

### Ten campaign positions

| # | Size | hidden gaps | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Reference |
| 02 | 4 × 4 | 0 | Seeded board |
| 03 | 4 × 4 | 0 | Reference |
| 04 | 4 × 4 | 1 | Seeded board |
| 05 | 5 × 5 | 0 | Reference |
| 06 | 5 × 5 | 2 | Seeded board |
| 07 | 6 × 6 | 0 | Reference |
| 08 | 6 × 6 | 1 | Seeded board |
| 09 | 7 × 7 | 0 | Reference |
| 10 | 7 × 7 | 3 | Seeded board |

### Sample seed 2026

| # | Size | hidden gaps | |
|---|---|---:|---|
| Easy | 4 × 4 | 1 |  |
| Medium | 5 × 5 | 2 |  |
| Hard | 7 × 7 | 3 |  |

These are snapshots of the current campaign and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](manual.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Posição</summary>

### Regras e objetivo
Marque um ponto por linha e coluna. À esquerda, a pista indica a diferença de colunas entre os pontos de duas linhas vizinhas. No alto, indica a diferença de linhas entre os pontos de duas colunas vizinhas.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Os pontos fixos contam; compare os saltos indicados nos dois eixos. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Aplique as restrições de linha e coluna separadamente. Uma casa que cabe na linha ainda pode contrariar a coluna.

### Raciocínio
Cruze duas permutações

### Símbolos e pistas
Números à esquerda: diferença de colunas entre linhas; acima: diferença de linhas entre colunas; pontos fixos contam.

### Erro comum
Uma distância horizontal à esquerda não diz qual dos dois pontos fica mais à direita.

### Progressão
Pistas ausentes e maior largura deixam mais opções para eliminar cruzando os eixos.

### Estratégia avançada
Um salto de N−1 usa as duas posições extremas do eixo. Confira qual orientação também cabe nas pistas do outro eixo; a distância sozinha não indica o sentido.

### Tabuleiro de prática
Antes e depois · 347852

### Dez posições da campanha

| # | Tamanho | distâncias ocultas | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Referência |
| 02 | 4 × 4 | 0 | Tabuleiro semeado |
| 03 | 4 × 4 | 0 | Referência |
| 04 | 4 × 4 | 1 | Tabuleiro semeado |
| 05 | 5 × 5 | 0 | Referência |
| 06 | 5 × 5 | 2 | Tabuleiro semeado |
| 07 | 6 × 6 | 0 | Referência |
| 08 | 6 × 6 | 1 | Tabuleiro semeado |
| 09 | 7 × 7 | 0 | Referência |
| 10 | 7 × 7 | 3 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | distâncias ocultas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 1 |  |
| Médio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

São retratos da campanha atual e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](manual.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Posición</summary>

### Reglas y objetivo
Coloca un punto por fila y columna. A la izquierda, cada pista mide la diferencia de columnas entre dos filas vecinas. Arriba, mide la diferencia de filas entre dos columnas vecinas.

### Controles
Toca varias veces: marca → × (nota) → vacío. Los puntos fijos cuentan; compara las diferencias indicadas en ambos ejes. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Aplica por separado las restricciones de filas y columnas. Una casilla válida en su fila puede contradecir su columna.

### Razonamiento
Cruza dos permutaciones

### Símbolos y pistas
Números a la izquierda: diferencia de columnas entre filas; arriba: diferencia de filas entre columnas; los puntos fijos cuentan.

### Error común
Una distancia horizontal a la izquierda no indica cuál de los dos puntos queda más a la derecha.

### Progresión
Las pistas ausentes y el mayor ancho dejan más opciones por eliminar al cruzar los ejes.

### Estrategia avanzada
Una diferencia de N−1 usa las dos posiciones extremas del eje. Comprueba qué orientación también satisface las pistas del otro eje; la distancia no señala el sentido.

### Tablero de práctica
Antes y después · 347852

### Diez posiciones de la campaña

| # | Tamaño | distancias ocultas | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Referencia |
| 02 | 4 × 4 | 0 | Tablero con semilla |
| 03 | 4 × 4 | 0 | Referencia |
| 04 | 4 × 4 | 1 | Tablero con semilla |
| 05 | 5 × 5 | 0 | Referencia |
| 06 | 5 × 5 | 2 | Tablero con semilla |
| 07 | 6 × 6 | 0 | Referencia |
| 08 | 6 × 6 | 1 | Tablero con semilla |
| 09 | 7 × 7 | 0 | Referencia |
| 10 | 7 × 7 | 3 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | distancias ocultas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 1 |  |
| Medio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

Son retratos de la campaña actual y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](manual.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Position</summary>

### Règles et objectif
Placez un point par ligne et par colonne. À gauche, l’indice donne l’écart de colonnes entre les points de deux lignes voisines. En haut, il donne l’écart de lignes entre les points de deux colonnes voisines.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Les points imprimés comptent ; comparez les écarts indiqués sur les deux axes. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Appliquez séparément les contraintes de ligne et de colonne. Une case valable pour sa ligne peut contredire sa colonne.

### Raisonnement
Croisez deux permutations

### Symboles et indices
Nombres à gauche : écart de colonnes entre lignes ; en haut : écart de lignes entre colonnes ; les points fixes comptent.

### Erreur courante
Un écart horizontal à gauche n’indique pas lequel des deux points est plus à droite.

### Progression
Des indices manquants et une largeur accrue laissent plus d’options à écarter en croisant les axes.

### Stratégie avancée
Un écart de N−1 utilise les deux positions extrêmes de l’axe. Vérifiez quelle orientation respecte aussi les indices de l’autre axe ; l’écart seul ne donne pas le sens.

### Plateau d’entraînement
Avant et après · 347852

### Dix positions de campagne

| # | Taille | écarts cachés | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Référence |
| 02 | 4 × 4 | 0 | Plateau avec graine |
| 03 | 4 × 4 | 0 | Référence |
| 04 | 4 × 4 | 1 | Plateau avec graine |
| 05 | 5 × 5 | 0 | Référence |
| 06 | 5 × 5 | 2 | Plateau avec graine |
| 07 | 6 × 6 | 0 | Référence |
| 08 | 6 × 6 | 1 | Plateau avec graine |
| 09 | 7 × 7 | 0 | Référence |
| 10 | 7 × 7 | 3 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | écarts cachés | |
|---|---|---:|---|
| Facile | 4 × 4 | 1 |  |
| Moyen | 5 × 5 | 2 |  |
| Difficile | 7 × 7 | 3 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
