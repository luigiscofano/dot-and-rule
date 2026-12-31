# Campanha de 100 fases por jogo

Nos 16 jogos ativos há 1.600 tabuleiros oficiais. A divisão é a mesma em cada
jogo, com a posição crescente na lista:

| Faixa | Posições | Quantidade por jogo |
|---|---:|---:|
| Fácil | 1–10 | 10 |
| Médio | 11–25 | 15 |
| Difícil | 26–50 | 25 |
| Muito difícil | 51–75 | 25 |
| Extremamente difícil | 76–100 | 25 |

Dos 800 tabuleiros anteriores, 795 permanecem inalterados e cinco de
Inflow foram corrigidos para eliminar soluções alternativas. Todos mantêm
IDs estáveis e crédito de conclusão; são acrescentados 800 novos. As
150 fases de Blackout, Misprint e Stride permanecem no acervo legado, com
chaves e revisões intactas.

## Progressão e limites

Os perfis dos motores classificam os tabuleiros, não as sementes.
A avaliação é local a cada jogo e combina carga do tabuleiro, pressão
específica da regra e características das pistas ou rotas. Aumentar
a complexidade pode exigir ampliar a grade, reduzir a densidade de
pistas ou aumentar as interdependências entre decisões. Nem todos os
sinais precisam subir juntos: duas grades de mesma área podem exigir
raciocínios diferentes.

O objetivo é reduzir pistas explícitas nos patamares mais difíceis
quando a regra e a unicidade permitem. Não são retiradas pistas
essenciais às próprias regras. Jogos de comparação visual, como Mirror
Line, têm aumento de carga estrutural e de observação, sem atribuir-lhes
uma necessidade fictícia de antecipar três jogadas. Por exemplo, no
nível 100, Split Vote usa uma grade 10 × 10 sem valores de célula
pré-preenchidos, mas conserva 78 pistas numéricas de restrição; Tandem
foi recalibrado depois da expansão: as dez posições fáceis mantêm os mesmos mapas; as outras noventa têm maior carga medida. A posição 100 tem grade 16 × 16, 58 regiões e quatro pontos fixos. A solução única exige seis camadas simultâneas de eliminação, além de uma ramificação lógica por contradição. Em
Mirror Line os pontos impressos são parte essencial da regra. As medidas são
reproduzíveis, mas não comprovam que cada fase seja percebida como mais
difícil por todas as pessoas; não constituem escala entre jogos nem
previsão de tempo de resolução humano.

## Compatibilidade e verificação

A expansão original preservou a chave e revisão dos tabuleiros anteriores. Nas recalibrações de Tandem e Halfway, os IDs são mantidos, mas os mapas das posições 11–100 recebem nova revisão. A conclusão já registrada continua válida e apenas os rascunhos de grades substituídas são reiniciados; diários anteriores conservam o mapa e revisão originais. Os novos identificadores ocupam a série 51–100; as faixas
são reclassificadas e algumas posições iniciais de Inflow podem mudar
para manter a ordem medida. Isso preserva vitórias, cadernos e rascunhos
compatíveis, sem transferir o progresso a outra fase. As setas em canais
removidos durante a correção são limpas na retomada (também no histórico
da partida); as demais jogadas permanecem utilizáveis.
O motor de dicas continua a ler o estado do tabuleiro, sem importar um
gabarito fixo da campanha.

A auditoria verifica solução única dos tabuleiros ativos, ausência de
repetição e progressão pela medida correspondente. Os cinco tabuleiros
históricos de Inflow (IDs internos 2, 4, 6, 8 e 10), antes ambíguos,
receberam pistas direcionadas ou tiveram canais ambíguos removidos.
A demonstração de unicidade encontrou uma solução e esgotou a busca
dentro do orçamento de 14.000 nós para essas correções. As dimensões,
a raiz e as pistas anteriores permanecem; as versões originais canônicas
continuam preservadas para os desafios diários históricos da versão 1.

Os diários históricos preservam suas referências e sementes; os mapas
novos são comparados com a campanha anterior, os diários históricos e
o estoque diário versionado. A reposição futura verifica a campanha ampliada.

A edição dos manuais ilustrados e o caderno de level design documentam
os dez tabuleiros originais de cada jogo por ID estável. Eles não são a
listagem de todas as fases atuais. Para compor uma revista com qualquer
fase da campanha presente, use a página No Papel no aplicativo.

```sh
node tools/audit-campaign-expansion.mjs
node --test tests/campaign-expansion.test.mjs tests/board-hints.test.mjs
node tools/daily-ledger.mjs check
node tools/build-offline.mjs --check
```

A recalibração de Tandem é reproduzível com `node tools/build-tandem-calibration.mjs --check`; a auditoria adicional `node --test tests/tandem-calibration.test.mjs` compara os 100 tabuleiros e as camadas de inferência, valida soluções e impressão em quatro idiomas.

## Recalibração de Halfway

A revisão de 25 de dezembro de 2026 reduz drasticamente a campanha
inteira, incluindo as dez fases introdutórias. Mantém os números estáveis
e os créditos de conclusão, substitui os mapas por 100 tabuleiros
inéditos e conserva os dois acervos históricos anteriores.

| Faixa | Pares | Maior número de cruzamentos | Nota média anterior → nova |
|---|---:|---:|---:|
| Fácil (1–10) | 2 | 0 | 9,50 → 6,00 |
| Médio (11–25) | 3 | 0 | 15,47 → 9,93 |
| Difícil (26–50) | 4 | 1 | 25,84 → 12,96 |
| Muito difícil (51–75) | 5 | 2 | 37,80 → 15,96 |
| Extremamente difícil (76–100) | 6; 7 apenas em 96–100 | 2; 3 apenas em 96–100 | 50,96 → 21,24 |

Os mapas têm grades de 3 × 3 a 6 × 6, pares curtos e solução única
por ligações forçadas, sem adivinhação. Nas fases 1–25, a restrição de
não cruzamento se aplica tanto ao motor quanto às ações da partida livre
e assistida; cruzamentos, toques entre segmentos e sobreposições não são
permitidos. Nos demais níveis, cruzamentos são permitidos, mas
quantidades e densidade da solução são limitadas pela calibração.
A medida ordinal permanece estritamente crescente (métrica editorial,
não uma avaliação empírica de tempo ou dificuldade humana).

`campaign-halfway-calibration.mjs` conserva a revisão intermediária e
`campaign-halfway-relaxed.mjs` conserva a edição de 25/12, construída por
`tools/build-halfway-relaxed.mjs`. As revisões distintas limpam somente
rascunhos incompatíveis; vitórias e diários já registrados permanecem.
A geração aleatória antiga e o calendário diário publicado mantêm a
identidade das sementes e mapas históricos.


### Edição mais acessível — 31 de dezembro de 2026

Após novo pedido de reduzir drasticamente a dificuldade, os 100 tabuleiros
foram substituídos por problemas mais curtos com até quatro pares.
Os identificadores, as cinco faixas (10/15/25/25/25), as regras de
cruzamento e os créditos são mantidos.

| Faixa | Pares | Nota média anterior → nova | Redução da métrica |
|---|---:|---:|---:|
| Fácil | 1 | 6,00 → 3,00 | 50,0% |
| Médio | 2 | 9,93 → 6,00 | 39,6% |
| Difícil | 2 | 12,96 → 6,00 | 53,7% |
| Muito difícil | 3 | 15,96 → 9,16 | 42,6% |
| Extremo | 4 | 21,24 → 12,24 | 42,4% |

As grades vão de 3 × 3 a 5 × 5. As fases 1–25 continuam com
`noCrossings`, e até a fase 75 nenhuma solução cruza ou toca outra
ligação. Só os dois últimos mapas apresentam centros compartilhados,
com até duas interseções na solução. Todos os mapas são únicos,
certificados também por uma enumeração independente de pontas, e
resolvíveis por ligações forçadas sem adivinhação. Exercícios diferentes
podem ter a mesma carga objetiva; a progressão é não decrescente, sem
criar uma dificuldade artificial. Essa métrica não é tempo empiricamente
medido em jogadores.

O construtor `tools/build-halfway-accessible.mjs` gera
`campaign-halfway-accessible.mjs`, preservando a edição anterior.
Os recordes de mapas revisados mantêm a identificação de edição anterior,
créditos e dias de atividade não mudam, e rascunhos incompatíveis
reiniciam no novo mapa. Desafios diários e geração por semente
permanecem intactos.
