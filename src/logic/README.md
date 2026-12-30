# Puzzle logic

> As menções a jogos retirados documentam versões anteriores; consulte a matriz atual para o catálogo vigente.

[Project home](../../README.md)

The initial independent rule modules cover Inflow, Tandem and Split Vote. They receive visible puzzle data and explicit moves. The bundled reference's answer fields are not read by these modules.

- Inflow checks legal channels, cycles and exact distances; it accepts any valid routing.
- Tandem enumerates adjacent pairs per region and checks support across region boundaries.
- Split Vote propagates intervals of triangle counts for each 2×2 block: 0–1 for a dot, exactly 2 for equality, and 3–4 for a triangle. Unanimity is valid; the win check evaluates every visible clue, never a saved answer.
- The original reasoning-only hints remain for reference tests. The active button uses `board-hints.mjs` and `completion.mjs` to suggest one concrete action or highlight a verified conflict, without changing the board.
- Bounded search differentiates an exhausted budget from proof of uniqueness. Solver effort is not a human difficulty rating.

Run `node --test tests/logic.test.mjs` from the repository root. These tests cover source data, not the shipping catalog.

<details>
<summary>Mirror Line e Blackout</summary>

`prints.mjs` calcula reflexões e diferenças simétricas a partir das pistas;
nenhum dos níveis precisa guardar uma lista de respostas. Os geradores variam
órbitas, densidade e sobreposição, e devolvem evidência estrutural separada
do tabuleiro. Execute `node --test tests/prints.test.mjs` na raiz para conferir
as âncoras, as campanhas e o lote de sementes.

</details>

<details>
<summary>Ripple, Cascade, Slantwise e Sight Line</summary>

`deductions.mjs` separa os modelos de restrições: menor distância pelas
arestas, tabela de trios, soma de pontas e soma em um raio de visão,
respectivamente. O modelo recebe apenas pistas e as jogadas. Para
gerar, cria uma configuração variada, deriva pistas visíveis, retira
pistas quando a solução continua única e rejeita candidatos que o
buscador não conseguiu provar. A mesma propagação distingue conflito,
jogo em andamento e vitória. Em Slantwise, `hint-evidence.mjs` usa `cornerTerms` do próprio motor: desconta pontas já colocadas, conta casas incidentes livres, e só certifica a orientação oposta quando a cota restante é zero, ou a orientação que toca quando a cota restante iguala o número de casas livres. Zero e cotas máximas têm prioridade dentro de uma solução compatível; a dica não acrescenta uma proibição de ciclos nem consulta um gabarito serializado.

</details>

<details>
<summary>Offset, Fold e Margin</summary>

`placement.mjs` enumera posições por linha sem repetir colunas. Em Offset,
compara os saltos entre linhas e entre colunas vizinhas. Em Fold, cada metade
forma uma permutação; a pista mede a diferença entre as faixas refletidas.
Em Margin, cruza as posições aceitas pelas duas parcelas de cada pista e
exclui as próprias casas de pista. O motor recebe somente pistas e jogadas.
Os geradores usam posições aleatórias para construir pistas, descartam
instâncias sem prova de unicidade e mantêm separado o esforço da busca e a
dificuldade percebida. Os testes incluem um Fold ambíguo que aceita ambas as
soluções válidas, embora esse tipo de tabuleiro não passe pelo gerador.

</details>

<details>
<summary>Core, Wave e Odd Tracks</summary>

`pattern-grids.mjs` propaga tabelas de opções para linhas, colunas e blocos:
Core usa permutações e soma as ocorrências únicas nos blocos; Wave filtra
sequências binárias pela contagem de trocas. Odd Tracks deriva as faixas da
direção impressa e resolve equações de paridade por eliminação binária. O
teste de vitória usa as regras, e soluções equivalentes são aceitas quando
as pistas permitirem. O gerador só distribui candidatos de solução única.

</details>

<details>
<summary>Rigid Line, Stride e Halfway</summary>

Rigid Line poda colunas pelo desnível, as listras e as cotas restantes.
Stride percorre os pontos na ordem das distâncias, sem saltar nem mesmo os
pontos já visitados. Halfway confere posições de meio de célula com
coordenadas dobradas, sem arredondamentos, e usa cada losango uma só vez.
Cruzamentos são permitidos. Em Stride e Halfway, atingir um limite de busca
não é tratado como prova de que uma jogada deixou o mapa sem solução.

</details>

<details>
<summary>Beacon Run, Skip Turn e Reverse</summary>

`trails.mjs` enumera continuidades de rotas a partir de pistas impressas,
sem copiar a ordem das âncoras. Beacon Run conta início e chegada nas
pistas. Skip Turn mantém a ocupação dos pontos intermediários de saltos,
exige pousar nos dois losangos e começa com distância um. Em Reverse,
círculos iguais exigem o mesmo sentido; diferentes exigem outro eixo.
Uma busca interrompida não se transforma em prova de incompatibilidade.

</details>

<details>
<summary>Misprint, Quarter Turn e Overprint</summary>

Em [rotation-prints.mjs](rotation-prints.mjs), as coordenadas giram em torno
do centro da grade. Misprint compara as marcas em coordenadas canônicas;
Quarter Turn testa conjuntos de quatro ângulos com totais globais;
Overprint elimina candidatos sem suporte e filtra totais incompatíveis.
A impressão é uma união de conjuntos, não uma soma de marcas.

</details>

<details>
<summary>Underpass, Seams e Perforate</summary>

[covers.mjs](covers.mjs) separa a contagem de pontas da busca por cobertura
exata. Na cobertura, escolhe-se primeiro a casa com menos peças possíveis.
Blocos de Seams acrescentam limites de contagem à busca; marcas de Perforate
delimitam quais retângulos existem. Nenhum dos motores consulta um gabarito.

</details>

<details>
<summary>Pulse Ring e Dial</summary>

[rings.mjs](rings.mjs) contém a aritmética modular de pulsos e o teste de
intercalação de extremidades para segmentos no círculo. As soluções são
calculadas a partir das pistas e dos totais publicados. Em Dial, uma corda
separa os pontos livres em duas partes; cada parte precisa ter tamanho par.

</details>

Os geradores de reflexão e impressão aceitam configuração opcional
para fases fixas intermediárias; chamadas com semente e faixa, usadas
no modo aleatório, não mudam. Consulte os
[sinais de dificuldade](../../docs/engenharia/dificuldade.md).

Para as fases fixas de Beacon Run, Skip Turn e Reverse, `generateTrail`
pode receber dimensões e comprimento de rota explícitos. Essas opções não
participam de nova partida aleatória; tanto campanhas quanto aleatórios
passam pela mesma prova de solução única. Veja a
[calibração das rotas](../../docs/engenharia/dificuldade.md#segunda-calibração-beacon-run-skip-turn-e-reverse).

`route-hints.mjs` conecta opções locais e provas de exclusão limitadas às
mensagens de Beacon Run, Skip Turn, Reverse, Stride e Halfway. Consulte
[como as dicas usam o estado](../../docs/engenharia/dicas.md).

Rigid Line, Offset, Fold e Margin recebem parâmetros de campanha para
controlar tamanho, listras ou quantidade de pistas, sem mudar a geração
por semente do modo aleatório. Veja [os perfis verificados](../../docs/engenharia/dificuldade.md#terceira-calibração-alturas-deslocamentos-e-dobras).

[Contagens, trios e regiões](../../docs/engenharia/dicas-deducao.md):
dicas em seis motores derivadas dos domínios atuais sem ler gabaritos.

Seams, Perforate, Stride e Halfway aceitam parâmetros explícitos para
alguns tabuleiros de campanha, sem trocar o modo aleatório padrão.
[Progressão de ligações](../../docs/engenharia/dificuldade.md) compara
ligações plausíveis, cruzamentos de restrições e profundidade de percurso.

### Geração Muito difícil

`expert-levels.mjs` usa parâmetros por mecânica, tamanho mínimo e a pressão da fase 10 como referência. O validador rejeita candidatas sem prova de solução única. Consulte a [metodologia](../../docs/engenharia/dificuldade-muito-dificil.md).

[Backbeat](../../docs/edition/30-backbeat/README.md) cruza trios igualmente espaçados com os limites das cotas. O modo assistido verifica se as escolhas deixam alguma conclusão viável sem importar um gabarito.


### Regras completas e dica de revisão

O botão Como jogar distingue explicitamente jogadas permitidas e proibidas, incluindo casos-limite, nos quatro idiomas. O cartão de regras rápidas complementa os exemplos ilustrados com os totais e restrições essenciais. Quando a posição é comprovadamente impossível, a dica destaca em conjunto as marcas incompatíveis e as pontas ou regiões implicadas; explica a impossibilidade e indica como revisar, sem penalizar uma posição não verificada. A dica não modifica o estado nem o histórico.

## Código legível e verificação de equivalência

A lógica é formatada sem modificar operações, literais, IDs, pistas ou dados canônicos. A reserva gerada continua sob responsabilidade do gerador. Comentários explicativos devem ser em português brasileiro. Consulte o [procedimento detalhado](../../docs/engenharia/qualidade-codigo.md).

## Separação de responsabilidades

Os motores continuam sem dependência dos renderizadores. A adaptação de jogadas da aplicação utiliza `session-cell-actions.mjs`, `session-moves.mjs` e `session-evaluation.mjs`; a fachada `session.mjs` mantém as funções públicas. Consulte a [arquitetura](../../docs/engenharia/arquitetura-app.md).

Os seis motores auditados usam fachadas com a API original. Os arquivos `*-core.mjs` modelam e verificam regras; `*-generation.mjs` geram fases pela mesma semente; Silk Mill separa ainda `*-solver.mjs` e, junto a Crownwake, `*-certification.mjs`. Rode `node tools/check-engine-equivalence.mjs COMMIT_BASE` e `node tools/compare-engine-generation.mjs PASTA_BASE`. Consulte a [auditoria do código](../../docs/engenharia/auditoria-codigo.md).
