# 13 · Seams

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/covers.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Pair every dot with a side neighbour. Each clue counts complete pairs in the four surrounding cells.

### Controls
Tap two side neighbours to connect them. Tap the first one again to cancel. Tap either linked endpoint to remove the connection. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
A clue counts whole pairs inside its four cells, not single endpoints. Check that your pair does not take away space needed by another seam.

### Reasoning skill
Match neighbours under overlapping local counts.

### Symbols and clues
Dots are endpoints; a line is a pair; each number at an intersection belongs to its four surrounding cells.

### Common mistake
A pair counts only when both endpoints are in the four-cell window, not when just one is inside.

### Progression
More endpoints and overlapping windows make seemingly legal local matches compete for neighbours.

### Advanced approach
An internal pair shared by overlapping windows consumes one unit in both clues and occupies both endpoints.

### Practice board
Before and after · 347856

### Ten original boards (stable IDs)

| # | Size | intersection clues | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Reference |
| 02 | 6 × 2 | 3 | Seeded board |
| 03 | 4 × 3 | 3 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 4 × 4 | 4 | Reference |
| 06 | 6 × 4 | 8 | Seeded board |
| 07 | 5 × 6 | 6 | Reference |
| 08 | 6 × 6 | 15 | Seeded board |
| 09 | 6 × 6 | 8 | Reference |
| 10 | 6 × 6 | 10 | Seeded board |

### Sample seed 2026

| # | Size | intersection clues | |
|---|---|---:|---|
| Easy | 4 × 4 | 6 |  |
| Medium | 6 × 4 | 7 |  |
| Hard | 8 × 6 | 14 |  |

These are snapshots of the current campaign and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](manual.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Linhas</summary>

### Regras e objetivo
Una cada ponto a um vizinho pelo lado. Cada pista conta pares inteiros nas quatro casas ao redor.

### Controles
Toque em dois vizinhos pelo lado para ligá-los. Toque de novo no primeiro para cancelar. Toque em qualquer ponta ligada para remover a ligação. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
A pista conta pares inteiros nas quatro casas, não pontas soltas. Confira se o par não tira espaço de outra emenda necessária.

### Raciocínio
Forme pares vizinhos conciliando contagens locais sobrepostas.

### Símbolos e pistas
Pontos são pontas; a linha indica um par; cada número na interseção vale para as quatro casas ao redor.

### Erro comum
Um par só conta quando as duas pontas estão dentro das quatro casas, não quando só uma está.

### Progressão
Com mais pontas e janelas sobrepostas, pares locais aparentemente válidos passam a disputar vizinhos.

### Estratégia avançada
Um par interno comum a janelas sobrepostas consome uma unidade em cada pista e ocupa as duas pontas.

### Tabuleiro de prática
Antes e depois · 347856

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | pistas nos cruzamentos | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Referência |
| 02 | 6 × 2 | 3 | Tabuleiro semeado |
| 03 | 4 × 3 | 3 | Referência |
| 04 | 4 × 4 | 5 | Tabuleiro semeado |
| 05 | 4 × 4 | 4 | Referência |
| 06 | 6 × 4 | 8 | Tabuleiro semeado |
| 07 | 5 × 6 | 6 | Referência |
| 08 | 6 × 6 | 15 | Tabuleiro semeado |
| 09 | 6 × 6 | 8 | Referência |
| 10 | 6 × 6 | 10 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | pistas nos cruzamentos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Médio | 6 × 4 | 7 |  |
| Difícil | 8 × 6 | 14 |  |

São retratos da campanha atual e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](manual.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Líneas</summary>

### Reglas y objetivo
Une cada punto con un vecino por un lado. Cada pista cuenta parejas enteras en las cuatro casillas vecinas.

### Controles
Toca dos vecinos por un lado para unirlos. Vuelve a tocar el primero para cancelar. Toca cualquiera de los extremos unidos para eliminar la conexión. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
La pista cuenta parejas enteras dentro de sus cuatro casillas, no extremos sueltos. Verifica que la pareja no quite espacio a otra unión necesaria.

### Razonamiento
Empareja vecinos conciliando recuentos locales superpuestos.

### Símbolos y pistas
Los puntos son extremos; una línea es una pareja; cada número de cruce corresponde a las cuatro casillas alrededor.

### Error común
Una pareja cuenta solo si ambos extremos están dentro de las cuatro casillas, no si entra uno solo.

### Progresión
Con más extremos y ventanas superpuestas, parejas locales aparentemente válidas compiten por vecinos.

### Estrategia avanzada
Una pareja interna común a ventanas superpuestas consume una unidad en ambas pistas y ocupa los dos extremos.

### Tablero de práctica
Antes y después · 347856

### Diez tableros originales (ID estables)

| # | Tamaño | pistas en cruces | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Referencia |
| 02 | 6 × 2 | 3 | Tablero con semilla |
| 03 | 4 × 3 | 3 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 4 × 4 | 4 | Referencia |
| 06 | 6 × 4 | 8 | Tablero con semilla |
| 07 | 5 × 6 | 6 | Referencia |
| 08 | 6 × 6 | 15 | Tablero con semilla |
| 09 | 6 × 6 | 8 | Referencia |
| 10 | 6 × 6 | 10 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | pistas en cruces | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Medio | 6 × 4 | 7 |  |
| Difícil | 8 × 6 | 14 |  |

Son retratos de la campaña actual y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](manual.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Lignes</summary>

### Règles et objectif
Reliez chaque point à un voisin par un côté. Chaque indice compte les paires entières dans les quatre cases voisines.

### Commandes
Touchez deux voisins par un côté pour les relier. Touchez le premier à nouveau pour annuler. Touchez l’une des extrémités reliées pour supprimer la liaison. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
L’indice compte les paires entières dans ses quatre cases, pas les extrémités seules. Vérifiez que votre paire ne bloque pas une autre jointure nécessaire.

### Raisonnement
Associez les voisins en conciliant des comptages locaux superposés.

### Symboles et indices
Les points sont des extrémités ; un trait forme une paire ; chaque nombre au croisement concerne les quatre cases autour.

### Erreur courante
Une paire ne compte que si ses deux extrémités sont dans les quatre cases, pas si une seule y figure.

### Progression
Avec plus d’extrémités et de fenêtres superposées, des paires localement possibles se disputent les voisins.

### Stratégie avancée
Une paire interne commune à deux fenêtres consomme une unité dans les deux indices et occupe ses deux extrémités.

### Plateau d’entraînement
Avant et après · 347856

### Dix plateaux d’origine (identifiants stables)

| # | Taille | indices d’intersection | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Référence |
| 02 | 6 × 2 | 3 | Plateau avec graine |
| 03 | 4 × 3 | 3 | Référence |
| 04 | 4 × 4 | 5 | Plateau avec graine |
| 05 | 4 × 4 | 4 | Référence |
| 06 | 6 × 4 | 8 | Plateau avec graine |
| 07 | 5 × 6 | 6 | Référence |
| 08 | 6 × 6 | 15 | Plateau avec graine |
| 09 | 6 × 6 | 8 | Référence |
| 10 | 6 × 6 | 10 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | indices d’intersection | |
|---|---|---:|---|
| Facile | 4 × 4 | 6 |  |
| Moyen | 6 × 4 | 7 |  |
| Difficile | 8 × 6 | 14 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
