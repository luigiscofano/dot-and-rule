# Arquitetura da aplicação

[Projeto](../../README.md) · [Aplicação](../../src/app/README.md) · [Motores](../../src/logic/README.md) · [Qualidade e testes](qualidade-codigo.md)

Os módulos são ES nativos. Não há mudança de arquitetura de execução para o jogador:
mesma entrada HTML, caminhos públicos, PWA, IDs, regras, progressos e dados
certificados. A separação é da implementação mantida, não do produto.

## Entrada, apresentação e controladores

```text
index.html → main.mjs
                ├─ play-view.mjs          ← boards.mjs
                ├─ hub-view.mjs
                ├─ paper-controller.mjs   ← cadernos e impressão
                ├─ campaign-dialog.mjs    ← ordem da campanha
                ├─ hint-controller.mjs    ← motores de dica
                ├─ random-controller.mjs  ← worker e geração local
                └─ session.mjs            ← fachada da sessão
```

`main.mjs` mantém somente a coordenação que cruza a aplicação: rota ativa,
estado compartilhado, relógio da tentativa, preferências, vitória e
delegação de eventos. Os controladores recebem callbacks explícitos.
Cada um possui a janela, operação e estado temporário de sua responsabilidade:
caderno, escolha de fases, confirmação/cooldown da dica e pedido de geração.
O resultado tardio de um worker continua sendo descartado ao trocar de partida.

`play-view.mjs` apresenta a tentativa já calculada; recebe elementos,
tentativa, fase e opções visuais em grupos nomeados. Não altera as regras,
não cria novas sessões e não escreve o armazenamento. A árvore HTML, os
símbolos SVG, os rótulos e a ordem de atualização do DOM permanecem.

`hub-view.mjs` seleciona uma única página por vez. `ui-controls.mjs`
compartilha os mesmos botões e ícones decorativos; os IDs de ação e
atributos acessíveis não foram renomeados.

## Progresso e impressão

`hub-extras.mjs` é a fachada dos textos localizados e das páginas.
`hub-copy.mjs` conserva o vocabulário; `hub-primitives.mjs` compartilha os
elementos visuais; `progress-page.mjs` lê os créditos e os recordes, e
`paper-page.mjs` apresenta os cadernos e revistas. O controlador de cadernos
é responsável pelas ações, não pelas representações.

`print-phase.mjs` mantém as exportações públicas da impressão.
`print-catalog.mjs` define o conteúdo, jogos permitidos e rótulos,
`print-board-render.mjs` conserva a geometria dos desenhos e as soluções,
`print-publications.mjs` monta folhas/edições, e `print-output.mjs` usa a
impressão nativa. O SVG, texto, paginação, capas e soluções continuam iguais.

## Sessão: quatro responsabilidades distintas

```text
session.mjs → session-catalog.mjs      catálogo, chaves, sementes e níveis
            → session-storage.mjs      leitura/gravação v1, preferências, créditos
            → session-moves.mjs        despacho de células e seleção de símbolos
                ├─ session-cell-actions.mjs  ações nomeadas por família
                ├─ session-history.mjs       estado inicial, patch, desfazer/refazer
                ├─ session-pairing.mjs       ligações e arrastos
                └─ session-tandem.mjs        pares e bloqueios de Tandem
            → session-evaluation.mjs  dicas e vitória consultando os motores
```

A fachada conserva as exportações usadas pela aplicação e pelos testes.
O carregador de níveis retorna os mesmos dados para a mesma chave.
O mapa de IDs históricos continua disponível para validação de salvamentos
e auditoria, sem recolocar jogos retirados no catálogo. O despachante de
célula mantém a ordem original das condições; cada família tem sua própria
função com os mesmos argumentos, limites, operações e retornos de erro.
O histórico permanece uma única entrada por patch de tabuleiro.

## Tabuleiros por família

`boards.mjs` identifica a família de um jogo e encaminha a renderização.
Primitivas compartilhadas de SVG/HTML e rótulos ficam em `board-primitives.mjs`.
`board-position.mjs`, `board-patterns.mjs`, `board-connections.mjs`,
`board-rotations.mjs` e `board-circular.mjs` isolam as geometrias;
`new-game-boards.mjs` continua responsável por Crownwake e Silk Mill.
Não se altera o motor ao desenhar; um mesmo estado produz os mesmos bytes HTML.

Os dados gerados e os módulos de referência continuam fora do escopo de
modificação manual. `build-offline.mjs` registra os novos arquivos utilizados,
mantendo a atualização explícita do cache e a chave de armazenamento original.

## Provas de equivalência

Com o commit da primeira revisão de formatação disponível localmente:

```sh
npm ci
node tools/check-modular-equivalence.mjs COMMIT_BASE
git worktree add --detach ../referencia COMMIT_BASE
node tools/compare-campaign-format.mjs ../referencia
node tools/compare-session-actions.mjs ../referencia
node tools/compare-print-format.mjs ../referencia
npm install --no-save --package-lock=false playwright@1.55.1
npx playwright install chromium
DAR_BASE_DIR=../referencia node tests/refactor-equivalence-browser.mjs
```

- A prova estrutural analisa as declarações antes/depois, reverte apenas nomes
  de parâmetros por referência léxica, recompõe a função de despacho a partir
  das funções específicas de cada família e confronta as árvores sintáticas.
  Confere os literais visuais e os arquivos de produção que não mudaram.
- A comparação de campanha valida os 1.800 níveis ativos, o estado inicial e
  7.200 representações nos quatro idiomas.
- A comparação de jogadas usa as duas versões isoladas; confronta a API
  pública, ações, seleção, respostas, histórico e assistência em 18 jogos
  ativos e sete históricos.
- A comparação de impressão confere 336 publicações em quatro idiomas e layouts de 1, 2 e 4 fases, incluindo revistas, cadernos, folhas e soluções calculadas.
- O teste de navegador verifica capturas integrais, DOM, jogadas,
  armazenamento e atualização real do cache PWA. Continua usando perfis e
  origens independentes para cada versão, e a versão anterior no upgrade.

O commit-base para a comparação estrutural é a revisão de formatação
imediatamente anterior, não um arquivo escolhido por aparência. Também é
possível executar as comparações de campanha, ações e navegador diretamente
contra a versão publicada anterior à formatação.

## Dimensões da revisão

| Arquivo principal | Após formatação | Após separação |
| --- | ---: | ---: |
| `main.mjs` | 1.840 linhas | 1.187 linhas |
| `session.mjs` | 980 | 25 |
| `boards.mjs` | 1.109 | 49 |
| `hub-extras.mjs` | 581 | 4 |
| `print-phase.mjs` | 559 | 18 |

As linhas não sumiram: agora estão em módulos com responsabilidade explícita.
O despachante de célula foi reduzido a uma sequência de encaminhamentos para
15 ações específicas; as regras originais continuam em seus motores.
A prova estrutural local confere 149 declarações, 15 ramos reconstruídos,
88 literais de interface e 132 arquivos de produção/dados/ativos intactos
em relação à revisão de formatação. A comparação de ações percorre 1.821
níveis (1.800 ativos e 21 históricos) e 22.068 ações, incluindo 108 assistidas.

A formatação mantém literais SVG/HTML e dados declarativos literalmente
intactos quando a quebra de linha poderia mudar o resultado. Isso explica
algumas linhas longas restantes: não representam funções compactadas nem
uma versão minificada. O código de execução foi separado por responsabilidade
e os parâmetros de funções de renderização/jogada usam nomes descritivos.

## Fluxos e ilustrações

As duas rotinas de renderização (hub e partida) agora são explícitas. O clique passa, em ordem, pelos controles comuns, páginas gerais, controles da partida e ações do tabuleiro. O renderizador de regras rápidas separa as primitivas da geometria comum e das camadas de regra específicas. Consulte a [quarta revisão](fluxos-e-desenhos.md) para a prova de equivalência.
