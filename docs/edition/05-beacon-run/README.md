# 05 · Beacon Run

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/trails.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Link the circle to the square through side neighbours. Never revisit a cell or enter a numbered cell. Each number counts its side neighbours on the route, including the endpoints.

### Controls
Tap the next cell next to the tip. Underlined clues already have enough neighbours. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Count the route’s contacts at each clue as you extend it. Leave room for clues you have not reached yet.

### Reasoning skill
Track a path and its side contacts

### Symbols and clues
Circle: start; square: finish; numbers: orthogonal path contacts.

### Common mistake
Do not step on a beacon, and remember to count both endpoints.

### Progression
Later stages add room for deceptive detours that borrow one contact from another beacon.

### Advanced approach
If a beacon already has enough contacts, a detour cannot touch it again. Also count how many usable contacts an unfinished beacon still has before passing a narrow exit.

### Practice board
Before and after · 347848

### Ten campaign positions

| # | Size | route steps | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Reference |
| 02 | 4 × 4 | 8 | Seeded board |
| 03 | 4 × 4 | 8 | Reference |
| 04 | 4 × 5 | 13 | Seeded board |
| 05 | 5 × 5 | 16 | Reference |
| 06 | 5 × 5 | 18 | Seeded board |
| 07 | 5 × 5 | 18 | Reference |
| 08 | 5 × 6 | 21 | Seeded board |
| 09 | 6 × 6 | 22 | Reference |
| 10 | 6 × 6 | 22 | Seeded board |

### Sample seed 2026

| # | Size | route steps | |
|---|---|---:|---|
| Easy | 4 × 4 | 8 |  |
| Medium | 5 × 5 | 10 |  |
| Hard | 6 × 6 | 22 |  |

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
Ligue o círculo ao quadrado por casas vizinhas pelos lados. Não repita casas nem passe pelos números. Cada número conta as suas vizinhas laterais na rota, inclusive as pontas.

### Controles
Toque na próxima casa ao lado da ponta. Pistas sublinhadas já têm vizinhas suficientes. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Conte os contatos da rota em cada pista enquanto avança. Deixe espaço para as pistas que ainda não alcançou.

### Raciocínio
Acompanhe rota e contatos laterais

### Símbolos e pistas
Círculo: partida; quadrado: chegada; números: contatos ortogonais com a rota.

### Erro comum
Não entre na casa do farol e conte também as duas pontas da rota.

### Progressão
Fases posteriores dão espaço a desvios que consomem um contato necessário a outro farol.

### Estratégia avançada
Se um farol já tem contatos suficientes, um desvio não pode tocá-lo de novo. Antes de passar por uma saída estreita, confira quantos contatos disponíveis restam para um farol incompleto.

### Tabuleiro de prática
Antes e depois · 347848

### Dez posições da campanha

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Referência |
| 02 | 4 × 4 | 8 | Tabuleiro semeado |
| 03 | 4 × 4 | 8 | Referência |
| 04 | 4 × 5 | 13 | Tabuleiro semeado |
| 05 | 5 × 5 | 16 | Referência |
| 06 | 5 × 5 | 18 | Tabuleiro semeado |
| 07 | 5 × 5 | 18 | Referência |
| 08 | 5 × 6 | 21 | Tabuleiro semeado |
| 09 | 6 × 6 | 22 | Referência |
| 10 | 6 × 6 | 22 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | passos da rota | |
|---|---|---:|---|
| Fácil | 4 × 4 | 8 |  |
| Médio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 22 |  |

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
Une el círculo al cuadrado por casillas vecinas de lado. No repitas casillas ni pises los números. Cada número cuenta sus vecinas laterales en la ruta, incluidos los extremos.

### Controles
Toca la siguiente casilla junto al extremo. Las pistas subrayadas ya tienen suficientes vecinas. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Cuenta los contactos de la ruta con cada pista al avanzar. Deja espacio para las pistas a las que aún no llegas.

### Razonamiento
Sigue ruta y contactos laterales

### Símbolos y pistas
Círculo: salida; cuadrado: llegada; números: contactos ortogonales con la ruta.

### Error común
No pises un faro y cuenta también los dos extremos de la ruta.

### Progresión
Las fases posteriores permiten desvíos que consumen un contacto necesario para otro faro.

### Estrategia avanzada
Si un faro ya tiene suficientes contactos, un desvío no puede volver a tocarlo. Antes de pasar por una salida estrecha, comprueba cuántos contactos disponibles le quedan a un faro incompleto.

### Tablero de práctica
Antes y después · 347848

### Diez posiciones de la campaña

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Referencia |
| 02 | 4 × 4 | 8 | Tablero con semilla |
| 03 | 4 × 4 | 8 | Referencia |
| 04 | 4 × 5 | 13 | Tablero con semilla |
| 05 | 5 × 5 | 16 | Referencia |
| 06 | 5 × 5 | 18 | Tablero con semilla |
| 07 | 5 × 5 | 18 | Referencia |
| 08 | 5 × 6 | 21 | Tablero con semilla |
| 09 | 6 × 6 | 22 | Referencia |
| 10 | 6 × 6 | 22 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| Fácil | 4 × 4 | 8 |  |
| Medio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 22 |  |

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
Reliez le cercle au carré par les cases voisines de côté. Ne repassez pas par une case et évitez les nombres. Chaque nombre compte ses voisines latérales sur le trajet, extrémités comprises.

### Commandes
Touchez la case suivante près de l’extrémité. Les indices soulignés ont déjà assez de voisines. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comptez les contacts du trajet avec chaque indice en avançant. Gardez des possibilités pour les indices encore éloignés.

### Raisonnement
Suivez le trajet et ses contacts latéraux

### Symboles et indices
Cercle : départ ; carré : arrivée ; nombres : contacts orthogonaux avec le trajet.

### Erreur courante
Ne traversez pas la balise et comptez également les deux extrémités du trajet.

### Progression
Les dernières étapes permettent des détours qui prennent un contact nécessaire à une autre balise.

### Stratégie avancée
Si une balise a déjà assez de contacts, un détour ne doit pas la toucher de nouveau. Avant de franchir un passage étroit, comptez les contacts encore disponibles autour d’une balise incomplète.

### Plateau d’entraînement
Avant et après · 347848

### Dix positions de campagne

| # | Taille | pas du trajet | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Référence |
| 02 | 4 × 4 | 8 | Plateau avec graine |
| 03 | 4 × 4 | 8 | Référence |
| 04 | 4 × 5 | 13 | Plateau avec graine |
| 05 | 5 × 5 | 16 | Référence |
| 06 | 5 × 5 | 18 | Plateau avec graine |
| 07 | 5 × 5 | 18 | Référence |
| 08 | 5 × 6 | 21 | Plateau avec graine |
| 09 | 6 × 6 | 22 | Référence |
| 10 | 6 × 6 | 22 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | pas du trajet | |
|---|---|---:|---|
| Facile | 4 × 4 | 8 |  |
| Moyen | 5 × 5 | 10 |  |
| Difficile | 6 × 6 | 22 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
