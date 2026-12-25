# 32 · Silk Mill

[Dot & Rule.](../../../README.md) · [PDF](manual.pdf) · [Code](../../../src/logic/silkmill.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Fill every cell with two independent threads: cross (straight), curves (top–right, left–bottom), or mirrored curves (top–left, bottom–right). Each thread connects identical symbols anywhere on the border; no internal loops. Easy puzzles use the first two pieces.

### Controls
Tap to cycle cross, curves, mirrored curves or empty. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
Follow one thread from any edge. Rule out routes that connect different shapes or close a loop without reaching a border.

### Reasoning skill
Trace independent paths between matching margin symbols.

### Symbols and clues
Cross: two straight paths. Curves: top–right and left–bottom. Mirrored curves: top–left and bottom–right. Blank: undecided.

### Common mistake
Never mix threads at a crossing, connect different symbols, or close a loop inside the grid.

### Progression
Easy boards use two pieces. Medium introduces mirrored curves; later boards use more of them and more free cells, growing from 3×3 to 5×5.

### Advanced approach
Trace from any border symbol. Remove choices that would lead to a different shape or produce an internal loop; then follow the second independent thread.

### Practice board
Before and after · SM-EX-01

### Ten original boards (stable IDs)

| # | Size | open tiles | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Seeded board |
| 02 | 3 × 3 | 5 | Seeded board |
| 03 | 3 × 3 | 5 | Seeded board |
| 04 | 3 × 3 | 6 | Seeded board |
| 05 | 3 × 3 | 6 | Seeded board |
| 06 | 3 × 3 | 7 | Seeded board |
| 07 | 3 × 3 | 8 | Seeded board |
| 08 | 3 × 3 | 5 | Seeded board |
| 09 | 3 × 3 | 7 | Seeded board |
| 10 | 3 × 3 | 7 | Seeded board |
| 11 | 4 × 3 | 6 | Seeded board |
| 12 | 4 × 3 | 7 | Seeded board |
| 13 | 4 × 3 | 7 | Seeded board |
| 14 | 4 × 3 | 7 | Seeded board |
| 15 | 4 × 3 | 9 | Seeded board |
| 16 | 4 × 3 | 6 | Seeded board |
| 17 | 4 × 3 | 6 | Seeded board |
| 18 | 4 × 3 | 8 | Seeded board |
| 19 | 4 × 3 | 8 | Seeded board |
| 20 | 4 × 3 | 9 | Seeded board |
| 21 | 4 × 3 | 6 | Seeded board |
| 22 | 4 × 3 | 7 | Seeded board |
| 23 | 4 × 3 | 6 | Seeded board |
| 24 | 4 × 3 | 9 | Seeded board |
| 25 | 4 × 3 | 10 | Seeded board |
| 26 | 4 × 4 | 8 | Seeded board |
| 27 | 4 × 4 | 8 | Seeded board |
| 28 | 4 × 4 | 9 | Seeded board |
| 29 | 4 × 4 | 8 | Seeded board |
| 30 | 4 × 4 | 9 | Seeded board |
| 31 | 4 × 4 | 10 | Seeded board |
| 32 | 4 × 4 | 9 | Seeded board |
| 33 | 4 × 4 | 10 | Seeded board |
| 34 | 4 × 4 | 10 | Seeded board |
| 35 | 4 × 4 | 8 | Seeded board |
| 36 | 4 × 4 | 8 | Seeded board |
| 37 | 4 × 4 | 9 | Seeded board |
| 38 | 4 × 4 | 9 | Seeded board |
| 39 | 4 × 4 | 10 | Seeded board |
| 40 | 4 × 4 | 9 | Seeded board |
| 41 | 4 × 4 | 10 | Seeded board |
| 42 | 4 × 4 | 10 | Seeded board |
| 43 | 4 × 4 | 8 | Seeded board |
| 44 | 4 × 4 | 8 | Seeded board |
| 45 | 4 × 4 | 8 | Seeded board |
| 46 | 4 × 4 | 9 | Seeded board |
| 47 | 4 × 4 | 10 | Seeded board |
| 48 | 4 × 4 | 9 | Seeded board |
| 49 | 4 × 4 | 11 | Seeded board |
| 50 | 4 × 4 | 11 | Seeded board |
| 51 | 5 × 4 | 10 | Seeded board |
| 52 | 5 × 4 | 10 | Seeded board |
| 53 | 5 × 4 | 11 | Seeded board |
| 54 | 5 × 4 | 11 | Seeded board |
| 55 | 5 × 4 | 12 | Seeded board |
| 56 | 5 × 4 | 11 | Seeded board |
| 57 | 5 × 4 | 12 | Seeded board |
| 58 | 5 × 4 | 10 | Seeded board |
| 59 | 5 × 4 | 11 | Seeded board |
| 60 | 5 × 4 | 10 | Seeded board |
| 61 | 5 × 4 | 11 | Seeded board |
| 62 | 5 × 4 | 11 | Seeded board |
| 63 | 5 × 4 | 13 | Seeded board |
| 64 | 5 × 4 | 10 | Seeded board |
| 65 | 5 × 4 | 10 | Seeded board |
| 66 | 5 × 4 | 10 | Seeded board |
| 67 | 5 × 4 | 11 | Seeded board |
| 68 | 5 × 4 | 11 | Seeded board |
| 69 | 5 × 4 | 11 | Seeded board |
| 70 | 5 × 4 | 10 | Seeded board |
| 71 | 5 × 4 | 11 | Seeded board |
| 72 | 5 × 4 | 10 | Seeded board |
| 73 | 5 × 4 | 11 | Seeded board |
| 74 | 5 × 4 | 11 | Seeded board |
| 75 | 5 × 4 | 13 | Seeded board |
| 76 | 5 × 5 | 12 | Seeded board |
| 77 | 5 × 5 | 12 | Seeded board |
| 78 | 5 × 5 | 13 | Seeded board |
| 79 | 5 × 5 | 12 | Seeded board |
| 80 | 5 × 5 | 13 | Seeded board |
| 81 | 5 × 5 | 12 | Seeded board |
| 82 | 5 × 5 | 14 | Seeded board |
| 83 | 5 × 5 | 12 | Seeded board |
| 84 | 5 × 5 | 12 | Seeded board |
| 85 | 5 × 5 | 12 | Seeded board |
| 86 | 5 × 5 | 13 | Seeded board |
| 87 | 5 × 5 | 13 | Seeded board |
| 88 | 5 × 5 | 13 | Seeded board |
| 89 | 5 × 5 | 12 | Seeded board |
| 90 | 5 × 5 | 12 | Seeded board |
| 91 | 5 × 5 | 13 | Seeded board |
| 92 | 5 × 5 | 13 | Seeded board |
| 93 | 5 × 5 | 12 | Seeded board |
| 94 | 5 × 5 | 12 | Seeded board |
| 95 | 5 × 5 | 12 | Seeded board |
| 96 | 5 × 5 | 12 | Seeded board |
| 97 | 5 × 5 | 12 | Seeded board |
| 98 | 5 × 5 | 13 | Seeded board |
| 99 | 5 × 5 | 13 | Seeded board |
| 100 | 5 × 5 | 13 | Seeded board |

### Sample seed 2026

| # | Size | open tiles | |
|---|---|---:|---|
| Easy | 3 × 3 | 5 |  |
| Medium | 4 × 3 | 8 |  |
| Hard | 4 × 4 | 8 |  |

These are snapshots of the original boards and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](manual.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
The fixed example SM-EX-01 is reproducible; the generator produces separate seeded campaign boards. Difficulty is a measured signal, not a human rating.

</details>

<details>
<summary>Português brasileiro · Padrões</summary>

### Regras e objetivo
Preencha todas as casas com dois fios independentes: cruz (reto), curvas (cima–direita, esquerda–baixo) ou curvas espelhadas (cima–esquerda, baixo–direita). Cada fio une símbolos iguais nas bordas, sem ciclos internos. Nos fáceis, use as duas primeiras peças.

### Controles
Toque para alternar cruz, curvas, curvas espelhadas ou vazio. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Siga um fio a partir de qualquer borda. Descarte caminhos que liguem formas diferentes ou fechem um ciclo sem alcançar a margem.

### Raciocínio
Acompanhe caminhos independentes entre símbolos iguais nas margens.

### Símbolos e pistas
Cruz: dois caminhos retos. Curvas: cima–direita e esquerda–baixo. Espelhadas: cima–esquerda e baixo–direita. Vazio: indeciso.

### Erro comum
Nunca misture fios no cruzamento, ligue símbolos diferentes ou feche um ciclo interno.

### Progressão
Os fáceis usam duas peças. O Médio introduz curvas espelhadas; as fases seguintes usam mais casas livres e mais espelhadas, de 3×3 a 5×5.

### Estratégia avançada
Trace a partir de qualquer símbolo da borda. Elimine as peças que levam a uma forma diferente ou produzem um ciclo interno; depois siga o segundo fio independente.

### Tabuleiro de prática
Antes e depois · SM-EX-01

### Dez tabuleiros originais (IDs estáveis)

| # | Tamanho | casas abertas | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Tabuleiro semeado |
| 02 | 3 × 3 | 5 | Tabuleiro semeado |
| 03 | 3 × 3 | 5 | Tabuleiro semeado |
| 04 | 3 × 3 | 6 | Tabuleiro semeado |
| 05 | 3 × 3 | 6 | Tabuleiro semeado |
| 06 | 3 × 3 | 7 | Tabuleiro semeado |
| 07 | 3 × 3 | 8 | Tabuleiro semeado |
| 08 | 3 × 3 | 5 | Tabuleiro semeado |
| 09 | 3 × 3 | 7 | Tabuleiro semeado |
| 10 | 3 × 3 | 7 | Tabuleiro semeado |
| 11 | 4 × 3 | 6 | Tabuleiro semeado |
| 12 | 4 × 3 | 7 | Tabuleiro semeado |
| 13 | 4 × 3 | 7 | Tabuleiro semeado |
| 14 | 4 × 3 | 7 | Tabuleiro semeado |
| 15 | 4 × 3 | 9 | Tabuleiro semeado |
| 16 | 4 × 3 | 6 | Tabuleiro semeado |
| 17 | 4 × 3 | 6 | Tabuleiro semeado |
| 18 | 4 × 3 | 8 | Tabuleiro semeado |
| 19 | 4 × 3 | 8 | Tabuleiro semeado |
| 20 | 4 × 3 | 9 | Tabuleiro semeado |
| 21 | 4 × 3 | 6 | Tabuleiro semeado |
| 22 | 4 × 3 | 7 | Tabuleiro semeado |
| 23 | 4 × 3 | 6 | Tabuleiro semeado |
| 24 | 4 × 3 | 9 | Tabuleiro semeado |
| 25 | 4 × 3 | 10 | Tabuleiro semeado |
| 26 | 4 × 4 | 8 | Tabuleiro semeado |
| 27 | 4 × 4 | 8 | Tabuleiro semeado |
| 28 | 4 × 4 | 9 | Tabuleiro semeado |
| 29 | 4 × 4 | 8 | Tabuleiro semeado |
| 30 | 4 × 4 | 9 | Tabuleiro semeado |
| 31 | 4 × 4 | 10 | Tabuleiro semeado |
| 32 | 4 × 4 | 9 | Tabuleiro semeado |
| 33 | 4 × 4 | 10 | Tabuleiro semeado |
| 34 | 4 × 4 | 10 | Tabuleiro semeado |
| 35 | 4 × 4 | 8 | Tabuleiro semeado |
| 36 | 4 × 4 | 8 | Tabuleiro semeado |
| 37 | 4 × 4 | 9 | Tabuleiro semeado |
| 38 | 4 × 4 | 9 | Tabuleiro semeado |
| 39 | 4 × 4 | 10 | Tabuleiro semeado |
| 40 | 4 × 4 | 9 | Tabuleiro semeado |
| 41 | 4 × 4 | 10 | Tabuleiro semeado |
| 42 | 4 × 4 | 10 | Tabuleiro semeado |
| 43 | 4 × 4 | 8 | Tabuleiro semeado |
| 44 | 4 × 4 | 8 | Tabuleiro semeado |
| 45 | 4 × 4 | 8 | Tabuleiro semeado |
| 46 | 4 × 4 | 9 | Tabuleiro semeado |
| 47 | 4 × 4 | 10 | Tabuleiro semeado |
| 48 | 4 × 4 | 9 | Tabuleiro semeado |
| 49 | 4 × 4 | 11 | Tabuleiro semeado |
| 50 | 4 × 4 | 11 | Tabuleiro semeado |
| 51 | 5 × 4 | 10 | Tabuleiro semeado |
| 52 | 5 × 4 | 10 | Tabuleiro semeado |
| 53 | 5 × 4 | 11 | Tabuleiro semeado |
| 54 | 5 × 4 | 11 | Tabuleiro semeado |
| 55 | 5 × 4 | 12 | Tabuleiro semeado |
| 56 | 5 × 4 | 11 | Tabuleiro semeado |
| 57 | 5 × 4 | 12 | Tabuleiro semeado |
| 58 | 5 × 4 | 10 | Tabuleiro semeado |
| 59 | 5 × 4 | 11 | Tabuleiro semeado |
| 60 | 5 × 4 | 10 | Tabuleiro semeado |
| 61 | 5 × 4 | 11 | Tabuleiro semeado |
| 62 | 5 × 4 | 11 | Tabuleiro semeado |
| 63 | 5 × 4 | 13 | Tabuleiro semeado |
| 64 | 5 × 4 | 10 | Tabuleiro semeado |
| 65 | 5 × 4 | 10 | Tabuleiro semeado |
| 66 | 5 × 4 | 10 | Tabuleiro semeado |
| 67 | 5 × 4 | 11 | Tabuleiro semeado |
| 68 | 5 × 4 | 11 | Tabuleiro semeado |
| 69 | 5 × 4 | 11 | Tabuleiro semeado |
| 70 | 5 × 4 | 10 | Tabuleiro semeado |
| 71 | 5 × 4 | 11 | Tabuleiro semeado |
| 72 | 5 × 4 | 10 | Tabuleiro semeado |
| 73 | 5 × 4 | 11 | Tabuleiro semeado |
| 74 | 5 × 4 | 11 | Tabuleiro semeado |
| 75 | 5 × 4 | 13 | Tabuleiro semeado |
| 76 | 5 × 5 | 12 | Tabuleiro semeado |
| 77 | 5 × 5 | 12 | Tabuleiro semeado |
| 78 | 5 × 5 | 13 | Tabuleiro semeado |
| 79 | 5 × 5 | 12 | Tabuleiro semeado |
| 80 | 5 × 5 | 13 | Tabuleiro semeado |
| 81 | 5 × 5 | 12 | Tabuleiro semeado |
| 82 | 5 × 5 | 14 | Tabuleiro semeado |
| 83 | 5 × 5 | 12 | Tabuleiro semeado |
| 84 | 5 × 5 | 12 | Tabuleiro semeado |
| 85 | 5 × 5 | 12 | Tabuleiro semeado |
| 86 | 5 × 5 | 13 | Tabuleiro semeado |
| 87 | 5 × 5 | 13 | Tabuleiro semeado |
| 88 | 5 × 5 | 13 | Tabuleiro semeado |
| 89 | 5 × 5 | 12 | Tabuleiro semeado |
| 90 | 5 × 5 | 12 | Tabuleiro semeado |
| 91 | 5 × 5 | 13 | Tabuleiro semeado |
| 92 | 5 × 5 | 13 | Tabuleiro semeado |
| 93 | 5 × 5 | 12 | Tabuleiro semeado |
| 94 | 5 × 5 | 12 | Tabuleiro semeado |
| 95 | 5 × 5 | 12 | Tabuleiro semeado |
| 96 | 5 × 5 | 12 | Tabuleiro semeado |
| 97 | 5 × 5 | 12 | Tabuleiro semeado |
| 98 | 5 × 5 | 13 | Tabuleiro semeado |
| 99 | 5 × 5 | 13 | Tabuleiro semeado |
| 100 | 5 × 5 | 13 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | casas abertas | |
|---|---|---:|---|
| Fácil | 3 × 3 | 5 |  |
| Médio | 4 × 3 | 8 |  |
| Difícil | 4 × 4 | 8 |  |

São retratos dos tabuleiros originais e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](manual.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
O exemplo fixo SM-EX-01 é reproduzível; o gerador produz outras fases por semente. A dificuldade é um sinal medido, não uma avaliação humana.

</details>

<details>
<summary>Español · Patrones</summary>

### Reglas y objetivo
Llena cada casilla con dos hilos independientes: cruz (recto), curvas (arriba–derecha, izquierda–abajo) o curvas reflejadas (arriba–izquierda, abajo–derecha). Cada hilo une símbolos iguales en los bordes, sin ciclos internos. En fácil, usa las dos primeras piezas.

### Controles
Toca para alternar cruz, curvas, curvas reflejadas o vacío. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Sigue un hilo desde cualquier borde. Descarta caminos que unan formas distintas o cierren un ciclo sin llegar al borde.

### Razonamiento
Traza caminos independientes entre símbolos iguales de los bordes.

### Símbolos y pistas
Cruz: dos caminos rectos. Curvas: arriba–derecha e izquierda–abajo. Reflejadas: arriba–izquierda y abajo–derecha. Vacío: sin decidir.

### Error común
Nunca mezcles hilos en un cruce, unas símbolos distintos ni cierres un ciclo interior.

### Progresión
Los fáciles usan dos piezas. Medio introduce curvas reflejadas; después aumentan las casillas libres y las reflejadas, de 3×3 a 5×5.

### Estrategia avanzada
Traza desde cualquier símbolo del borde. Elimina las piezas que lleven a una forma distinta o generen un ciclo interno; después sigue el segundo hilo independiente.

### Tablero de práctica
Antes y después · SM-EX-01

### Diez tableros originales (ID estables)

| # | Tamaño | casillas abiertas | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Tablero con semilla |
| 02 | 3 × 3 | 5 | Tablero con semilla |
| 03 | 3 × 3 | 5 | Tablero con semilla |
| 04 | 3 × 3 | 6 | Tablero con semilla |
| 05 | 3 × 3 | 6 | Tablero con semilla |
| 06 | 3 × 3 | 7 | Tablero con semilla |
| 07 | 3 × 3 | 8 | Tablero con semilla |
| 08 | 3 × 3 | 5 | Tablero con semilla |
| 09 | 3 × 3 | 7 | Tablero con semilla |
| 10 | 3 × 3 | 7 | Tablero con semilla |
| 11 | 4 × 3 | 6 | Tablero con semilla |
| 12 | 4 × 3 | 7 | Tablero con semilla |
| 13 | 4 × 3 | 7 | Tablero con semilla |
| 14 | 4 × 3 | 7 | Tablero con semilla |
| 15 | 4 × 3 | 9 | Tablero con semilla |
| 16 | 4 × 3 | 6 | Tablero con semilla |
| 17 | 4 × 3 | 6 | Tablero con semilla |
| 18 | 4 × 3 | 8 | Tablero con semilla |
| 19 | 4 × 3 | 8 | Tablero con semilla |
| 20 | 4 × 3 | 9 | Tablero con semilla |
| 21 | 4 × 3 | 6 | Tablero con semilla |
| 22 | 4 × 3 | 7 | Tablero con semilla |
| 23 | 4 × 3 | 6 | Tablero con semilla |
| 24 | 4 × 3 | 9 | Tablero con semilla |
| 25 | 4 × 3 | 10 | Tablero con semilla |
| 26 | 4 × 4 | 8 | Tablero con semilla |
| 27 | 4 × 4 | 8 | Tablero con semilla |
| 28 | 4 × 4 | 9 | Tablero con semilla |
| 29 | 4 × 4 | 8 | Tablero con semilla |
| 30 | 4 × 4 | 9 | Tablero con semilla |
| 31 | 4 × 4 | 10 | Tablero con semilla |
| 32 | 4 × 4 | 9 | Tablero con semilla |
| 33 | 4 × 4 | 10 | Tablero con semilla |
| 34 | 4 × 4 | 10 | Tablero con semilla |
| 35 | 4 × 4 | 8 | Tablero con semilla |
| 36 | 4 × 4 | 8 | Tablero con semilla |
| 37 | 4 × 4 | 9 | Tablero con semilla |
| 38 | 4 × 4 | 9 | Tablero con semilla |
| 39 | 4 × 4 | 10 | Tablero con semilla |
| 40 | 4 × 4 | 9 | Tablero con semilla |
| 41 | 4 × 4 | 10 | Tablero con semilla |
| 42 | 4 × 4 | 10 | Tablero con semilla |
| 43 | 4 × 4 | 8 | Tablero con semilla |
| 44 | 4 × 4 | 8 | Tablero con semilla |
| 45 | 4 × 4 | 8 | Tablero con semilla |
| 46 | 4 × 4 | 9 | Tablero con semilla |
| 47 | 4 × 4 | 10 | Tablero con semilla |
| 48 | 4 × 4 | 9 | Tablero con semilla |
| 49 | 4 × 4 | 11 | Tablero con semilla |
| 50 | 4 × 4 | 11 | Tablero con semilla |
| 51 | 5 × 4 | 10 | Tablero con semilla |
| 52 | 5 × 4 | 10 | Tablero con semilla |
| 53 | 5 × 4 | 11 | Tablero con semilla |
| 54 | 5 × 4 | 11 | Tablero con semilla |
| 55 | 5 × 4 | 12 | Tablero con semilla |
| 56 | 5 × 4 | 11 | Tablero con semilla |
| 57 | 5 × 4 | 12 | Tablero con semilla |
| 58 | 5 × 4 | 10 | Tablero con semilla |
| 59 | 5 × 4 | 11 | Tablero con semilla |
| 60 | 5 × 4 | 10 | Tablero con semilla |
| 61 | 5 × 4 | 11 | Tablero con semilla |
| 62 | 5 × 4 | 11 | Tablero con semilla |
| 63 | 5 × 4 | 13 | Tablero con semilla |
| 64 | 5 × 4 | 10 | Tablero con semilla |
| 65 | 5 × 4 | 10 | Tablero con semilla |
| 66 | 5 × 4 | 10 | Tablero con semilla |
| 67 | 5 × 4 | 11 | Tablero con semilla |
| 68 | 5 × 4 | 11 | Tablero con semilla |
| 69 | 5 × 4 | 11 | Tablero con semilla |
| 70 | 5 × 4 | 10 | Tablero con semilla |
| 71 | 5 × 4 | 11 | Tablero con semilla |
| 72 | 5 × 4 | 10 | Tablero con semilla |
| 73 | 5 × 4 | 11 | Tablero con semilla |
| 74 | 5 × 4 | 11 | Tablero con semilla |
| 75 | 5 × 4 | 13 | Tablero con semilla |
| 76 | 5 × 5 | 12 | Tablero con semilla |
| 77 | 5 × 5 | 12 | Tablero con semilla |
| 78 | 5 × 5 | 13 | Tablero con semilla |
| 79 | 5 × 5 | 12 | Tablero con semilla |
| 80 | 5 × 5 | 13 | Tablero con semilla |
| 81 | 5 × 5 | 12 | Tablero con semilla |
| 82 | 5 × 5 | 14 | Tablero con semilla |
| 83 | 5 × 5 | 12 | Tablero con semilla |
| 84 | 5 × 5 | 12 | Tablero con semilla |
| 85 | 5 × 5 | 12 | Tablero con semilla |
| 86 | 5 × 5 | 13 | Tablero con semilla |
| 87 | 5 × 5 | 13 | Tablero con semilla |
| 88 | 5 × 5 | 13 | Tablero con semilla |
| 89 | 5 × 5 | 12 | Tablero con semilla |
| 90 | 5 × 5 | 12 | Tablero con semilla |
| 91 | 5 × 5 | 13 | Tablero con semilla |
| 92 | 5 × 5 | 13 | Tablero con semilla |
| 93 | 5 × 5 | 12 | Tablero con semilla |
| 94 | 5 × 5 | 12 | Tablero con semilla |
| 95 | 5 × 5 | 12 | Tablero con semilla |
| 96 | 5 × 5 | 12 | Tablero con semilla |
| 97 | 5 × 5 | 12 | Tablero con semilla |
| 98 | 5 × 5 | 13 | Tablero con semilla |
| 99 | 5 × 5 | 13 | Tablero con semilla |
| 100 | 5 × 5 | 13 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | casillas abiertas | |
|---|---|---:|---|
| Fácil | 3 × 3 | 5 |  |
| Medio | 4 × 3 | 8 |  |
| Difícil | 4 × 4 | 8 |  |

Son retratos de los tableros originales y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](manual.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
El ejemplo fijo SM-EX-01 es reproducible; el generador produce otros niveles por semilla. La dificultad es una medida, no una valoración humana.

</details>

<details>
<summary>Français · Motifs</summary>

### Règles et objectif
Remplissez chaque case de deux fils indépendants : croix (tout droit), courbes (haut–droite, gauche–bas) ou courbes miroir (haut–gauche, bas–droite). Chaque fil relie des symboles identiques aux bords, sans boucle interne. Le niveau facile utilise les deux premières pièces.

### Commandes
Touchez pour alterner croix, courbes, courbes miroir ou vide. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Suivez un fil depuis n’importe quel bord. Écartez les chemins qui relient des formes différentes ou ferment une boucle sans atteindre un bord.

### Raisonnement
Suivez des chemins indépendants entre symboles identiques des bords.

### Symboles et indices
Croix : deux chemins droits. Courbes : haut–droite et gauche–bas. Miroir : haut–gauche et bas–droite. Vide : indécis.

### Erreur courante
Ne mélangez jamais les fils dans une croix, ne reliez pas de symboles différents et ne fermez pas de boucle interne.

### Progression
Les niveaux faciles utilisent deux pièces. Moyen introduit les courbes miroir ; ensuite augmentent les cases libres et les courbes miroir, de 3×3 à 5×5.

### Stratégie avancée
Partez de n’importe quel symbole du bord. Éliminez les pièces menant à une autre forme ou produisant une boucle interne ; suivez ensuite le deuxième fil indépendant.

### Plateau d’entraînement
Avant et après · SM-EX-01

### Dix plateaux d’origine (identifiants stables)

| # | Taille | cases ouvertes | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Plateau avec graine |
| 02 | 3 × 3 | 5 | Plateau avec graine |
| 03 | 3 × 3 | 5 | Plateau avec graine |
| 04 | 3 × 3 | 6 | Plateau avec graine |
| 05 | 3 × 3 | 6 | Plateau avec graine |
| 06 | 3 × 3 | 7 | Plateau avec graine |
| 07 | 3 × 3 | 8 | Plateau avec graine |
| 08 | 3 × 3 | 5 | Plateau avec graine |
| 09 | 3 × 3 | 7 | Plateau avec graine |
| 10 | 3 × 3 | 7 | Plateau avec graine |
| 11 | 4 × 3 | 6 | Plateau avec graine |
| 12 | 4 × 3 | 7 | Plateau avec graine |
| 13 | 4 × 3 | 7 | Plateau avec graine |
| 14 | 4 × 3 | 7 | Plateau avec graine |
| 15 | 4 × 3 | 9 | Plateau avec graine |
| 16 | 4 × 3 | 6 | Plateau avec graine |
| 17 | 4 × 3 | 6 | Plateau avec graine |
| 18 | 4 × 3 | 8 | Plateau avec graine |
| 19 | 4 × 3 | 8 | Plateau avec graine |
| 20 | 4 × 3 | 9 | Plateau avec graine |
| 21 | 4 × 3 | 6 | Plateau avec graine |
| 22 | 4 × 3 | 7 | Plateau avec graine |
| 23 | 4 × 3 | 6 | Plateau avec graine |
| 24 | 4 × 3 | 9 | Plateau avec graine |
| 25 | 4 × 3 | 10 | Plateau avec graine |
| 26 | 4 × 4 | 8 | Plateau avec graine |
| 27 | 4 × 4 | 8 | Plateau avec graine |
| 28 | 4 × 4 | 9 | Plateau avec graine |
| 29 | 4 × 4 | 8 | Plateau avec graine |
| 30 | 4 × 4 | 9 | Plateau avec graine |
| 31 | 4 × 4 | 10 | Plateau avec graine |
| 32 | 4 × 4 | 9 | Plateau avec graine |
| 33 | 4 × 4 | 10 | Plateau avec graine |
| 34 | 4 × 4 | 10 | Plateau avec graine |
| 35 | 4 × 4 | 8 | Plateau avec graine |
| 36 | 4 × 4 | 8 | Plateau avec graine |
| 37 | 4 × 4 | 9 | Plateau avec graine |
| 38 | 4 × 4 | 9 | Plateau avec graine |
| 39 | 4 × 4 | 10 | Plateau avec graine |
| 40 | 4 × 4 | 9 | Plateau avec graine |
| 41 | 4 × 4 | 10 | Plateau avec graine |
| 42 | 4 × 4 | 10 | Plateau avec graine |
| 43 | 4 × 4 | 8 | Plateau avec graine |
| 44 | 4 × 4 | 8 | Plateau avec graine |
| 45 | 4 × 4 | 8 | Plateau avec graine |
| 46 | 4 × 4 | 9 | Plateau avec graine |
| 47 | 4 × 4 | 10 | Plateau avec graine |
| 48 | 4 × 4 | 9 | Plateau avec graine |
| 49 | 4 × 4 | 11 | Plateau avec graine |
| 50 | 4 × 4 | 11 | Plateau avec graine |
| 51 | 5 × 4 | 10 | Plateau avec graine |
| 52 | 5 × 4 | 10 | Plateau avec graine |
| 53 | 5 × 4 | 11 | Plateau avec graine |
| 54 | 5 × 4 | 11 | Plateau avec graine |
| 55 | 5 × 4 | 12 | Plateau avec graine |
| 56 | 5 × 4 | 11 | Plateau avec graine |
| 57 | 5 × 4 | 12 | Plateau avec graine |
| 58 | 5 × 4 | 10 | Plateau avec graine |
| 59 | 5 × 4 | 11 | Plateau avec graine |
| 60 | 5 × 4 | 10 | Plateau avec graine |
| 61 | 5 × 4 | 11 | Plateau avec graine |
| 62 | 5 × 4 | 11 | Plateau avec graine |
| 63 | 5 × 4 | 13 | Plateau avec graine |
| 64 | 5 × 4 | 10 | Plateau avec graine |
| 65 | 5 × 4 | 10 | Plateau avec graine |
| 66 | 5 × 4 | 10 | Plateau avec graine |
| 67 | 5 × 4 | 11 | Plateau avec graine |
| 68 | 5 × 4 | 11 | Plateau avec graine |
| 69 | 5 × 4 | 11 | Plateau avec graine |
| 70 | 5 × 4 | 10 | Plateau avec graine |
| 71 | 5 × 4 | 11 | Plateau avec graine |
| 72 | 5 × 4 | 10 | Plateau avec graine |
| 73 | 5 × 4 | 11 | Plateau avec graine |
| 74 | 5 × 4 | 11 | Plateau avec graine |
| 75 | 5 × 4 | 13 | Plateau avec graine |
| 76 | 5 × 5 | 12 | Plateau avec graine |
| 77 | 5 × 5 | 12 | Plateau avec graine |
| 78 | 5 × 5 | 13 | Plateau avec graine |
| 79 | 5 × 5 | 12 | Plateau avec graine |
| 80 | 5 × 5 | 13 | Plateau avec graine |
| 81 | 5 × 5 | 12 | Plateau avec graine |
| 82 | 5 × 5 | 14 | Plateau avec graine |
| 83 | 5 × 5 | 12 | Plateau avec graine |
| 84 | 5 × 5 | 12 | Plateau avec graine |
| 85 | 5 × 5 | 12 | Plateau avec graine |
| 86 | 5 × 5 | 13 | Plateau avec graine |
| 87 | 5 × 5 | 13 | Plateau avec graine |
| 88 | 5 × 5 | 13 | Plateau avec graine |
| 89 | 5 × 5 | 12 | Plateau avec graine |
| 90 | 5 × 5 | 12 | Plateau avec graine |
| 91 | 5 × 5 | 13 | Plateau avec graine |
| 92 | 5 × 5 | 13 | Plateau avec graine |
| 93 | 5 × 5 | 12 | Plateau avec graine |
| 94 | 5 × 5 | 12 | Plateau avec graine |
| 95 | 5 × 5 | 12 | Plateau avec graine |
| 96 | 5 × 5 | 12 | Plateau avec graine |
| 97 | 5 × 5 | 12 | Plateau avec graine |
| 98 | 5 × 5 | 13 | Plateau avec graine |
| 99 | 5 × 5 | 13 | Plateau avec graine |
| 100 | 5 × 5 | 13 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cases ouvertes | |
|---|---|---:|---|
| Facile | 3 × 3 | 5 |  |
| Moyen | 4 × 3 | 8 |  |
| Difficile | 4 × 4 | 8 |  |

Il s’agit des plateaux d’origine et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](manual.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
L’exemple fixe SM-EX-01 est reproductible ; le générateur produit des niveaux distincts par graine. La difficulté est un signal mesuré, pas une note humaine.

</details>
