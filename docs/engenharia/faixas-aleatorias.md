# Faixas aleatórias: distribuição dos sinais

> Parte das análises abaixo registra a edição anterior; consulte a [matriz atual de 23 jogos](matriz.csv) para o catálogo vigente.

[Engenharia](README.md) · [Campanhas](dificuldade.md) · [Matriz](matriz.csv)

Cada faixa foi observada em duas séries de 100 sementes por jogo, total de
17.400 tabuleiros nas 87 combinações. As séries usam a mesma regra de
amostragem, mas não compartilham sementes. O comando recusa mapas que
abrem já resolvidos e relata todos os sinais, não apenas a pontuação.

```sh
node tools/difficulty-bands.mjs --seeds=100
node tools/difficulty-bands.mjs --seeds=100 --offset=1000 --json
```

## Primeira série, antes de alterar as faixas

Os valores são percentis P10, P50, P90 do perfil combinado, quando já
definido, ou do primeiro sinal da mecânica. As métricas têm unidades
diferentes em cada jogo; não compare a distância entre jogos.

| Jogo | Sinal | Fácil P10 · P50 · P90 | Médio | Difícil | Medianas sobem | Sobreposição central |
|---|---|---:|---:|---:|:---:|---|
| Mirror Line | combined | 27 · 28 · 30 | 59 · 62 · 66 | 108 · 109 · 111 | sim | — |
| Blackout | combined | 28 · 33 · 37 | 82 · 87 · 91 | 174 · 179 · 183 | sim | — |
| Ripple | grid | 16 · 16 · 16 | 25 · 25 · 25 | 36 · 36 · 36 | sim | — |
| Rigid Line | combined | 18 · 20 · 22 | 42 · 44 · 46 | 65 · 67 · 69 | sim | — |
| Beacon Run | combined | 19 · 26 · 31 | 31 · 38 · 49 | 37 · 53 · 68 | sim | medium/hard |
| Inflow | open | 8 · 8 · 8 | 15 · 15 · 15 | 24 · 24 · 24 | sim | — |
| Underpass | open | 8 · 8 · 9 | 12 · 13 · 14 | 17 · 19 · 21 | sim | — |
| Cascade | open | 5 · 5 · 5 | 9 · 9 · 9 | 20 · 20 · 20 | sim | — |
| Offset | combined | 18 · 18 · 18 | 25 · 25 · 25 | 39 · 39 · 39 | sim | — |
| Misprint | combined | 93 · 97 · 101 | 248 · 253 · 258 | 483 · 486 · 490 | sim | — |
| Skip Turn | combined | 17 · 19 · 23 | 28 · 31 · 34 | 41 · 43 · 49 | sim | — |
| Pulse Ring | missingClues | 2 · 2 · 2 | 5 · 5 · 5 | 5 · 7 · 7 | sim | — |
| Seams | pairs | 8 · 8 · 8 | 12 · 12 · 12 | 24 · 24 · 24 | sim | — |
| Quarter Turn | comparisons | 36 · 36 · 36 | 64 · 64 · 64 | 100 · 100 · 100 | sim | — |
| Overprint | positions | 8 · 10 · 11 | 15 · 17 · 19 | 23 · 26 · 27 | sim | — |
| Fold | combined | 32 · 34 · 35 | 40 · 42 · 42 | 47 · 49 · 50 | sim | — |
| Margin | combined | 13 · 15 · 16 | 22 · 24 · 25 | 46 · 48 · 49 | sim | — |
| Reverse | combined | 14 · 16 · 20 | 20 · 22 · 26 | 32 · 34 · 38 | sim | — |
| Core | open | 4 · 4 · 4 | 8 · 8 · 8 | 15 · 15 · 15 | sim | — |
| Dial | pairs | 3 · 3 · 3 | 4 · 4 · 4 | 6 · 6 · 6 | sim | — |
| Wave | open | 4 · 4 · 4 | 12 · 12 · 12 | 23 · 23 · 23 | sim | — |
| Perforate | rectangles | 6 · 6 · 6 | 8 · 8 · 8 | 10 · 10 · 10 | sim | — |
| Stride | steps | 4 · 4 · 4 | 7 · 7 · 7 | 12 · 12 · 12 | sim | — |
| Halfway | pairs | 3 · 3 · 3 | 6 · 6 · 6 | 10 · 10 · 10 | sim | — |
| Slantwise | open | 9 · 9 · 9 | 16 · 16 · 16 | 25 · 25 · 25 | sim | — |
| Odd Tracks | tracks | 4 · 4 · 4 | 8 · 8 · 8 | 13 · 13 · 13 | sim | — |
| Sight Line | grid | 16 · 16 · 16 | 25 · 25 · 25 | 36 · 36 · 36 | sim | — |
| Tandem | undecided | 1 · 1 · 2 | 1 · 2 · 3 | 3 · 4 · 5 | sim | easy/medium |
| Split Vote | open | 4 · 4 · 4 | 9 · 9 · 9 | 16 · 16 · 16 | sim | — |

## Onde as faixas ainda precisam de ajuste

- **Beacon Run:** em ambas as séries, médio e difícil se sobrepõem no
  perfil que combina passos, alternativas locais e curvas. As medianas sobem,
  mas só o rótulo difícil não garante maior carga estimada que uma fase média.
- **Tandem:** há sobreposição entre fácil e médio nas duas séries, e a
  mediana do número de regiões indecisas empata na segunda. Candidatos
  locais, distribuição das regiões e competição por casas devem ser
  avaliados junto com a contagem, não substituídos por tamanho do tabuleiro.
- Nos demais jogos, a separação pelo sinal listado não exclui sobreposição
  em sinais secundários. Em Perforate, por exemplo, o número de pares cresce,
  mas o volume de combinações candidatas pode coincidir entre faixas.
- Nenhuma faixa foi alterada neste relatório. Qualquer mudança de aceitação
  que troque o tabuleiro de uma mesma semente precisa de uma versão explícita
  que permita retomar partidas aleatórias antigas.

## Faixas efetivas das novas partidas

O perfil editorial combinado de cada jogo tem dois cortes fixos. Fácil
vai até o primeiro corte; Médio fica acima dele até o segundo; Difícil
fica estritamente acima do segundo. Os cortes foram escolhidos no ponto
médio das medianas consecutivas, usando duas amostras da geração original.
São uma escala interna de carga e dependências do tabuleiro, não uma
classificação validada por tempo humano.

O clique em Gerar ou Jogar outra executa a seleção em um Worker, sem
prender o tabuleiro atual durante a busca. A partir de uma semente
inicial, percorre no máximo doze candidatas pelo mesmo salto
determinístico. Uma candidata só é aceita se o gerador original a validar,
se não começar resolvida e se o perfil estiver na faixa pedida. Se a
busca acabar sem resultado, a interface oferece nova tentativa, sem
trocar o mapa atual por um de outra faixa. Onde o navegador não puder
criar o Worker, a mesma pesquisa limitada roda localmente.

A chave guarda a semente aceita, não a semente inicial da seleção.
Retomar ou reiniciar volta diretamente ao gerador original com os
mesmos argumentos, inclusive para partidas já existentes que ficariam
fora dos novos cortes. Mudar de tela descarta uma geração pendente.

```sh
node tools/random-calibration-audit.mjs --seeds=100
```

Dois lotes de 100 sementes iniciais para cada uma das 87 combinações
(17.400 pedidos) produziram zero falhas e zero tabuleiros fora da faixa.
A maior busca observada teve sete tentativas e a média foi 1,05.
Cada semente aceita regenerou o mesmo tabuleiro. A diversidade observada
ficou em pelo menos 94 mapas distintos para cada lote de 100; essa
contagem não exclui simetrias.
