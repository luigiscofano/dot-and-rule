# 06 · Inflow

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/inflow.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Direct every node to zero along the channels. A numbered node must be exactly that many edges from zero.

### Controls
Tap a node to cycle clockwise through its channels, or choose two adjacent nodes to link them. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Establish the route to zero from nearby nodes first. If two routes merge, they share every remaining edge.

### Reasoning skill
Follow distances on a directed graph

### Symbols and clues
Zero: sole destination; channels: permitted edges; arrows: direction; numbers: exact distances.

### Common mistake
Reaching zero is necessary but does not satisfy a clue of four if the route uses three or five edges.

### Progression
More junctions couple route lengths that initially appear independent.

### Advanced approach
At a junction work backwards from zero. After two routes merge, their remaining distance is identical; a candidate direction that violates either numbered route cannot work.

### Practice board
Before and after · 347849

### Ten original boards (stable IDs)

| # | Size | junctions | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 3 × 3 | 4 | Seeded board |
| 03 | 4 × 3 | 7 | Reference |
| 04 | 4 × 3 | 5 | Seeded board |
| 05 | 4 × 3 | 4 | Reference |
| 06 | 4 × 4 | 6 | Seeded board |
| 07 | 4 × 4 | 8 | Reference |
| 08 | 5 × 4 | 14 | Seeded board |
| 09 | 5 × 5 | 14 | Reference |
| 10 | 6 × 5 | 17 | Seeded board |

### Sample seed 2026

| # | Size | junctions | |
|---|---|---:|---|
| Easy | 3 × 3 | 2 |  |
| Medium | 4 × 4 | 6 |  |
| Hard | 5 × 5 | 14 |  |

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
Oriente todos os nós até o zero pelos canais. Um número indica quantas arestas separam aquele nó do zero.

### Controles
Toque em um nó para percorrer seus canais em sentido horário ou selecione dois nós vizinhos para ligá-los. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Resolva primeiro a rota dos nós próximos do zero. Se duas rotas se unem, elas compartilham todas as arestas restantes.

### Raciocínio
Acompanhe distâncias em grafo dirigido

### Símbolos e pistas
Zero: único destino; canais: arestas permitidas; setas: sentido; números: distâncias exatas.

### Erro comum
Chegar ao zero é necessário, mas não atende a pista quatro se a rota usar três ou cinco arestas.

### Progressão
Mais junções fazem rotas aparentemente independentes compartilharem restrições.

### Estratégia avançada
Numa junção, raciocine de trás para a frente, a partir do zero. Depois que duas rotas se unem, a distância restante é a mesma; uma direção que contradiga qualquer uma das pistas não serve.

### Tabuleiro de prática
Antes e depois · 347849

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | junções | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 3 × 3 | 4 | Tabuleiro semeado |
| 03 | 4 × 3 | 7 | Referência |
| 04 | 4 × 3 | 5 | Tabuleiro semeado |
| 05 | 4 × 3 | 4 | Referência |
| 06 | 4 × 4 | 6 | Tabuleiro semeado |
| 07 | 4 × 4 | 8 | Referência |
| 08 | 5 × 4 | 14 | Tabuleiro semeado |
| 09 | 5 × 5 | 14 | Referência |
| 10 | 6 × 5 | 17 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | junções | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Médio | 4 × 4 | 6 |  |
| Difícil | 5 × 5 | 14 |  |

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
Orienta todos los nodos hacia el cero por los canales. Cada número indica la distancia exacta en aristas hasta el cero.

### Controles
Toca un nodo para recorrer sus canales en sentido horario o selecciona dos nodos vecinos para unirlos. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Resuelve primero la ruta de los nodos cercanos al cero. Si dos rutas se unen, comparten todas las aristas restantes.

### Razonamiento
Sigue distancias en un grafo dirigido

### Símbolos y pistas
Cero: único destino; canales: aristas permitidas; flechas: sentido; números: distancias exactas.

### Error común
Llegar al cero es necesario, pero no cumple la pista cuatro si la ruta usa tres o cinco aristas.

### Progresión
Más cruces acoplan longitudes de rutas que parecían independientes.

### Estrategia avanzada
En un cruce, razona hacia atrás desde el cero. Cuando dos rutas se unen, la distancia restante coincide; una dirección que contradiga cualquiera de las pistas no sirve.

### Tablero de práctica
Antes y después · 347849

### Diez tableros originales (ID estables)

| # | Tamaño | cruces | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 3 × 3 | 4 | Tablero con semilla |
| 03 | 4 × 3 | 7 | Referencia |
| 04 | 4 × 3 | 5 | Tablero con semilla |
| 05 | 4 × 3 | 4 | Referencia |
| 06 | 4 × 4 | 6 | Tablero con semilla |
| 07 | 4 × 4 | 8 | Referencia |
| 08 | 5 × 4 | 14 | Tablero con semilla |
| 09 | 5 × 5 | 14 | Referencia |
| 10 | 6 × 5 | 17 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | cruces | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Medio | 4 × 4 | 6 |  |
| Difícil | 5 × 5 | 14 |  |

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
Orientez tous les nœuds vers le zéro en suivant les canaux. Chaque nombre indique le nombre exact d’arêtes jusqu’au zéro.

### Commandes
Touchez un nœud pour parcourir ses canaux dans le sens horaire, ou sélectionnez deux nœuds voisins pour les relier. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Trouvez d’abord la route des nœuds proches du zéro. Deux routes qui se rejoignent partagent toutes les arêtes restantes.

### Raisonnement
Suivez les distances dans un graphe orienté

### Symboles et indices
Zéro : seule destination ; canaux : arêtes permises ; flèches : sens ; nombres : distances exactes.

### Erreur courante
Atteindre le zéro est nécessaire, mais ne satisfait pas l’indice quatre si le parcours compte trois ou cinq arêtes.

### Progression
Davantage de jonctions couplent des longueurs de trajet apparemment indépendantes.

### Stratégie avancée
À une jonction, raisonnez à rebours depuis le zéro. Deux parcours réunis partagent la distance restante ; une direction qui contredit l’un des indices ne convient pas.

### Plateau d’entraînement
Avant et après · 347849

### Dix plateaux d’origine (identifiants stables)

| # | Taille | jonctions | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 3 × 3 | 4 | Plateau avec graine |
| 03 | 4 × 3 | 7 | Référence |
| 04 | 4 × 3 | 5 | Plateau avec graine |
| 05 | 4 × 3 | 4 | Référence |
| 06 | 4 × 4 | 6 | Plateau avec graine |
| 07 | 4 × 4 | 8 | Référence |
| 08 | 5 × 4 | 14 | Plateau avec graine |
| 09 | 5 × 5 | 14 | Référence |
| 10 | 6 × 5 | 17 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | jonctions | |
|---|---|---:|---|
| Facile | 3 × 3 | 2 |  |
| Moyen | 4 × 4 | 6 |  |
| Difficile | 5 × 5 | 14 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
