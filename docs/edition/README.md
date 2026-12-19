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

## Reproduzir

- Node.js 22 para ler as fontes do aplicativo.
- Python 3.11 ou posterior; instale `reportlab` e `Pillow`.
- A exportação usa fontes DejaVu, localizadas por `DAR_FONTS` ou, em
  distribuições Debian e Ubuntu, em `/usr/share/fonts/truetype/dejavu`.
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
| 05 | [Beacon Run](05-beacon-run/README.md) | [PDF](05-beacon-run/manual.pdf) |
| 06 | [Inflow](06-inflow/README.md) | [PDF](06-inflow/manual.pdf) |
| 07 | [Underpass](07-underpass/README.md) | [PDF](07-underpass/manual.pdf) |
| 08 | [Cascade](08-cascade/README.md) | [PDF](08-cascade/manual.pdf) |
| 09 | [Offset](09-offset/README.md) | [PDF](09-offset/manual.pdf) |
| 10 | [Misprint](10-misprint/README.md) | [PDF](10-misprint/manual.pdf) |
| 11 | [Skip Turn](11-skip-turn/README.md) | [PDF](11-skip-turn/manual.pdf) |
| 12 | [Pulse Ring](12-pulse-ring/README.md) | [PDF](12-pulse-ring/manual.pdf) |
| 13 | [Seams](13-seams/README.md) | [PDF](13-seams/manual.pdf) |
| 14 | [Quarter Turn](14-quarter-turn/README.md) | [PDF](14-quarter-turn/manual.pdf) |
| 15 | [Overprint](15-overprint/README.md) | [PDF](15-overprint/manual.pdf) |
| 16 | [Fold](16-fold/README.md) | [PDF](16-fold/manual.pdf) |
| 17 | [Margin](17-margin/README.md) | [PDF](17-margin/manual.pdf) |
| 18 | [Reverse](18-reverse/README.md) | [PDF](18-reverse/manual.pdf) |
| 19 | [Core](19-core/README.md) | [PDF](19-core/manual.pdf) |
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

## Volumes gerais

- [Conceito e curadoria](books/concept.pdf)
- [Manual de marca](books/brand.pdf)
- [Interface e acessibilidade](books/interface.pdf)
- [Companheiro de todos os jogos](books/games.pdf)
- [Caderno de level design](books/levels.pdf)
- [Geração e dicas](books/generation.pdf)
