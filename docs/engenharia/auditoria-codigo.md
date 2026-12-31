# Auditoria de legibilidade e equivalência — terceira revisão

[Projeto](../../README.md) · [Arquitetura](arquitetura-app.md) · [Qualidade](qualidade-codigo.md) · [Inventário por arquivo](inventario-codigo.csv)

A revisão separa regras, busca e geração em seis famílias de motores. O restante
do produto permanece byte a byte intacto em relação à segunda revisão. A
refatoração é interna: não inventa jogos, não altera dificuldade, não recalibra
fases e não muda os desenhos, os gestos nem a persistência.

## Escopo e método de auditoria

O inventário enumera todos os arquivos de código rastreados pelo Git,
incluindo JavaScript, CSS, HTML, Python, scripts e workflows. Cada arquivo
mantido é analisado segundo sua linguagem. Para consultar os nomes, posição,
extensão e decisões sintáticas **de cada função**, e distinguir arquivos
gerados e referências preservadas:

```sh
npm ci
node tools/audit-maintained-code.mjs > auditoria-funcoes.csv
node tools/audit-maintained-code.mjs --json > auditoria-funcoes.json
```

O CSV incluído neste diretório é o retrato por arquivo; o comando acima gera
a lista completa por função. A análise léxica não executa código Python ou JS
durante o inventário. Extensão e decisões são indicadores, não notas de
qualidade. Em JavaScript a contagem de decisões pertence à função mais interna;
em Python inclui as funções aninhadas, conforme a árvore AST.

A análise estratifica os arquivos em código mantido, dados gerados e referências
históricas. Os 19 arquivos de código histórico em `docs/` não são o código
carregado pelo aplicativo, embora os dois testes de referência continuem
executados na CI. O material histórico foi preservado. Os 15 artefatos gerados
são listados pelo nome em `.prettierignore` (14 módulos de dados e
`offline-assets.js`). O manifesto offline é produzido por seu gerador;
os demais artefatos devem mudar exclusivamente por seus geradores certificados.
Arquivos de mídia, bases, traduções e literais de desenho são conteúdo:
não são minificação de lógica e não devem receber mudanças que alterem
sua representação. As ferramentas de geração e testes mantidos fazem parte
do inventário e dos checks de formatação.

## Melhorias implementadas

| Fachada estável | Responsabilidades internas |
| --- | --- |
| `silkmill.mjs` | modelo de caminhos e união reversível, solução/dedução, geração e certificação |
| `crownwake.mjs` | modelo circular e máscaras, geração e identidade canônica |
| `deductions.mjs` | modelo de restrições, dedução e certificação; geração em módulo separado |
| `covers.mjs` | geometria, resolução e interação; geração de coberturas |
| `trails.mjs` | validação e busca das trilhas; geração de caminhos |
| `pattern-grids.mjs` | domínios, padrões e pistas; geração de tabuleiros |

Cada fachada exporta exatamente os mesmos símbolos, inclusive as funções
usadas pelos geradores históricos. Os módulos internos importam apenas
dependências efetivamente usadas. Foram renomeados 457 vínculos locais
(parâmetros e variáveis) nos seis motores, com resolução léxica:
`level`, `width`, `height`, `inputSymbols`, `clue`, etc.
Chaves de objetos e valores persistidos continuam iguais. Os comentários
explicam as decisões matemáticas e os limites de busca já existentes.

## Provas executáveis

```sh
node tools/check-engine-equivalence.mjs COMMIT_BASE
git worktree add --detach ../referencia COMMIT_BASE
node tools/compare-engine-generation.mjs ../referencia
node tools/compare-campaign-format.mjs ../referencia
node tools/compare-session-actions.mjs ../referencia
node tools/compare-print-format.mjs ../referencia
DAR_BASE_DIR=../referencia node tests/refactor-equivalence-browser.mjs
node tools/build-offline.mjs --check
npm run format:check
node --test tests/*.test.mjs
```

A prova de motores confronta 130 declarações relocadas em 15 novos módulos,
normalizando apenas os vínculos léxicos locais (incluindo referências e
abreviações de objetos). Confere os nomes públicos, a ordem e conteúdo dos
corpos, literais e operadores, e preserva 160 arquivos de código, dados e
ativos por comparação byte a byte. O teste de geração confronta APIs, assinaturas
e os 49 casos reproduzíveis de todos os seis motores. Além disso, as comparações
de produto cobrem 1.800 níveis/7.200 desenhos, 22.068 jogadas e 336 saídas impressas.

A CI conserva as verificações das rodadas anteriores.
A modalidade `engine-parity` adiciona a prova estrutural específica e executa
o mesmo teste do produto real: capturas integrais, DOM, ação, armazenamento,
idioma, rotas e atualização offline.

## Densidade restante e limites

A auditoria é estrutural e rastreável; não constitui uma certificação
matemática de que toda decisão de estilo é perfeita. Funções mais longas,
identificadas no inventário, foram mantidas quando a divisão exigiria criar
nova coordenação de efeitos ou alterar o momento de avaliação:

- `quick-rule-plates.mjs`: desenhos didáticos com geometria compartilhada,
  valores e SVG exatos. O desenho de cada exemplo deve ser comparado antes
  de qualquer rearranjo adicional.
- `main.mjs`: a delegação de eventos lida com diálogos, navegação, foco,
  teclado, relógio e tabuleiro; seu ordenamento faz parte da experiência.
- `paper-controller.mjs`, `perforate-drag.mjs`, `progress-order.mjs`:
  as funções-fábrica agrupam estado de uma mesma interação e callbacks.
- `tests/browser.mjs`: cenários extensos sequenciam ações de navegação;
  dividir sem cuidado pode reduzir a cobertura do comportamento.
- Ferramentas editoriais Python: geometria e paginação de materiais impressos;
  o conteúdo publicado não foi redesenhado.

A divisão já feita remove responsabilidades misturadas sem reformular os
algoritmos. Não se deve afirmar equivalência em combinações que não foram
executadas: aparelhos físicos, Safari instalado, impressão física e todos
os ambientes do usuário ainda exigem validação. Os resultados automatizados
e os limites ficam visíveis na CI e não substituem testes em dispositivos reais.

## Atualização na quarta revisão

Os dois principais trechos densos destacados acima (delegação de clique e geometria didática) foram separados posteriormente. A lista histórica de pendências da terceira revisão registra o estado em que a decisão foi tomada. Veja a [quarta revisão](fluxos-e-desenhos.md); o inventário CSV foi atualizado para refletir os novos módulos.
