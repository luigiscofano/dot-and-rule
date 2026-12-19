# Puzzle logic

[Project home](../../README.md)

The initial independent rule modules cover Inflow, Tandem and Split Vote. They receive visible puzzle data and explicit moves. The bundled reference's answer fields are not read by these modules.

- Inflow checks legal channels, cycles and exact distances; it accepts any valid routing.
- Tandem enumerates adjacent pairs per region and checks support across region boundaries.
- Split Vote propagates the minimum and maximum triangle count for each 2×2 block.
- Hint functions return rule identifiers, not coordinates, values, or actions; they are not connected to a player interface yet.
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
