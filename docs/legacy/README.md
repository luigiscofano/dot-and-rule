# Dot & Rule. · Jogos legados

[Projeto](../../README.md) · [Edição atual](../edition/README.md) · [PDF ilustrado dos quatorze jogos](dot-and-rule-jogos-legados.pdf)

Os quatorze jogos abaixo fizeram parte de edições jogáveis anteriores. Não estão no menu atual nem podem ser abertos por um link direto do site. As fichas mantêm as regras, os controles históricos, os exemplos e a evolução das fases.

O PDF de 259 páginas reúne as fichas históricas em inglês, português brasileiro, espanhol e francês. O índice abre cada jogo e cada idioma. As figuras de prática não são gabaritos da campanha.

## Índice

| ID histórico | Jogo |
|---:|---|
| 02 | [Blackout](02-blackout/README.md) · [PDF](02-blackout/manual.pdf) |
| 04 | [Rigid Line](04-rigid-line/README.md) · [PDF](04-rigid-line/manual.pdf) |
| 05 | [Beacon Run](05-beacon-run/README.md) |
| 09 | [Offset](09-offset/README.md) |
| 10 | [Misprint](10-misprint/README.md) · [PDF](10-misprint/manual.pdf) |
| 11 | [Skip Turn](11-skip-turn/README.md) |
| 12 | [Pulse Ring](12-pulse-ring/README.md) |
| 14 | [Quarter Turn](14-quarter-turn/README.md) |
| 15 | [Overprint](15-overprint/README.md) |
| 16 | [Fold](16-fold/README.md) |
| 17 | [Margin](17-margin/README.md) · [PDF](17-margin/manual.pdf) |
| 18 | [Reverse](18-reverse/README.md) |
| 19 | [Core](19-core/README.md) |
| 23 | [Stride](23-stride/README.md) · [PDF](23-stride/manual.pdf) |

<details>
<summary>O que ficou preservado</summary>

As [fases e a prévia original](../referencia/LEIA-ME.md) permanecem como referência histórica. As 50 fases de Blackout, Misprint e Stride estão em [campaign-expansion.mjs](../../src/app/campaign-expansion.mjs), com os respectivos dez tabuleiros originais em [campaign.mjs](../../src/app/campaign.mjs). As dez fases de Rigid Line, Margin, Skip Turn, Pulse Ring e Quarter Turn também estão em [campaign.mjs](../../src/app/campaign.mjs); o acervo não reintegra esses motores ao catálogo. As [capturas de arquivo](../galeria/README.md#capturas-de-jogos-legados) registram Blackout, Misprint, Stride, Rigid Line, Margin, Skip Turn e Pulse Ring no site antes da retirada.

</details>

### Reproduzir o volume

Use Python com PyMuPDF. Baixe os manuais de Beacon Run, Offset, Overprint, Fold, Reverse e Core da [edição ilustrada anterior](https://github.com/luigiscofano/dot-and-rule/tree/463ef7170fc180fd2dcdb27a6faa191c04ed8762/docs/edition). As fichas de Skip Turn, Pulse Ring e Quarter Turn vêm da [última edição antes deste arquivamento](https://github.com/luigiscofano/dot-and-rule/tree/6769c53d1a643687372aace2be03c54768ac8b1f/docs/edition). Os manuais de Blackout, Misprint, Stride, Rigid Line e Margin já estão nas respectivas pastas deste acervo. Em uma pasta local, renomeie cada `manual.pdf` para o nome da respectiva pasta (por exemplo, `11-skip-turn.pdf`) e rode:

```sh
python3 tools/build-legacy.py caminho/dos/manuais
```
