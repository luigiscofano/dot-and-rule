# Campanha de 50 fases por jogo

Nos 16 jogos ativos, cada campanha tem 13 fases fáceis (1–13), 13 médias
(14–26), 12 difíceis (27–38) e 12 muito difíceis (39–50).
São 160 tabuleiros originais e 640 novos no catálogo oficial (800 no total). As 150 fases de Blackout, Misprint e Stride permanecem preservadas no acervo legado, com chaves e revisões intactas.

## Progressão e limites

Os perfis dos motores classificam os tabuleiros, não as sementes. A
ordem combina pontuação editorial, pressão específica à regra,
área e características das pistas ou rotas. A auditoria exige que a
medida suba em cada par de fases adjacentes, inclusive entre faixas. É
uma medida reproduzível por jogo, não uma garantia de dificuldade
percebida nem uma escala comparável entre jogos.

Slantwise passa de 3 × 3 a 9 × 9; Tandem, de 4 × 4 a 9 × 9;
Inflow, de 3 × 3 a 7 × 6. Onde a regra é de comparação visual,
como Mirror Line, aumenta o trabalho de localizar
e comparar marcas; não se atribui a esses jogos uma busca de três passos
que suas regras não exigem. Nem todos os sinais precisam subir juntos:
em fases de mesma área, as pistas podem exigir mais dedução.

## Compatibilidade e verificação

As fases antigas mantêm os mesmos dados, chaves e revisões. A posição
visível pode mudar para encaixá-las na ordem de dificuldade. Isso
preserva as vitórias e o tabuleiro salvo sem copiar progresso para uma
fase diferente. A geração aleatória e os diários históricos preservam
as referências e as sementes anteriores. A expansão não altera o
motor de dicas: ele continua a ler a posição do tabuleiro.

Cada novo tabuleiro tem prova automatizada de solução única. Cinco
tabuleiros históricos de Inflow (IDs antigos 2, 4, 6, 8 e 10)
continuam com mais de uma solução demonstrada, pois não foram
alterados nesta expansão. As pistas dos novos mapas são comparadas às
da campanha original, aos diários históricos visíveis e ao estoque
diário versionado. A reposição futura verifica a campanha ampliada
contra o acervo antes de aceitar uma nova data.

```sh
node tools/audit-campaign-expansion.mjs
node --test tests/campaign-expansion.test.mjs tests/board-hints.test.mjs
node tools/daily-ledger.mjs check
node tools/build-offline.mjs --check
```
