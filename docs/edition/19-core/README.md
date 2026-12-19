# 19 · Core

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/pattern-grids.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Use each digit from 1 to the grid width once in each row and column. A circle adds only the digits that occur once in its four surrounding cells.

### Controls
Press the same cell to cycle: 1 through the largest digit, then blank. Choose a symbol first only to place it directly in the next cell. Equal diagonals in a block cancel out; two pairs give zero. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
In a clue’s four-cell block, exclude both copies of a repeated digit. Still check each full row and column for repetition.

### Reasoning skill
Cross line uniqueness with sums that ignore repeated values.

### Symbols and clues
Cell digits are entries, printed digits are fixed, and a circle at a crossing describes its four neighbouring cells.

### Common mistake
A digit that occurs twice contributes zero to that clue, not one copy of its value.

### Progression
A wider digit alphabet and overlapping blocks increase the number of possible cancellations before line uniqueness resolves them.

### Advanced approach
When a candidate repeats on a diagonal, remove both occurrences from that sum and check what the remaining positions must contribute.

### Practice board
Before and after · 347862

### Ten campaign positions

| # | Size | block sums | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 3 × 3 | 3 | Seeded board |
| 03 | 4 × 4 | 4 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 4 × 4 | 4 | Reference |
| 06 | 5 × 5 | 6 | Seeded board |
| 07 | 5 × 5 | 7 | Reference |
| 08 | 5 × 5 | 7 | Seeded board |
| 09 | 5 × 5 | 6 | Reference |
| 10 | 6 × 6 | 9 | Seeded board |

### Sample seed 2026

| # | Size | block sums | |
|---|---|---:|---|
| Easy | 3 × 3 | 2 |  |
| Medium | 4 × 4 | 5 |  |
| Hard | 5 × 5 | 10 |  |

These are snapshots of the current campaign and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](manual.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Padrões</summary>

### Regras e objetivo
Use cada número de 1 até a largura da grade uma vez por linha e coluna. Cada círculo soma apenas os números que aparecem uma vez nas quatro casas ao redor.

### Controles
Acione a mesma casa para alternar: 1 até o maior número e depois vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Números iguais em diagonais se anulam; dois pares dão zero. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
No bloco de quatro casas da pista, exclua as duas cópias de um número repetido. Ainda confira repetições nas linhas e colunas completas.

### Raciocínio
Cruze a unicidade nas linhas com somas que ignoram valores repetidos.

### Símbolos e pistas
Números nas casas são entradas; números impressos são fixos; um círculo no cruzamento descreve as quatro casas vizinhas.

### Erro comum
Um número que aparece duas vezes contribui zero para a pista, não uma cópia de seu valor.

### Progressão
Mais números e blocos sobrepostos aumentam as possibilidades de cancelamento que a unicidade deverá resolver.

### Estratégia avançada
Quando um candidato se repete na diagonal, tire ambos da soma e veja que valores as outras casas precisam contribuir.

### Tabuleiro de prática
Antes e depois · 347862

### Dez posições da campanha

| # | Tamanho | somas dos blocos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 3 × 3 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 4 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 4 × 4 | 4 | Referência |
| 06 | 5 × 5 | 6 | Tabuleiro semeado |
| 07 | 5 × 5 | 7 | Referência |
| 08 | 5 × 5 | 7 | Tabuleiro semeado |
| 09 | 5 × 5 | 6 | Referência |
| 10 | 6 × 6 | 9 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | somas dos blocos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Médio | 4 × 4 | 5 |  |
| Difícil | 5 × 5 | 10 |  |

São retratos da campanha atual e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](manual.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Patrones</summary>

### Reglas y objetivo
Usa cada número del 1 al ancho de la cuadrícula una vez por fila y columna. Cada círculo suma solo los números que aparecen una vez en las cuatro casillas de alrededor.

### Controles
Pulsa la misma casilla para alternar: 1 hasta el número más alto y luego vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Los números iguales en diagonal no cuentan; dos parejas dan cero. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
En el bloque de cuatro casillas, excluye ambas copias de un número repetido. Comprueba también las filas y columnas completas.

### Razonamiento
Cruza la unicidad en las líneas con sumas que ignoran valores repetidos.

### Símbolos y pistas
Los dígitos en casillas son entradas, los impresos son fijos y un círculo en un cruce describe las cuatro casillas vecinas.

### Error común
Un número que aparece dos veces aporta cero a la pista, no una copia de su valor.

### Progresión
Más dígitos y bloques superpuestos aumentan las posibilidades de cancelación antes de aplicar la unicidad.

### Estrategia avanzada
Cuando un candidato se repite en diagonal, saca ambas apariciones de la suma y comprueba qué deben aportar las otras casillas.

### Tablero de práctica
Antes y después · 347862

### Diez posiciones de la campaña

| # | Tamaño | sumas de bloques | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 3 × 3 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 4 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 4 × 4 | 4 | Referencia |
| 06 | 5 × 5 | 6 | Tablero con semilla |
| 07 | 5 × 5 | 7 | Referencia |
| 08 | 5 × 5 | 7 | Tablero con semilla |
| 09 | 5 × 5 | 6 | Referencia |
| 10 | 6 × 6 | 9 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | sumas de bloques | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Medio | 4 × 4 | 5 |  |
| Difícil | 5 × 5 | 10 |  |

Son retratos de la campaña actual y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](manual.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Motifs</summary>

### Règles et objectif
Utilisez chaque chiffre de 1 à la largeur de la grille une fois par ligne et colonne. Un cercle additionne seulement les chiffres présents une seule fois dans les quatre cases autour.

### Commandes
Actionnez la même case pour alterner : 1 jusqu’au plus grand chiffre, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Les chiffres identiques en diagonale ne comptent pas ; deux paires donnent zéro. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Dans le bloc de quatre cases, excluez les deux copies d’un chiffre répété. Vérifiez aussi les lignes et colonnes entières.

### Raisonnement
Croisez l’unicité sur les lignes et les sommes qui ignorent les valeurs répétées.

### Symboles et indices
Les chiffres en case sont les entrées, les chiffres imprimés restent fixes et un cercle au croisement décrit les quatre cases voisines.

### Erreur courante
Un chiffre présent deux fois contribue zéro à l’indice, pas une copie de sa valeur.

### Progression
Plus de chiffres et de blocs superposés multiplient les possibilités d’annulation avant de trancher par unicité.

### Stratégie avancée
Si un candidat se répète sur une diagonale, retirez les deux occurrences de la somme et examinez la contribution des cases restantes.

### Plateau d’entraînement
Avant et après · 347862

### Dix positions de campagne

| # | Taille | sommes des blocs | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 3 × 3 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 4 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 4 × 4 | 4 | Référence |
| 06 | 5 × 5 | 6 | Plateau avec graine |
| 07 | 5 × 5 | 7 | Référence |
| 08 | 5 × 5 | 7 | Plateau avec graine |
| 09 | 5 × 5 | 6 | Référence |
| 10 | 6 × 6 | 9 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | sommes des blocs | |
|---|---|---:|---|
| Facile | 3 × 3 | 2 |  |
| Moyen | 4 × 4 | 5 |  |
| Difficile | 5 × 5 | 10 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
