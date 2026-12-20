# 12 · Pulse Ring

> **Jogo legado.** Esta ficha descreve a edição histórica, não o catálogo jogável atual.

[Voltar ao acervo de jogos legados](../README.md)

[Dot & Rule.](../../../README.md) · [PDF](../dot-and-rule-jogos-legados.pdf) · [Code](../../../src/logic/rings.mjs)

[![Practice board: before and after](practice.png)](practice.png)

<details>
<summary>English · Patterns</summary>

### Rules and goal
Activate four positions. Each sends a pulse to the next two clockwise and the opposite position. Match the targets.

### Controls
Tap repeatedly: mark → × (note) → empty. Choose up to four emitters. The fraction shows received pulses over the target. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

### First approach
A zero target rules out every switch that would send it a pulse. Count incoming signals, not switches next to the target.

### Reasoning skill
Infer pulse sources from overlapping outgoing and incoming constraints.

### Symbols and clues
Lit positions are active emitters; the fractions show pulses received over the target. Unlabelled positions have no printed target.

### Common mistake
A target is not a count of active positions near it; only the two previous positions and the opposite position can send it a pulse.

### Progression
Difficulty changes by which targets are shown and how their sources overlap, not by making the ring larger.

### Advanced approach
Compare two printed targets that share an emitter, then account for how many of the four switches remain unused.

### Practice board
Before and after · 347855

### Ten campaign positions

| # | Size | missing targets | |
|---|---|---:|---|
| 01 | 12 positions | 0 | Reference |
| 02 | 12 positions | 1 | Seeded board |
| 03 | 12 positions | 3 | Reference |
| 04 | 12 positions | 4 | Seeded board |
| 05 | 12 positions | 5 | Reference |
| 06 | 12 positions | 5 | Seeded board |
| 07 | 12 positions | 6 | Reference |
| 08 | 12 positions | 6 | Seeded board |
| 09 | 12 positions | 7 | Reference |
| 10 | 12 positions | 8 | Seeded board |

### Sample seed 2026

| # | Size | missing targets | |
|---|---|---:|---|
| Easy | 12 positions | 2 |  |
| Medium | 12 positions | 5 |  |
| Hard | 12 positions | 6 |  |

These are snapshots of the current campaign and a fixed random sample, not a human difficulty rating.

### Strategy in action
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · These moves solve a separate practice board, not a campaign level.
Dashed outlines locate the relevant cells; the final frame shows the completed rule.
Compare the visible clues and available positions before making a move.
A fixed seed makes the example reproducible. Difficulty is selected by the engine; the resulting signal is evidence for comparison, not a player rating.

</details>

<details>
<summary>Português brasileiro · Padrões</summary>

### Regras e objetivo
Ative quatro posições. Cada uma envia um pulso às duas seguintes no sentido horário e à posição oposta. Alcance as metas.

### Controles
Toque na mesma casa para alternar: marca → × (anotação) → vazio. Escolha até quatro emissores. A fração mostra os pulsos recebidos sobre a meta. No computador, clique ou foque o controle e pressione Enter; na tela de toque, toque nele.

### Primeira abordagem
Uma meta zero elimina todos os interruptores que enviariam pulso a ela. Conte os sinais recebidos, não os interruptores vizinhos.

### Raciocínio
Deduza emissores a partir das restrições de envio e recebimento.

### Símbolos e pistas
Posições acesas emitem pulsos; as frações mostram o recebido sobre a meta. Casas sem número não têm meta impressa.

### Erro comum
A meta não conta emissores vizinhos quaisquer; só as duas posições anteriores e a oposta podem enviar pulso.

### Progressão
A dificuldade muda pelas metas mostradas e pela sobreposição de fontes, não pelo tamanho do anel.

### Estratégia avançada
Cruze duas metas que compartilham um emissor e conte quantas das quatro ativações ainda faltam.

### Tabuleiro de prática
Antes e depois · 347855

### Dez posições da campanha

| # | Tamanho | metas ocultas | |
|---|---|---:|---|
| 01 | 12 posições | 0 | Referência |
| 02 | 12 posições | 1 | Tabuleiro semeado |
| 03 | 12 posições | 3 | Referência |
| 04 | 12 posições | 4 | Tabuleiro semeado |
| 05 | 12 posições | 5 | Referência |
| 06 | 12 posições | 5 | Tabuleiro semeado |
| 07 | 12 posições | 6 | Referência |
| 08 | 12 posições | 6 | Tabuleiro semeado |
| 09 | 12 posições | 7 | Referência |
| 10 | 12 posições | 8 | Tabuleiro semeado |

### Amostra com semente 2026

| # | Tamanho | metas ocultas | |
|---|---|---:|---|
| Fácil | 12 posições | 2 |  |
| Médio | 12 posições | 5 |  |
| Difícil | 12 posições | 6 |  |

São retratos da campanha atual e de uma amostra aleatória fixa, não uma medição da dificuldade humana.

### Estratégia em ação
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · Os lances resolvem um tabuleiro independente de prática, não uma fase da campanha.
O contorno tracejado localiza as casas; o último quadro mostra a regra satisfeita.
Compare a distribuição das pistas e as posições disponíveis antes da primeira jogada.
Uma semente fixa torna a amostra reproduzível. O motor seleciona a faixa; a métrica permite comparar exemplos, sem atribuir uma nota ao jogador.

</details>

<details>
<summary>Español · Patrones</summary>

### Reglas y objetivo
Activa cuatro posiciones. Cada una envía un pulso a las dos siguientes en sentido horario y a la opuesta. Alcanza las metas.

### Controles
Toca varias veces: marca → × (nota) → vacío. Elige hasta cuatro emisores. La fracción muestra los pulsos recibidos respecto al objetivo. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

### Primer enfoque
Un objetivo cero descarta todo interruptor que le envíe un pulso. Cuenta las señales recibidas, no los interruptores vecinos.

### Razonamiento
Deduce los emisores a partir de las restricciones de envío y recepción.

### Símbolos y pistas
Las posiciones encendidas emiten pulsos; las fracciones indican los recibidos respecto a la meta. Las posiciones sin número no tienen meta impresa.

### Error común
La meta no cuenta cualquier emisor cercano; solo las dos posiciones anteriores y la opuesta pueden enviarle pulsos.

### Progresión
La dificultad cambia con las metas visibles y el solapamiento de fuentes, no con el tamaño del anillo.

### Estrategia avanzada
Cruza dos metas que comparten un emisor y cuenta cuántas de las cuatro activaciones quedan.

### Tablero de práctica
Antes y después · 347855

### Diez posiciones de la campaña

| # | Tamaño | metas ocultas | |
|---|---|---:|---|
| 01 | 12 posiciones | 0 | Referencia |
| 02 | 12 posiciones | 1 | Tablero con semilla |
| 03 | 12 posiciones | 3 | Referencia |
| 04 | 12 posiciones | 4 | Tablero con semilla |
| 05 | 12 posiciones | 5 | Referencia |
| 06 | 12 posiciones | 5 | Tablero con semilla |
| 07 | 12 posiciones | 6 | Referencia |
| 08 | 12 posiciones | 6 | Tablero con semilla |
| 09 | 12 posiciones | 7 | Referencia |
| 10 | 12 posiciones | 8 | Tablero con semilla |

### Muestra con semilla 2026

| # | Tamaño | metas ocultas | |
|---|---|---:|---|
| Fácil | 12 posiciones | 2 |  |
| Medio | 12 posiciones | 5 |  |
| Difícil | 12 posiciones | 6 |  |

Son retratos de la campaña actual y de una muestra aleatoria fija, no una medida de dificultad humana.

### Estrategia en acción
[Manual PDF](../dot-and-rule-jogos-legados.pdf) · Las jugadas resuelven un tablero de práctica independiente, no un nivel de la campaña.
El contorno discontinuo localiza las casillas; la última imagen muestra la regla cumplida.
Compara la distribución de las pistas y las posiciones disponibles antes de jugar.
Una semilla fija hace reproducible la muestra. El motor elige la franja; el indicador permite comparar, no puntuar a una persona.

</details>

<details>
<summary>Français · Motifs</summary>

### Règles et objectif
Activez quatre positions. Chacune envoie une impulsion aux deux suivantes dans le sens horaire et à l’opposée. Atteignez les cibles.

### Commandes
Touchez plusieurs fois : marque → × (note) → vide. Choisissez au plus quatre émetteurs. La fraction indique les impulsions reçues sur le total visé. Sur ordinateur, cliquez ou placez le focus puis appuyez sur Entrée ; sur écran tactile, touchez la commande.

### Première approche
Une cible à zéro exclut tout interrupteur qui lui enverrait une impulsion. Comptez les impulsions reçues, pas les interrupteurs voisins.

### Raisonnement
Déduisez les sources d’impulsions à partir des contraintes d’émission et de réception.

### Symboles et indices
Les positions allumées émettent ; les fractions indiquent les impulsions reçues sur la cible. Sans nombre, il n’y a pas de cible imprimée.

### Erreur courante
Une cible ne compte pas tous les émetteurs proches : seules les deux positions précédentes et l’opposée peuvent lui envoyer une impulsion.

### Progression
La difficulté dépend des cibles visibles et des sources communes, non de la taille de l’anneau.

### Stratégie avancée
Croisez deux cibles partageant un émetteur et comptez combien des quatre activations restent à placer.

### Plateau d’entraînement
Avant et après · 347855

### Dix positions de campagne

| # | Taille | cibles cachées | |
|---|---|---:|---|
| 01 | 12 positions | 0 | Référence |
| 02 | 12 positions | 1 | Plateau avec graine |
| 03 | 12 positions | 3 | Référence |
| 04 | 12 positions | 4 | Plateau avec graine |
| 05 | 12 positions | 5 | Référence |
| 06 | 12 positions | 5 | Plateau avec graine |
| 07 | 12 positions | 6 | Référence |
| 08 | 12 positions | 6 | Plateau avec graine |
| 09 | 12 positions | 7 | Référence |
| 10 | 12 positions | 8 | Plateau avec graine |

### Exemple avec la graine 2026

| # | Taille | cibles cachées | |
|---|---|---:|---|
| Facile | 12 positions | 2 |  |
| Moyen | 12 positions | 5 |  |
| Difficile | 12 positions | 6 |  |

Il s’agit d’un état de la campagne et d’un échantillon fixe, non d’une mesure de la difficulté humaine.

### Stratégie en action
[Manuel PDF](../dot-and-rule-jogos-legados.pdf) · Ces coups résolvent un plateau d’entraînement distinct, pas un niveau de campagne.
Le contour en pointillé localise les cases ; le dernier cadre montre la règle respectée.
Comparez les indices visibles et les positions disponibles avant le premier coup.
Une graine fixe rend l’exemple reproductible. Le moteur choisit la bande ; l’indice sert à comparer, pas à noter une personne.

</details>
