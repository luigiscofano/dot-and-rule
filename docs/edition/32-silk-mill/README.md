# 32 · Silk Mill

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/silkmill.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Guide the symbols from the top and left to the matching exits (bottom and right). With different symbols, a cross sends each straight on and curves swap their paths. With equal symbols, a diamond is required: both change from circle to triangle, triangle to square, or square to circle. An empty tile is unfinished.

### Controls
Tap to cycle straight, bends, diamond or empty. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Guide the symbols from the top and left to the matching exits (bottom and right). With different symbols, a cross sends each straight on and curves swap their paths. With equal symbols, a diamond is required: both change from circle to triangle, triangle to square, or square to circle. An empty tile is unfinished.

### Reasoning skill
Track two symbol streams forwards and backwards.

### Symbols and clues
Cross: straight. Curves: swap. Diamond: equal inputs both advance in the symbol cycle. Blank: undecided.

### Common mistake
A cross or curves cannot carry equal inputs; a diamond cannot take different inputs.

### Progression
The campaign increases from 3×3 to 5×5 tiles, with more open tiles and longer dependencies.

### Advanced approach
Start with equal inputs or equal outputs to force diamonds. Propagate both streams until a remaining crossing or swap is forced.

### Practice board
Before and after · 347875

### Ten original boards (stable IDs)

| # | Size | open tiles | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Seeded board |
| 02 | 3 × 3 | 6 | Seeded board |
| 03 | 3 × 3 | 7 | Seeded board |
| 04 | 3 × 3 | 7 | Seeded board |
| 05 | 3 × 3 | 8 | Seeded board |
| 06 | 3 × 3 | 8 | Seeded board |
| 07 | 3 × 3 | 8 | Seeded board |
| 08 | 3 × 3 | 8 | Seeded board |
| 09 | 3 × 3 | 8 | Seeded board |
| 10 | 3 × 3 | 8 | Seeded board |
| 11 | 4 × 3 | 7 | Seeded board |
| 12 | 4 × 3 | 9 | Seeded board |
| 13 | 4 × 3 | 10 | Seeded board |
| 14 | 4 × 3 | 10 | Seeded board |
| 15 | 4 × 3 | 11 | Seeded board |
| 16 | 4 × 3 | 11 | Seeded board |
| 17 | 4 × 3 | 12 | Seeded board |
| 18 | 4 × 3 | 12 | Seeded board |
| 19 | 4 × 3 | 10 | Seeded board |
| 20 | 4 × 3 | 11 | Seeded board |
| 21 | 4 × 3 | 11 | Seeded board |
| 22 | 4 × 3 | 12 | Seeded board |
| 23 | 4 × 3 | 12 | Seeded board |
| 24 | 4 × 3 | 12 | Seeded board |
| 25 | 4 × 3 | 12 | Seeded board |
| 26 | 4 × 4 | 10 | Seeded board |
| 27 | 4 × 4 | 12 | Seeded board |
| 28 | 4 × 4 | 13 | Seeded board |
| 29 | 4 × 4 | 13 | Seeded board |
| 30 | 4 × 4 | 14 | Seeded board |
| 31 | 4 × 4 | 15 | Seeded board |
| 32 | 4 × 4 | 15 | Seeded board |
| 33 | 4 × 4 | 16 | Seeded board |
| 34 | 4 × 4 | 16 | Seeded board |
| 35 | 4 × 4 | 12 | Seeded board |
| 36 | 4 × 4 | 13 | Seeded board |
| 37 | 4 × 4 | 14 | Seeded board |
| 38 | 4 × 4 | 14 | Seeded board |
| 39 | 4 × 4 | 15 | Seeded board |
| 40 | 4 × 4 | 15 | Seeded board |
| 41 | 4 × 4 | 15 | Seeded board |
| 42 | 4 × 4 | 15 | Seeded board |
| 43 | 4 × 4 | 16 | Seeded board |
| 44 | 4 × 4 | 16 | Seeded board |
| 45 | 4 × 4 | 14 | Seeded board |
| 46 | 4 × 4 | 15 | Seeded board |
| 47 | 4 × 4 | 15 | Seeded board |
| 48 | 4 × 4 | 16 | Seeded board |
| 49 | 4 × 4 | 14 | Seeded board |
| 50 | 4 × 4 | 16 | Seeded board |
| 51 | 5 × 4 | 13 | Seeded board |
| 52 | 5 × 4 | 16 | Seeded board |
| 53 | 5 × 4 | 17 | Seeded board |
| 54 | 5 × 4 | 17 | Seeded board |
| 55 | 5 × 4 | 19 | Seeded board |
| 56 | 5 × 4 | 19 | Seeded board |
| 57 | 5 × 4 | 20 | Seeded board |
| 58 | 5 × 4 | 16 | Seeded board |
| 59 | 5 × 4 | 17 | Seeded board |
| 60 | 5 × 4 | 17 | Seeded board |
| 61 | 5 × 4 | 18 | Seeded board |
| 62 | 5 × 4 | 18 | Seeded board |
| 63 | 5 × 4 | 19 | Seeded board |
| 64 | 5 × 4 | 19 | Seeded board |
| 65 | 5 × 4 | 20 | Seeded board |
| 66 | 5 × 4 | 16 | Seeded board |
| 67 | 5 × 4 | 17 | Seeded board |
| 68 | 5 × 4 | 18 | Seeded board |
| 69 | 5 × 4 | 18 | Seeded board |
| 70 | 5 × 4 | 19 | Seeded board |
| 71 | 5 × 4 | 19 | Seeded board |
| 72 | 5 × 4 | 20 | Seeded board |
| 73 | 5 × 4 | 18 | Seeded board |
| 74 | 5 × 4 | 19 | Seeded board |
| 75 | 5 × 4 | 19 | Seeded board |
| 76 | 5 × 5 | 15 | Seeded board |
| 77 | 5 × 5 | 19 | Seeded board |
| 78 | 5 × 5 | 21 | Seeded board |
| 79 | 5 × 5 | 23 | Seeded board |
| 80 | 5 × 5 | 18 | Seeded board |
| 81 | 5 × 5 | 20 | Seeded board |
| 82 | 5 × 5 | 21 | Seeded board |
| 83 | 5 × 5 | 22 | Seeded board |
| 84 | 5 × 5 | 22 | Seeded board |
| 85 | 5 × 5 | 23 | Seeded board |
| 86 | 5 × 5 | 23 | Seeded board |
| 87 | 5 × 5 | 24 | Seeded board |
| 88 | 5 × 5 | 20 | Seeded board |
| 89 | 5 × 5 | 21 | Seeded board |
| 90 | 5 × 5 | 22 | Seeded board |
| 91 | 5 × 5 | 22 | Seeded board |
| 92 | 5 × 5 | 23 | Seeded board |
| 93 | 5 × 5 | 23 | Seeded board |
| 94 | 5 × 5 | 24 | Seeded board |
| 95 | 5 × 5 | 21 | Seeded board |
| 96 | 5 × 5 | 22 | Seeded board |
| 97 | 5 × 5 | 23 | Seeded board |
| 98 | 5 × 5 | 23 | Seeded board |
| 99 | 5 × 5 | 22 | Seeded board |
| 100 | 5 × 5 | 22 | Seeded board |

### Sample seed 2026

| # | Size | open tiles | |
|---|---|---:|---|
| Easy | 3 × 3 | 8 |  |
| Medium | 4 × 3 | 11 |  |
| Hard | 4 × 4 | 14 |  |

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
Conduza os símbolos do topo e da esquerda às saídas correspondentes (embaixo e à direita). Com símbolos diferentes, a cruz segue reto e as curvas trocam os caminhos. Com símbolos iguais, o losango é obrigatório: os dois mudam de círculo para triângulo, triângulo para quadrado ou quadrado para círculo. Uma casa vazia ainda não foi resolvida.

### Controles
Toque para alternar cruz, curvas, losango ou vazio. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Conduza os símbolos do topo e da esquerda às saídas correspondentes (embaixo e à direita). Com símbolos diferentes, a cruz segue reto e as curvas trocam os caminhos. Com símbolos iguais, o losango é obrigatório: os dois mudam de círculo para triângulo, triângulo para quadrado ou quadrado para círculo. Uma casa vazia ainda não foi resolvida.

### Raciocínio
Acompanhe os dois fluxos de símbolos nos dois sentidos.

### Símbolos e pistas
Cruz: reto. Curvas: troca. Losango: entradas iguais avançam juntas no ciclo. Vazio: indeciso.

### Erro comum
Cruz e curvas não aceitam entradas iguais; losango não aceita entradas diferentes.

### Progressão
A campanha cresce de 3×3 a 5×5 casas, com mais decisões em aberto e dependências maiores.

### Estratégia avançada
Comece pelas entradas ou saídas iguais para forçar losangos. Propague os dois fios até determinar uma cruz ou curvas.

### Tabuleiro de prática
Antes e depois · 347875

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas abertas | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Tabuleiro semeado |
| 02 | 3 × 3 | 6 | Tabuleiro semeado |
| 03 | 3 × 3 | 7 | Tabuleiro semeado |
| 04 | 3 × 3 | 7 | Tabuleiro semeado |
| 05 | 3 × 3 | 8 | Tabuleiro semeado |
| 06 | 3 × 3 | 8 | Tabuleiro semeado |
| 07 | 3 × 3 | 8 | Tabuleiro semeado |
| 08 | 3 × 3 | 8 | Tabuleiro semeado |
| 09 | 3 × 3 | 8 | Tabuleiro semeado |
| 10 | 3 × 3 | 8 | Tabuleiro semeado |
| 11 | 4 × 3 | 7 | Tabuleiro semeado |
| 12 | 4 × 3 | 9 | Tabuleiro semeado |
| 13 | 4 × 3 | 10 | Tabuleiro semeado |
| 14 | 4 × 3 | 10 | Tabuleiro semeado |
| 15 | 4 × 3 | 11 | Tabuleiro semeado |
| 16 | 4 × 3 | 11 | Tabuleiro semeado |
| 17 | 4 × 3 | 12 | Tabuleiro semeado |
| 18 | 4 × 3 | 12 | Tabuleiro semeado |
| 19 | 4 × 3 | 10 | Tabuleiro semeado |
| 20 | 4 × 3 | 11 | Tabuleiro semeado |
| 21 | 4 × 3 | 11 | Tabuleiro semeado |
| 22 | 4 × 3 | 12 | Tabuleiro semeado |
| 23 | 4 × 3 | 12 | Tabuleiro semeado |
| 24 | 4 × 3 | 12 | Tabuleiro semeado |
| 25 | 4 × 3 | 12 | Tabuleiro semeado |
| 26 | 4 × 4 | 10 | Tabuleiro semeado |
| 27 | 4 × 4 | 12 | Tabuleiro semeado |
| 28 | 4 × 4 | 13 | Tabuleiro semeado |
| 29 | 4 × 4 | 13 | Tabuleiro semeado |
| 30 | 4 × 4 | 14 | Tabuleiro semeado |
| 31 | 4 × 4 | 15 | Tabuleiro semeado |
| 32 | 4 × 4 | 15 | Tabuleiro semeado |
| 33 | 4 × 4 | 16 | Tabuleiro semeado |
| 34 | 4 × 4 | 16 | Tabuleiro semeado |
| 35 | 4 × 4 | 12 | Tabuleiro semeado |
| 36 | 4 × 4 | 13 | Tabuleiro semeado |
| 37 | 4 × 4 | 14 | Tabuleiro semeado |
| 38 | 4 × 4 | 14 | Tabuleiro semeado |
| 39 | 4 × 4 | 15 | Tabuleiro semeado |
| 40 | 4 × 4 | 15 | Tabuleiro semeado |
| 41 | 4 × 4 | 15 | Tabuleiro semeado |
| 42 | 4 × 4 | 15 | Tabuleiro semeado |
| 43 | 4 × 4 | 16 | Tabuleiro semeado |
| 44 | 4 × 4 | 16 | Tabuleiro semeado |
| 45 | 4 × 4 | 14 | Tabuleiro semeado |
| 46 | 4 × 4 | 15 | Tabuleiro semeado |
| 47 | 4 × 4 | 15 | Tabuleiro semeado |
| 48 | 4 × 4 | 16 | Tabuleiro semeado |
| 49 | 4 × 4 | 14 | Tabuleiro semeado |
| 50 | 4 × 4 | 16 | Tabuleiro semeado |
| 51 | 5 × 4 | 13 | Tabuleiro semeado |
| 52 | 5 × 4 | 16 | Tabuleiro semeado |
| 53 | 5 × 4 | 17 | Tabuleiro semeado |
| 54 | 5 × 4 | 17 | Tabuleiro semeado |
| 55 | 5 × 4 | 19 | Tabuleiro semeado |
| 56 | 5 × 4 | 19 | Tabuleiro semeado |
| 57 | 5 × 4 | 20 | Tabuleiro semeado |
| 58 | 5 × 4 | 16 | Tabuleiro semeado |
| 59 | 5 × 4 | 17 | Tabuleiro semeado |
| 60 | 5 × 4 | 17 | Tabuleiro semeado |
| 61 | 5 × 4 | 18 | Tabuleiro semeado |
| 62 | 5 × 4 | 18 | Tabuleiro semeado |
| 63 | 5 × 4 | 19 | Tabuleiro semeado |
| 64 | 5 × 4 | 19 | Tabuleiro semeado |
| 65 | 5 × 4 | 20 | Tabuleiro semeado |
| 66 | 5 × 4 | 16 | Tabuleiro semeado |
| 67 | 5 × 4 | 17 | Tabuleiro semeado |
| 68 | 5 × 4 | 18 | Tabuleiro semeado |
| 69 | 5 × 4 | 18 | Tabuleiro semeado |
| 70 | 5 × 4 | 19 | Tabuleiro semeado |
| 71 | 5 × 4 | 19 | Tabuleiro semeado |
| 72 | 5 × 4 | 20 | Tabuleiro semeado |
| 73 | 5 × 4 | 18 | Tabuleiro semeado |
| 74 | 5 × 4 | 19 | Tabuleiro semeado |
| 75 | 5 × 4 | 19 | Tabuleiro semeado |
| 76 | 5 × 5 | 15 | Tabuleiro semeado |
| 77 | 5 × 5 | 19 | Tabuleiro semeado |
| 78 | 5 × 5 | 21 | Tabuleiro semeado |
| 79 | 5 × 5 | 23 | Tabuleiro semeado |
| 80 | 5 × 5 | 18 | Tabuleiro semeado |
| 81 | 5 × 5 | 20 | Tabuleiro semeado |
| 82 | 5 × 5 | 21 | Tabuleiro semeado |
| 83 | 5 × 5 | 22 | Tabuleiro semeado |
| 84 | 5 × 5 | 22 | Tabuleiro semeado |
| 85 | 5 × 5 | 23 | Tabuleiro semeado |
| 86 | 5 × 5 | 23 | Tabuleiro semeado |
| 87 | 5 × 5 | 24 | Tabuleiro semeado |
| 88 | 5 × 5 | 20 | Tabuleiro semeado |
| 89 | 5 × 5 | 21 | Tabuleiro semeado |
| 90 | 5 × 5 | 22 | Tabuleiro semeado |
| 91 | 5 × 5 | 22 | Tabuleiro semeado |
| 92 | 5 × 5 | 23 | Tabuleiro semeado |
| 93 | 5 × 5 | 23 | Tabuleiro semeado |
| 94 | 5 × 5 | 24 | Tabuleiro semeado |
| 95 | 5 × 5 | 21 | Tabuleiro semeado |
| 96 | 5 × 5 | 22 | Tabuleiro semeado |
| 97 | 5 × 5 | 23 | Tabuleiro semeado |
| 98 | 5 × 5 | 23 | Tabuleiro semeado |
| 99 | 5 × 5 | 22 | Tabuleiro semeado |
| 100 | 5 × 5 | 22 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas abertas | |
|---|---|---:|---|
| Fácil | 3 × 3 | 8 |  |
| Médio | 4 × 3 | 11 |  |
| Difícil | 4 × 4 | 14 |  |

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
Guía los símbolos de arriba y de la izquierda a las salidas correspondientes (abajo y a la derecha). Con símbolos diferentes, la cruz sigue recto y las curvas intercambian caminos. Con símbolos iguales, el rombo es obligatorio: ambos cambian de círculo a triángulo, de triángulo a cuadrado o de cuadrado a círculo. Una casilla vacía aún no está resuelta.

### Controles
Toca para alternar cruz, curvas, rombo o vacío. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Guía los símbolos de arriba y de la izquierda a las salidas correspondientes (abajo y a la derecha). Con símbolos diferentes, la cruz sigue recto y las curvas intercambian caminos. Con símbolos iguales, el rombo es obligatorio: ambos cambian de círculo a triángulo, de triángulo a cuadrado o de cuadrado a círculo. Una casilla vacía aún no está resuelta.

### Razonamiento
Sigue los dos flujos de símbolos hacia delante y atrás.

### Símbolos y pistas
Cruz: recto. Curvas: intercambio. Rombo: entradas iguales avanzan juntas en el ciclo. Vacío: sin decidir.

### Error común
La cruz y las curvas no admiten entradas iguales; el rombo no admite entradas distintas.

### Progresión
La campaña crece de 3×3 a 5×5 casillas, con más decisiones abiertas y dependencias largas.

### Estrategia avanzada
Empieza por entradas o salidas iguales para forzar rombos. Propaga ambos hilos hasta determinar una cruz o curvas.

### Tablero de práctica
Antes y después · 347875

### Diez tableros originales (ID estables)

| # | Tamaño | casillas abiertas | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Tablero con semilla |
| 02 | 3 × 3 | 6 | Tablero con semilla |
| 03 | 3 × 3 | 7 | Tablero con semilla |
| 04 | 3 × 3 | 7 | Tablero con semilla |
| 05 | 3 × 3 | 8 | Tablero con semilla |
| 06 | 3 × 3 | 8 | Tablero con semilla |
| 07 | 3 × 3 | 8 | Tablero con semilla |
| 08 | 3 × 3 | 8 | Tablero con semilla |
| 09 | 3 × 3 | 8 | Tablero con semilla |
| 10 | 3 × 3 | 8 | Tablero con semilla |
| 11 | 4 × 3 | 7 | Tablero con semilla |
| 12 | 4 × 3 | 9 | Tablero con semilla |
| 13 | 4 × 3 | 10 | Tablero con semilla |
| 14 | 4 × 3 | 10 | Tablero con semilla |
| 15 | 4 × 3 | 11 | Tablero con semilla |
| 16 | 4 × 3 | 11 | Tablero con semilla |
| 17 | 4 × 3 | 12 | Tablero con semilla |
| 18 | 4 × 3 | 12 | Tablero con semilla |
| 19 | 4 × 3 | 10 | Tablero con semilla |
| 20 | 4 × 3 | 11 | Tablero con semilla |
| 21 | 4 × 3 | 11 | Tablero con semilla |
| 22 | 4 × 3 | 12 | Tablero con semilla |
| 23 | 4 × 3 | 12 | Tablero con semilla |
| 24 | 4 × 3 | 12 | Tablero con semilla |
| 25 | 4 × 3 | 12 | Tablero con semilla |
| 26 | 4 × 4 | 10 | Tablero con semilla |
| 27 | 4 × 4 | 12 | Tablero con semilla |
| 28 | 4 × 4 | 13 | Tablero con semilla |
| 29 | 4 × 4 | 13 | Tablero con semilla |
| 30 | 4 × 4 | 14 | Tablero con semilla |
| 31 | 4 × 4 | 15 | Tablero con semilla |
| 32 | 4 × 4 | 15 | Tablero con semilla |
| 33 | 4 × 4 | 16 | Tablero con semilla |
| 34 | 4 × 4 | 16 | Tablero con semilla |
| 35 | 4 × 4 | 12 | Tablero con semilla |
| 36 | 4 × 4 | 13 | Tablero con semilla |
| 37 | 4 × 4 | 14 | Tablero con semilla |
| 38 | 4 × 4 | 14 | Tablero con semilla |
| 39 | 4 × 4 | 15 | Tablero con semilla |
| 40 | 4 × 4 | 15 | Tablero con semilla |
| 41 | 4 × 4 | 15 | Tablero con semilla |
| 42 | 4 × 4 | 15 | Tablero con semilla |
| 43 | 4 × 4 | 16 | Tablero con semilla |
| 44 | 4 × 4 | 16 | Tablero con semilla |
| 45 | 4 × 4 | 14 | Tablero con semilla |
| 46 | 4 × 4 | 15 | Tablero con semilla |
| 47 | 4 × 4 | 15 | Tablero con semilla |
| 48 | 4 × 4 | 16 | Tablero con semilla |
| 49 | 4 × 4 | 14 | Tablero con semilla |
| 50 | 4 × 4 | 16 | Tablero con semilla |
| 51 | 5 × 4 | 13 | Tablero con semilla |
| 52 | 5 × 4 | 16 | Tablero con semilla |
| 53 | 5 × 4 | 17 | Tablero con semilla |
| 54 | 5 × 4 | 17 | Tablero con semilla |
| 55 | 5 × 4 | 19 | Tablero con semilla |
| 56 | 5 × 4 | 19 | Tablero con semilla |
| 57 | 5 × 4 | 20 | Tablero con semilla |
| 58 | 5 × 4 | 16 | Tablero con semilla |
| 59 | 5 × 4 | 17 | Tablero con semilla |
| 60 | 5 × 4 | 17 | Tablero con semilla |
| 61 | 5 × 4 | 18 | Tablero con semilla |
| 62 | 5 × 4 | 18 | Tablero con semilla |
| 63 | 5 × 4 | 19 | Tablero con semilla |
| 64 | 5 × 4 | 19 | Tablero con semilla |
| 65 | 5 × 4 | 20 | Tablero con semilla |
| 66 | 5 × 4 | 16 | Tablero con semilla |
| 67 | 5 × 4 | 17 | Tablero con semilla |
| 68 | 5 × 4 | 18 | Tablero con semilla |
| 69 | 5 × 4 | 18 | Tablero con semilla |
| 70 | 5 × 4 | 19 | Tablero con semilla |
| 71 | 5 × 4 | 19 | Tablero con semilla |
| 72 | 5 × 4 | 20 | Tablero con semilla |
| 73 | 5 × 4 | 18 | Tablero con semilla |
| 74 | 5 × 4 | 19 | Tablero con semilla |
| 75 | 5 × 4 | 19 | Tablero con semilla |
| 76 | 5 × 5 | 15 | Tablero con semilla |
| 77 | 5 × 5 | 19 | Tablero con semilla |
| 78 | 5 × 5 | 21 | Tablero con semilla |
| 79 | 5 × 5 | 23 | Tablero con semilla |
| 80 | 5 × 5 | 18 | Tablero con semilla |
| 81 | 5 × 5 | 20 | Tablero con semilla |
| 82 | 5 × 5 | 21 | Tablero con semilla |
| 83 | 5 × 5 | 22 | Tablero con semilla |
| 84 | 5 × 5 | 22 | Tablero con semilla |
| 85 | 5 × 5 | 23 | Tablero con semilla |
| 86 | 5 × 5 | 23 | Tablero con semilla |
| 87 | 5 × 5 | 24 | Tablero con semilla |
| 88 | 5 × 5 | 20 | Tablero con semilla |
| 89 | 5 × 5 | 21 | Tablero con semilla |
| 90 | 5 × 5 | 22 | Tablero con semilla |
| 91 | 5 × 5 | 22 | Tablero con semilla |
| 92 | 5 × 5 | 23 | Tablero con semilla |
| 93 | 5 × 5 | 23 | Tablero con semilla |
| 94 | 5 × 5 | 24 | Tablero con semilla |
| 95 | 5 × 5 | 21 | Tablero con semilla |
| 96 | 5 × 5 | 22 | Tablero con semilla |
| 97 | 5 × 5 | 23 | Tablero con semilla |
| 98 | 5 × 5 | 23 | Tablero con semilla |
| 99 | 5 × 5 | 22 | Tablero con semilla |
| 100 | 5 × 5 | 22 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas abiertas | |
|---|---|---:|---|
| Fácil | 3 × 3 | 8 |  |
| Medio | 4 × 3 | 11 |  |
| Difícil | 4 × 4 | 14 |  |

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
Guidez les symboles du haut et de gauche vers les sorties correspondantes (en bas et à droite). Avec des symboles différents, la croix les laisse aller tout droit et les courbes échangent leurs chemins. Avec des symboles identiques, le losange est obligatoire : tous deux passent du cercle au triangle, du triangle au carré ou du carré au cercle. Une case vide reste à résoudre.

### Commandes
Touchez pour alterner croix, courbes, losange ou vide. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Guidez les symboles du haut et de gauche vers les sorties correspondantes (en bas et à droite). Avec des symboles différents, la croix les laisse aller tout droit et les courbes échangent leurs chemins. Avec des symboles identiques, le losange est obligatoire : tous deux passent du cercle au triangle, du triangle au carré ou du carré au cercle. Une case vide reste à résoudre.

### Raisonnement
Suivez les deux flux de symboles dans les deux sens.

### Symboles et indices
Croix : tout droit. Courbes : échange. Losange : les entrées identiques avancent ensemble. Vide : indécis.

### Erreur courante
La croix et les courbes refusent les entrées identiques ; le losange refuse les entrées différentes.

### Progression
La campagne passe de 3×3 à 5×5 cases, avec davantage de décisions et de dépendances.

### Stratégie avancée
Commencez par les entrées ou sorties identiques pour imposer des losanges. Propagez les deux fils pour déterminer une croix ou des courbes.

### Plateau d’entraînement
Avant et après · 347875

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases ouvertes | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Plateau avec graine |
| 02 | 3 × 3 | 6 | Plateau avec graine |
| 03 | 3 × 3 | 7 | Plateau avec graine |
| 04 | 3 × 3 | 7 | Plateau avec graine |
| 05 | 3 × 3 | 8 | Plateau avec graine |
| 06 | 3 × 3 | 8 | Plateau avec graine |
| 07 | 3 × 3 | 8 | Plateau avec graine |
| 08 | 3 × 3 | 8 | Plateau avec graine |
| 09 | 3 × 3 | 8 | Plateau avec graine |
| 10 | 3 × 3 | 8 | Plateau avec graine |
| 11 | 4 × 3 | 7 | Plateau avec graine |
| 12 | 4 × 3 | 9 | Plateau avec graine |
| 13 | 4 × 3 | 10 | Plateau avec graine |
| 14 | 4 × 3 | 10 | Plateau avec graine |
| 15 | 4 × 3 | 11 | Plateau avec graine |
| 16 | 4 × 3 | 11 | Plateau avec graine |
| 17 | 4 × 3 | 12 | Plateau avec graine |
| 18 | 4 × 3 | 12 | Plateau avec graine |
| 19 | 4 × 3 | 10 | Plateau avec graine |
| 20 | 4 × 3 | 11 | Plateau avec graine |
| 21 | 4 × 3 | 11 | Plateau avec graine |
| 22 | 4 × 3 | 12 | Plateau avec graine |
| 23 | 4 × 3 | 12 | Plateau avec graine |
| 24 | 4 × 3 | 12 | Plateau avec graine |
| 25 | 4 × 3 | 12 | Plateau avec graine |
| 26 | 4 × 4 | 10 | Plateau avec graine |
| 27 | 4 × 4 | 12 | Plateau avec graine |
| 28 | 4 × 4 | 13 | Plateau avec graine |
| 29 | 4 × 4 | 13 | Plateau avec graine |
| 30 | 4 × 4 | 14 | Plateau avec graine |
| 31 | 4 × 4 | 15 | Plateau avec graine |
| 32 | 4 × 4 | 15 | Plateau avec graine |
| 33 | 4 × 4 | 16 | Plateau avec graine |
| 34 | 4 × 4 | 16 | Plateau avec graine |
| 35 | 4 × 4 | 12 | Plateau avec graine |
| 36 | 4 × 4 | 13 | Plateau avec graine |
| 37 | 4 × 4 | 14 | Plateau avec graine |
| 38 | 4 × 4 | 14 | Plateau avec graine |
| 39 | 4 × 4 | 15 | Plateau avec graine |
| 40 | 4 × 4 | 15 | Plateau avec graine |
| 41 | 4 × 4 | 15 | Plateau avec graine |
| 42 | 4 × 4 | 15 | Plateau avec graine |
| 43 | 4 × 4 | 16 | Plateau avec graine |
| 44 | 4 × 4 | 16 | Plateau avec graine |
| 45 | 4 × 4 | 14 | Plateau avec graine |
| 46 | 4 × 4 | 15 | Plateau avec graine |
| 47 | 4 × 4 | 15 | Plateau avec graine |
| 48 | 4 × 4 | 16 | Plateau avec graine |
| 49 | 4 × 4 | 14 | Plateau avec graine |
| 50 | 4 × 4 | 16 | Plateau avec graine |
| 51 | 5 × 4 | 13 | Plateau avec graine |
| 52 | 5 × 4 | 16 | Plateau avec graine |
| 53 | 5 × 4 | 17 | Plateau avec graine |
| 54 | 5 × 4 | 17 | Plateau avec graine |
| 55 | 5 × 4 | 19 | Plateau avec graine |
| 56 | 5 × 4 | 19 | Plateau avec graine |
| 57 | 5 × 4 | 20 | Plateau avec graine |
| 58 | 5 × 4 | 16 | Plateau avec graine |
| 59 | 5 × 4 | 17 | Plateau avec graine |
| 60 | 5 × 4 | 17 | Plateau avec graine |
| 61 | 5 × 4 | 18 | Plateau avec graine |
| 62 | 5 × 4 | 18 | Plateau avec graine |
| 63 | 5 × 4 | 19 | Plateau avec graine |
| 64 | 5 × 4 | 19 | Plateau avec graine |
| 65 | 5 × 4 | 20 | Plateau avec graine |
| 66 | 5 × 4 | 16 | Plateau avec graine |
| 67 | 5 × 4 | 17 | Plateau avec graine |
| 68 | 5 × 4 | 18 | Plateau avec graine |
| 69 | 5 × 4 | 18 | Plateau avec graine |
| 70 | 5 × 4 | 19 | Plateau avec graine |
| 71 | 5 × 4 | 19 | Plateau avec graine |
| 72 | 5 × 4 | 20 | Plateau avec graine |
| 73 | 5 × 4 | 18 | Plateau avec graine |
| 74 | 5 × 4 | 19 | Plateau avec graine |
| 75 | 5 × 4 | 19 | Plateau avec graine |
| 76 | 5 × 5 | 15 | Plateau avec graine |
| 77 | 5 × 5 | 19 | Plateau avec graine |
| 78 | 5 × 5 | 21 | Plateau avec graine |
| 79 | 5 × 5 | 23 | Plateau avec graine |
| 80 | 5 × 5 | 18 | Plateau avec graine |
| 81 | 5 × 5 | 20 | Plateau avec graine |
| 82 | 5 × 5 | 21 | Plateau avec graine |
| 83 | 5 × 5 | 22 | Plateau avec graine |
| 84 | 5 × 5 | 22 | Plateau avec graine |
| 85 | 5 × 5 | 23 | Plateau avec graine |
| 86 | 5 × 5 | 23 | Plateau avec graine |
| 87 | 5 × 5 | 24 | Plateau avec graine |
| 88 | 5 × 5 | 20 | Plateau avec graine |
| 89 | 5 × 5 | 21 | Plateau avec graine |
| 90 | 5 × 5 | 22 | Plateau avec graine |
| 91 | 5 × 5 | 22 | Plateau avec graine |
| 92 | 5 × 5 | 23 | Plateau avec graine |
| 93 | 5 × 5 | 23 | Plateau avec graine |
| 94 | 5 × 5 | 24 | Plateau avec graine |
| 95 | 5 × 5 | 21 | Plateau avec graine |
| 96 | 5 × 5 | 22 | Plateau avec graine |
| 97 | 5 × 5 | 23 | Plateau avec graine |
| 98 | 5 × 5 | 23 | Plateau avec graine |
| 99 | 5 × 5 | 22 | Plateau avec graine |
| 100 | 5 × 5 | 22 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases ouvertes | |
|---|---|---:|---|
| Facile | 3 × 3 | 8 |  |
| Moyen | 4 × 3 | 11 |  |
| Difficile | 4 × 4 | 14 |  |

Il s’agit des plateaux d’origine et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
