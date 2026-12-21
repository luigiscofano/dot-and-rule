# 04 · Rigid Line

> **Jogo legado.** Esta ficha descreve a edição histórica, não o catálogo jogável atual.

[Voltar ao acervo de jogos legados](../README.md)

[Dot & Rule.](../../../README.md) · [PDF da ficha](manual.pdf) · [PDF do acervo](../dot-and-rule-jogos-legados.pdf) · [Code](../../../src/logic/rigid-line.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Position</summary>

### Rules and goal
Place one dot per column. Top clues give the change in height between neighbouring columns. Left clues count dots by row. Avoid stripes.

### Controls
Tap repeatedly: mark → × (note) → empty. Start with the columns with fewest free cells. Dots in adjoining columns are joined automatically. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
A height difference of zero puts both dots on the same row. For nonzero differences, consider both directions before placing a dot.

### Reasoning skill
Integrate constraints in two directions

### Symbols and clues
Top: absolute height gaps; left: row quotas; stripes: blocked cells.

### Common mistake
A gap of two allows two rows up or down, not two extra marks.

### Progression
Wider boards give distant row totals room to constrain early choices.

### Advanced approach
When several neighbouring columns share a height, treat the group as one decision. Its whole run must fit a row quota, and one striped cell excludes that height for the entire run.

### Practice board
Before and after · 347847

### Ten campaign positions

| # | Size | height changes | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Reference |
| 02 | 5 × 3 | 4 | Seeded board |
| 03 | 5 × 4 | 4 | Reference |
| 04 | 6 × 5 | 3 | Seeded board |
| 05 | 6 × 5 | 5 | Reference |
| 06 | 7 × 5 | 5 | Seeded board |
| 07 | 7 × 5 | 6 | Reference |
| 08 | 7 × 6 | 6 | Seeded board |
| 09 | 7 × 6 | 6 | Reference |
| 10 | 8 × 6 | 6 | Seeded board |

### Sample seed 2026

| # | Size | height changes | |
|---|---|---:|---|
| Easy | 4 × 3 | 1 |  |
| Medium | 6 × 5 | 4 |  |
| Hard | 8 × 6 | 7 |  |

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
Marque um ponto por coluna. As pistas acima indicam o desnível entre colunas vizinhas. As pistas à esquerda contam pontos por linha. Evite as listras.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Comece pelas colunas com menos casas livres. Os pontos em colunas vizinhas se ligam automaticamente. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Desnível zero coloca os pontos na mesma linha. Se não for zero, teste subir e descer antes de marcar.

### Raciocínio
Cruze restrições em dois sentidos

### Símbolos e pistas
Acima: diferenças absolutas de altura; à esquerda: totais por linha; listras: casas proibidas.

### Erro comum
Um desnível de dois permite subir ou descer duas linhas, não marcar dois pontos a mais.

### Progressão
Tabuleiros mais largos deixam totais distantes influenciar escolhas iniciais.

### Estratégia avançada
Quando várias colunas vizinhas têm a mesma altura, trate o grupo como uma decisão. O trecho inteiro precisa caber no total de uma linha, e uma única listra exclui essa altura do grupo inteiro.

### Tabuleiro de prática
Antes e depois · 347847

### Dez posições da campanha

| # | Tamanho | desníveis | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Referência |
| 02 | 5 × 3 | 4 | Tabuleiro semeado |
| 03 | 5 × 4 | 4 | Referência |
| 04 | 6 × 5 | 3 | Tabuleiro semeado |
| 05 | 6 × 5 | 5 | Referência |
| 06 | 7 × 5 | 5 | Tabuleiro semeado |
| 07 | 7 × 5 | 6 | Referência |
| 08 | 7 × 6 | 6 | Tabuleiro semeado |
| 09 | 7 × 6 | 6 | Referência |
| 10 | 8 × 6 | 6 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | desníveis | |
|---|---|---:|---|
| Fácil | 4 × 3 | 1 |  |
| Médio | 6 × 5 | 4 |  |
| Difícil | 8 × 6 | 7 |  |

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
Marca un punto por columna. Las pistas de arriba indican el desnivel entre columnas vecinas. Las de la izquierda cuentan puntos por fila. Evita las rayas.

### Controles
Toca varias veces: marca → × (nota) → vacío. Empieza por las columnas con menos casillas libres. Los puntos de columnas vecinas se unen automáticamente. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Un desnivel de cero deja ambos puntos en la misma fila. Si no es cero, considera subir o bajar antes de marcar.

### Razonamiento
Cruza restricciones en dos direcciones

### Símbolos y pistas
Arriba: diferencias absolutas de altura; izquierda: totales por fila; rayas: casillas prohibidas.

### Error común
Un desnivel de dos permite subir o bajar dos filas, no añadir dos marcas.

### Progresión
Los tableros más anchos permiten que totales alejados restrinjan decisiones iniciales.

### Estrategia avanzada
Cuando varias columnas vecinas comparten altura, trátalas como una sola decisión. El tramo entero debe caber en el total de una fila, y una casilla rayada excluye esa altura para todo el grupo.

### Tablero de práctica
Antes y después · 347847

### Diez posiciones de la campaña

| # | Tamaño | desniveles | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Referencia |
| 02 | 5 × 3 | 4 | Tablero con semilla |
| 03 | 5 × 4 | 4 | Referencia |
| 04 | 6 × 5 | 3 | Tablero con semilla |
| 05 | 6 × 5 | 5 | Referencia |
| 06 | 7 × 5 | 5 | Tablero con semilla |
| 07 | 7 × 5 | 6 | Referencia |
| 08 | 7 × 6 | 6 | Tablero con semilla |
| 09 | 7 × 6 | 6 | Referencia |
| 10 | 8 × 6 | 6 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | desniveles | |
|---|---|---:|---|
| Fácil | 4 × 3 | 1 |  |
| Medio | 6 × 5 | 4 |  |
| Difícil | 8 × 6 | 7 |  |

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
Placez un point par colonne. En haut, les indices donnent l’écart de hauteur entre colonnes voisines. À gauche, ils comptent les points par ligne. Évitez les hachures.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Commencez par les colonnes qui ont le moins de cases libres. Les points de colonnes voisines sont reliés automatiquement. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Un écart nul place les deux points sur la même ligne. Sinon, envisagez de monter ou de descendre avant de marquer.

### Raisonnement
Croisez les contraintes dans deux directions

### Symboles et indices
En haut : écarts absolus de hauteur ; à gauche : totaux par ligne ; hachures : cases interdites.

### Erreur courante
Un écart de deux permet de monter ou descendre de deux lignes, pas d’ajouter deux marques.

### Progression
Sur un plateau plus large, des totaux lointains peuvent contraindre les premiers choix.

### Stratégie avancée
Lorsque plusieurs colonnes voisines partagent une hauteur, traitez le groupe comme une décision. Le tronçon doit tenir dans le total d’une ligne ; une seule case hachurée exclut cette hauteur pour tout le groupe.

### Plateau d’entraînement
Avant et après · 347847

### Dix positions de campagne

| # | Taille | changements de hauteur | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Référence |
| 02 | 5 × 3 | 4 | Plateau avec graine |
| 03 | 5 × 4 | 4 | Référence |
| 04 | 6 × 5 | 3 | Plateau avec graine |
| 05 | 6 × 5 | 5 | Référence |
| 06 | 7 × 5 | 5 | Plateau avec graine |
| 07 | 7 × 5 | 6 | Référence |
| 08 | 7 × 6 | 6 | Plateau avec graine |
| 09 | 7 × 6 | 6 | Référence |
| 10 | 8 × 6 | 6 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | changements de hauteur | |
|---|---|---:|---|
| Facile | 4 × 3 | 1 |  |
| Moyen | 6 × 5 | 4 |  |
| Difficile | 8 × 6 | 7 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
