# 18 · Reverse

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/trails.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Lines</summary>

### Rules and goal
Go from the upper-left to the lower-right corner, one side step at a time. If the last two circles match, keep going straight; if they differ, turn 90°. Never revisit a cell.

### Controls
The marked cell is the tip. Compare its circle with the preceding one before choosing a direction. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Compare the last two circles, not the next one. Equal means straight; different means a right-angle turn.

### Reasoning skill
Anticipate forced straight runs and save turns for useful exits.

### Symbols and clues
Hollow and filled circles are compared with the preceding cell; the outlined cell marks the route tip.

### Common mistake
Matching circles require continuing in the same direction, not reversing on the same axis.

### Progression
Longer paths make an early turn affect a distant exit after several forced segments.

### Advanced approach
At a turn, trace each branch through forced straight moves until it reaches another decision or a dead end.

### Practice board
Before and after · 347861

### Ten campaign positions

| # | Size | route turns | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 5 × 5 | 6 | Seeded board |
| 05 | 5 × 5 | 9 | Reference |
| 06 | 6 × 6 | 10 | Seeded board |
| 07 | 6 × 6 | 10 | Reference |
| 08 | 6 × 6 | 12 | Seeded board |
| 09 | 7 × 7 | 12 | Reference |
| 10 | 8 × 8 | 14 | Seeded board |

### Sample seed 2026

| # | Size | route turns | |
|---|---|---:|---|
| Easy | 4 × 4 | 3 |  |
| Medium | 5 × 5 | 5 |  |
| Hard | 7 × 7 | 7 |  |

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
Vá do canto superior esquerdo ao inferior direito, uma casa pela lateral de cada vez. Se os dois últimos círculos forem iguais, siga reto; se forem diferentes, vire 90°. Não repita casas.

### Controles
A casa contornada é a ponta. Compare seu círculo com o anterior antes de escolher uma direção. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Compare os dois últimos círculos, não o próximo. Iguais: siga reto; diferentes: vire em ângulo reto.

### Raciocínio
Antecipe retas obrigatórias e preserve curvas que abrem saídas úteis.

### Símbolos e pistas
Compare o círculo vazio ou cheio com o anterior; a casa contornada marca a ponta da rota.

### Erro comum
Círculos iguais obrigam a continuar no mesmo sentido, não retornar pelo mesmo eixo.

### Progressão
Caminhos mais longos fazem uma curva inicial afetar uma saída distante depois de várias retas obrigatórias.

### Estratégia avançada
Numa curva, siga mentalmente cada ramo pelas retas obrigatórias até outra escolha ou um beco sem saída.

### Tabuleiro de prática
Antes e depois · 347861

### Dez posições da campanha

| # | Tamanho | curvas da rota | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referência |
| 02 | 4 × 4 | 3 | Tabuleiro semeado |
| 03 | 4 × 4 | 5 | Referência |
| 04 | 5 × 5 | 6 | Tabuleiro semeado |
| 05 | 5 × 5 | 9 | Referência |
| 06 | 6 × 6 | 10 | Tabuleiro semeado |
| 07 | 6 × 6 | 10 | Referência |
| 08 | 6 × 6 | 12 | Tabuleiro semeado |
| 09 | 7 × 7 | 12 | Referência |
| 10 | 8 × 8 | 14 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | curvas da rota | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Médio | 5 × 5 | 5 |  |
| Difícil | 7 × 7 | 7 |  |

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
Ve de la esquina superior izquierda a la inferior derecha, un paso lateral cada vez. Si los dos últimos círculos son iguales, sigue recto; si no, gira 90°. No vuelvas a una casilla.

### Controles
La casilla marcada es el extremo. Compara su círculo con el anterior antes de elegir una dirección. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Compara los dos últimos círculos, no el siguiente. Iguales: sigue recto; distintos: gira en ángulo recto.

### Razonamiento
Anticipa tramos rectos obligatorios y conserva giros que abren salidas útiles.

### Símbolos y pistas
Compara el círculo lleno o vacío con el anterior; el contorno marca el extremo de la ruta.

### Error común
Los círculos iguales obligan a continuar en el mismo sentido, no a volver por el mismo eje.

### Progresión
En recorridos largos, un giro temprano condiciona una salida lejana tras varios tramos obligatorios.

### Estrategia avanzada
En un giro, sigue mentalmente cada rama por los tramos rectos obligatorios hasta otra decisión o un callejón sin salida.

### Tablero de práctica
Antes y después · 347861

### Diez posiciones de la campaña

| # | Tamaño | giros de ruta | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 5 × 5 | 6 | Tablero con semilla |
| 05 | 5 × 5 | 9 | Referencia |
| 06 | 6 × 6 | 10 | Tablero con semilla |
| 07 | 6 × 6 | 10 | Referencia |
| 08 | 6 × 6 | 12 | Tablero con semilla |
| 09 | 7 × 7 | 12 | Referencia |
| 10 | 8 × 8 | 14 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | giros de ruta | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Medio | 5 × 5 | 5 |  |
| Difícil | 7 × 7 | 7 |  |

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
Allez du coin supérieur gauche au coin inférieur droit, un pas latéral à la fois. Si les deux derniers cercles sont identiques, continuez tout droit ; sinon, tournez de 90°. Ne repassez pas sur une case.

### Commandes
La case marquée est l’extrémité. Comparez son cercle à celui d’avant avant de choisir une direction. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Comparez les deux derniers cercles, pas le suivant. Égaux : allez tout droit ; différents : tournez à angle droit.

### Raisonnement
Anticipez les lignes droites imposées et gardez les virages qui ouvrent des issues utiles.

### Symboles et indices
Comparez le cercle vide ou plein au précédent ; le contour marque le bout du trajet.

### Erreur courante
Des cercles identiques imposent de continuer dans le même sens, pas de repartir en arrière sur le même axe.

### Progression
Un trajet plus long permet à un virage précoce de bloquer une issue distante après plusieurs segments imposés.

### Stratégie avancée
Au virage, suivez mentalement chaque branche le long des segments droits imposés jusqu’à un prochain choix ou une impasse.

### Plateau d’entraînement
Avant et après · 347861

### Dix positions de campagne

| # | Taille | virages du trajet | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Référence |
| 02 | 4 × 4 | 3 | Plateau avec graine |
| 03 | 4 × 4 | 5 | Référence |
| 04 | 5 × 5 | 6 | Plateau avec graine |
| 05 | 5 × 5 | 9 | Référence |
| 06 | 6 × 6 | 10 | Plateau avec graine |
| 07 | 6 × 6 | 10 | Référence |
| 08 | 6 × 6 | 12 | Plateau avec graine |
| 09 | 7 × 7 | 12 | Référence |
| 10 | 8 × 8 | 14 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | virages du trajet | |
|---|---|---:|---|
| Facile | 4 × 4 | 3 |  |
| Moyen | 5 × 5 | 5 |  |
| Difficile | 7 × 7 | 7 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
