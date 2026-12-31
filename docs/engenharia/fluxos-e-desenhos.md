# Quarta revisão — Fluxos de interface e desenhos didáticos

[Arquitetura](arquitetura-app.md) · [Auditoria](auditoria-codigo.md) · [Inventário](inventario-codigo.csv)

A quarta etapa trata duas concentrações de responsabilidades identificadas
no inventário da revisão anterior. O objetivo é facilitar a leitura da
implementação, não mudar a forma de jogar, o catálogo ou a aparência.

## Fluxos de apresentação e interação

`render()` continua atualizando viewport, idioma, tema e cabeçalho, e encaminha
para `renderHubScreen()` ou `renderActiveGame()`. A primeira rotina prepara
o menu ou as páginas gerais; a segunda mantém relógio, crédito de vitória,
persistência e apresentação da partida na ordem original.

O listener de clique deixa de misturar centenas de linhas:

1. Identifica o botão e normaliza o destino do cartão diário.
2. `handleCommonClick`: impressão, dica, exportação, preferências e tema.
3. `handleHubClick`: menu, progresso, cadernos, calendário e campanhas.
4. `handleGameControlsClick`: opções, reinício, diário, geração e resultado.
5. `handleBoardClick`: tutorial, jogadas, desfazer, renderização e foco.

Os três primeiros manipuladores retornam um booleano exclusivamente para
informar que já trataram o evento. O mesmo primeiro retorno da rotina anterior
interrompe o fluxo. Não se movem os callbacks dos diálogos ou eventos
assíncronos. A última etapa continua aplicando a jogada exatamente como antes.

## Desenhos de regras rápidas

`quickRulePlate` permanece a única entrada pública, agora com aproximadamente
40 linhas. A geometria separa responsabilidades:

- `quick-rule-drawing.mjs`: paleta e primitivas SVG, com lista de fragmentos
  própria por ilustração.
- `quick-rule-board.mjs`: coordenadas da grade, casas fixas e camadas.
- `quick-rule-special-boards.mjs`: geometrias específicas de coberturas,
  conexões circulares, Inflow e Cascade.
- `quick-rule-grid-content.mjs`: nove camadas específicas de regra dentro da
  grade comum (Halfway, pistas de pontos, Tandem etc.).
- `quick-rule-new-games.mjs`: Crownwake e Silk Mill usam a geometria da
  impressão com os mesmos realces.

Cada camada recebe um contexto explícito, sem acessar a sessão ativa nem
o armazenamento. Nomes como `cellCenter`, `columns`, `gridX`,
`highlightColor`, `drawRectangle` e `drawCircle` tornam os cálculos
legíveis. Valores, ordem dos fragmentos, SVG literal, cores e textos foram
preservados. As operações de desenho não podem alterar os dados do exemplo.

## Validação

```sh
node tools/check-flow-equivalence.mjs COMMIT_BASE
git worktree add --detach ../referencia COMMIT_BASE
node tools/compare-rule-plates.mjs ../referencia
node tools/compare-campaign-format.mjs ../referencia
node tools/compare-session-actions.mjs ../referencia
node tools/compare-print-format.mjs ../referencia
DAR_BASE_DIR=../referencia node tests/refactor-equivalence-browser.mjs
```

A primeira prova recompõe a árvore sintática **inteira** do main anterior,
reinserindo os corpos dos novos manipuladores, restaurando os retornos
sem valor e verificando os argumentos dos pontos de chamada. Não ignora
a ordem dos efeitos, operadores, literais ou a posição dos listeners.
Além disso, verifica 180 arquivos de produção, dados e ativos byte a byte.
A segunda prova compara 424 desenhos SVG (18 jogos, quatro idiomas,
variantes de acerto/erro e Silk Mill) e o estado original de cada exemplo.
Os demais comparativos preservam níveis, tabuleiros, estado e impressão;
o roteiro do navegador valida a interface por inteiro.

| Trecho | Antes | Após |
| --- | ---: | ---: |
| `quickRulePlate` | 532 linhas | aproximadamente 40 |
| Listener de clique | 294 linhas | aproximadamente 17 |

O CSS mantém a ordem da cascata e todos os valores; sua longa extensão
representa regras de apresentação, não código minificado. O desenho
editorial das edições e os cenários extensos de teste continuam intocados
onde a refatoração adicional poderia mudar a coordenação de efeitos.
O inventário registra o tamanho real e a localização de cada função, sem
tratar automaticamente extensão como defeito. A manutenção exige a mesma
prova antes de futuras alterações e validação em aparelhos físicos antes
de afirmar equivalência em todos os ambientes.

## Sincronização do teste de teclado

No Chromium 140, a CI detectou uma corrida entre o clique em Fechar e a
restauração assíncrona do foco do tutorial. A mesma sequência reproduziu
a reabertura na versão publicada anterior às revisões e na terceira revisão.
O teste longo passa a esperar a remoção real do diálogo e a confirmar a
restauração do foco antes de acionar o tema pelo teclado. Os demais passos
e verificações são preservados; nenhum arquivo da aplicação foi alterado.
