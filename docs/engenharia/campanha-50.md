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


A campanha conserva a ordem e os dez tabuleiros fáceis publicados. Os
90 outros mapas são inéditos e menos densos, com dimensões máximas de
8 × 8 e 12 pares. Os 100 podem ser resolvidos por ligações forçadas
(única alternativa para uma ponta ou losango); a prova de unicidade
independente também esgota cada busca. A nota média do motor por faixa
passa de 18,6 para 15,5 em Médio, 76,3 para 25,8 em Difícil, 145,4
para 37,8 em Muito difícil e 190,2 para 51 em Extremamente difícil. A
última fase passa de 29 para 12 pares, de 124 para 29 ligações
candidatas e de 564 para 13 nós de prova. A medida ordinal permanece
estritamente crescente e não é tempo de resolução medido em jogadores.

A versão anterior fica intacta em `campaign.mjs` e `campaign-expansion.mjs`.
O módulo `campaign-halfway-calibration.mjs` aplica a versão atual com os
mesmos IDs e uma revisão adicional dos mapas substituídos. As vitórias
antigas mantêm o crédito; rascunhos incompatíveis recomeçam e os dez
tabuleiros intactos e os diários históricos conservam a revisão.
