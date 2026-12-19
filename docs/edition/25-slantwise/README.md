# 25 · Slantwise

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/deductions.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Draw one diagonal per cell. Each corner number counts the diagonal ends meeting there.

### Controls
Press the same cell to cycle: descending, ascending, then blank. Choose a symbol first only to place it directly in the next cell. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
A zero corner excludes every diagonal that would touch it. Check each new slash against both endpoints.

### Reasoning skill
Propagate constraints across shared vertices.

### Symbols and clues
The two slash directions are the cell choices; vertex numbers count ends touching them.

### Common mistake
A diagonal touches two corners, not four. Do not reject a loop simply because it is a loop; the rules only prescribe one stroke per cell and the numbered counts.

### Progression
Start from corner or edge clues with few adjacent cells. Later, connect deductions through interior vertices where several unfinished cells can still contribute.

### Advanced approach
At a numbered vertex, subtract the ends already drawn from the clue, then count the undecided cells that can still reach it. If the counts match, all those cells must contribute; if none are needed, every remaining diagonal must turn away. Check the other end of each forced stroke next.

### Practice board
Before and after · 347868

### Ten campaign positions

| # | Size | solver deductions | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Reference |
| 02 | 3 × 3 | 9 | Seeded board |
| 03 | 3 × 3 | 9 | Reference |
| 04 | 4 × 4 | 16 | Seeded board |
| 05 | 4 × 4 | 16 | Reference |
| 06 | 5 × 5 | 25 | Seeded board |
| 07 | 5 × 5 | 25 | Reference |
| 08 | 6 × 6 | 36 | Seeded board |
| 09 | 6 × 6 | 36 | Reference |
| 10 | 7 × 7 | 49 | Seeded board |

### Sample seed 2026

| # | Size | solver deductions | |
|---|---|---:|---|
| Easy | 3 × 3 | 9 |  |
| Medium | 4 × 4 | 16 |  |
| Hard | 5 × 5 | 25 |  |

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
Trace uma diagonal por casa. O número de cada canto conta quantas pontas chegam ali.

### Controles
Acione a mesma casa para alternar: descendente, ascendente e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Um vértice com zero elimina toda diagonal que o tocaria. Confira as duas pontas de cada novo traço.

### Raciocínio
Propague restrições por vértices compartilhados.

### Símbolos e pistas
As duas inclinações de traço são as opções da casa; os números dos vértices contam pontas que os tocam.

### Erro comum
Uma diagonal toca dois vértices, não quatro. Não descarte um ciclo só por ser um ciclo: as regras exigem um traço por casa e o cumprimento das contagens numeradas.

### Progressão
Comece pelos cantos e bordas com poucas casas vizinhas. Depois, conecte deduções pelos vértices internos, onde várias casas indecisas ainda podem contribuir.

### Estratégia avançada
Num vértice numerado, subtraia da pista as pontas já desenhadas e conte as casas indecisas que ainda podem tocá-lo. Se os números coincidirem, todas elas precisam contribuir; se não faltar nenhuma ponta, todas as diagonais restantes devem se afastar. Depois, confira a outra ponta de cada traço forçado.

### Tabuleiro de prática
Antes e depois · 347868

### Dez posições da campanha

| # | Tamanho | deduções do solucionador | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Referência |
| 02 | 3 × 3 | 9 | Tabuleiro semeado |
| 03 | 3 × 3 | 9 | Referência |
| 04 | 4 × 4 | 16 | Tabuleiro semeado |
| 05 | 4 × 4 | 16 | Referência |
| 06 | 5 × 5 | 25 | Tabuleiro semeado |
| 07 | 5 × 5 | 25 | Referência |
| 08 | 6 × 6 | 36 | Tabuleiro semeado |
| 09 | 6 × 6 | 36 | Referência |
| 10 | 7 × 7 | 49 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | deduções do solucionador | |
|---|---|---:|---|
| Fácil | 3 × 3 | 9 |  |
| Médio | 4 × 4 | 16 |  |
| Difícil | 5 × 5 | 25 |  |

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
Traza una diagonal por casilla. Cada número cuenta los extremos que llegan a esa esquina.

### Controles
Pulsa la misma casilla para alternar: descendente, ascendente y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Un vértice con cero descarta toda diagonal que lo tocaría. Comprueba ambos extremos de cada trazo nuevo.

### Razonamiento
Propaga restricciones mediante vértices compartidos.

### Símbolos y pistas
Las dos inclinaciones de trazo son las opciones de la casilla; los números en los vértices cuentan los extremos que los tocan.

### Error común
Una diagonal toca dos vértices, no cuatro. No descartes un ciclo por ser un ciclo: las reglas solo exigen un trazo por casilla y respetar los recuentos numerados.

### Progresión
Empieza por esquinas y bordes con pocas casillas vecinas. Después, encadena deducciones en los vértices interiores donde aún pueden contribuir varias casillas.

### Estrategia avanzada
En un vértice numerado, resta de la pista los extremos ya dibujados y cuenta las casillas sin decidir que aún podrían tocarlo. Si ambas cifras coinciden, todas deben contribuir; si no falta ningún extremo, todas las diagonales restantes deben alejarse. Luego revisa el otro extremo de cada trazo obligado.

### Tablero de práctica
Antes y después · 347868

### Diez posiciones de la campaña

| # | Tamaño | deducciones del solucionador | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Referencia |
| 02 | 3 × 3 | 9 | Tablero con semilla |
| 03 | 3 × 3 | 9 | Referencia |
| 04 | 4 × 4 | 16 | Tablero con semilla |
| 05 | 4 × 4 | 16 | Referencia |
| 06 | 5 × 5 | 25 | Tablero con semilla |
| 07 | 5 × 5 | 25 | Referencia |
| 08 | 6 × 6 | 36 | Tablero con semilla |
| 09 | 6 × 6 | 36 | Referencia |
| 10 | 7 × 7 | 49 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | deducciones del solucionador | |
|---|---|---:|---|
| Fácil | 3 × 3 | 9 |  |
| Medio | 4 × 4 | 16 |  |
| Difícil | 5 × 5 | 25 |  |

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
Tracez une diagonale par case. Chaque nombre indique combien d’extrémités se rejoignent à ce sommet.

### Commandes
Actionnez la même case pour alterner : descendante, montante, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Un sommet à zéro exclut toute diagonale qui le toucherait. Vérifiez les deux extrémités de chaque nouveau trait.

### Raisonnement
Propagez les contraintes par les sommets partagés.

### Symboles et indices
Les deux inclinaisons sont les choix de la case ; les nombres aux sommets comptent les extrémités qui les touchent.

### Erreur courante
Une diagonale touche deux sommets, pas quatre. N’écartez pas une boucle pour elle-même : les règles exigent un trait par case et le respect des comptes affichés.

### Progression
Commencez par les coins et les bords avec peu de cases voisines. Ensuite, reliez les déductions par les sommets intérieurs auxquels plusieurs cases indécises peuvent encore contribuer.

### Stratégie avancée
À un sommet numéroté, retranchez de l’indice les extrémités déjà tracées et comptez les cases indécises encore capables de l’atteindre. Si les deux nombres coïncident, toutes doivent contribuer ; s’il ne manque aucune extrémité, écartez toutes les diagonales restantes du sommet. Vérifiez ensuite l’autre extrémité de chaque trait imposé.

### Plateau d’entraînement
Avant et après · 347868

### Dix positions de campagne

| # | Taille | déductions du solveur | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Référence |
| 02 | 3 × 3 | 9 | Plateau avec graine |
| 03 | 3 × 3 | 9 | Référence |
| 04 | 4 × 4 | 16 | Plateau avec graine |
| 05 | 4 × 4 | 16 | Référence |
| 06 | 5 × 5 | 25 | Plateau avec graine |
| 07 | 5 × 5 | 25 | Référence |
| 08 | 6 × 6 | 36 | Plateau avec graine |
| 09 | 6 × 6 | 36 | Référence |
| 10 | 7 × 7 | 49 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | déductions du solveur | |
|---|---|---:|---|
| Facile | 3 × 3 | 9 |  |
| Moyen | 4 × 4 | 16 |  |
| Difficile | 5 × 5 | 25 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
