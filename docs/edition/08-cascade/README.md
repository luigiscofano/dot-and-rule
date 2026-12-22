# 08 · Cascade

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/deductions.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Each lower shape comes from the two above. If they differ, use the missing shape. If they match, take the next shape in the cycle.

### Controls
Press the same cell to cycle: dot, triangle, square, then blank. Choose a symbol first only to place it directly in the next cell. Printed shapes can also give clues upwards. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Read two parents and the child directly below them. Equal parents cycle to the next symbol; different parents produce the missing symbol.

### Reasoning skill
Infer a local rule in either direction

### Symbols and clues
Dot, triangle and square: cycle; fixed symbols: clues; blank cells: assignments.

### Common mistake
Equal inputs do not copy their symbol: use the next symbol in the cycle.

### Progression
Sparse upper rows invite inference from fixed symbols farther down.

### Advanced approach
When a lower symbol is fixed, list the pairs that produce it. Intersect this set with the pairs allowed by its neighbour before guessing either parent.

### Practice board
Before and after · 347851

### Ten original boards (stable IDs)

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 rows | 3 | Reference |
| 02 | 4 rows | 5 | Seeded board |
| 03 | 4 rows | 6 | Reference |
| 04 | 4 rows | 6 | Seeded board |
| 05 | 5 rows | 10 | Reference |
| 06 | 5 rows | 10 | Seeded board |
| 07 | 6 rows | 14 | Reference |
| 08 | 7 rows | 18 | Seeded board |
| 09 | 7 rows | 20 | Reference |
| 10 | 8 rows | 28 | Seeded board |

### Sample seed 2026

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 4 rows | 5 |  |
| Medium | 5 rows | 9 |  |
| Hard | 7 rows | 20 |  |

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
Cada símbolo de baixo vem dos dois acima. Se forem diferentes, use o que falta. Se forem iguais, avance no ciclo.

### Controles
Acione a mesma casa para alternar: ponto, triângulo, quadrado e vazio. Escolha um símbolo antes apenas para aplicá-lo direto na próxima casa. Os símbolos impressos também dão pistas para cima. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Leia os dois pais e a peça abaixo deles. Pais iguais avançam para o próximo símbolo; diferentes produzem o símbolo que falta.

### Raciocínio
Deduza uma regra local nos dois sentidos

### Símbolos e pistas
Ponto, triângulo e quadrado: ciclo; símbolos fixos: pistas; casas vazias: valores a escolher.

### Erro comum
Entradas iguais não copiam o símbolo: use o próximo do ciclo.

### Progressão
Linhas superiores pouco preenchidas pedem inferência a partir das pistas de baixo.

### Estratégia avançada
Quando um símbolo de baixo está fixo, liste os pares que o produzem. Cruze essa lista com os pares permitidos pelo vizinho antes de tentar um dos símbolos de cima.

### Tabuleiro de prática
Antes e depois · 347851

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 linhas | 3 | Referência |
| 02 | 4 linhas | 5 | Tabuleiro semeado |
| 03 | 4 linhas | 6 | Referência |
| 04 | 4 linhas | 6 | Tabuleiro semeado |
| 05 | 5 linhas | 10 | Referência |
| 06 | 5 linhas | 10 | Tabuleiro semeado |
| 07 | 6 linhas | 14 | Referência |
| 08 | 7 linhas | 18 | Tabuleiro semeado |
| 09 | 7 linhas | 20 | Referência |
| 10 | 8 linhas | 28 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 4 linhas | 5 |  |
| Médio | 5 linhas | 9 |  |
| Difícil | 7 linhas | 20 |  |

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
Cada figura de abajo depende de las dos de arriba. Si son distintas, pon la que falta. Si son iguales, avanza en el ciclo.

### Controles
Pulsa la misma casilla para alternar: punto, triángulo, cuadrado y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Las figuras impresas también dan pistas hacia arriba. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Lee los dos padres y la pieza de abajo. Si coinciden, pasa al símbolo siguiente; si no, usa el símbolo que falta.

### Razonamiento
Deduce una regla local en ambas direcciones

### Símbolos y pistas
Punto, triángulo y cuadrado: ciclo; símbolos fijos: pistas; casillas vacías: valores.

### Error común
Las entradas iguales no copian el símbolo: usa el siguiente del ciclo.

### Progresión
Las filas superiores poco llenas invitan a deducir desde las pistas inferiores.

### Estrategia avanzada
Cuando un símbolo inferior está fijado, enumera los pares que lo producen. Cruza esa lista con los pares que permite su vecino antes de adivinar un símbolo superior.

### Tablero de práctica
Antes y después · 347851

### Diez tableros originales (ID estables)

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 filas | 3 | Referencia |
| 02 | 4 filas | 5 | Tablero con semilla |
| 03 | 4 filas | 6 | Referencia |
| 04 | 4 filas | 6 | Tablero con semilla |
| 05 | 5 filas | 10 | Referencia |
| 06 | 5 filas | 10 | Tablero con semilla |
| 07 | 6 filas | 14 | Referencia |
| 08 | 7 filas | 18 | Tablero con semilla |
| 09 | 7 filas | 20 | Referencia |
| 10 | 8 filas | 28 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 4 filas | 5 |  |
| Medio | 5 filas | 9 |  |
| Difícil | 7 filas | 20 |  |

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
Chaque forme dépend des deux au-dessus. Si elles diffèrent, prenez la forme manquante. Si elles sont identiques, avancez dans le cycle.

### Commandes
Actionnez la même case pour alterner : point, triangle, carré, puis vide. Choisissez d’abord un symbole seulement pour le placer directement dans la prochaine case. Les formes imprimées donnent aussi des indices vers le haut. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Lisez les deux parents et la pièce juste dessous. S’ils sont identiques, prenez le symbole suivant ; sinon, prenez le symbole manquant.

### Raisonnement
Déduisez une règle locale dans les deux sens

### Symboles et indices
Point, triangle et carré : cycle ; symboles fixes : indices ; cases vides : valeurs à choisir.

### Erreur courante
Des entrées identiques ne se recopient pas : prenez le symbole suivant du cycle.

### Progression
Des rangées supérieures peu remplies invitent à déduire à partir des indices du bas.

### Stratégie avancée
Lorsqu’un symbole inférieur est fixé, listez les paires qui le produisent. Croisez cette liste avec les paires permises par son voisin avant de proposer un symbole supérieur.

### Plateau d’entraînement
Avant et après · 347851

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 rangées | 3 | Référence |
| 02 | 4 rangées | 5 | Plateau avec graine |
| 03 | 4 rangées | 6 | Référence |
| 04 | 4 rangées | 6 | Plateau avec graine |
| 05 | 5 rangées | 10 | Référence |
| 06 | 5 rangées | 10 | Plateau avec graine |
| 07 | 6 rangées | 14 | Référence |
| 08 | 7 rangées | 18 | Plateau avec graine |
| 09 | 7 rangées | 20 | Référence |
| 10 | 8 rangées | 28 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 4 rangées | 5 |  |
| Moyen | 5 rangées | 9 |  |
| Difficile | 7 rangées | 20 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
