# 15 · Overprint

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/rotation-prints.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Recover the original using its totals. The print is the union of the original and its 90° clockwise copy.

### Controls
Tap repeatedly: mark → × (note) → empty. Tap the original grid; both dots appear in the print. An empty circle still needs ink. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
A mark prints at its own position and at its rotated copy. Two hits can overlap without erasing the ink.

### Reasoning skill
Invert a visual union by separating necessary marks from alternatives.

### Symbols and clues
Hollow rings in the print need ink, filled print dots are met targets, and the rim counts apply to the original.

### Common mistake
Two marks at the same printed cell count as one dot, not two.

### Progression
Bigger prints can hide more collisions, so covering all rings visually is not enough without the original totals.

### Advanced approach
Trace a target mark back to both possible source cells and use row and column totals to break a tie.

### Practice board
Before and after · 347858

### Ten campaign positions

| # | Size | possible overlaps | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Reference |
| 02 | 3 × 3 | 4 | Seeded board |
| 03 | 3 × 3 | 6 | Reference |
| 04 | 4 × 4 | 9 | Seeded board |
| 05 | 4 × 4 | 10 | Reference |
| 06 | 5 × 5 | 13 | Seeded board |
| 07 | 5 × 5 | 15 | Reference |
| 08 | 6 × 6 | 19 | Seeded board |
| 09 | 6 × 6 | 24 | Reference |
| 10 | 6 × 6 | 27 | Seeded board |

### Sample seed 2026

| # | Size | possible overlaps | |
|---|---|---:|---|
| Easy | 4 × 4 | 5 |  |
| Medium | 5 × 5 | 16 |  |
| Hard | 6 × 6 | 17 |  |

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
Recupere o original pelos totais. A impressão é a união do original com a cópia girada 90° à direita.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Toque na grade original; as duas marcas aparecem na impressão. Um círculo vazio ainda precisa de tinta. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Uma marca imprime na própria posição e na cópia girada. Duas impressões podem coincidir sem apagar a tinta.

### Raciocínio
Inverta uma união visual separando marcas obrigatórias e alternativas.

### Símbolos e pistas
Círculos vazios na impressão pedem tinta, pontos cheios indicam alvos preenchidos e os totais pertencem ao original.

### Erro comum
Duas marcas na mesma casa impressa contam como um ponto, não dois.

### Progressão
Impressões maiores escondem mais colisões: preencher todos os círculos não basta sem respeitar os totais do original.

### Estratégia avançada
Rastreie um alvo da impressão até suas duas possíveis origens e desempate pelos totais da linha e da coluna.

### Tabuleiro de prática
Antes e depois · 347858

### Dez posições da campanha

| # | Tamanho | sobreposições possíveis | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referência |
| 02 | 3 × 3 | 4 | Tabuleiro semeado |
| 03 | 3 × 3 | 6 | Referência |
| 04 | 4 × 4 | 9 | Tabuleiro semeado |
| 05 | 4 × 4 | 10 | Referência |
| 06 | 5 × 5 | 13 | Tabuleiro semeado |
| 07 | 5 × 5 | 15 | Referência |
| 08 | 6 × 6 | 19 | Tabuleiro semeado |
| 09 | 6 × 6 | 24 | Referência |
| 10 | 6 × 6 | 27 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | sobreposições possíveis | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Médio | 5 × 5 | 16 |  |
| Difícil | 6 × 6 | 17 |  |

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
Recupera el original con sus totales. La impresión es la unión del original y su copia girada 90° a la derecha.

### Controles
Toca varias veces: marca → × (nota) → vacío. Toca la cuadrícula original; ambas marcas aparecen en la impresión. Un círculo vacío aún necesita tinta. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Una marca imprime en su posición y en su copia rotada. Dos impresiones pueden superponerse sin borrar la tinta.

### Razonamiento
Invierte una unión visual separando las marcas necesarias de las alternativas.

### Símbolos y pistas
Los círculos vacíos de la impresión requieren tinta, los puntos llenos ya se cubrieron y los totales pertenecen al original.

### Error común
Dos marcas en la misma casilla impresa cuentan como un punto, no dos.

### Progresión
Las impresiones mayores esconden más coincidencias: no basta con cubrir todos los círculos sin respetar los totales originales.

### Estrategia avanzada
Rastrea una marca objetivo hasta sus dos orígenes posibles y resuelve el empate con los totales de fila y columna.

### Tablero de práctica
Antes y después · 347858

### Diez posiciones de la campaña

| # | Tamaño | superposiciones posibles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referencia |
| 02 | 3 × 3 | 4 | Tablero con semilla |
| 03 | 3 × 3 | 6 | Referencia |
| 04 | 4 × 4 | 9 | Tablero con semilla |
| 05 | 4 × 4 | 10 | Referencia |
| 06 | 5 × 5 | 13 | Tablero con semilla |
| 07 | 5 × 5 | 15 | Referencia |
| 08 | 6 × 6 | 19 | Tablero con semilla |
| 09 | 6 × 6 | 24 | Referencia |
| 10 | 6 × 6 | 27 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | superposiciones posibles | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Medio | 5 × 5 | 16 |  |
| Difícil | 6 × 6 | 17 |  |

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
Retrouvez l’original à partir des totaux. L’impression réunit l’original et sa copie tournée de 90° vers la droite.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Touchez la grille originale : les deux marques apparaissent dans l’impression. Un cercle vide reste à encrer. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Une marque s’imprime à sa place et dans sa copie tournée. Deux marques superposées ne s’effacent pas.

### Raisonnement
Inversez une union visuelle en distinguant marques nécessaires et possibilités.

### Symboles et indices
Les cercles vides de l’impression attendent de l’encre, les points pleins sont des cibles atteintes et les totaux portent sur l’original.

### Erreur courante
Deux marques sur la même case imprimée comptent pour un seul point.

### Progression
Les grandes impressions cachent plus de superpositions : remplir tous les cercles ne suffit pas sans respecter les totaux de l’original.

### Stratégie avancée
Remontez d’une marque cible aux deux sources possibles et tranchez grâce aux totaux de ligne et de colonne.

### Plateau d’entraînement
Avant et après · 347858

### Dix positions de campagne

| # | Taille | superpositions possibles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Référence |
| 02 | 3 × 3 | 4 | Plateau avec graine |
| 03 | 3 × 3 | 6 | Référence |
| 04 | 4 × 4 | 9 | Plateau avec graine |
| 05 | 4 × 4 | 10 | Référence |
| 06 | 5 × 5 | 13 | Plateau avec graine |
| 07 | 5 × 5 | 15 | Référence |
| 08 | 6 × 6 | 19 | Plateau avec graine |
| 09 | 6 × 6 | 24 | Référence |
| 10 | 6 × 6 | 27 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | superpositions possibles | |
|---|---|---:|---|
| Facile | 4 × 4 | 5 |  |
| Moyen | 5 × 5 | 16 |  |
| Difficile | 6 × 6 | 17 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
