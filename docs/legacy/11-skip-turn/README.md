# 11 · Skip Turn

> **Jogo legado.** Esta ficha descreve a edição histórica, não o catálogo jogável atual.

[Voltar ao acervo de jogos legados](../README.md)

[Dot & Rule.](../../../README.md) · [PDF](../dot-and-rule-jogos-legados.pdf) · [Code](../../../src/logic/trails.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Connect the hollow circle to the dot and land on both diamonds. Alternate one-cell and two-cell steps, beginning with one. Turn 90° after each step and never reuse a point.

### Controls
Tap the landing cell. A two-cell move cannot cross the old route or skip a diamond or the finish. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Check the intermediate cell on every two-cell move. A longer step cannot skip a diamond or the finish.

### Reasoning skill
Plan alternating lengths while tracking two waypoints.

### Symbols and clues
Hollow circle: start; filled dot: finish; diamonds: mandatory landings; outline: current tip.

### Common mistake
Passing through a diamond on a two-cell move does not count as landing on it; the jump is not allowed.

### Progression
Longer paths make the order of the diamonds and the phase of the length alternation harder to satisfy together.

### Advanced approach
Work backward from each diamond with both step lengths, then compare which arrival leaves room for the following turn.

### Practice board
Before and after · 347854

### Ten campaign positions

| # | Size | route steps | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Reference |
| 02 | 4 × 4 | 5 | Seeded board |
| 03 | 5 × 5 | 8 | Reference |
| 04 | 5 × 5 | 8 | Seeded board |
| 05 | 5 × 5 | 8 | Reference |
| 06 | 6 × 6 | 12 | Seeded board |
| 07 | 7 × 7 | 15 | Reference |
| 08 | 7 × 7 | 16 | Seeded board |
| 09 | 7 × 7 | 19 | Reference |
| 10 | 8 × 8 | 23 | Seeded board |

### Sample seed 2026

| # | Size | route steps | |
|---|---|---:|---|
| Easy | 5 × 5 | 5 |  |
| Medium | 6 × 6 | 10 |  |
| Hard | 7 × 7 | 12 |  |

These are snapshots of the current campaign and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Linhas</summary>

### Regras e objetivo
Ligue o círculo vazio ao ponto cheio e pare nos dois losangos. Alterne passos de uma e duas casas, começando por uma. Vire 90° após cada passo e não reutilize pontos.

### Controles
Toque na casa de destino. Um passo de duas casas não pode cruzar a rota anterior nem saltar um losango ou a chegada. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Confira a casa intermediária a cada passo de duas casas. O passo longo não pode pular losango nem chegada.

### Raciocínio
Planeje passos alternados de olho nas duas paradas.

### Símbolos e pistas
Círculo vazio: início; ponto cheio: chegada; losangos: pousos obrigatórios; contorno: ponta da rota.

### Erro comum
Passar por um losango num passo de duas casas não conta como pouso; o salto não é permitido.

### Progressão
Em rotas longas, fica mais difícil conciliar a ordem dos losangos com a alternância dos comprimentos.

### Estratégia avançada
Parta de cada losango nos dois comprimentos e compare qual chegada deixa espaço para a curva seguinte.

### Tabuleiro de prática
Antes e depois · 347854

### Dez posições da campanha

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referência |
| 02 | 4 × 4 | 5 | Tabuleiro semeado |
| 03 | 5 × 5 | 8 | Referência |
| 04 | 5 × 5 | 8 | Tabuleiro semeado |
| 05 | 5 × 5 | 8 | Referência |
| 06 | 6 × 6 | 12 | Tabuleiro semeado |
| 07 | 7 × 7 | 15 | Referência |
| 08 | 7 × 7 | 16 | Tabuleiro semeado |
| 09 | 7 × 7 | 19 | Referência |
| 10 | 8 × 8 | 23 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| Fácil | 5 × 5 | 5 |  |
| Médio | 6 × 6 | 10 |  |
| Difícil | 7 × 7 | 12 |  |

São retratos da campanha atual e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Líneas</summary>

### Reglas y objetivo
Une el círculo vacío al punto lleno y detente en los dos rombos. Alterna pasos de una y dos casillas, empezando por una. Gira 90° después de cada paso y no reutilices puntos.

### Controles
Toca la casilla de destino. Un paso de dos casillas no puede cruzar la ruta anterior ni saltar un rombo o la llegada. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Comprueba la casilla intermedia en cada paso de dos casillas. El paso largo no puede saltar un rombo ni la meta.

### Razonamiento
Planifica longitudes alternas sin perder de vista las dos paradas.

### Símbolos y pistas
Círculo vacío: inicio; punto lleno: llegada; rombos: paradas obligatorias; contorno: extremo actual.

### Error común
Pasar por un rombo en un paso de dos casillas no cuenta como parada; ese salto no se permite.

### Progresión
En rutas largas cuesta más conciliar el orden de los rombos con la alternancia de longitudes.

### Estrategia avanzada
Retrocede desde cada rombo con ambas longitudes y compara qué llegada deja espacio para el giro siguiente.

### Tablero de práctica
Antes y después · 347854

### Diez posiciones de la campaña

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referencia |
| 02 | 4 × 4 | 5 | Tablero con semilla |
| 03 | 5 × 5 | 8 | Referencia |
| 04 | 5 × 5 | 8 | Tablero con semilla |
| 05 | 5 × 5 | 8 | Referencia |
| 06 | 6 × 6 | 12 | Tablero con semilla |
| 07 | 7 × 7 | 15 | Referencia |
| 08 | 7 × 7 | 16 | Tablero con semilla |
| 09 | 7 × 7 | 19 | Referencia |
| 10 | 8 × 8 | 23 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| Fácil | 5 × 5 | 5 |  |
| Medio | 6 × 6 | 10 |  |
| Difícil | 7 × 7 | 12 |  |

Son retratos de la campaña actual y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Lignes</summary>

### Règles et objectif
Reliez le cercle vide au point plein en vous arrêtant sur les deux losanges. Alternez des pas d’une et de deux cases, en commençant par un. Tournez de 90° après chaque pas sans réutiliser de point.

### Commandes
Touchez la case d’arrivée du pas. Un pas de deux cases ne peut ni croiser le trajet précédent ni sauter un losange ou l’arrivée. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Vérifiez la case intermédiaire à chaque pas de deux cases. Un pas long ne peut sauter ni un losange ni l’arrivée.

### Raisonnement
Planifiez des pas alternés en gardant les deux étapes en vue.

### Symboles et indices
Cercle vide : départ ; point plein : arrivée ; losanges : arrêts obligatoires ; contour : bout du trajet.

### Erreur courante
Traverser un losange en deux cases ne compte pas comme arrêt ; ce saut est interdit.

### Progression
Les longs trajets rendent plus difficile la conciliation de l’ordre des losanges et de l’alternance des longueurs.

### Stratégie avancée
Raisonnez à rebours depuis chaque losange avec les deux longueurs et comparez les arrivées qui laissent de la place pour tourner.

### Plateau d’entraînement
Avant et après · 347854

### Dix positions de campagne

| # | Taille | pas du trajet | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Référence |
| 02 | 4 × 4 | 5 | Plateau avec graine |
| 03 | 5 × 5 | 8 | Référence |
| 04 | 5 × 5 | 8 | Plateau avec graine |
| 05 | 5 × 5 | 8 | Référence |
| 06 | 6 × 6 | 12 | Plateau avec graine |
| 07 | 7 × 7 | 15 | Référence |
| 08 | 7 × 7 | 16 | Plateau avec graine |
| 09 | 7 × 7 | 19 | Référence |
| 10 | 8 × 8 | 23 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | pas du trajet | |
|---|---|---:|---|
| Facile | 5 × 5 | 5 |  |
| Moyen | 6 × 6 | 10 |  |
| Difficile | 7 × 7 | 12 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](../dot-and-rule-jogos-legados.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
