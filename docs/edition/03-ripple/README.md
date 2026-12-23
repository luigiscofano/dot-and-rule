# 03 · Ripple

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/deductions.mjs)

[![Practice board: before and after](practice.png)](practice.png)

**Current digital edition:** the displayed dot target is the exact minimum compatible with every clue; the campaign retains all 100 stable IDs but is ordered by recalibrated difficulty. The printed manual and practice image below document the original edition, before the minimum-cardinality recalibration.

**Edição digital atual:** o contador exibe o mínimo exato de pontos que satisfaz todas as pistas; os 100 IDs de fase permanecem, com dificuldades recalibradas. O manual e a imagem impressa abaixo registram a edição original, anterior a essa revisão.

**Edición digital actual:** el contador muestra el mínimo exacto; las 100 fases mantienen sus identificadores y una dificultad recalibrada. El manual y la imagen son de la edición original.

**Édition numérique actuelle :** le compteur indique le minimum exact ; les 100 niveaux conservent leurs identifiants et une difficulté recalibrée. Le manuel et l’image correspondent à l’édition originale.

<details>
<summary>English · Position</summary>

### Rules and goal
Find the hidden dots. A clue is its distance to the nearest dot, counting side steps even across clues.

### Controls
Tap repeatedly: mark → × (note) → empty. Dots cannot be closer to a clue than the distance it shows. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Use distance along rows and columns, not diagonals. Compare the possible locations nearest to each numbered clue.

### Reasoning skill
Distance and exclusion

### Symbols and clues
Numbers: nearest-dot distances; crosses: impossible cells; counter: dots found.

### Common mistake
A clue is not a wall and is never a place to mark a hidden dot.

### Progression
Overlapping distance bands require combining deductions across clues.

### Advanced approach
A large clue rules out every cell closer than its number. Cross these forbidden zones before looking for a dot that can satisfy two clues at once.

### Practice board
Before and after · 347846

### Ten original boards (stable IDs)

| # | Size | hidden dots | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 3 | Reference |
| 04 | 5 × 5 | 3 | Seeded board |
| 05 | 5 × 5 | 4 | Reference |
| 06 | 5 × 5 | 4 | Seeded board |
| 07 | 6 × 6 | 4 | Reference |
| 08 | 6 × 6 | 4 | Seeded board |
| 09 | 6 × 6 | 5 | Reference |
| 10 | 6 × 6 | 5 | Seeded board |

### Sample seed 2026

| # | Size | hidden dots | |
|---|---|---:|---|
| Easy | 4 × 4 | 3 |  |
| Medium | 5 × 5 | 4 |  |
| Hard | 6 × 6 | 6 |  |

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
Encontre os pontos ocultos. Cada pista indica a distância ao ponto mais próximo; conte passos pelos lados, inclusive sobre pistas.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Um ponto não pode ficar mais perto da pista que a distância indicada. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Conte a distância por linhas e colunas, não pelas diagonais. Compare as posições possíveis mais próximas de cada pista numérica.

### Raciocínio
Distância e exclusão

### Símbolos e pistas
Números: distâncias ao ponto mais próximo; cruzes: casas impossíveis; contador: pontos encontrados.

### Erro comum
Uma pista não é parede nem casa em que se pode marcar um ponto oculto.

### Progressão
Faixas de distância sobrepostas exigem combinar deduções de várias pistas.

### Estratégia avançada
Uma pista alta exclui todas as casas mais próximas que seu número. Cruze essas zonas proibidas antes de buscar um ponto que atenda duas pistas de uma vez.

### Tabuleiro de prática
Antes e depois · 347846

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | pontos ocultos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 3 | Referência |
| 04 | 5 × 5 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 4 | Referência |
| 06 | 5 × 5 | 4 | Tabuleiro semeado |
| 07 | 6 × 6 | 4 | Referência |
| 08 | 6 × 6 | 4 | Tabuleiro semeado |
| 09 | 6 × 6 | 5 | Referência |
| 10 | 6 × 6 | 5 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | pontos ocultos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Médio | 5 × 5 | 4 |  |
| Difícil | 6 × 6 | 6 |  |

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
Encuentra los puntos ocultos. Cada pista indica la distancia al punto más cercano; cuenta pasos por los lados, incluso sobre pistas.

### Controles
Toca varias veces: marca → × (nota) → vacío. Un punto no puede estar más cerca de una pista que la distancia indicada. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Cuenta la distancia por filas y columnas, no en diagonal. Compara las posiciones posibles más cercanas a cada pista numérica.

### Razonamiento
Distancia y exclusión

### Símbolos y pistas
Números: distancias al punto más cercano; cruces: casillas imposibles; contador: puntos hallados.

### Error común
Una pista no es una pared ni una casilla donde marcar un punto oculto.

### Progresión
Las franjas de distancia superpuestas obligan a combinar deducciones de varias pistas.

### Estrategia avanzada
Una pista alta descarta todas las casillas más cercanas que su número. Cruza estas zonas prohibidas antes de buscar un punto que satisfaga dos pistas al mismo tiempo.

### Tablero de práctica
Antes y después · 347846

### Diez tableros originales (ID estables)

| # | Tamaño | puntos ocultos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 3 | Referencia |
| 04 | 5 × 5 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 4 | Referencia |
| 06 | 5 × 5 | 4 | Tablero con semilla |
| 07 | 6 × 6 | 4 | Referencia |
| 08 | 6 × 6 | 4 | Tablero con semilla |
| 09 | 6 × 6 | 5 | Referencia |
| 10 | 6 × 6 | 5 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | puntos ocultos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Medio | 5 × 5 | 4 |  |
| Difícil | 6 × 6 | 6 |  |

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
Trouvez les points cachés. Chaque indice donne la distance jusqu’au point le plus proche, en passant par les côtés, même sur les indices.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Un point ne peut pas être plus proche d’un indice que la distance indiquée. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comptez la distance par lignes et colonnes, sans diagonale. Comparez les positions possibles les plus proches de chaque indice chiffré.

### Raisonnement
Distance et exclusion

### Symboles et indices
Nombres : distances au point le plus proche ; croix : cases impossibles ; compteur : points trouvés.

### Erreur courante
Un indice n’est ni un mur ni une case où placer un point caché.

### Progression
Les bandes de distance superposées exigent de combiner les déductions de plusieurs indices.

### Stratégie avancée
Un grand indice exclut toute case plus proche que son nombre. Croisez ces zones interdites avant de chercher un point satisfaisant deux indices à la fois.

### Plateau d’entraînement
Avant et après · 347846

### Dix plateaux d’origine (identifiants stables)

| # | Taille | points cachés | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 3 | Référence |
| 04 | 5 × 5 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 4 | Référence |
| 06 | 5 × 5 | 4 | Plateau avec graine |
| 07 | 6 × 6 | 4 | Référence |
| 08 | 6 × 6 | 4 | Plateau avec graine |
| 09 | 6 × 6 | 5 | Référence |
| 10 | 6 × 6 | 5 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | points cachés | |
|---|---|---:|---|
| Facile | 4 × 4 | 3 |  |
| Moyen | 5 × 5 | 4 |  |
| Difficile | 6 × 6 | 6 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
