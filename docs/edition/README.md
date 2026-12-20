# Dot & Rule. · Edição dos manuais

[Projeto](../../README.md) · [Engenharia](../engenharia/README.md) · [Especificação](../referencia/Dot-and-Rule-Prompt.md)

Cada ficha abre as regras, o gesto, a estratégia, um exemplo separado da
campanha, as dez posições e uma amostra dos geradores em inglês, português
brasileiro, espanhol e francês. O PDF tem índice clicável e páginas A4,
com texto selecionável. As métricas são sinais do tabuleiro, não uma nota
de dificuldade humana.

Os quadros `practice.png` gerados por `--diagrams` são **diagramas
explicativos**, não capturas do site. São desenhados com as pistas
iniciais e o estado depois da reprodução do exemplo canônico, que o
motor verifica antes da exportação. Não mostram uma solução da campanha.
O modo `--capture` renderiza os mesmos estados com os componentes do
aplicativo, sem carregar a partida de um jogador.

As amostras de semente desta edição impressa preservam as três faixas
originais. O app também oferece [Muito difícil](../engenharia/dificuldade-muito-dificil.md)
na geração de novas partidas.

## Figuras ampliadas e critérios de leitura

Os 22 manuais ativos incorporam exemplos do renderizador web. Os seis volumes são edições históricas e podem incluir jogos retirados.
O ID de cada jogo vem da edição original e continua o mesmo; por isso a sequência tem lacunas.
Cada manual mostra as etapas do tutorial, com contorno tracejado indicando
o gesto e um estado final verificado pelo motor; compara os tabuleiros
ainda não resolvidos das fases 01, 05 e 10 e apresenta três amostras
aleatórias com semente 2026. A campanha permanece sem gabaritos.
As diferenças de tamanho e métricas devem ser lidas por jogo, nunca
como uma escala comum ou como avaliação de pessoas.

O manual da marca mostra a assinatura, o ícone e as oito cores de
interface nos temas claro e escuro. As cores vêm da folha de estilos;
o contraste de texto principal, secundário e acento usa o fundo real.
Os manuais separam dicas, controles, símbolos, erro comum e progressão
para leitura em quatro idiomas.

## Reproduzir

- Node.js 22 para ler as fontes do aplicativo.
- Python 3.11 ou posterior; instale `reportlab`, `Pillow` e `playwright`. Rode `python -m playwright install chromium` se não usar `DAR_CHROMIUM`.
- A exportação usa fontes DejaVu, localizadas por `DAR_FONTS` ou, em
  distribuições Debian e Ubuntu, em `/usr/share/fonts/truetype/dejavu`.
- As figuras ampliadas são capturadas automaticamente no primeiro build. Use `--refresh-plates` para refazer após mudar regras, CSS ou marca; `DAR_PLATES` aponta para um cache externo opcional.
- Com desenhos já disponíveis: `python3 tools/build-edition.py`.
- Para refazer todos os diagramas sem navegador: `python3 tools/build-edition.py --diagrams`. Use `--games` para passar uma lista de IDs, separada por vírgula.
- Exporte os seis volumes com `python3 tools/build-books.py`. Depois, com `PyMuPDF` instalado, execute `python3 tools/build-front.py` e `python3 tools/check-edition.py`.
- Para usar o renderizador web, instale `playwright`, baixe seu Chromium e
  use `python3 tools/build-edition.py --capture`. Em sistema com Chromium
  apto, informe o caminho com `DAR_CHROMIUM`.

A sequência, os textos e as métricas vêm de `tools/edition-data.mjs`.
As estratégias escritas à mão entram nas notas `*.mjs` desta edição; os textos dos volumes estão em `books.json`. O PDF incorpora subconjuntos de DejaVu pelo programa de exportação, sem distribuir os arquivos-fontes separadamente. Não edite
manualmente os READMEs ou PDFs gerados. Ao mudar motor, semente, regra ou
redação, atualize as fontes, reexporte e confira links, exemplos e páginas.

## Fichas publicáveis

| ID | Jogo | Manual |
|---:|---|---|
| 01 | [Mirror Line](01-mirror-line/README.md) | [PDF](01-mirror-line/manual.pdf) |
| 02 | [Blackout](02-blackout/README.md) | [PDF](02-blackout/manual.pdf) |
| 03 | [Ripple](03-ripple/README.md) | [PDF](03-ripple/manual.pdf) |
| 04 | [Rigid Line](04-rigid-line/README.md) | [PDF](04-rigid-line/manual.pdf) |
| 06 | [Inflow](06-inflow/README.md) | [PDF](06-inflow/manual.pdf) |
| 07 | [Underpass](07-underpass/README.md) | [PDF](07-underpass/manual.pdf) |
| 08 | [Cascade](08-cascade/README.md) | [PDF](08-cascade/manual.pdf) |
| 10 | [Misprint](10-misprint/README.md) | [PDF](10-misprint/manual.pdf) |
| 11 | [Skip Turn](11-skip-turn/README.md) | [PDF](11-skip-turn/manual.pdf) |
| 12 | [Pulse Ring](12-pulse-ring/README.md) | [PDF](12-pulse-ring/manual.pdf) |
| 13 | [Seams](13-seams/README.md) | [PDF](13-seams/manual.pdf) |
| 17 | [Margin](17-margin/README.md) | [PDF](17-margin/manual.pdf) |
| 20 | [Dial](20-dial/README.md) | [PDF](20-dial/manual.pdf) |
| 21 | [Wave](21-wave/README.md) | [PDF](21-wave/manual.pdf) |
| 22 | [Perforate](22-perforate/README.md) | [PDF](22-perforate/manual.pdf) |
| 23 | [Stride](23-stride/README.md) | [PDF](23-stride/manual.pdf) |
| 24 | [Halfway](24-halfway/README.md) | [PDF](24-halfway/manual.pdf) |
| 25 | [Slantwise](25-slantwise/README.md) | [PDF](25-slantwise/manual.pdf) |
| 26 | [Odd Tracks](26-odd-tracks/README.md) | [PDF](26-odd-tracks/manual.pdf) |
| 27 | [Sight Line](27-sight-line/README.md) | [PDF](27-sight-line/manual.pdf) |
| 28 | [Tandem](28-tandem/README.md) | [PDF](28-tandem/manual.pdf) |
| 29 | [Split Vote](29-split-vote/README.md) | [PDF](29-split-vote/manual.pdf) |

| 30 | [Backbeat](30-backbeat/README.md) | [PDF](30-backbeat/manual.pdf) |

## Arquivo histórico

- [Quarter Turn, retirado do site](14-quarter-turn/README.md) · [PDF](14-quarter-turn/manual.pdf)

## Volumes gerais

- [Conceito e curadoria](books/concept.pdf)
- [Manual de marca](books/brand.pdf)
- [Interface e acessibilidade](books/interface.pdf)
- [Companheiro de todos os jogos](books/games.pdf)
- [Caderno de level design](books/levels.pdf)
- [Geração e dicas](books/generation.pdf)
