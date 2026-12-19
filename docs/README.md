# Documentation

[Play on mobile](https://dot-and-rule.luigiscofano.chatgpt.site) · [Play on desktop](https://dot-and-rule.luigiscofano.chatgpt.site) · [Installation and offline play](engenharia/pwa.md)

[Project home](../README.md) · [Original reference](referencia/LEIA-ME.md)

## Regression baseline

The reference is archived as supplied and is separate from the product. Its compatibility tests ran with Node: 145 levels passed in each of English, Brazilian Portuguese and Spanish (435 level runs, 4,443 inputs). The Inflow regression also passed, including four-channel cycling, exact distances, and rejection of cycles. The campaign test uses the reference's answer-reveal control to drive inputs; this does not establish solver independence, unique solutions, or browser accessibility.

The [acceptance matrix](referencia/dados/matriz.csv) is the supplied starting point, not a record of completed work. The final product must not carry over the reference's answer-reveal behavior.

## Development

The independent application contains 29 games, 290 stable campaign levels and 87 calibrated game/difficulty combinations. The current matrix links the evidence; the engineering notes preserve earlier milestones as historical records.
[Board validation, generator report and regression coverage](engenharia/README.md) · [Current 29-game acceptance matrix](engenharia/matriz.csv).

## Edição completa

- [29 fichas, manuais e seis volumes editoriais](edition/README.md)
- [Galeria de capturas reais](galeria/README.md)
- [README histórico de implementação](engenharia/historico/README-etapas.md)
