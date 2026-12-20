# Dificuldade: linha de base para calibrar as campanhas

> Parte das análises abaixo registra a edição anterior; consulte a [matriz atual de 21 jogos](matriz.csv) para o catálogo vigente.

[Engenharia](README.md) · [Matriz](matriz.csv) · [Testes](../../tests/README.md)

As campanhas contêm dez candidatos por jogo. Solubilidade não basta:
surpresas de esforço entre duas fases e um último nível mais simples do
que a fase anterior pedem investigação. Este relatório registra os
sinais do motor antes de mexer na ordem ou nos tabuleiros de referência.

```sh
node tools/campaign-audit.mjs > campaign-audit.json
node tools/generator-audit.mjs --json > generator-audit.json
```

## O que interpretar

O sinal primário de cada jogo é apenas uma primeira medida de carga:
número de comparações, regiões ainda ambíguas, comprimento da rota ou
quantidade de peças a coordenar. Um decréscimo pede leitura dos sinais
secundários. Por exemplo, uma rota curta pode exigir mais planejamento
por ter mais curvas e saídas plausíveis; um Dial maior pode ser mais
fácil se quase todos os pares forem imediatamente forçados.

O programa também relata sinais próprios de cada mecânica: pistas
sobrepostas, eixos diagonais, interseções de trilhas, lacunas nas pistas,
mais de uma composição para um alvo e esforço do solucionador. Nós de
busca dependem do algoritmo de busca, não medem diretamente o esforço
humano. Dimensão ou número de cliques sozinhos também não validam a
dificuldade.

## Linha de base dos 29 jogos

A tabela é da sequência candidata, antes do ajuste. Cada inversão
conta uma queda entre fases adjacentes no primeiro sinal. Zero quedas
não significa que a campanha já esteja calibrada.

| Jogo | Sinal inicial | Quedas | Valores nas dez fases |
|---|---|---:|---|
| Mirror Line | comparações | 0 | 16 · 16 · 16 · 16 · 25 · 36 · 36 · 36 · 49 · 64 |
| Blackout | comparações | 0 | 9 · 16 · 16 · 16 · 25 · 36 · 36 · 36 · 49 · 64 |
| Ripple | área da grade | 1 | 9 · 16 · 16 · 16 · 25 · 25 · 36 · 25 · 36 · 36 |
| Rigid Line | colunas | 2 | 4 · 4 · 5 · 4 · 6 · 6 · 7 · 6 · 7 · 8 |
| Beacon Run | passos | 4 | 7 · 10 · 8 · 6 · 16 · 10 · 18 · 12 · 22 · 22 |
| Inflow | casas abertas | 1 | 8 · 8 · 11 · 8 · 11 · 15 · 15 · 15 · 24 · 24 |
| Underpass | casas abertas | 2 | 4 · 8 · 8 · 8 · 12 · 14 · 18 · 13 · 24 · 19 |
| Cascade | casas abertas | 3 | 3 · 5 · 6 · 5 · 10 · 9 · 14 · 9 · 20 · 20 |
| Offset | largura | 1 | 3 · 4 · 4 · 4 · 5 · 5 · 6 · 5 · 7 · 7 |
| Misprint | comparações | 0 | 16 · 36 · 36 · 36 · 64 · 100 · 100 · 100 · 144 · 196 |
| Skip Turn | passos | 3 | 3 · 5 · 8 · 6 · 8 · 8 · 15 · 10 · 19 · 12 |
| Pulse Ring | pistas ausentes | 3 | 0 · 2 · 3 · 2 · 5 · 5 · 6 · 5 · 7 · 6 |
| Seams | pares | 2 | 3 · 8 · 6 · 8 · 8 · 12 · 15 · 12 · 18 · 24 |
| Quarter Turn | comparações | 0 | 16 · 36 · 36 · 36 · 36 · 64 · 64 · 64 · 100 · 100 |
| Overprint | posições | 2 | 5 · 11 · 7 · 11 · 12 · 16 · 17 · 17 · 27 · 24 |
| Fold | largura | 1 | 6 · 8 · 6 · 8 · 8 · 10 · 10 · 10 · 12 · 12 |
| Margin | largura | 1 | 3 · 4 · 4 · 4 · 5 · 5 · 6 · 5 · 7 · 7 |
| Reverse | passos | 4 | 4 · 6 · 8 · 6 · 14 · 8 · 20 · 8 · 24 · 12 |
| Core | casas abertas | 4 | 4 · 4 · 7 · 4 · 11 · 8 · 15 · 8 · 20 · 15 |
| Dial | pares | 1 | 2 · 3 · 3 · 3 · 4 · 4 · 5 · 4 · 6 · 6 |
| Wave | casas abertas | 5 | 5 · 4 · 11 · 4 · 18 · 12 · 27 · 12 · 37 · 23 |
| Perforate | retângulos | 2 | 3 · 6 · 5 · 6 · 6 · 8 · 8 · 8 · 11 · 10 |
| Stride | passos | 4 | 3 · 4 · 5 · 4 · 8 · 7 · 11 · 7 · 14 · 12 |
| Halfway | pares | 3 | 2 · 3 · 4 · 3 · 6 · 6 · 8 · 6 · 11 · 10 |
| Slantwise | casas abertas | 2 | 4 · 9 · 9 · 9 · 16 · 16 · 25 · 16 · 36 · 25 |
| Odd Tracks | trilhas | 3 | 3 · 4 · 5 · 4 · 8 · 8 · 11 · 8 · 14 · 13 |
| Sight Line | área da grade | 0 | 9 · 16 · 16 · 16 · 25 · 25 · 25 · 25 · 36 · 36 |
| Tandem | regiões indecisas | 4 | 1 · 1 · 2 · 1 · 5 · 3 · 7 · 1 · 10 · 4 |
| Split Vote | casas abertas | 5 | 5 · 4 · 10 · 4 · 12 · 9 · 20 · 9 · 32 · 16 |

## Geração aleatória

A execução de referência usou 100 sementes por combinação: 8.700
amostras nas 87 combinações, com nenhuma falha de geração ou tabuleiro
inicialmente resolvido. Houve 28 repetições de representação dentro da
mesma combinação (por exemplo, Skip Turn fácil produziu 94 tabuleiros
distintos). Comparar JSON canônico não detecta simetrias, então a
diversidade real não é maior que a reportada. Latência aparece separada
e depende do equipamento; não é uma medida da dificuldade.

## Próxima etapa de calibração

Para cada queda, comparar opções iniciais e dependências, desenhar um
exemplo para o objetivo da fase e escolher uma semente alternativa ou
mover uma âncora apenas com justificativa e mapeamento. Reexecutar
provas de regra e estabilidade com o índice novo. A calibração também
deve procurar sobreposição entre as faixas fácil/médio/difícil,
comparando distribuições em vez de confiar em três tamanhos nominais.
As 290 fases não são tratadas como campanha oficial neste relatório.

## Primeira calibração: reflexão e impressão

As cinco âncoras de Mirror Line, Blackout e Misprint continuam nas
posições 1, 3, 5, 7 e 9. As demais usam semente fixa, e os dois
tabuleiros intermediários sob medida não alteram o modo aleatório.

| Jogo | Perfil combinado nas dez fases | Ajustes e foco pedagógico |
|---|---|---|
| Mirror Line | 25 · 27 · 28 · 30 · 48 · 59 · 69 · 83 · 90 · 107 | Fases 2, 4, 6 e 8: distribuição de marcas, passagem a eixos diagonais e mapa de dimensão intermediária. |
| Blackout | 21 · 30 · 38 · 38 · 61 · 84 · 92 · 92 · 121 · 174 | Fase 2 menos densa, para praticar cancelamento; empates são novas configurações no mesmo patamar, não aumento artificial. |
| Misprint | 46 · 88 · 99 · 104 · 170 · 254 · 271 · 366 · 383 · 481 | Fases 2, 4 e 8: mais separação entre busca visual simples, comparação concentrada e padrão mais espalhado. |

Mirror Line combina casas a comparar, marcas refletidas, eixo diagonal e
distribuição em linhas. Blackout soma volume de comparação, coincidências e
marcas totais. Misprint soma comparação de quatro cópias, densidade e
dispersão da tinta. São métricas editoriais, não tempos humanos. Ainda não
há calibração oficial para os demais jogos. Rascunhos de prévias
incompatíveis são descartados apenas para o tabuleiro revisado; âncoras,
aleatórios e preferências mantêm o identificador anterior.

## Segunda calibração: Beacon Run, Skip Turn e Reverse

A carga editorial das rotas considera duas vezes o número de passos, mais
as curvas e as alternativas locais ao longo da rota válida. As alternativas
respeitam a geometria e a regra do passo; algumas ainda falham por uma
restrição distante. Não são uma contagem de respostas aceitáveis. A carga
de busca do solucionador continua no relatório como sinal separado.

| Jogo | Perfil combinado nas dez fases | Foco do ajuste |
|---|---|---|
| Beacon Run | 23 · 25 · 27 · 40 · 53 · 54 · 56 · 64 · 72 · 73 | Introduzir desvios antes de combinar mais faróis e mais curvas; a última grade exige mais curvas, não mais passos. |
| Skip Turn | 10 · 17 · 28 · 28 · 28 · 40 · 50 · 57 · 65 · 75 | Praticar a alternância dos passos num patamar estável antes de prolongar a rota; a última fase usa 23 passos em oito colunas. |
| Reverse | 10 · 18 · 25 · 34 · 42 · 49 · 56 · 62 · 68 · 78 | Acrescentar desvios e retornos sem revisitar casas; candidatos sob medida mantêm as regras de seguir ou virar. |

As quinze âncoras permanecem ímpares e intactas. Cada um dos 30 mapas
continua com solução única, confirmada pelo mesmo verificador de jogadas.
Os geradores aleatórios mantêm os parâmetros anteriores. As escalas dos
três jogos não se comparam entre si nem substituem teste com jogadores.

## Terceira calibração: alturas, deslocamentos e dobras

Mantivemos as vinte âncoras e trocamos dezessete candidatos. As três
fases geradas que já se encaixavam na progressão mantêm sementes e
identificadores anteriores.

| Jogo | Perfil combinado nas dez fases | Como o esforço varia |
|---|---|---|
| Rigid Line | 22 · 28 · 33 · 40 · 46 · 50 · 54 · 58 · 61 · 67 | Colunas, casas livres e desníveis não nulos; é preciso conciliar contagens com alturas nas colunas vizinhas. |
| Offset | 13 · 16 · 18 · 20 · 23 · 25 · 30 · 32 · 35 · 39 | Largura, pontos dados e pistas ausentes nos dois eixos; pistas faltantes demandam cruzar ambos os eixos. |
| Fold | 22 · 23 · 24 · 28 · 32 · 36 · 40 · 45 · 49 · 55 | Largura total, peças dadas, distâncias não nulas e diferentes; compara-se a mesma linha após a reflexão. |
| Margin | 8 · 12 · 16 · 22 · 24 · 33 · 36 · 46 · 49 · 60 | Casas livres e pistas cujo valor é positivo; as pistas zero são mais restritivas e os intervalos positivos exigem conciliar parcelas. |

As combinações são índices de esforço por jogo, não uma escala
comparável entre jogos. Cada fase mantém solução única provada pelo
motor. As opções extras de largura, distribuição de pistas ou peças
fixas só se aplicam aos tabuleiros de campanha selecionados.

## Calibração de cobertura e ligações

As âncoras de Seams, Perforate, Stride e Halfway continuam nas posições 1,
3, 5, 7 e 9. Reordenar as referências não foi necessário. A progressão
cresce no perfil editorial de cada jogo, não em um índice compartilhado
nem em tempo medido com jogadores.

| Jogo | Perfil combinado nas dez fases | Foco do ajuste |
|---|---|---|
| Seams | 14 · 22 · 32 · 37 · 41 · 65 · 89 · 95 · 101 · 111 | Contagem de pares, arestas que as pistas zero ainda deixam abertas e blocos sem pista; o último mapa diminui o apoio sem ampliar a grade da âncora. |
| Perforate | 18 · 27 · 36 · 37 · 44 · 50 · 62 · 83 · 107 · 117 | Retângulos admissíveis e conflitos de cobertura entre opções de marcas diferentes; o final tem 14 retângulos em uma grade 8×8. |
| Stride | 8 · 11 · 14 · 19 · 24 · 28 · 31 · 36 · 40 · 51 | Número de saltos, maior intervalo e desvios localmente válidos ao longo da rota; no final, o trajeto inclui 18 pontos. |
| Halfway | 6 · 11 · 18 · 24 · 31 · 38 · 45 · 52 · 65 · 75 | Quantidade de pares, ligações plausíveis e losangos disputados por pontos cheios diferentes; no final, 15 pares competem por seus pontos médios. |

As soluções das 40 fases passaram nos testes de unicidade. A comparação
canônica entre as dez fases de cada jogo ignora giros e reflexos e,
quando aplicável, a troca global entre pontos cheios e vazios. Todos os
tabuleiros são distintos nesse teste e começam sem vitória. Os parâmetros
especiais da campanha não alteram nenhum mapa aleatório existente:
1.500 comparações repetiram as mesmas sementes no código antigo e no novo.

### Calibração diagnóstica do aleatório

Amostra de 100 sementes por faixa, usando o gerador sem parâmetros de
campanha; P10/P50/P90 pelos postos 10, 50 e 90. Os valores são sinais do
tabuleiro, não tempos humanos. Perforate tem sobreposição entre faixas
adjacentes: o nível de geração descreve uma tendência, não uma garantia
de separação nesse perfil. Corrigir essa sobreposição exigiria revisar o
algoritmo e manter a versão de geração persistida para preservar sementes.

| Jogo | Fácil (P10/50/90) | Médio | Difícil |
|---|---|---|---|
| Seams | 35/39/44 | 60/66/71 | 130/139/147 |
| Perforate | 22/29/36 | 33/41/51 | 45/54/64 |
| Stride | 10/11/12 | 17/18/20 | 29/31/33 |
| Halfway | 9/9/11 | 18/20/24 | 36/42/47 |

### Inflow e Underpass

| Jogo | Perfil adotado | Fases 1–10 |
|---|---|---|
| Inflow | Células abertas, peso dobrado para as sem pista, bifurcações potenciais e profundidade de um percurso válido | 27, 30, 32, 35, 38, 47, 56, 69, 87, 100 |
| Underpass | Duas vezes as células sem pista, mais as células cobertas por mais de uma restrição | 12, 15, 24, 25, 36, 41, 54, 68, 72, 91 |

Os dez mapas de cada jogo não são equivalentes por transformação geométrica.
Inflow aceita múltiplos encaminhamentos corretos; sua busca confirma um
encaminhamento, sem inferir unicidade. Underpass mantém sua prova de unicidade.
As cinco âncoras de cada jogo e a geração aleatória padrão foram preservadas.
As duas métricas são proxies editoriais; não estimam tempo humano.

## Calibração de anéis e impressões

| Jogo | Perfil combinado nas dez fases | O que muda na prática |
|---|---|---|
| Pulse Ring | 4 · 14 · 24 · 32 · 40 · 45 · 49 · 54 · 59 · 64 | A disponibilidade de emissores após excluir os zeros e a disputa entre pistas completam a contagem de pistas omitidas. O último relógio tem quatro pistas e não acrescenta posições. |
| Quarter Turn | 28 · 55 · 72 · 79 · 86 · 109 · 132 · 167 · 201 · 205 | Compara o tamanho das quatro peças, a tinta assimétrica e os totais ausentes. O último mapa conserva a dimensão da última âncora, mas só três totais ficam visíveis. |
| Overprint | 10 · 18 · 25 · 35 · 44 · 53 · 61 · 81 · 102 · 108 | Mais marcas têm duas origens plausíveis; mais linhas e colunas precisam usar sua capacidade para desempatar essas origens. O tabuleiro final permanece 6×6. |
| Dial | 6 · 9 · 11 · 16 · 20 · 24 · 28 · 48 · 67 · 73 | A progressão considera pares aritmeticamente e geometricamente plausíveis e cruzamentos entre candidatos. O desafio final conserva 12 posições, mas aumenta os conflitos entre pares. |

As 20 âncoras permaneceram nas posições ímpares. Os testes confirmam
crescimento estrito pelo perfil editorial, unicidade e nenhuma vitória
inicial nos 40 tabuleiros. Nenhuma fase é apenas um giro de outra;
as simetrias que preservam as regras também foram testadas. Em Pulse
Ring e Overprint, reflexões não são equivalências em geral: a regra
depende de orientação horária. As métricas não medem tempo humano.

Amostra aleatória de 100 sementes por faixa, P10/P50/P90 calculados pelos
postos 10, 50 e 90:

| Jogo | Fácil | Médio | Difícil |
|---|---|---|---|
| Pulse Ring | 16/22/26 | 37/41/45 | 44/49/54 |
| Quarter Turn | 62/65/68 | 119/123/127 | 178/184/191 |
| Overprint | 16/26/33 | 40/51/63 | 69/83/96 |
| Dial | 9/10/11 | 14/17/21 | 28/39/53 |

Há leve sobreposição entre Pulse Ring médio e difícil nesse perfil; isso
não implica que os níveis sejam equivalentes. Os geradores aleatórios
não mudaram: 1.500 comparações confirmam as mesmas saídas anteriores
incluindo as de Misprint, que compartilha o módulo de impressão.

## Calibração: Core, Wave e Odd Tracks

As cinco fases aprovadas de cada jogo continuam nas posições originais.
Os quinze tabuleiros novos foram verificados quanto à solução única,
partida ainda não concluída e distinção sob rotações e reflexões.
Em Wave, a verificação também elimina tabuleiros que só trocam todos
os traços verticais pelos horizontais. Isso não é uma prova de ausência
de toda transformação algébrica possível.

| Jogo | Perfil combinado nas dez fases | Sinais utilizados |
|---|---|---|
| Core | 18 · 24 · 27 · 34 · 40 · 50 · 60 · 68 · 76 · 86 | 3× casas em aberto + 2× casas ligadas a mais de um bloco ainda indeciso + blocos com duas ou mais casas abertas. |
| Wave | 17 · 29 · 40 · 50 · 63 · 80 · 96 · 112 · 128 · 150 | 2× casas em aberto + arestas com ambos os extremos indefinidos + linhas e colunas que exigem alguma, mas não toda mudança possível. |
| Odd Tracks | 10 · 15 · 21 · 27 · 32 · 41 · 50 · 59 · 68 · 78 | 2× faixas + cruzamentos + cruzamentos triplos + rodadas de isolamento de faixas + faixas restantes que pediriam combinação de equações. |

Core e Wave avançam por propagação no solucionador atual; a contagem de
nós não separa esses tabuleiros. Os mapas de Odd Tracks continuam
resolvíveis por isolamento sucessivo; o termo de eliminação geral foi
mantido como diagnóstico e não é usado para afirmar que algum deles
requer esse passo. São sinais de demanda editorial, não medições humanas.
Os geradores aleatórios mantêm a sequência anterior: 900 tabuleiros
amostrados nos três jogos e três faixas foram comparados integralmente
com a versão sem as configurações de campanha.

### Tandem e Split Vote

| Jogo | Perfil nas fases 1–10 |
|---|---|
| Tandem | 11, 17, 23, 33, 57, 58, 73, 87, 119, 127 |
| Split Vote | 13, 19, 26, 30, 33, 43, 53, 71, 89, 103 |

Tandem combina pontos faltantes, pares locais possíveis e disputas entre
regiões. Split Vote combina casas em aberto e dependência de mais de uma
pista. As dez âncoras não mudaram; os testes confirmam vinte soluções
únicas, nenhuma vitória inicial, nenhuma duplicata por simetria e 72
resultados aleatórios de referência intactos. A faixa aleatória de Tandem
ainda se sobrepõe às vizinhas na amostra; isso não mede dificuldade humana.
