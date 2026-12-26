# 29 · Split Vote

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/split-vote.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Fill with ● and △. Each clue covers the four surrounding cells: three or four of the symbol shown, or exactly two of each for =.

### Controls
Use clues that touch only one unfilled corner first. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Compare the allowed ranges in overlapping clues. Establish which symbols are still forced, without treating a majority as an exact count.

### Reasoning skill
Compare overlapping four-cell quotas.

### Symbols and clues
Fill cells with ● or △; a circle or triangle clue asks for three or four of its own symbol; = asks for exactly two of each.

### Common mistake
An equals clue constrains the whole four-cell block; it does not require matching diagonals or any particular arrangement.

### Progression
Begin by completing a nearly full clue. Later, overlapping blocks leave several cells open at once; comparing their quotas can force symbols far from the initial givens.

### Advanced approach
Think in ranges: a dot clue allows three or four dots; a triangle clue allows zero or one dot; equality requires two. Check what each overlapping block can still contain. Three matching symbols alone cannot determine the fourth; use another clue.

### Practice board
Before and after · 347872

### Ten original boards (stable IDs)

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 4 × 4 | 6 | Seeded board |
| 03 | 4 × 4 | 10 | Seeded board |
| 04 | 4 × 4 | 11 | Seeded board |
| 05 | 4 × 4 | 12 | Seeded board |
| 06 | 5 × 5 | 16 | Seeded board |
| 07 | 5 × 5 | 19 | Seeded board |
| 08 | 6 × 6 | 26 | Seeded board |
| 09 | 6 × 6 | 30 | Seeded board |
| 10 | 7 × 7 | 37 | Seeded board |

### Sample seed 2026

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 3 × 3 | 4 |  |
| Medium | 4 × 4 | 9 |  |
| Hard | 5 × 5 | 16 |  |

These are snapshots of the original boards and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](manual.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Padrões</summary>

### Regras e objetivo
Preencha com ● e △. Cada pista vale para as quatro casas ao redor: três ou quatro do símbolo mostrado, ou exatamente dois de cada para =.

### Controles
Comece pelas pistas que tocam apenas um canto ainda vazio. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Compare os intervalos permitidos em pistas sobrepostas. Veja quais símbolos são obrigatórios, sem tratar maioria como contagem exata.

### Raciocínio
Compare totais em blocos sobrepostos de quatro casas.

### Símbolos e pistas
Preencha as casas com ● ou △; pista de círculo ou triângulo pede três ou quatro do seu símbolo; = pede duas de cada.

### Erro comum
O sinal de igual restringe o bloco inteiro de quatro casas; não exige diagonais iguais nem um arranjo específico.

### Progressão
Comece completando uma pista quase satisfeita. Depois, blocos sobrepostos deixam várias casas livres de uma vez; comparar suas metas pode forçar símbolos longe dos dados iniciais.

### Estratégia avançada
Trabalhe com intervalos: ponto permite três ou quatro pontos; triângulo permite zero ou um ponto; igualdade exige dois. Confira o que cabe em cada bloco sobreposto. Três símbolos iguais não determinam o quarto sozinhos: use outra pista.

### Tabuleiro de prática
Antes e depois · 347872

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referência |
| 02 | 4 × 4 | 6 | Tabuleiro semeado |
| 03 | 4 × 4 | 10 | Tabuleiro semeado |
| 04 | 4 × 4 | 11 | Tabuleiro semeado |
| 05 | 4 × 4 | 12 | Tabuleiro semeado |
| 06 | 5 × 5 | 16 | Tabuleiro semeado |
| 07 | 5 × 5 | 19 | Tabuleiro semeado |
| 08 | 6 × 6 | 26 | Tabuleiro semeado |
| 09 | 6 × 6 | 30 | Tabuleiro semeado |
| 10 | 7 × 7 | 37 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas vazias | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Médio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

São retratos dos tabuleiros originais e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](manual.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Patrones</summary>

### Reglas y objetivo
Rellena con ● y △. Cada pista abarca las cuatro casillas de alrededor: tres o cuatro del símbolo indicado, o exactamente dos de cada para =.

### Controles
Empieza por las pistas que solo tocan una esquina vacía. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Compara los intervalos permitidos de pistas superpuestas. Busca símbolos obligatorios, sin tratar la mayoría como cuenta exacta.

### Razonamiento
Compara totales en bloques superpuestos de cuatro casillas.

### Símbolos y pistas
Rellena con ● o △; una pista de círculo o triángulo pide tres o cuatro de su símbolo; = pide dos de cada.

### Error común
El signo igual restringe el bloque completo de cuatro casillas; no exige diagonales iguales ni ninguna disposición concreta.

### Progresión
Empieza completando una pista casi resuelta. Más adelante, los bloques superpuestos dejan varias casillas abiertas a la vez; comparar sus metas puede forzar símbolos lejos de los datos iniciales.

### Estrategia avanzada
Usa intervalos: un punto permite tres o cuatro puntos; un triángulo permite cero o un punto; la igualdad exige dos. Comprueba qué cabe en cada bloque superpuesto. Tres símbolos iguales no determinan por sí solos el cuarto: usa otra pista.

### Tablero de práctica
Antes y después · 347872

### Diez tableros originales (ID estables)

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 4 × 4 | 6 | Tablero con semilla |
| 03 | 4 × 4 | 10 | Tablero con semilla |
| 04 | 4 × 4 | 11 | Tablero con semilla |
| 05 | 4 × 4 | 12 | Tablero con semilla |
| 06 | 5 × 5 | 16 | Tablero con semilla |
| 07 | 5 × 5 | 19 | Tablero con semilla |
| 08 | 6 × 6 | 26 | Tablero con semilla |
| 09 | 6 × 6 | 30 | Tablero con semilla |
| 10 | 7 × 7 | 37 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Medio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

Son retratos de los tableros originales y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](manual.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Motifs</summary>

### Règles et objectif
Remplissez la grille avec ● et △. Chaque indice concerne les quatre cases voisines : trois ou quatre du symbole indiqué, ou exactement deux de chaque pour =.

### Commandes
Commencez par les indices qui ne touchent qu’un seul coin vide. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comparez les intervalles permis par des indices superposés. Repérez les symboles obligatoires sans traiter la majorité comme un compte exact.

### Raisonnement
Comparez les quotas de blocs de quatre cases qui se recouvrent.

### Symboles et indices
Remplissez avec ● ou △ ; un indice cercle ou triangle demande trois ou quatre de son symbole ; = en demande deux de chaque.

### Erreur courante
Le signe égal s’applique au bloc entier de quatre cases ; il n’impose ni diagonales identiques ni disposition particulière.

### Progression
Commencez par compléter un indice presque satisfait. Ensuite, plusieurs cases de blocs superposés restent libres à la fois ; comparer les quotas peut imposer des symboles loin des données initiales.

### Stratégie avancée
Raisonnez par intervalles : un point permet trois ou quatre points ; un triangle permet zéro ou un point ; égal impose deux. Vérifiez chaque bloc superposé. Trois symboles identiques ne déterminent pas le quatrième : utilisez un autre indice.

### Plateau d’entraînement
Avant et après · 347872

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases vides | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Référence |
| 02 | 4 × 4 | 6 | Plateau avec graine |
| 03 | 4 × 4 | 10 | Plateau avec graine |
| 04 | 4 × 4 | 11 | Plateau avec graine |
| 05 | 4 × 4 | 12 | Plateau avec graine |
| 06 | 5 × 5 | 16 | Plateau avec graine |
| 07 | 5 × 5 | 19 | Plateau avec graine |
| 08 | 6 × 6 | 26 | Plateau avec graine |
| 09 | 6 × 6 | 30 | Plateau avec graine |
| 10 | 7 × 7 | 37 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases vides | |
|---|---|---:|---|
| Facile | 3 × 3 | 4 |  |
| Moyen | 4 × 4 | 9 |  |
| Difficile | 5 × 5 | 16 |  |

Il s’agit des plateaux d’origine et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
