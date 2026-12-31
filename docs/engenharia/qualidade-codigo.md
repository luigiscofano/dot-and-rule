# Qualidade do código e equivalência

[Início](../../README.md) · [Aplicação](../../src/app/README.md) · [Motores](../../src/logic/README.md) · [Testes](../../tests/README.md)

O objetivo desta revisão é tornar o código-fonte legível, sem alterar o produto.
O navegador segue carregando módulos ES diretamente; não há empacotador
nem biblioteca nova em produção.

## Manutenção

- JavaScript: dois espaços, nomes claros, funções com responsabilidade definida e
  código com quebras de linha em pontos lógicos. Comentários em português brasileiro
  explicam resultados não óbvios, decisões e compatibilidade; não repetem cada instrução.
- CSS: uma declaração por linha sempre que possível; a ordem da cascata faz parte
  do resultado e não deve ser reorganizada automaticamente.
- Python: padrão Black, limite preferencial de 100 colunas.
- O limite de linha é uma preferência, não uma licença para alterar textos ou
  desenhos: literais de HTML, SVG, traduções e expressões regulares são dados do
  renderizador. A formatação de linguagens embutidas em templates JS está desabilitada
  para proteger o conteúdo exato, inclusive espaços.
- A forma da chave do progresso, as rotas, os nomes dos jogos, seeds, regras e
  pistas não mudam por formatação.

```sh
npm ci
npm run format
npm run format:check
python -m pip install -r requirements-dev.txt
python -m black --line-length 100 tools/*.py
python -m black --line-length 100 --check tools/*.py
node tools/build-offline.mjs
node tools/build-offline.mjs --check
node --test tests/*.test.mjs
```

O manifesto offline é regenerado porque seu hash inclui os bytes dos arquivos.
A troca de versão continua explícita e não modifica o formato do armazenamento.

## Dados vindos de geradores

A lista `.prettierignore` identifica explicitamente campanhas certificadas,
acervos diários, reserva aleatória e tutoriais gerados. Não se reformata
manualmente um arquivo gerado: atualize o gerador correspondente e valide o
artefato com seu comando `--check`. O material histórico em `docs/`,
os ativos em `assets/` e as bases em `data/` ficam fora da formatação.

A exportação do calendário deve continuar produzindo os mesmos bytes do lote
inicial publicado:

```sh
node tools/daily-ledger.mjs export data/daily-bootstrap.json /tmp/diario.mjs
cmp src/app/daily-stock.mjs /tmp/diario.mjs
```

## Prova de equivalência da revisão

A partir de um checkout com o commit-base disponível:

```sh
node tools/check-format-equivalence.mjs COMMIT_BASE --runtime
git worktree add --detach ../referencia COMMIT_BASE
node tools/compare-campaign-format.mjs ../referencia
npm install --no-save --package-lock=false playwright@1.55.1
npx playwright install chromium
DAR_BASE_DIR=../referencia node tests/refactor-equivalence-browser.mjs
```

O primeiro comando interpreta os arquivos com Acorn e CSS Tree. Compara
operações, ordem de avaliação, valores dos literais (inclusive texto cru de
templates), seletores e declarações CSS, respeitando sua ordem. Aceita diferenças
sintaticamente equivalentes, como .5 e 0.5 no CSS e aspas opcionais em
seletores de atributos simples. Os módulos gerados precisam ser idênticos
byte a byte. O comando sem `--runtime` também compara o código de ferramentas e
testes existente no commit-base, devendo reportar qualquer evolução deliberada.

A comparação de campanha percorre todos os 1.800 níveis ativos e seus 7.200
tabuleiros nos quatro idiomas, conferindo pistas, estado inicial e HTML exato.

O teste de navegador cria origens e perfis independentes para impedir que o cache de
uma versão contamine a outra. Com a mesma data e estado de teste, compara DOM,
hash de captura integral e uma jogada de cada jogo em celular (390 px) e
computador (1440 px), temas claro e escuro, além do catálogo, progresso, papel,
configurações, diário e rota alternativa. O fluxo instalado começa usando o
service worker anterior e valida a atualização real, o cache novo e o
progresso/idioma offline. Os tokens aleatórios exclusivos de tentativa não são
comparados; os demais campos de sessão são.

O workflow de Checks verifica continuamente a formatação JS/CSS e Python,
as suítes de jogo, os dados e os navegadores. A modalidade de equivalência
comparativa roda nas revisões de formatação da branch `qualidade/codigo-legivel`.
Ela complementa, não substitui, os testes de interação e a verificação em
aparelhos físicos.

## Refatoração de responsabilidades

A comparação de AST da formatação permanece disponível para a primeira revisão.
Quando as funções realmente mudam de módulo, use a [prova estrutural própria](arquitetura-app.md):
ela confere declarações relocadas, referências léxicas e o despachante
reconstituído, verifica os literais de apresentação e executa ambas as versões
em campanhas, jogadas e navegador. Não desative a prova da primeira revisão
para aceitar mudanças de arquitetura.

## Terceira revisão: motores e inventário

A [auditoria técnica](auditoria-codigo.md) descreve a separação da geração das regras, os vínculos léxicos comparados e as funções ainda densas por razões documentadas. O workflow `engine-parity` mantém as verificações de produto e acrescenta a comparação dos geradores.

## Quarta revisão: apresentação e controle

A [prova de fluxos e desenhos](fluxos-e-desenhos.md) recompõe integralmente o main e testa as ilustrações das regras rápidas. O workflow `flow-parity` utiliza estas verificações sem remover as modalidades anteriores.
