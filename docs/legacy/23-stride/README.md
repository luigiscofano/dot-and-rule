# 23 · Stride

> **Jogo legado.** Esta ficha descreve a edição histórica, não o catálogo jogável atual. A campanha posterior de 50 fases permanece integralmente no histórico e em [campaign-expansion.mjs](../../../src/app/campaign-expansion.mjs).

[Voltar ao acervo de jogos legados](../README.md)

[Dot & Rule.](../../../README.md) · [PDF da ficha](manual.pdf) · [PDF do acervo](../dot-and-rule-jogos-legados.pdf) · [Code](../../../src/logic/paired-routes.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Start from the hollow circle. Visit each dot once, following the distances in order. Move along rows or columns without jumping over any dot.

### Controls
Tap the next dot; count gaps between cell centres. Already visited dots still block a move. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Count centre-to-centre gaps in order. A visited dot still blocks a jump.

### Reasoning skill
Follow an ordered sequence while planning exits.

### Symbols and clues
The hollow circle is the start; filled dots are stops; the printed list fixes the order of distances.

### Common mistake
Count the distance between centres, not the intervening empty cells. Previously visited dots still obstruct a segment.

### Progression
Short routes teach distance and clear sightlines. Longer lists repeat distances and can make distinct destinations look equally plausible until you check the next moves.

### Advanced approach
Compare two successive distances before choosing between legal landings. Consider the final distances from the other end too: a dot with few clear neighbours may need to be visited early or reserved for the finish. A move that skips an intervening dot is illegal even after that dot has been visited.

### Practice board
Before and after · 347866

### Ten campaign positions

| # | Size | longest jump | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 2 | Reference |
| 04 | 4 × 4 | 3 | Seeded board |
| 05 | 5 × 5 | 2 | Reference |
| 06 | 6 × 6 | 4 | Seeded board |
| 07 | 6 × 6 | 3 | Reference |
| 08 | 7 × 7 | 6 | Seeded board |
| 09 | 7 × 7 | 4 | Reference |
| 10 | 8 × 8 | 7 | Seeded board |

### Sample seed 2026

| # | Size | longest jump | |
|---|---|---:|---|
| Easy | 4 × 4 | 2 |  |
| Medium | 5 × 5 | 3 |  |
| Hard | 7 × 7 | 6 |  |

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
Comece no círculo vazio. Visite cada ponto uma vez seguindo as distâncias em ordem. Ande por linhas ou colunas sem pular nenhum ponto.

### Controles
Toque no próximo ponto; conte intervalos entre os centros das casas. Pontos já visitados também bloqueiam a passagem. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Conte os intervalos de centro a centro, na ordem. Um ponto visitado ainda bloqueia o salto.

### Raciocínio
Siga uma sequência ordenada enquanto antecipa saídas.

### Símbolos e pistas
O círculo vazio é a partida; os pontos cheios são paradas; a lista impressa fixa a ordem das distâncias.

### Erro comum
Conte a distância entre centros, não as casas vazias no meio. Pontos já visitados ainda obstruem um trecho.

### Progressão
Rotas curtas ensinam distância e caminho livre. Listas maiores repetem distâncias e podem deixar destinos igualmente plausíveis até você conferir os próximos passos.

### Estratégia avançada
Compare duas distâncias seguidas antes de escolher entre destinos válidos. Considere também as últimas distâncias de trás para a frente: um ponto com poucos vizinhos desobstruídos pode precisar de visita cedo ou ficar reservado para o fim. É proibido saltar um ponto no caminho, mesmo que ele já tenha sido visitado.

### Tabuleiro de prática
Antes e depois · 347866

### Dez posições da campanha

| # | Tamanho | maior salto | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 2 | Referência |
| 04 | 4 × 4 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 2 | Referência |
| 06 | 6 × 6 | 4 | Tabuleiro semeado |
| 07 | 6 × 6 | 3 | Referência |
| 08 | 7 × 7 | 6 | Tabuleiro semeado |
| 09 | 7 × 7 | 4 | Referência |
| 10 | 8 × 8 | 7 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | maior salto | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Médio | 5 × 5 | 3 |  |
| Difícil | 7 × 7 | 6 |  |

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
Empieza en el círculo vacío. Visita cada punto una vez siguiendo las distancias en orden. Avanza por filas o columnas sin saltar ningún punto.

### Controles
Toca el siguiente punto; cuenta los espacios entre centros de casilla. Los puntos visitados también bloquean el paso. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Cuenta los intervalos de centro a centro, en orden. Un punto visitado sigue bloqueando el salto.

### Razonamiento
Sigue una secuencia ordenada anticipando las salidas.

### Símbolos y pistas
El círculo vacío indica la salida; los puntos llenos son paradas; la lista impresa fija el orden de las distancias.

### Error común
Cuenta la distancia entre centros, no las casillas vacías intermedias. Los puntos visitados siguen bloqueando el tramo.

### Progresión
Las rutas cortas enseñan distancia y paso libre. Las listas largas repiten distancias y pueden dejar destinos igual de plausibles hasta comprobar los siguientes pasos.

### Estrategia avanzada
Compara dos distancias seguidas antes de elegir entre destinos válidos. Examina también las últimas distancias hacia atrás: un punto con pocos vecinos accesibles puede tener que visitarse pronto o reservarse para el final. No se puede saltar por encima de un punto intermedio, ni siquiera si ya se visitó.

### Tablero de práctica
Antes y después · 347866

### Diez posiciones de la campaña

| # | Tamaño | mayor salto | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 2 | Referencia |
| 04 | 4 × 4 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 2 | Referencia |
| 06 | 6 × 6 | 4 | Tablero con semilla |
| 07 | 6 × 6 | 3 | Referencia |
| 08 | 7 × 7 | 6 | Tablero con semilla |
| 09 | 7 × 7 | 4 | Referencia |
| 10 | 8 × 8 | 7 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | mayor salto | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Medio | 5 × 5 | 3 |  |
| Difícil | 7 × 7 | 6 |  |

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
Partez du cercle vide. Visitez chaque point une fois en suivant les distances indiquées. Avancez en ligne ou en colonne sans sauter de point.

### Commandes
Touchez le prochain point et comptez les écarts entre centres de cases. Les points déjà visités bloquent aussi le passage. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comptez les intervalles de centre à centre, dans l’ordre. Un point déjà visité bloque encore le saut.

### Raisonnement
Suivez une suite ordonnée en anticipant les issues.

### Symboles et indices
Le cercle vide est le départ ; les points pleins sont les arrêts ; la liste imprimée fixe l’ordre des distances.

### Erreur courante
Comptez la distance entre centres, pas les cases vides intermédiaires. Les points déjà visités bloquent encore un segment.

### Progression
Les parcours courts enseignent la distance et le passage libre. Les listes plus longues répètent des distances et rendent plusieurs arrivées plausibles jusqu’à l’examen des pas suivants.

### Stratégie avancée
Comparez deux distances successives avant de choisir entre plusieurs arrivées autorisées. Examinez aussi les dernières distances à rebours : un point avec peu de voisins accessibles devra parfois être visité tôt ou gardé pour la fin. Il est interdit de franchir un point intermédiaire, même déjà visité.

### Plateau d’entraînement
Avant et après · 347866

### Dix positions de campagne

| # | Taille | plus grand saut | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 2 | Référence |
| 04 | 4 × 4 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 2 | Référence |
| 06 | 6 × 6 | 4 | Plateau avec graine |
| 07 | 6 × 6 | 3 | Référence |
| 08 | 7 × 7 | 6 | Plateau avec graine |
| 09 | 7 × 7 | 4 | Référence |
| 10 | 8 × 8 | 7 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | plus grand saut | |
|---|---|---:|---|
| Facile | 4 × 4 | 2 |  |
| Moyen | 5 × 5 | 3 |  |
| Difficile | 7 × 7 | 6 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
