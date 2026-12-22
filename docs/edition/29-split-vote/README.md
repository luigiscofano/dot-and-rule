# 29 · Split Vote

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/split-vote.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Fill with ● and △. Each clue covers the four surrounding cells: three of the symbol shown, or two of each for =.

### Controls
Press the same cell to cycle: dot, triangle, then blank. Choose a symbol first only to place it directly in the next cell. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Compare two overlapping clues. Remove their shared cells mentally to see what each clue tells you about its own cells.

### Reasoning skill
Compare overlapping four-cell quotas.

### Symbols and clues
Fill cells with ● or △; a circle or triangle clue asks for three of its own symbol; = asks for two of each.

### Common mistake
An equals clue constrains the whole four-cell block; it does not require matching diagonals or any particular arrangement.

### Progression
Begin by completing a nearly full clue. Later, overlapping blocks leave several cells open at once; comparing their quotas can force symbols far from the initial givens.

### Advanced approach
Express every clue as a count of filled circles out of four: a circle means three, a triangle means one, and an equals sign means two. Subtract the quotas of two adjacent clues; their shared cells cancel. A difference of two then forces both private cells of the higher-count block to be circles and both private cells of the other to be triangles.

### Practice board
Before and after · 347872

### Ten original boards (stable IDs)

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 4 × 4 | 7 | Seeded board |
| 03 | 4 × 4 | 10 | Reference |
| 04 | 4 × 4 | 11 | Seeded board |
| 05 | 4 × 4 | 12 | Reference |
| 06 | 5 × 5 | 16 | Seeded board |
| 07 | 5 × 5 | 20 | Reference |
| 08 | 6 × 6 | 26 | Seeded board |
| 09 | 6 × 6 | 32 | Reference |
| 10 | 7 × 7 | 39 | Seeded board |

### Sample seed 2026

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 3 × 3 | 4 |  |
| Medium | 4 × 4 | 9 |  |
| Hard | 5 × 5 | 16 |  |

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
Preencha com ● e △. Cada pista vale para as quatro casas ao redor: três do símbolo mostrado, ou dois de cada para =.

### Controles
Acione a mesma casa para alternar: ponto, triângulo e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Compare duas pistas que se sobrepõem. Desconte mentalmente as casas em comum para entender o que cada pista diz sobre as suas casas exclusivas.

### Raciocínio
Compare totais em blocos sobrepostos de quatro casas.

### Símbolos e pistas
Preencha as casas com ● ou △; pista de círculo ou triângulo pede três do seu símbolo; = pede duas de cada.

### Erro comum
O sinal de igual restringe o bloco inteiro de quatro casas; não exige diagonais iguais nem um arranjo específico.

### Progressão
Comece completando uma pista quase satisfeita. Depois, blocos sobrepostos deixam várias casas livres de uma vez; comparar suas metas pode forçar símbolos longe dos dados iniciais.

### Estratégia avançada
Converta cada pista em uma contagem de círculos cheios entre quatro casas: círculo vale três, triângulo vale um e o sinal de igual vale dois. Subtraia as metas de duas pistas adjacentes; as casas comuns se anulam. Uma diferença de dois força as duas casas exclusivas do bloco de maior contagem a serem círculos e as duas do outro a serem triângulos.

### Tabuleiro de prática
Antes e depois · 347872

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 4 × 4 | 7 | Tabuleiro semeado |
| 03 | 4 × 4 | 10 | Referência |
| 04 | 4 × 4 | 11 | Tabuleiro semeado |
| 05 | 4 × 4 | 12 | Referência |
| 06 | 5 × 5 | 16 | Tabuleiro semeado |
| 07 | 5 × 5 | 20 | Referência |
| 08 | 6 × 6 | 26 | Tabuleiro semeado |
| 09 | 6 × 6 | 32 | Referência |
| 10 | 7 × 7 | 39 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Médio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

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
Rellena con ● y △. Cada pista abarca las cuatro casillas de alrededor: tres del símbolo indicado, o dos de cada para =.

### Controles
Pulsa la misma casilla para alternar: punto, triángulo y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Compara dos pistas que se superponen. Descuenta mentalmente las casillas comunes para ver qué dice cada pista de sus casillas exclusivas.

### Razonamiento
Compara totales en bloques superpuestos de cuatro casillas.

### Símbolos y pistas
Rellena con ● o △; una pista de círculo o triángulo pide tres de su símbolo; = pide dos de cada.

### Error común
El signo igual restringe el bloque completo de cuatro casillas; no exige diagonales iguales ni ninguna disposición concreta.

### Progresión
Empieza completando una pista casi resuelta. Más adelante, los bloques superpuestos dejan varias casillas abiertas a la vez; comparar sus metas puede forzar símbolos lejos de los datos iniciales.

### Estrategia avanzada
Convierte cada pista en una cuenta de círculos llenos entre cuatro casillas: círculo significa tres, triángulo significa uno y el signo igual significa dos. Resta las metas de dos pistas adyacentes; las casillas comunes se cancelan. Una diferencia de dos obliga a que las dos casillas exclusivas del bloque mayor sean círculos y las otras dos sean triángulos.

### Tablero de práctica
Antes y después · 347872

### Diez tableros originales (ID estables)

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 4 × 4 | 7 | Tablero con semilla |
| 03 | 4 × 4 | 10 | Referencia |
| 04 | 4 × 4 | 11 | Tablero con semilla |
| 05 | 4 × 4 | 12 | Referencia |
| 06 | 5 × 5 | 16 | Tablero con semilla |
| 07 | 5 × 5 | 20 | Referencia |
| 08 | 6 × 6 | 26 | Tablero con semilla |
| 09 | 6 × 6 | 32 | Referencia |
| 10 | 7 × 7 | 39 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Medio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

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
Remplissez la grille avec ● et △. Chaque indice concerne les quatre cases voisines : trois du symbole indiqué, ou deux de chaque pour =.

### Commandes
Actionnez la même case pour alterner : point, triangle, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comparez deux indices qui se recouvrent. Retranchez mentalement les cases communes pour isoler ce que dit chaque indice sur ses cases propres.

### Raisonnement
Comparez les quotas de blocs de quatre cases qui se recouvrent.

### Symboles et indices
Remplissez avec ● ou △ ; un indice cercle ou triangle demande trois de son symbole ; = en demande deux de chaque.

### Erreur courante
Le signe égal s’applique au bloc entier de quatre cases ; il n’impose ni diagonales identiques ni disposition particulière.

### Progression
Commencez par compléter un indice presque satisfait. Ensuite, plusieurs cases de blocs superposés restent libres à la fois ; comparer les quotas peut imposer des symboles loin des données initiales.

### Stratégie avancée
Exprimez chaque indice en nombre de cercles pleins parmi quatre cases : cercle signifie trois, triangle signifie un, égal signifie deux. Soustrayez les objectifs de deux indices adjacents : les cases communes s’annulent. Un écart de deux impose des cercles dans les deux cases propres au bloc le plus riche en cercles, et des triangles dans les deux autres.

### Plateau d’entraînement
Avant et après · 347872

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 4 × 4 | 7 | Plateau avec graine |
| 03 | 4 × 4 | 10 | Référence |
| 04 | 4 × 4 | 11 | Plateau avec graine |
| 05 | 4 × 4 | 12 | Référence |
| 06 | 5 × 5 | 16 | Plateau avec graine |
| 07 | 5 × 5 | 20 | Référence |
| 08 | 6 × 6 | 26 | Plateau avec graine |
| 09 | 6 × 6 | 32 | Référence |
| 10 | 7 × 7 | 39 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 3 × 3 | 4 |  |
| Moyen | 4 × 4 | 9 |  |
| Difficile | 5 × 5 | 16 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
