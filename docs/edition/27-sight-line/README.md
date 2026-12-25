# 27 · Sight Line

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/deductions.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Position</summary>

### Rules and goal
Find the hidden dots. Each arrow counts dots in its direction up to the edge, even through other clues.

### Controls
Tap repeatedly: mark → × (note) → empty. An outlined, tinted clue already sees the requested number of dots. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Trace each ray in the direction of its arrow. Follow it to the edge: other clues do not block the ray.

### Reasoning skill
Combine overlapping lines of sight.

### Symbols and clues
Arrows give direction and their numbers give the dot count on that ray; an outlined, tinted clue already has its count.

### Common mistake
Other clues never stop a ray, but clue cells do not themselves hold hidden dots. A dot can satisfy more than one arrow.

### Progression
First work with rays whose eligible cells are easy to count. More complex layouts combine crossing directions so an exclusion on one ray narrows another at a distance.

### Advanced approach
When a ray is already satisfied, its other squares cannot hold a dot. Remove them from the candidate pool of every crossing ray. An arrow pointing diagonally keeps that direction to the edge; a different arrow along the way is not an obstacle.

### Practice board
Before and after · 347870

### Ten original boards (stable IDs)

| # | Size | directions | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 3 × 3 | 2 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 4 × 4 | 3 | Seeded board |
| 05 | 5 × 5 | 6 | Reference |
| 06 | 5 × 5 | 6 | Seeded board |
| 07 | 5 × 5 | 4 | Reference |
| 08 | 5 × 5 | 6 | Seeded board |
| 09 | 6 × 6 | 3 | Reference |
| 10 | 6 × 6 | 4 | Seeded board |

### Sample seed 2026

| # | Size | directions | |
|---|---|---:|---|
| Easy | 4 × 4 | 5 |  |
| Medium | 5 × 5 | 5 |  |
| Hard | 6 × 6 | 5 |  |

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
Encontre os pontos ocultos. Cada seta conta os pontos na sua direção até a borda, mesmo através de outras pistas.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Uma pista com aro colorido e fundo realçado já enxerga o número de pontos que pede. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Siga cada raio na direção da seta. Siga até a borda: outras pistas não bloqueiam o raio.

### Raciocínio
Combine linhas de visão que se cruzam.

### Símbolos e pistas
Setas indicam a direção e os números indicam a quantidade de pontos no raio; uma pista com aro colorido e fundo realçado já tem a contagem pedida.

### Erro comum
Outras pistas não param o raio, mas suas casas não guardam pontos ocultos. Um ponto pode atender mais de uma seta.

### Progressão
Comece por raios cujas casas disponíveis são fáceis de contar. Arranjos mais complexos cruzam direções, de modo que excluir uma casa de um raio restringe outro à distância.

### Estratégia avançada
Quando um raio já estiver satisfeito, suas outras casas não podem conter ponto. Retire essas casas das opções de todos os raios que cruzam o primeiro. Uma seta diagonal mantém a direção até a borda; outra seta no caminho não é obstáculo.

### Tabuleiro de prática
Antes e depois · 347870

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | direções | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referência |
| 02 | 3 × 3 | 2 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 4 × 4 | 3 | Tabuleiro semeado |
| 05 | 5 × 5 | 6 | Referência |
| 06 | 5 × 5 | 6 | Tabuleiro semeado |
| 07 | 5 × 5 | 4 | Referência |
| 08 | 5 × 5 | 6 | Tabuleiro semeado |
| 09 | 6 × 6 | 3 | Referência |
| 10 | 6 × 6 | 4 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | direções | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Médio | 5 × 5 | 5 |  |
| Difícil | 6 × 6 | 5 |  |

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
Encuentra los puntos ocultos. Cada flecha cuenta los puntos hasta el borde en su dirección, incluso a través de otras pistas.

### Controles
Toca varias veces: marca → × (nota) → vacío. Una pista con contorno y fondo de color ya ve tantos puntos como indica. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Sigue cada rayo en la dirección de la flecha. Sigue hasta el borde: las otras pistas no bloquean el rayo.

### Razonamiento
Combina líneas de visión que se cruzan.

### Símbolos y pistas
Las flechas marcan la dirección y sus números cuentan los puntos del rayo; una pista con contorno y fondo de color ya tiene la cantidad pedida.

### Error común
Otras pistas no detienen el rayo, pero sus casillas no guardan puntos ocultos. Un punto puede satisfacer más de una flecha.

### Progresión
Empieza por rayos con casillas disponibles fáciles de contar. Las cuadrículas más complejas cruzan direcciones y una exclusión en un rayo restringe otro a distancia.

### Estrategia avanzada
Cuando un rayo ya cumpla su pista, sus otras casillas no pueden tener un punto. Retíralas de las opciones de todos los rayos que lo cruzan. Una flecha diagonal mantiene su dirección hasta el borde; encontrar otra flecha no la bloquea.

### Tablero de práctica
Antes y después · 347870

### Diez tableros originales (ID estables)

| # | Tamaño | direcciones | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 3 × 3 | 2 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 4 × 4 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 6 | Referencia |
| 06 | 5 × 5 | 6 | Tablero con semilla |
| 07 | 5 × 5 | 4 | Referencia |
| 08 | 5 × 5 | 6 | Tablero con semilla |
| 09 | 6 × 6 | 3 | Referencia |
| 10 | 6 × 6 | 4 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | direcciones | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Medio | 5 × 5 | 5 |  |
| Difícil | 6 × 6 | 5 |  |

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
Trouvez les points cachés. Chaque flèche compte les points jusqu’au bord dans sa direction, même au-delà des autres indices.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Un indice entouré et teinté voit déjà le nombre de points demandé. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Suivez chaque rayon dans le sens de sa flèche. Allez jusqu’au bord : les autres indices ne bloquent pas le rayon.

### Raisonnement
Combinez des lignes de visée qui se croisent.

### Symboles et indices
Les flèches donnent la direction et leur nombre indique le total de points sur le rayon ; un indice entouré et teinté a déjà atteint son compte.

### Erreur courante
Les autres indices n’arrêtent jamais un rayon, mais leurs cases n’abritent pas de points cachés. Un point peut satisfaire plusieurs flèches.

### Progression
Commencez par les rayons dont les cases disponibles se comptent facilement. Les dispositions plus complexes croisent les directions, si bien qu’une exclusion sur un rayon en restreint un autre à distance.

### Stratégie avancée
Lorsqu’un rayon satisfait déjà son indice, ses autres cases ne peuvent pas contenir de point. Éliminez-les des possibilités de tous les rayons qui le croisent. Une flèche diagonale conserve sa direction jusqu’au bord ; une autre flèche sur son trajet ne fait pas obstacle.

### Plateau d’entraînement
Avant et après · 347870

### Dix plateaux d’origine (identifiants stables)

| # | Taille | directions | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Référence |
| 02 | 3 × 3 | 2 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 4 × 4 | 3 | Plateau avec graine |
| 05 | 5 × 5 | 6 | Référence |
| 06 | 5 × 5 | 6 | Plateau avec graine |
| 07 | 5 × 5 | 4 | Référence |
| 08 | 5 × 5 | 6 | Plateau avec graine |
| 09 | 6 × 6 | 3 | Référence |
| 10 | 6 × 6 | 4 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | directions | |
|---|---|---:|---|
| Facile | 4 × 4 | 5 |  |
| Moyen | 5 × 5 | 5 |  |
| Difficile | 6 × 6 | 5 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
