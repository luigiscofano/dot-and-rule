# 16 · Fold

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/placement.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Position</summary>

### Rules and goal
Place one dot per row and column in each half. Fold along the red line. The clue is the distance between the dots in that row after folding.

### Controls
Tap repeatedly: mark → × (note) → empty. The smaller board reflects the two halves as you play. A double ring means two dots overlap. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Compare corresponding positions across the fold. Measure the gap after folding, not the distance across the unfolded board.

### Reasoning skill
Think in mirrored distances while maintaining one placement per line in each half.

### Symbols and clues
Red axis: fold; row number: post-fold gap; double ring on the folded diagram: overlapping dots.

### Common mistake
Do not measure across the unfolded grid; count columns outward from the fold on each side, then take the difference.

### Progression
As the halves widen, matching distances leave more candidate lanes and different rows compete for the same column.

### Advanced approach
Keep both possible offsets for a nonzero clue until existing column occupations remove one.

### Practice board
Before and after · 347859

### Ten campaign positions

| # | Size | distinct distances | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Reference |
| 02 | 6 × 3 | 2 | Seeded board |
| 03 | 6 × 3 | 2 | Reference |
| 04 | 8 × 4 | 2 | Seeded board |
| 05 | 8 × 4 | 3 | Reference |
| 06 | 8 × 4 | 3 | Seeded board |
| 07 | 10 × 5 | 4 | Reference |
| 08 | 10 × 5 | 5 | Seeded board |
| 09 | 12 × 6 | 3 | Reference |
| 10 | 12 × 6 | 5 | Seeded board |

### Sample seed 2026

| # | Size | distinct distances | |
|---|---|---:|---|
| Easy | 8 × 4 | 2 |  |
| Medium | 10 × 5 | 4 |  |
| Hard | 12 × 6 | 3 |  |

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
Marque um ponto por linha e coluna em cada metade. Dobre no eixo vermelho. A pista é a distância entre os pontos daquela linha depois da dobra.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. A grade menor mostra as metades refletidas conforme você joga. Um anel duplo significa que dois pontos se sobrepõem. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Compare as posições correspondentes ao dobrar. Meça a distância depois da dobra, não na grade aberta.

### Raciocínio
Pense em distâncias espelhadas sem perder o limite de um ponto por linha e coluna em cada metade.

### Símbolos e pistas
Eixo vermelho: dobra; número da linha: distância após dobrar; anel duplo na projeção: pontos sobrepostos.

### Erro comum
Não meça pela grade aberta; conte colunas a partir da dobra em cada lado e tire a diferença.

### Progressão
À medida que as metades crescem, uma distância admite mais faixas e linhas disputam as mesmas colunas.

### Estratégia avançada
Mantenha os dois deslocamentos de uma pista não nula até as colunas já ocupadas eliminarem um deles.

### Tabuleiro de prática
Antes e depois · 347859

### Dez posições da campanha

| # | Tamanho | distâncias distintas | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Referência |
| 02 | 6 × 3 | 2 | Tabuleiro semeado |
| 03 | 6 × 3 | 2 | Referência |
| 04 | 8 × 4 | 2 | Tabuleiro semeado |
| 05 | 8 × 4 | 3 | Referência |
| 06 | 8 × 4 | 3 | Tabuleiro semeado |
| 07 | 10 × 5 | 4 | Referência |
| 08 | 10 × 5 | 5 | Tabuleiro semeado |
| 09 | 12 × 6 | 3 | Referência |
| 10 | 12 × 6 | 5 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | distâncias distintas | |
|---|---|---:|---|
| Fácil | 8 × 4 | 2 |  |
| Médio | 10 × 5 | 4 |  |
| Difícil | 12 × 6 | 3 |  |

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
Coloca un punto por fila y columna en cada mitad. Dobla por el eje rojo. Cada pista indica la distancia entre los puntos de su fila tras el pliegue.

### Controles
Toca varias veces: marca → × (nota) → vacío. El tablero pequeño refleja las dos mitades mientras juegas. Un anillo doble indica que dos puntos coinciden. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Compara las posiciones correspondientes al doblar. Mide la distancia después de doblar, no con el tablero abierto.

### Razonamiento
Piensa en distancias reflejadas sin perder el límite de un punto por fila y columna en cada mitad.

### Símbolos y pistas
Eje rojo: pliegue; número de fila: separación tras plegar; anillo doble en la proyección: puntos superpuestos.

### Error común
No midas sobre la cuadrícula abierta; cuenta columnas desde el pliegue a cada lado y toma la diferencia.

### Progresión
Al ensancharse las mitades, cada distancia admite más franjas y varias filas compiten por una misma columna.

### Estrategia avanzada
Conserva los dos desplazamientos de una pista no nula hasta que las columnas ocupadas eliminen uno.

### Tablero de práctica
Antes y después · 347859

### Diez posiciones de la campaña

| # | Tamaño | distancias distintas | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Referencia |
| 02 | 6 × 3 | 2 | Tablero con semilla |
| 03 | 6 × 3 | 2 | Referencia |
| 04 | 8 × 4 | 2 | Tablero con semilla |
| 05 | 8 × 4 | 3 | Referencia |
| 06 | 8 × 4 | 3 | Tablero con semilla |
| 07 | 10 × 5 | 4 | Referencia |
| 08 | 10 × 5 | 5 | Tablero con semilla |
| 09 | 12 × 6 | 3 | Referencia |
| 10 | 12 × 6 | 5 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | distancias distintas | |
|---|---|---:|---|
| Fácil | 8 × 4 | 2 |  |
| Medio | 10 × 5 | 4 |  |
| Difícil | 12 × 6 | 3 |  |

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
Placez un point par ligne et par colonne dans chaque moitié. Pliez le long de l’axe rouge. L’indice donne la distance entre les points de la ligne après le pliage.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. La petite grille reflète les deux moitiés pendant la partie. Un double cercle indique que deux points se superposent. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comparez les positions correspondantes au pli. Mesurez l’écart après le pli, pas sur le plateau ouvert.

### Raisonnement
Raisonnez en distances réfléchies tout en gardant un point par ligne et par colonne dans chaque moitié.

### Symboles et indices
Axe rouge : pli ; nombre de ligne : écart après pliage ; cercle double sur le schéma : points superposés.

### Erreur courante
Ne mesurez pas sur la grille ouverte : comptez les colonnes depuis le pli de chaque côté, puis prenez l’écart.

### Progression
Quand les moitiés s’élargissent, les écarts acceptent plus de colonnes candidates et les lignes se les disputent.

### Stratégie avancée
Gardez les deux décalages possibles pour un indice non nul jusqu’à ce qu’une colonne occupée en élimine un.

### Plateau d’entraînement
Avant et après · 347859

### Dix positions de campagne

| # | Taille | distances distinctes | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Référence |
| 02 | 6 × 3 | 2 | Plateau avec graine |
| 03 | 6 × 3 | 2 | Référence |
| 04 | 8 × 4 | 2 | Plateau avec graine |
| 05 | 8 × 4 | 3 | Référence |
| 06 | 8 × 4 | 3 | Plateau avec graine |
| 07 | 10 × 5 | 4 | Référence |
| 08 | 10 × 5 | 5 | Plateau avec graine |
| 09 | 12 × 6 | 3 | Référence |
| 10 | 12 × 6 | 5 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | distances distinctes | |
|---|---|---:|---|
| Facile | 8 × 4 | 2 |  |
| Moyen | 10 × 5 | 4 |  |
| Difficile | 12 × 6 | 3 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
