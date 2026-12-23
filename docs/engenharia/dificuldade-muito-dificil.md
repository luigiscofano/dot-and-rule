# Muito difícil: medida de raciocínio e prova de partida

A partida aleatória oferece **Fácil, Médio, Difícil e Muito difícil** nos 16 jogos ativos. Escolha a faixa e gere uma partida. Se a busca não encontrar uma fase
válida dentro do limite, tente novamente; o jogo não diminui a dificuldade por
conta própria. Esta nota descreve a calibração do modo aleatório, distinta da campanha atual com 1.600 fases jogáveis. Para a progressão de 100 fases por jogo, veja [Campanha](campanha-50.md).

## O que foi medido

Nas novas partidas **Muito difícil**, o gerador usa parâmetros próprios
por jogo e compara cada candidata à fase 10 daquele jogo. Ele rejeita um
mapa menor ou com pressão de raciocínio abaixo da fase 10, além de exigir
solução única e partida ainda não resolvida. Os outros três níveis mantêm
seus perfis anteriores.

Há tabuleiros maiores em 28 jogos: Inflow vai de 6 × 5 para 7 × 6, Sight
Line de 6 × 6 para 7 × 7, Slantwise de 7 × 7 para 9 × 9 e Dial de 12 para
16 posições. Pulse Ring mantém as 12 posições que fazem parte da regra e
é selecionado pela competição entre pistas e emissores, não pelo tamanho.

| Tipo de jogo | Evidência usada |
|---|---|
| Rotas | A partir do caminho único, conta alternativas erradas que ainda passam pelas regras imediatas após até três passos simulados, com peso maior para alternativas mais persistentes e sem dividir o resultado pelo comprimento da rota. |
| Grade de pistas | Ondas de propagação, decisões em aberto, cruzamento de restrições e alternativas ainda compatíveis. |
| Pares e regiões | Ligações concorrentes, intersecções, uso disputado de pontos médios ou fronteiras entre regiões. |
| Anéis, rotações e sobreposição | Alvos contestados, ligações que competem e diferentes peças capazes de contribuir para a mesma indicação. |
| Impressões e espelho | Interferência visual, vizinhança de tinta coincidente e divergente, posições em relação ao eixo e dispersão. Regras locais independentes não viram busca profunda por decreto. |

O [perfil executável](../../src/logic/expert-profile.mjs) define os pesos por
jogo, [a calibração da fase 10](../../src/logic/expert-levels.mjs) define os novos limites e os [cortes anteriores](../../src/logic/expert-cuts.mjs) continuam delimitando Difícil. Os
valores não comparam jogos entre si e não representam minutos, percentis de
jogadores ou dificuldade humana medida.

## Unicidade e compatibilidade

Quando as tentativas regulares falham, o gerador verifica uma reserva da **mesma faixa**, sem resposta incluída: doze sementes verificadas por jogo em Muito difícil.

O filtro revalida a fase e procura uma segunda solução. Se a prova for
inconclusiva, é descartada. Para tarefas de resultado direto, como Blackout,
o resultado único é determinado pelas próprias regras; em Odd Tracks, a
contagem é dada pelo modelo de paridades. Nenhum desses cálculos altera a
partida nem entrega a resposta na interface.

Muito difícil grava novas sementes com prefixo `v3-`. Sementes numéricas
antigas continuam abrindo o mesmo mapa; em Inflow, o prefixo `v2-` também
continua reproduzível. O novo Inflow usa uma árvore maior, adiciona
canais enganosos e só remove pistas quando a orientação continua única.
O verificador distingue setas finais diferentes mesmo quando as rotas
têm as mesmas distâncias. Nenhuma fase de campanha foi alterada por esta calibração.

## Reproduzir

```sh
node --test tests/random-bands.test.mjs tests/expert.test.mjs
node tools/build-random-reserve.mjs --check
node tools/random-calibration-audit.mjs --seeds=24
node tests/expert-browser.mjs
```

A auditoria usa dois lotes determinísticos diferentes das sementes utilizadas
para escolher os cortes. Ela verifica partida não resolvida no início,
unicidade, faixa eleita e reabertura exata. O browser usa um servidor local e
testa os quatro rótulos e a retomada de uma partida em desktop e celular.

### Série histórica da edição com 29 jogos, anterior à calibração pela fase 10

Antes da versão V3, dois lotes de 24 pedidos por combinação: **5.568 partidas**, nenhuma falha
e máximo de 29 tentativas. Todos os jogos tiveram de 23 a 24 tabuleiros
Muito difícil distintos por lote. Foram usadas quatro sementes da reserva
(0,29% dos 1.392 pedidos Muito difícil), todas em Inflow. O percentil 90 do
Difícil ficou abaixo do percentil 10 do Muito difícil em todos os jogos nos
dois lotes. Essas são contagens dos lotes, não uma garantia estatística sobre
todas as sementes nem um estudo realizado com jogadores.
