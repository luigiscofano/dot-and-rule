> Registro histórico das etapas de implementação; para o estado atual, consulte o README da raiz.

# Dot & Rule.

An editorial collection of visual logic puzzles by Luigi Scofano de Araujo.

This repository starts with the approved reference: **29 games and 145 reference levels**. The final application is in development and is not deployed.

## Run the current integration

From a checkout, run `python3 -m http.server 8765 --bind 127.0.0.1` and open
`http://127.0.0.1:8765/`. On Windows, use `py -m http.server 8765 --bind 127.0.0.1`.
The first visit starts in Tandem, level 1.

The application branch currently connects **Mirror Line, Blackout, Ripple, Rigid Line, Beacon Run, Inflow, Underpass, Cascade, Offset, Misprint, Skip Turn, Pulse Ring, Seams, Quarter Turn, Overprint, Fold, Margin, Reverse, Core, Dial, Wave, Perforate, Stride, Halfway, Slantwise, Odd Tracks, Sight Line, Tandem and Split Vote** to the shared layout, local save, ten candidate levels per game, seeded random mode, manual theme and four UI languages. All 29 game engines are playable on this branch, with a separate worked tutorial for each; campaign calibration, final installation checks, accessibility audit, screenshots and PDF manuals remain open.

## Run the reference

Open [the reference HTML](../../../docs/referencia/referencia/index.html) from a local checkout in a browser. It starts in Tandem, level 1.

```sh
node docs/referencia/testes/campanha.cjs
node docs/referencia/testes/inflow.cjs
```

<details>
<summary>Specification, original data and verification</summary>

- [Product specification](../../../docs/referencia/Dot-and-Rule-Prompt.md)
- [Reference guide](../../../docs/referencia/LEIA-ME.md)
- [Reference catalog](../../../docs/referencia/dados/catalogo.json)
- [Reference levels](../../../docs/referencia/dados/fases.json)
- [Delivery matrix](../../../docs/referencia/dados/matriz.csv)
- [Reference verification](../../../docs/README.md)

</details>

<details>
<summary>Engineering progress</summary>

The first independent engines cover Inflow, Tandem and Split Vote; Mirror Line and Blackout compute their results directly from the printed inputs. Ripple, Cascade, Offset, Skip Turn, Fold, Margin, Slantwise and Sight Line use constraint propagation, with a uniqueness check for every new campaign candidate and generated board. Offset, Fold and Margin solve placements that satisfy the gaps and row/column limits. Core and Wave filter possible rows and columns against their clues; Odd Tracks checks the parity of flips at each circle. Rigid Line fits a column path to height gaps and row quotas; Stride and Halfway check visit order and exact midpoints, respectively. Beacon Run, Skip Turn and Reverse validate paths with different turn, distance and counting rules. Misprint compares aligned prints for a minority mark, Quarter Turn checks all four angles against the global clues, and Overprint deduces which marks could have produced the visible union. Underpass counts stroke ends, Seams counts complete pairs in 2×2 blocks, and Perforate checks rectangle coverage. Pulse Ring enumerates four active positions on a twelve-position dial, while Dial checks target sums and noncrossing pairs. All twenty-nine candidate campaigns and seeded generators are tested in Node. The interface is connected on this branch; difficulty and device qualification are tracked separately.

- [Evidence and reproduction](../../../docs/engenharia/README.md)
- [29-game delivery matrix](../../../docs/engenharia/matriz.csv)
- [Rule modules](../../../src/logic/README.md)
- [Tests](../../../tests/README.md)

</details>

<details>
<summary>Install the app and play offline</summary>

Open the game over HTTPS (or on localhost for development). Choose **Install app**
in supported browsers, or in iOS Safari use **Share → Add to Home Screen**.
Once the first visit finishes loading and the offline cache is ready, the
campaign and seeded games are available without a network connection. Progress
is local to that browser or installed app; there is no account or cloud sync.
When an update is ready, applying it reloads the app without deleting local saves.
See the [installation notes](../../../docs/engenharia/pwa.md) for checks and limitations.

</details>

## How to play

<details>
<summary>Optional, animated examples for all 29 games</summary>

Choose **How to play** above any board. Walk through a different board with
Previous/Next, Play/Pause and Replay. Learners who prefer reduced motion get
static steps by default. An example never writes to the active game or
reveals a campaign solution. See the [tutorial engineering notes](../../../docs/engenharia/tutoriais.md).

</details>

The [difficulty report](../../../docs/engenharia/dificuldade.md) tracks the 290
candidate boards and 87 generated combinations. It separates verified
solvability and generation from the ongoing difficulty review.

Combined progression has been checked for **fourteen campaigns**: Mirror Line, Blackout,
Misprint, Beacon Run, Skip Turn, Reverse, Rigid Line, Offset, Fold, Margin, Seams,
Perforate, Stride and Halfway.
The approved reference boards in those campaigns stayed in place. The other
campaigns and the random difficulty bands are still under review.

The [reasoning hints](../../../docs/engenharia/dicas.md) for Beacon Run, Skip Turn,
Reverse, Stride and Halfway now use current moves to check for blocked
continuations, without marking or entering an answer.

Six more games use the [current clues and marks](../../../docs/engenharia/dicas-deducao.md)
to suggest a deduction: Ripple, Cascade, Slantwise, Sight Line, Tandem and Split Vote.
