# 17 · Margin

> **Jogo legado.** Esta ficha descreve a edição histórica, não o catálogo jogável atual.

[Voltar ao acervo de jogos legados](../README.md)

[Dot & Rule.](../../../README.md) · [PDF da ficha](manual.pdf) · [PDF do acervo](../dot-and-rule-jogos-legados.pdf) · [Code](../../../src/logic/placement.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Position</summary>

### Rules and goal
Place one dot per row and column, avoiding clue cells. A clue adds the cells strictly between it and its row dot, and between it and its column dot.

### Controls
Tap repeatedly: mark → × (note) → empty. A clue cell cannot hold a dot, but another clue can count as a cell in a gap. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Find the scope of each clue before counting. A zero can rule out several spots at once.

### Reasoning skill
Split a total between two perpendicular intervals and respect independent line placements.

### Symbols and clues
Numbered cells are clues and cannot hold dots; the empty cells are playable.

### Common mistake
Exclude the endpoints of an interval, not the clue cells that happen to lie between them.

### Progression
As grids widen, totals have more competing decompositions and overlap indirectly through the one-dot rule.

### Advanced approach
Reserve both possible splits of a small positive clue and compare them against rows and columns already occupied.

### Practice board
Before and after · 347860

### Ten campaign positions

| # | Size | numbered clues | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 5 | Seeded board |
| 03 | 4 × 4 | 2 | Reference |
| 04 | 5 × 5 | 6 | Seeded board |
| 05 | 5 × 5 | 3 | Reference |
| 06 | 6 × 6 | 6 | Seeded board |
| 07 | 6 × 6 | 3 | Reference |
| 08 | 7 × 7 | 10 | Seeded board |
| 09 | 7 × 7 | 5 | Reference |
| 10 | 8 × 8 | 12 | Seeded board |

### Sample seed 2026

| # | Size | numbered clues | |
|---|---|---:|---|
| Easy | 4 × 4 | 7 |  |
| Medium | 5 × 5 | 9 |  |
| Hard | 7 × 7 | 13 |  |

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
Marque um ponto por linha e coluna, sem cobrir pistas. Cada número soma as casas estritamente entre a pista e o ponto da linha e entre a pista e o ponto da coluna.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Não coloque um ponto sobre a pista, mas conte outras pistas que estiverem no meio de um intervalo. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Identifique o alcance de cada pista antes de contar. Um zero pode descartar várias casas de uma vez.

### Raciocínio
Divida um total entre dois intervalos perpendiculares sem repetir pontos nas linhas ou colunas.

### Símbolos e pistas
Casas numeradas são pistas e não recebem pontos; as vazias são jogáveis.

### Erro comum
Exclua as pontas do intervalo, não as outras pistas que estejam entre elas.

### Progressão
Em grades mais largas, os totais têm mais decomposições concorrentes e se cruzam pela regra de um ponto.

### Estratégia avançada
Considere as decomposições de uma pista positiva pequena e cruze as posições com linhas e colunas já ocupadas.

### Tabuleiro de prática
Antes e depois · 347860

### Dez posições da campanha

| # | Tamanho | pistas numeradas | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 5 | Tabuleiro semeado |
| 03 | 4 × 4 | 2 | Referência |
| 04 | 5 × 5 | 6 | Tabuleiro semeado |
| 05 | 5 × 5 | 3 | Referência |
| 06 | 6 × 6 | 6 | Tabuleiro semeado |
| 07 | 6 × 6 | 3 | Referência |
| 08 | 7 × 7 | 10 | Tabuleiro semeado |
| 09 | 7 × 7 | 5 | Referência |
| 10 | 8 × 8 | 12 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | pistas numeradas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 7 |  |
| Médio | 5 × 5 | 9 |  |
| Difícil | 7 × 7 | 13 |  |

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
Coloca un punto por fila y columna sin tapar pistas. Cada pista suma las casillas estrictamente intermedias hasta el punto de su fila y hasta el de su columna.

### Controles
Toca varias veces: marca → × (nota) → vacío. Una pista no puede contener un punto, pero otras pistas sí cuentan como casillas intermedias. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Identifica el alcance de cada pista antes de contar. Un cero puede descartar varias casillas a la vez.

### Razonamiento
Divide un total entre dos intervalos perpendiculares sin repetir puntos en filas ni columnas.

### Símbolos y pistas
Las casillas numeradas son pistas y no admiten puntos; las vacías son jugables.

### Error común
Excluye los extremos del intervalo, no las otras pistas que queden entre ellos.

### Progresión
En cuadrículas más anchas, los totales tienen más descomposiciones y se cruzan gracias a la regla de un punto.

### Estrategia avanzada
Considera las descomposiciones de una pista positiva pequeña y contrástalas con las filas y columnas ocupadas.

### Tablero de práctica
Antes y después · 347860

### Diez posiciones de la campaña

| # | Tamaño | pistas numeradas | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 5 | Tablero con semilla |
| 03 | 4 × 4 | 2 | Referencia |
| 04 | 5 × 5 | 6 | Tablero con semilla |
| 05 | 5 × 5 | 3 | Referencia |
| 06 | 6 × 6 | 6 | Tablero con semilla |
| 07 | 6 × 6 | 3 | Referencia |
| 08 | 7 × 7 | 10 | Tablero con semilla |
| 09 | 7 × 7 | 5 | Referencia |
| 10 | 8 × 8 | 12 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | pistas numeradas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 7 |  |
| Medio | 5 × 5 | 9 |  |
| Difícil | 7 × 7 | 13 |  |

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
Placez un point par ligne et par colonne sans couvrir les indices. Un indice additionne les cases strictement entre lui et le point de sa ligne, puis entre lui et le point de sa colonne.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Un indice ne peut pas porter de point, mais les autres indices peuvent compter comme cases intermédiaires. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Repérez la zone de chaque indice avant de compter. Un zéro peut exclure plusieurs cases à la fois.

### Raisonnement
Partagez un total entre deux intervalles perpendiculaires sans répéter les points sur une ligne ou colonne.

### Symboles et indices
Les cases numérotées sont des indices et ne reçoivent pas de point ; les cases vides sont jouables.

### Erreur courante
Excluez les extrémités de l’intervalle, pas les autres indices qui se trouvent entre elles.

### Progression
Sur de grandes grilles, les totaux admettent plus de décompositions et se croisent via la règle du point unique.

### Stratégie avancée
Envisagez les décompositions d’un petit indice positif et comparez-les aux lignes et colonnes occupées.

### Plateau d’entraînement
Avant et après · 347860

### Dix positions de campagne

| # | Taille | indices chiffrés | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 5 | Plateau avec graine |
| 03 | 4 × 4 | 2 | Référence |
| 04 | 5 × 5 | 6 | Plateau avec graine |
| 05 | 5 × 5 | 3 | Référence |
| 06 | 6 × 6 | 6 | Plateau avec graine |
| 07 | 6 × 6 | 3 | Référence |
| 08 | 7 × 7 | 10 | Plateau avec graine |
| 09 | 7 × 7 | 5 | Référence |
| 10 | 8 × 8 | 12 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | indices chiffrés | |
|---|---|---:|---|
| Facile | 4 × 4 | 7 |  |
| Moyen | 5 × 5 | 9 |  |
| Difficile | 7 × 7 | 13 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
