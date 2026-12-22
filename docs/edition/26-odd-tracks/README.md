# 26 · Odd Tracks

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/pattern-grids.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Fill every circle. Each arrow flips all circles on its track up to the edge. Two flips on one circle cancel each other.

### Controls
Toggle any arrow. A filled button means that track is active; tap again to switch it off. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Follow an arrow all the way to the edge. Tracks can overlap; two flips restore a circle’s previous state.

### Reasoning skill
Reason about parity across intersecting tracks.

### Symbols and clues
Exterior arrows switch tracks; circles are either full or empty; a filled arrow control is active.

### Common mistake
A track flips circles rather than permanently filling them. A second active track through the same circle can empty it again.

### Progression
Read isolated tracks first. In denser boards, greater overlap means a single useful flip may have to be matched by another flip elsewhere.

### Advanced approach
A circle reached by one track alone fixes whether that track is active. Where several tracks cross, treat two selected tracks as a cancelling pair and consider the parity of the remaining tracks: an initially empty circle needs an odd number of flips; an initially full one needs an even number.

### Practice board
Before and after · 347869

### Ten original boards (stable IDs)

| # | Size | intersections | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Reference |
| 02 | 3 × 3 | 5 | Seeded board |
| 03 | 3 × 3 | 6 | Reference |
| 04 | 4 × 4 | 10 | Seeded board |
| 05 | 4 × 4 | 9 | Reference |
| 06 | 5 × 5 | 18 | Seeded board |
| 07 | 5 × 5 | 20 | Reference |
| 08 | 6 × 6 | 26 | Seeded board |
| 09 | 6 × 6 | 27 | Reference |
| 10 | 7 × 7 | 34 | Seeded board |

### Sample seed 2026

| # | Size | intersections | |
|---|---|---:|---|
| Easy | 3 × 3 | 3 |  |
| Medium | 5 × 5 | 11 |  |
| Hard | 7 × 7 | 29 |  |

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
Preencha todos os círculos. Cada seta inverte todos os círculos de sua faixa até a borda. Duas inversões no mesmo círculo se anulam.

### Controles
Toque em qualquer seta. O botão preenchido indica uma faixa ativa; toque novamente para desligá-la. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Siga a seta até a borda. Faixas podem se sobrepor; duas inversões restauram o estado anterior do círculo.

### Raciocínio
Raciocine pela paridade em faixas que se cruzam.

### Símbolos e pistas
Setas externas ligam as faixas; círculos ficam cheios ou vazios; um botão de seta preenchido está ativo.

### Erro comum
A faixa inverte círculos em vez de preenchê-los permanentemente. Outra faixa ativa que cruza o mesmo círculo pode esvaziá-lo de novo.

### Progressão
Leia primeiro as faixas isoladas. Em tabuleiros mais densos, mais interseções podem exigir que uma inversão útil seja compensada por outra em outro ponto.

### Estratégia avançada
Um círculo alcançado por uma única faixa determina se essa faixa deve ser ativada. Nos cruzamentos, duas faixas ativas se anulam: analise a paridade das demais. Um círculo inicialmente vazio precisa de um número ímpar de inversões; um inicialmente cheio, de um número par.

### Tabuleiro de prática
Antes e depois · 347869

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | cruzamentos | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Referência |
| 02 | 3 × 3 | 5 | Tabuleiro semeado |
| 03 | 3 × 3 | 6 | Referência |
| 04 | 4 × 4 | 10 | Tabuleiro semeado |
| 05 | 4 × 4 | 9 | Referência |
| 06 | 5 × 5 | 18 | Tabuleiro semeado |
| 07 | 5 × 5 | 20 | Referência |
| 08 | 6 × 6 | 26 | Tabuleiro semeado |
| 09 | 6 × 6 | 27 | Referência |
| 10 | 7 × 7 | 34 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | cruzamentos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Médio | 5 × 5 | 11 |  |
| Difícil | 7 × 7 | 29 |  |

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
Llena todos los círculos. Cada flecha invierte los círculos de su recorrido hasta el borde. Dos inversiones en un círculo se anulan.

### Controles
Toca cualquier flecha. Un botón lleno señala una vía activa; vuelve a tocarlo para desactivarla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Sigue la flecha hasta el borde. Los recorridos pueden superponerse; dos inversiones restauran el estado anterior del círculo.

### Razonamiento
Razona con paridad en recorridos que se cruzan.

### Símbolos y pistas
Las flechas exteriores activan los recorridos; los círculos están llenos o vacíos; un botón de flecha relleno está activo.

### Error común
Un recorrido invierte los círculos en lugar de llenarlos de forma permanente. Otro recorrido activo que atraviese el mismo círculo puede volver a vaciarlo.

### Progresión
Lee primero los recorridos aislados. En tableros más densos, las intersecciones pueden exigir compensar una inversión útil con otra en distinto lugar.

### Estrategia avanzada
Un círculo alcanzado por un solo recorrido determina si ese recorrido debe activarse. En los cruces, dos recorridos activos se anulan: analiza la paridad de los demás. Un círculo inicialmente vacío necesita un número impar de inversiones; uno inicialmente lleno, un número par.

### Tablero de práctica
Antes y después · 347869

### Diez tableros originales (ID estables)

| # | Tamaño | cruces | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Referencia |
| 02 | 3 × 3 | 5 | Tablero con semilla |
| 03 | 3 × 3 | 6 | Referencia |
| 04 | 4 × 4 | 10 | Tablero con semilla |
| 05 | 4 × 4 | 9 | Referencia |
| 06 | 5 × 5 | 18 | Tablero con semilla |
| 07 | 5 × 5 | 20 | Referencia |
| 08 | 6 × 6 | 26 | Tablero con semilla |
| 09 | 6 × 6 | 27 | Referencia |
| 10 | 7 × 7 | 34 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | cruces | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Medio | 5 × 5 | 11 |  |
| Difícil | 7 × 7 | 29 |  |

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
Remplissez tous les cercles. Chaque flèche inverse les cercles sur sa trajectoire jusqu’au bord. Deux inversions sur un cercle s’annulent.

### Commandes
Touchez une flèche. Un bouton plein signale une trajectoire active ; touchez de nouveau pour l’éteindre. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Suivez la flèche jusqu’au bord. Les pistes peuvent se superposer ; deux inversions rétablissent l’état précédent du cercle.

### Raisonnement
Raisonnez sur la parité de pistes qui se croisent.

### Symboles et indices
Les flèches extérieures activent les pistes ; les cercles sont pleins ou vides ; un bouton fléché rempli indique une piste active.

### Erreur courante
Une piste inverse les cercles au lieu de les remplir définitivement. Une seconde piste active qui traverse le même cercle peut le vider de nouveau.

### Progression
Lisez d’abord les pistes isolées. Dans les plateaux plus denses, les croisements peuvent obliger à compenser une inversion utile par une autre ailleurs.

### Stratégie avancée
Un cercle atteint par une seule piste fixe l’état de cette piste. Aux croisements, deux pistes actives s’annulent : étudiez la parité des autres. Un cercle initialement vide demande un nombre impair d’inversions ; un cercle initialement plein, un nombre pair.

### Plateau d’entraînement
Avant et après · 347869

### Dix plateaux d’origine (identifiants stables)

| # | Taille | intersections | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Référence |
| 02 | 3 × 3 | 5 | Plateau avec graine |
| 03 | 3 × 3 | 6 | Référence |
| 04 | 4 × 4 | 10 | Plateau avec graine |
| 05 | 4 × 4 | 9 | Référence |
| 06 | 5 × 5 | 18 | Plateau avec graine |
| 07 | 5 × 5 | 20 | Référence |
| 08 | 6 × 6 | 26 | Plateau avec graine |
| 09 | 6 × 6 | 27 | Référence |
| 10 | 7 × 7 | 34 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | intersections | |
|---|---|---:|---|
| Facile | 3 × 3 | 3 |  |
| Moyen | 5 × 5 | 11 |  |
| Difficile | 7 × 7 | 29 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
