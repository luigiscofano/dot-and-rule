# Dicas por estado: reflexão, impressão, números, traços e inversões

> Registro histórico das pistas pedagógicas. O botão Dica da edição atual usa a [orientação contextual](README.md#dicas-contextuais).

> Parte das análises abaixo registra a edição anterior; consulte a [matriz atual de 21 jogos](matriz.csv) para o catálogo vigente.

[Engenharia](README.md) · [Aplicação](../../src/app/README.md)

| Jogo | Evidência procurada | Explicação sem indicar a jogada |
|---|---|---|
| Mirror Line | Uma marca repete um ponto impresso; pontos sem par aparecem de ambos os lados do eixo ou em distâncias diferentes. | Conferir o lado e a distância perpendicular; os pontos já emparelhados saem da comparação. |
| Blackout | Uma marca corresponde a sobreposição ou ausência de tinta; uma linha tem divergências já marcadas e outras por examinar. | Distinguir “duas impressões” de “nenhuma” e comparar uma linha nas duas fontes. |
| Core | Uma linha/coluna ou um bloco perde todas as configurações; o total de um bloco estreita opções ou há uma única lacuna. | Contar apenas os números sem par, ou cruzar o número ausente com a outra faixa. |
| Wave | As trocas observadas esgotam a pista, ou para cumpri-la são necessárias trocas em todos os intervalos indefinidos. | Distinguir vizinhos que precisam combinar dos que precisam diferir, sem fornecer o traço. |
| Odd Tracks | Um círculo vazio depende de uma faixa, ou um par de círculos com estados diferentes compartilha todas as faixas exceto uma. | Comparar a paridade atual e descontar as inversões das faixas em comum, sem selecionar seta. |

Core e Wave filtram as configurações de cada pista pelos candidatos do
tabuleiro atual. Uma busca de confirmação limitada a 500 nós pode
comprovar que as pistas são incompatíveis em conjunto, mas nunca extrai
uma jogada da solução. Resultado inconclusivo não justifica contradição.

Odd Tracks compara diretamente máscaras de incidência das faixas.
Combinar duas casas por ou exclusivo retira as faixas compartilhadas;
estados diferentes exigem correções de paridade diferentes. A dica só
fala dessa relação quando há um par que a exemplifica. As dicas de
impressão e reflexão inspecionam as próprias pistas sem chamar os
solucionadores.

Testes exercitam três estados de cada uma das cinquenta fases, exemplos
de conflito onde ele é possível, traduções e repetição estável da dica
sem alteração da sessão.
