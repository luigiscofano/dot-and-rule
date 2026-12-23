# 21 · Wave

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/pattern-grids.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Fill with vertical and horizontal strokes. Each side clue counts changes between neighbours in its row or column.

### Controls
Press the same cell to cycle: vertical, horizontal, then blank. Choose a symbol first only to place it directly in the next cell. Count transitions, not the strokes themselves. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Count changes between consecutive strokes, not the number pointing in one direction. A zero forces the whole line to match.

### Reasoning skill
Track transitions across two axes.

### Symbols and clues
Vertical and horizontal strokes; edge numbers count transitions in the corresponding row or column.

### Common mistake
Two neighbouring horizontal strokes add no transition; a horizontal next to a vertical adds one.

### Progression
Move from uniform lines to interacting rows and columns whose totals permit several runs. Keep track of where runs begin and end, not just how many cells have been filled.

### Advanced approach
Use parity at the ends: a line with an even clue starts and finishes with the same orientation, while an odd clue gives different ends. Cross this fact with a perpendicular clue. In a long run of equal strokes, only the boundaries of that run contribute changes.

### Practice board
Before and after · 347864

### Ten original boards (stable IDs)

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 4 × 4 | 8 | Seeded board |
| 03 | 4 × 4 | 11 | Reference |
| 04 | 5 × 5 | 14 | Seeded board |
| 05 | 5 × 5 | 18 | Reference |
| 06 | 5 × 5 | 21 | Seeded board |
| 07 | 6 × 6 | 27 | Reference |
| 08 | 7 × 7 | 32 | Seeded board |
| 09 | 7 × 7 | 37 | Reference |
| 10 | 8 × 8 | 44 | Seeded board |

### Sample seed 2026

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 3 × 3 | 4 |  |
| Medium | 5 × 5 | 12 |  |
| Hard | 7 × 7 | 23 |  |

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
Preencha com traços verticais e horizontais. Cada pista da borda conta as mudanças entre vizinhos na sua linha ou coluna.

### Controles
Acione a mesma casa para alternar: vertical, horizontal e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Conte as trocas, não os traços. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Conte as mudanças entre traços consecutivos, não os traços numa direção. Um zero obriga a linha inteira a ser uniforme.

### Raciocínio
Cruze mudanças de orientação em dois eixos.

### Símbolos e pistas
Traços verticais e horizontais; os números da borda contam mudanças na linha ou coluna correspondente.

### Erro comum
Dois traços horizontais vizinhos não somam mudança; um horizontal ao lado de um vertical soma uma.

### Progressão
Passe de linhas uniformes a cruzamentos cujos totais admitem vários trechos. Acompanhe onde os trechos começam e terminam, não só quantas casas já foram preenchidas.

### Estratégia avançada
Use a paridade nas pontas: uma pista par deixa o primeiro e o último traços com a mesma orientação; uma pista ímpar deixa os dois diferentes. Cruze essa informação com uma pista perpendicular. Num trecho longo de traços iguais, só as bordas do trecho contribuem mudanças.

### Tabuleiro de prática
Antes e depois · 347864

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 4 × 4 | 8 | Tabuleiro semeado |
| 03 | 4 × 4 | 11 | Referência |
| 04 | 5 × 5 | 14 | Tabuleiro semeado |
| 05 | 5 × 5 | 18 | Referência |
| 06 | 5 × 5 | 21 | Tabuleiro semeado |
| 07 | 6 × 6 | 27 | Referência |
| 08 | 7 × 7 | 32 | Tabuleiro semeado |
| 09 | 7 × 7 | 37 | Referência |
| 10 | 8 × 8 | 44 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Médio | 5 × 5 | 12 |  |
| Difícil | 7 × 7 | 23 |  |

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
Rellena con trazos verticales y horizontales. Cada pista del borde cuenta los cambios entre vecinos de su fila o columna.

### Controles
Pulsa la misma casilla para alternar: vertical, horizontal y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Cuenta los cambios, no los trazos. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Cuenta los cambios entre trazos consecutivos, no los trazos en una dirección. Un cero obliga a que toda la línea sea igual.

### Razonamiento
Cruza cambios de orientación en dos ejes.

### Símbolos y pistas
Trazos verticales y horizontales; los números del borde cuentan cambios en su fila o columna.

### Error común
Dos trazos horizontales vecinos no suman ningún cambio; un horizontal junto a un vertical suma uno.

### Progresión
Pasa de líneas uniformes a cruces cuyos totales permiten varios tramos. Sigue dónde empiezan y terminan, no solo cuántas casillas están llenas.

### Estrategia avanzada
Usa la paridad en los extremos: con una pista par, el primer y el último trazo tienen la misma orientación; con una impar, son distintos. Cruza este dato con una pista perpendicular. En un tramo largo de trazos iguales, los únicos cambios se dan en sus límites.

### Tablero de práctica
Antes y después · 347864

### Diez tableros originales (ID estables)

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 4 × 4 | 8 | Tablero con semilla |
| 03 | 4 × 4 | 11 | Referencia |
| 04 | 5 × 5 | 14 | Tablero con semilla |
| 05 | 5 × 5 | 18 | Referencia |
| 06 | 5 × 5 | 21 | Tablero con semilla |
| 07 | 6 × 6 | 27 | Referencia |
| 08 | 7 × 7 | 32 | Tablero con semilla |
| 09 | 7 × 7 | 37 | Referencia |
| 10 | 8 × 8 | 44 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Medio | 5 × 5 | 12 |  |
| Difícil | 7 × 7 | 23 |  |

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
Remplissez avec des traits verticaux ou horizontaux. Chaque indice du bord compte les changements entre voisins dans sa ligne ou sa colonne.

### Commandes
Actionnez la même case pour alterner : vertical, horizontal, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Comptez les changements, pas les traits. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comptez les changements entre traits consécutifs, pas les traits d’un seul sens. Un zéro impose une ligne uniforme.

### Raisonnement
Croisez les changements d’orientation sur deux axes.

### Symboles et indices
Traits verticaux et horizontaux ; les nombres au bord comptent les changements de leur ligne ou colonne.

### Erreur courante
Deux traits horizontaux voisins n’ajoutent aucun changement ; un horizontal à côté d’un vertical en ajoute un.

### Progression
Passez des lignes uniformes aux croisements dont les totaux admettent plusieurs suites. Repérez le début et la fin des suites, pas seulement le nombre de cases remplies.

### Stratégie avancée
Servez-vous de la parité aux extrémités : si l’indice est pair, les premier et dernier traits ont la même orientation ; s’il est impair, ils diffèrent. Croisez ce constat avec un indice perpendiculaire. Dans une suite de traits identiques, seules les limites de cette suite apportent des changements.

### Plateau d’entraînement
Avant et après · 347864

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 4 × 4 | 8 | Plateau avec graine |
| 03 | 4 × 4 | 11 | Référence |
| 04 | 5 × 5 | 14 | Plateau avec graine |
| 05 | 5 × 5 | 18 | Référence |
| 06 | 5 × 5 | 21 | Plateau avec graine |
| 07 | 6 × 6 | 27 | Référence |
| 08 | 7 × 7 | 32 | Plateau avec graine |
| 09 | 7 × 7 | 37 | Référence |
| 10 | 8 × 8 | 44 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 3 × 3 | 4 |  |
| Moyen | 5 × 5 | 12 |  |
| Difficile | 7 × 7 | 23 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
