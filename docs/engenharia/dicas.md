# Dicas por estado: rotas e pontos médios

> Registro histórico das pistas pedagógicas. O botão Dica da edição atual usa a [orientação contextual](README.md#dicas-contextuais).

> Parte das análises abaixo registra a edição anterior; consulte a [matriz atual de 23 jogos](matriz.csv) para o catálogo vigente.

[Engenharia](README.md) · [Aplicação](../../src/app/README.md)

| Jogo | Estado examinado | Decisão que a dica orienta |
|---|---|---|
| Beacon Run | Prefixo da rota, faróis e suas contagens | Comparar um desvio com as contagens que ainda precisam ser completadas. |
| Skip Turn | Prefixo, casas atravessadas, losangos e alternância | Conferir se um pouso deixa algum losango inacessível. |
| Reverse | Prefixo, relação entre círculos e casas livres | Ver se a reta ou curva seguinte deixaria a rota sem saída. |
| Stride | Pontos visitados, distâncias restantes e bloqueios intermediários | Comparar quais destinos permitem cumprir as distâncias que ainda faltam. |
| Halfway | Pares escolhidos, círculos e diamantes livres | Cruzar os recursos ainda disponíveis antes de confirmar outro par. |

Em Beacon Run, Skip Turn e Reverse, o motor enumera continuações pela
regra local. Uma opção só é descartada se a busca provar impossibilidade;
3.000 nós sem conclusão significa resultado desconhecido. Stride usa um
horizonte local de dois saltos. Halfway elimina pares que disputam recursos
já usados ou deixam um ponto médio isolado.

Nenhuma dica consulta gabarito, executa jogada ou entrega destino, valor
ou par. O mesmo estado gera a mesma mensagem nos quatro idiomas. Os
demais grupos e seus critérios são descritos a seguir.

## Alturas, deslocamentos, dobras e margens

| Jogo | Estado consultado | Como a dica ajuda |
|---|---|---|
| Rigid Line | Colunas já preenchidas, totais faltantes, listras e desníveis visíveis. | Indica se vale investigar a capacidade de uma linha, um desnível zero ou as alturas ao lado de um ponto já marcado. |
| Offset | Pontos impressos e marcados, linhas e colunas ocupadas, pistas dos dois eixos. | Usa os intervalos de um único ponto fixo ou indica que um par vazio admite o salto indicado em um único par de posições, sem escolher seu sentido. |
| Fold | Colunas ocupadas em cada metade e distância depois da reflexão. | Diferencia uma pista com uma ponta já fixada de uma pista que pode resolver as duas metades ainda livres. |
| Margin | Braços já definidos e posições livres que não têm pista impressa. | Recomenda descontar um braço conhecido ou comparar as duas parcelas quando ambas estão abertas. |

O solucionador verifica contradições usando apenas as regras e as
marcações visíveis. A dica descreve o tipo de raciocínio, sem indicar
coordenadas ou alterar o estado. Quando uma regra local não dá uma
dedução específica, a dica recua para a estratégia daquela mecânica.

## Deduções locais de cobertura e ligações

As dicas de Seams, Perforate, Stride e Halfway usam apenas o estado atual
e as regras impressas. Não chamam o solucionador nem consultam o gabarito.
Quando nenhuma dedução curta se aplica, apresentam uma estratégia para
continuar a análise. Em particular, não tratam um estado indefinido como erro.

| Jogo | Raciocínio avaliado |
|---|---|
| Seams | Desconta os pares dentro de cada bloco, elimina novas ligações internas quando a cota foi cumprida e compara a cota restante com o número máximo de ligações internas sem sobreposição. |
| Perforate | Enumera as coberturas geométricas que não sobrepõem retângulos nem contêm marca extra. Distingue uma casa sem cobertura, uma com encaixe único e uma escolha que bloquearia todas as coberturas de outra casa. |
| Stride | Verifica para cada destino permitido se as duas distâncias seguintes ainda podem ser percorridas. É uma checagem curta, não uma busca de solução completa. |
| Halfway | Retira os pontos e losangos usados, contabiliza os recursos sem ligação e compara candidatos que disputam a mesma ponta ou losango. |

A mensagem só informa o tipo de raciocínio, sem posição, par ou movimento.
As versões EN, PT-BR, ES e FR compartilham a mesma chave. Os testes
cobrem alternativa que permanece incerta, contradições locais, efeito
das jogadas atuais e estabilidade ao pedir a mesma dica duas vezes.

### Junções, pontas e origens de impressão

Inflow compara a distância restante quando dois caminhos parciais com pista chegam à mesma junção. Underpass compara capacidade e interseção de vizinhanças de duas pistas. Misprint acompanha a célula selecionada entre as cópias, sem indicar onde está a diferença.

[Grades de padrões](dicas-padroes.md) · [Anéis e impressões](dicas-aneis-e-impressoes.md) · [Contagens e regiões](dicas-deducao.md)
