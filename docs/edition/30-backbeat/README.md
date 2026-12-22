# 30 · Backbeat

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/backbeat.mjs)

[![Practice board: before and after](practice.png)](practice.png)

## Proveniência e geração

Backbeat preserva as regras de [Pulso, jogo legado do Intuição](https://github.com/luigiscofano/intuicao/blob/35ca41c29076eb96494786a36566fdb8e9607dd6/docs/jogos/pulso/README.md). Não reativa Pulso no Intuição.

Os dez tabuleiros originais usam os enunciados originais **1, 3, 8, 23, 34, 46, 50, 55, 56 e 73**, respectivamente. A [tabela de adaptação](campaign-source.json) registra o ID histórico, dimensões, cotas e pistas. O motor prova a unicidade sem importar o gabarito original.

As fases aleatórias partem de trios válidos e removem pistas enquanto mantêm a solução única. As faixas usam grades de 5×3, 6×4, 8×5 e 11×7. Muito difícil exige pressão de dependências pelo menos igual à da fase 10, segundo métrica automatizada, não teste humano.

[Jogar Backbeat](https://luigiscofano.github.io/dot-and-rule/jogar/#game-30).

<details>
<summary>English · Patterns</summary>

### Rules and goal
Place exactly three equally spaced beats in every row. Each column must match the number above it. Mark all other cells ×.

### Controls
Tap to cycle: beat → × (empty) → undecided. Fixed cells cannot change. On a computer, click or focus a control and press Enter; on touchscreens, tap it. The counter to the right of each row shows beats placed out of three, including fixed dots.

### First approach
List the equally spaced triples that fit a row, then compare the columns they use.

### Reasoning skill
Cross-check equal intervals in the rows against exact column totals.

### Symbols and clues
A dot is a beat. A cross confirms empty; a blank cell is undecided. Fixed clues cannot be edited.

### Common mistake
Three beats in a row are not enough if the two gaps differ, even when the column totals match.

### Progression
The original Pulso puzzles progress from simple column quotas to the combined capacity of several columns.

### Advanced approach
Compare the capacity of two or three columns together before choosing the row’s interval.

### Practice board
Before and after · 347873

### Ten original boards (stable IDs)

| # | Size | unfilled cells | |
|---|---|---:|---|
| 01 | 7 × 4 | 24 | Seeded board |
| 02 | 6 × 5 | 25 | Seeded board |
| 03 | 8 × 5 | 34 | Seeded board |
| 04 | 8 × 6 | 42 | Seeded board |
| 05 | 9 × 6 | 47 | Seeded board |
| 06 | 7 × 4 | 24 | Seeded board |
| 07 | 8 × 5 | 33 | Seeded board |
| 08 | 9 × 6 | 47 | Seeded board |
| 09 | 9 × 6 | 47 | Seeded board |
| 10 | 9 × 6 | 47 | Seeded board |

### Sample seed 2026

| # | Size | unfilled cells | |
|---|---|---:|---|
| Easy | 5 × 3 | 8 |  |
| Medium | 6 × 4 | 16 |  |
| Hard | 8 × 5 | 32 |  |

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
Marque exatamente três batidas igualmente espaçadas por linha. Cada coluna deve ter o total indicado acima dela. Marque as demais casas com ×.

### Controles
Toque para alternar: batida → × (vazia) → indecisa. As casas fixas não mudam. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele. O contador à direita de cada linha mostra quantas das três batidas foram colocadas, incluindo os pontos fixos.

### Primeira abordagem
Liste os trios igualmente espaçados que cabem numa linha e compare as colunas que ocupam.

### Raciocínio
Cruze intervalos iguais por linha com cotas exatas por coluna.

### Símbolos e pistas
O ponto é batida, a cruz confirma vazio e o branco indica casa indecisa. As pistas fixas não mudam.

### Erro comum
Ter três batidas não basta se os dois intervalos forem diferentes, mesmo com as cotas certas.

### Progressão
As fases de Pulso progridem de cotas simples à capacidade combinada de várias colunas.

### Estratégia avançada
Compare a capacidade de duas ou três colunas juntas antes de escolher o intervalo da linha.

### Tabuleiro de prática
Antes e depois · 347873

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas a preencher | |
|---|---|---:|---|
| 01 | 7 × 4 | 24 | Tabuleiro semeado |
| 02 | 6 × 5 | 25 | Tabuleiro semeado |
| 03 | 8 × 5 | 34 | Tabuleiro semeado |
| 04 | 8 × 6 | 42 | Tabuleiro semeado |
| 05 | 9 × 6 | 47 | Tabuleiro semeado |
| 06 | 7 × 4 | 24 | Tabuleiro semeado |
| 07 | 8 × 5 | 33 | Tabuleiro semeado |
| 08 | 9 × 6 | 47 | Tabuleiro semeado |
| 09 | 9 × 6 | 47 | Tabuleiro semeado |
| 10 | 9 × 6 | 47 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas a preencher | |
|---|---|---:|---|
| Fácil | 5 × 3 | 8 |  |
| Médio | 6 × 4 | 16 |  |
| Difícil | 8 × 5 | 32 |  |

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
Coloca exactamente tres pulsos equidistantes en cada fila. Cada columna debe cumplir el total indicado arriba. Marca las demás casillas con ×.

### Controles
Toca para alternar: pulso → × (vacía) → indecisa. Las casillas fijas no cambian. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo. El contador a la derecha de cada fila indica cuántos de los tres pulsos se han colocado, incluidos los puntos fijos.

### Primer enfoque
Enumera los tríos equidistantes de una fila y compara sus columnas.

### Razonamiento
Cruza los intervalos de cada fila con los totales exactos de columna.

### Símbolos y pistas
El punto es un pulso; la cruz confirma un vacío; una casilla en blanco aún está sin decidir. Las pistas no se editan.

### Error común
Tres pulsos no bastan si los intervalos difieren, aunque los totales de columna sean correctos.

### Progresión
Los tableros de Pulso pasan de cuotas sencillas a combinar varias columnas.

### Estrategia avanzada
Compara la capacidad conjunta de dos o tres columnas antes de elegir un intervalo en la fila.

### Tablero de práctica
Antes y después · 347873

### Diez tableros originales (ID estables)

| # | Tamaño | casillas por rellenar | |
|---|---|---:|---|
| 01 | 7 × 4 | 24 | Tablero con semilla |
| 02 | 6 × 5 | 25 | Tablero con semilla |
| 03 | 8 × 5 | 34 | Tablero con semilla |
| 04 | 8 × 6 | 42 | Tablero con semilla |
| 05 | 9 × 6 | 47 | Tablero con semilla |
| 06 | 7 × 4 | 24 | Tablero con semilla |
| 07 | 8 × 5 | 33 | Tablero con semilla |
| 08 | 9 × 6 | 47 | Tablero con semilla |
| 09 | 9 × 6 | 47 | Tablero con semilla |
| 10 | 9 × 6 | 47 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas por rellenar | |
|---|---|---:|---|
| Fácil | 5 × 3 | 8 |  |
| Medio | 6 × 4 | 16 |  |
| Difícil | 8 × 5 | 32 |  |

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
Placez exactement trois points régulièrement espacés par ligne. Chaque colonne doit respecter le total inscrit au-dessus. Marquez les autres cases d’une ×.

### Commandes
Touchez pour alterner : point → × (vide) → indécise. Les cases fixes ne changent pas. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande. Le compteur à droite de chaque ligne indique le nombre de points placés sur trois, points fixes compris.

### Première approche
Listez les triplets régulièrement espacés d’une ligne et comparez leurs colonnes.

### Raisonnement
Croisez les écarts réguliers dans les lignes avec les totaux exacts des colonnes.

### Symboles et indices
Un point marque un temps ; une croix confirme le vide ; le blanc reste indécis. Les indices ne changent pas.

### Erreur courante
Trois points ne suffisent pas si les écarts diffèrent, même avec des totaux justes.

### Progression
Les plateaux de Pulso vont des totaux simples à la capacité combinée de plusieurs colonnes.

### Stratégie avancée
Comparez la capacité de deux ou trois colonnes avant de choisir l’écart dans la ligne.

### Plateau d’entraînement
Avant et après · 347873

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases à remplir | |
|---|---|---:|---|
| 01 | 7 × 4 | 24 | Plateau avec graine |
| 02 | 6 × 5 | 25 | Plateau avec graine |
| 03 | 8 × 5 | 34 | Plateau avec graine |
| 04 | 8 × 6 | 42 | Plateau avec graine |
| 05 | 9 × 6 | 47 | Plateau avec graine |
| 06 | 7 × 4 | 24 | Plateau avec graine |
| 07 | 8 × 5 | 33 | Plateau avec graine |
| 08 | 9 × 6 | 47 | Plateau avec graine |
| 09 | 9 × 6 | 47 | Plateau avec graine |
| 10 | 9 × 6 | 47 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases à remplir | |
|---|---|---:|---|
| Facile | 5 × 3 | 8 |  |
| Moyen | 6 × 4 | 16 |  |
| Difficile | 8 × 5 | 32 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
