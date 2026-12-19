**[Play on mobile](https://luigiscofano.github.io/dot-and-rule/)** · **[Play on desktop](https://luigiscofano.github.io/dot-and-rule/)**

Play in your browser. No sign-in required. On iPhone, open in Safari; to install, tap Share → Add to Home Screen.

<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>

[English](README.md) · [Português brasileiro](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md)

# Dot & Rule.

Editorial collection of visual logic, deduction and pattern recognition. **Luigi Scofano de Araujo.**

[![Tandem · Real screenshots](docs/galeria/jogos/28-desktop-light.webp)](docs/galeria/jogos/28-desktop-light.webp)

The approved reference contains 145 boards. The current application connects 29 rule engines to ten campaign boards per game and four seeded settings (Easy, Medium, Hard and Very hard; [how difficulty is verified](docs/engenharia/dificuldade-muito-dificil.md)). A campaign board can be playable and still be a difficulty candidate.

New Very hard puzzles are benchmarked against level 10 of each game for both board size and the complexity of its own clues or routes.

The playable edition is published on GitHub Pages.

[Play locally](#play) · [Game collection](#games) · [Books](#books) · [Guides and verification](#verification)

<a id="play"></a>
## Play locally

Run the command below from a checkout and open the local address. On Windows, use `py` instead of `python3`. Start immediately; no account, setup or personal data is required.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/)

<details>
<summary>Layout, languages, installation and themes</summary>

Save data stays in the browser. From localhost or HTTPS, use the browser installation command where available; in iOS Safari use Share → Add to Home Screen. The first complete visit is required before offline use.

English is the default; Brazilian Portuguese, Spanish and French are available. The wordmark and game names do not change. Light and dark themes use separate palettes. Navigation and labels do not depend on language or colour.

The app opens to the menu, not to a board. Choose a style or browse all games, then select a title. The Menu button returns to the catalogue without losing your progress. The opening respects reduced motion. The finished logo holds briefly before the menu appears.

Free play is the default. Turn on Assisted mode inside any game to reject a move when it proves impossible to finish the puzzle; no solution is shown. If a difficult search cannot decide, the game says it could not verify the move. Hint, Undo and Redo remain separate controls.

[Offline](docs/engenharia/pwa.md)

The Back to menu button switches games. Random levels sit beside the campaign picker. Finish a board to reveal a brief victory animation and navigate between levels of the same game.

Campaign levels have a solid outline after an unassisted-mode win and a dotted outline if assisted mode was used; older wins without a recorded mode show a checkmark only. The completion status is on the level button, without a separate in-game legend.

</details>

<a id="games"></a>
## Game collection

<details>
<summary>01 · Mirror Line</summary>

**Position. Perpendicular symmetry**

**Rules and goal:** Mark the reflection of every printed dot across the red axis.

**Symbols and clues:** Red axis: mirror; dark dots: printed source; new dots: reflection.

**Controls:** Tap repeatedly: mark → × (note) → empty. Tap a cell to mark it. The printed dot and its partner must be equally far from the axis. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Trace a perpendicular to the axis. Count the same distance on the other side; do not rotate the pattern.

**Common mistake:** Do not turn the whole figure; only the distance perpendicular to the axis changes side.

**Advanced approach:** On a diagonal, a reflected dot may change both its row and column. Compare perpendicular distances, and check dots nearest the axis before transferring the outer ones.

**Progression:** Moving from a straight axis to a diagonal removes the shortcut of comparing one column at a time.

[![Independent practice diagram: Mirror Line](docs/edition/01-mirror-line/practice.png)](docs/edition/01-mirror-line/practice.png)

<a href="docs/galeria/jogos/01-desktop-light.webp"><img src="docs/galeria/jogos/01-desktop-light.webp" width="225" alt="Mirror Line · Real screenshots"></a>
<a href="docs/galeria/jogos/01-mobile-dark.webp"><img src="docs/galeria/jogos/01-mobile-dark.webp" width="225" alt="Mirror Line · Real screenshots"></a>

**Ten campaign positions**

| # | Size | source dots | |
|---|---|---:|---|
| 01 | 4 × 4 | 3 | Reference |
| 02 | 4 × 4 | 4 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 5 × 5 | 7 | Reference |
| 06 | 6 × 6 | 9 | Seeded board |
| 07 | 6 × 6 | 11 | Reference |
| 08 | 7 × 7 | 11 | Seeded board |
| 09 | 7 × 7 | 15 | Reference |
| 10 | 8 × 8 | 16 | Seeded board |

**Sample seed 2026**

| # | Size | source dots | |
|---|---|---:|---|
| Easy | 4 × 4 | 4 |  |
| Medium | 6 × 6 | 9 |  |
| Hard | 8 × 8 | 16 |  |

[Manual PDF](docs/edition/01-mirror-line/manual.pdf) · [README](docs/edition/01-mirror-line/README.md) · [Code](src/logic/prints.mjs)

</details>

<details>
<summary>02 · Blackout</summary>

**Position. Compare and cancel**

**Rules and goal:** Mark the cells that have a dot in exactly one of the two prints. Matching dots cancel out.

**Symbols and clues:** Top sheets: inputs; lower sheet: positions where the prints differ.

**Controls:** Tap repeatedly: mark → × (note) → empty. Compare the two prints one row at a time, then tap the cells that differ on the lower grid. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Compare the same position on both sheets. Ink in both cancels; only a difference leaves a mark.

**Common mistake:** A dot on both sheets must leave the corresponding square empty.

**Advanced approach:** If the two prints look nearly identical, inspect one horizontal band at a time. Count all marked positions in that band only after cancelling matches in pairs.

**Progression:** Larger prints and more coincident marks make it harder to track differences at a glance.

[![Independent practice diagram: Blackout](docs/edition/02-blackout/practice.png)](docs/edition/02-blackout/practice.png)

<a href="docs/galeria/jogos/02-desktop-light.webp"><img src="docs/galeria/jogos/02-desktop-light.webp" width="225" alt="Blackout · Real screenshots"></a>
<a href="docs/galeria/jogos/02-mobile-dark.webp"><img src="docs/galeria/jogos/02-mobile-dark.webp" width="225" alt="Blackout · Real screenshots"></a>

**Ten campaign positions**

| # | Size | coincident marks | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 2 | Seeded board |
| 03 | 4 × 4 | 4 | Reference |
| 04 | 4 × 4 | 4 | Seeded board |
| 05 | 5 × 5 | 7 | Reference |
| 06 | 6 × 6 | 9 | Seeded board |
| 07 | 6 × 6 | 11 | Reference |
| 08 | 6 × 6 | 11 | Seeded board |
| 09 | 7 × 7 | 14 | Reference |
| 10 | 8 × 8 | 23 | Seeded board |

**Sample seed 2026**

| # | Size | coincident marks | |
|---|---|---:|---|
| Easy | 4 × 4 | 4 |  |
| Medium | 6 × 6 | 11 |  |
| Hard | 8 × 8 | 25 |  |

[Manual PDF](docs/edition/02-blackout/manual.pdf) · [README](docs/edition/02-blackout/README.md) · [Code](src/logic/prints.mjs)

</details>

<details>
<summary>03 · Ripple</summary>

**Position. Distance and exclusion**

**Rules and goal:** Find the hidden dots. A clue is its distance to the nearest dot, counting side steps even across clues.

**Symbols and clues:** Numbers: nearest-dot distances; crosses: impossible cells; counter: dots found.

**Controls:** Tap repeatedly: mark → × (note) → empty. Dots cannot be closer to a clue than the distance it shows. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Use distance along rows and columns, not diagonals. Compare the possible locations nearest to each numbered clue.

**Common mistake:** A clue is not a wall and is never a place to mark a hidden dot.

**Advanced approach:** A large clue rules out every cell closer than its number. Cross these forbidden zones before looking for a dot that can satisfy two clues at once.

**Progression:** Overlapping distance bands require combining deductions across clues.

[![Independent practice diagram: Ripple](docs/edition/03-ripple/practice.png)](docs/edition/03-ripple/practice.png)

<a href="docs/galeria/jogos/03-desktop-light.webp"><img src="docs/galeria/jogos/03-desktop-light.webp" width="225" alt="Ripple · Real screenshots"></a>
<a href="docs/galeria/jogos/03-mobile-dark.webp"><img src="docs/galeria/jogos/03-mobile-dark.webp" width="225" alt="Ripple · Real screenshots"></a>

**Ten campaign positions**

| # | Size | hidden dots | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 3 | Reference |
| 04 | 5 × 5 | 3 | Seeded board |
| 05 | 5 × 5 | 4 | Reference |
| 06 | 5 × 5 | 4 | Seeded board |
| 07 | 6 × 6 | 4 | Reference |
| 08 | 6 × 6 | 4 | Seeded board |
| 09 | 6 × 6 | 5 | Reference |
| 10 | 6 × 6 | 5 | Seeded board |

**Sample seed 2026**

| # | Size | hidden dots | |
|---|---|---:|---|
| Easy | 4 × 4 | 3 |  |
| Medium | 5 × 5 | 4 |  |
| Hard | 6 × 6 | 6 |  |

[Manual PDF](docs/edition/03-ripple/manual.pdf) · [README](docs/edition/03-ripple/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>04 · Rigid Line</summary>

**Position. Integrate constraints in two directions**

**Rules and goal:** Place one dot per column. Top clues give the change in height between neighbouring columns. Left clues count dots by row. Avoid stripes.

**Symbols and clues:** Top: absolute height gaps; left: row quotas; stripes: blocked cells.

**Controls:** Tap repeatedly: mark → × (note) → empty. Start with the columns with fewest free cells. Dots in adjoining columns are joined automatically. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A height difference of zero puts both dots on the same row. For nonzero differences, consider both directions before placing a dot.

**Common mistake:** A gap of two allows two rows up or down, not two extra marks.

**Advanced approach:** When several neighbouring columns share a height, treat the group as one decision. Its whole run must fit a row quota, and one striped cell excludes that height for the entire run.

**Progression:** Wider boards give distant row totals room to constrain early choices.

[![Independent practice diagram: Rigid Line](docs/edition/04-rigid-line/practice.png)](docs/edition/04-rigid-line/practice.png)

<a href="docs/galeria/jogos/04-desktop-light.webp"><img src="docs/galeria/jogos/04-desktop-light.webp" width="225" alt="Rigid Line · Real screenshots"></a>
<a href="docs/galeria/jogos/04-mobile-dark.webp"><img src="docs/galeria/jogos/04-mobile-dark.webp" width="225" alt="Rigid Line · Real screenshots"></a>

**Ten campaign positions**

| # | Size | height changes | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Reference |
| 02 | 5 × 3 | 4 | Seeded board |
| 03 | 5 × 4 | 4 | Reference |
| 04 | 6 × 5 | 3 | Seeded board |
| 05 | 6 × 5 | 5 | Reference |
| 06 | 7 × 5 | 5 | Seeded board |
| 07 | 7 × 5 | 6 | Reference |
| 08 | 7 × 6 | 6 | Seeded board |
| 09 | 7 × 6 | 6 | Reference |
| 10 | 8 × 6 | 6 | Seeded board |

**Sample seed 2026**

| # | Size | height changes | |
|---|---|---:|---|
| Easy | 4 × 3 | 1 |  |
| Medium | 6 × 5 | 4 |  |
| Hard | 8 × 6 | 7 |  |

[Manual PDF](docs/edition/04-rigid-line/manual.pdf) · [README](docs/edition/04-rigid-line/README.md) · [Code](src/logic/rigid-line.mjs)

</details>

<details>
<summary>05 · Beacon Run</summary>

**Lines. Track a path and its side contacts**

**Rules and goal:** Link the circle to the square through side neighbours. Never revisit a cell or enter a numbered cell. Each number counts its side neighbours on the route, including the endpoints.

**Symbols and clues:** Circle: start; square: finish; numbers: orthogonal path contacts.

**Controls:** Tap the next cell next to the tip. Underlined clues already have enough neighbours. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Count the route’s contacts at each clue as you extend it. Leave room for clues you have not reached yet.

**Common mistake:** Do not step on a beacon, and remember to count both endpoints.

**Advanced approach:** If a beacon already has enough contacts, a detour cannot touch it again. Also count how many usable contacts an unfinished beacon still has before passing a narrow exit.

**Progression:** Later stages add room for deceptive detours that borrow one contact from another beacon.

[![Independent practice diagram: Beacon Run](docs/edition/05-beacon-run/practice.png)](docs/edition/05-beacon-run/practice.png)

<a href="docs/galeria/jogos/05-desktop-light.webp"><img src="docs/galeria/jogos/05-desktop-light.webp" width="225" alt="Beacon Run · Real screenshots"></a>
<a href="docs/galeria/jogos/05-mobile-dark.webp"><img src="docs/galeria/jogos/05-mobile-dark.webp" width="225" alt="Beacon Run · Real screenshots"></a>

**Ten campaign positions**

| # | Size | route steps | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Reference |
| 02 | 4 × 4 | 8 | Seeded board |
| 03 | 4 × 4 | 8 | Reference |
| 04 | 4 × 5 | 13 | Seeded board |
| 05 | 5 × 5 | 16 | Reference |
| 06 | 5 × 5 | 18 | Seeded board |
| 07 | 5 × 5 | 18 | Reference |
| 08 | 5 × 6 | 21 | Seeded board |
| 09 | 6 × 6 | 22 | Reference |
| 10 | 6 × 6 | 22 | Seeded board |

**Sample seed 2026**

| # | Size | route steps | |
|---|---|---:|---|
| Easy | 4 × 4 | 8 |  |
| Medium | 5 × 5 | 10 |  |
| Hard | 6 × 6 | 22 |  |

[Manual PDF](docs/edition/05-beacon-run/manual.pdf) · [README](docs/edition/05-beacon-run/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>06 · Inflow</summary>

**Lines. Follow distances on a directed graph**

**Rules and goal:** Direct every node to zero along the channels. A numbered node must be exactly that many edges from zero.

**Symbols and clues:** Zero: sole destination; channels: permitted edges; arrows: direction; numbers: exact distances.

**Controls:** Tap a node to cycle clockwise through its channels, or choose two adjacent nodes to link them. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Establish the route to zero from nearby nodes first. If two routes merge, they share every remaining edge.

**Common mistake:** Reaching zero is necessary but does not satisfy a clue of four if the route uses three or five edges.

**Advanced approach:** At a junction work backwards from zero. After two routes merge, their remaining distance is identical; a candidate direction that violates either numbered route cannot work.

**Progression:** More junctions couple route lengths that initially appear independent.

[![Independent practice diagram: Inflow](docs/edition/06-inflow/practice.png)](docs/edition/06-inflow/practice.png)

<a href="docs/galeria/jogos/06-desktop-light.webp"><img src="docs/galeria/jogos/06-desktop-light.webp" width="225" alt="Inflow · Real screenshots"></a>
<a href="docs/galeria/jogos/06-mobile-dark.webp"><img src="docs/galeria/jogos/06-mobile-dark.webp" width="225" alt="Inflow · Real screenshots"></a>

**Ten campaign positions**

| # | Size | junctions | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 3 × 3 | 4 | Seeded board |
| 03 | 4 × 3 | 7 | Reference |
| 04 | 4 × 3 | 5 | Seeded board |
| 05 | 4 × 3 | 4 | Reference |
| 06 | 4 × 4 | 6 | Seeded board |
| 07 | 4 × 4 | 8 | Reference |
| 08 | 5 × 4 | 14 | Seeded board |
| 09 | 5 × 5 | 14 | Reference |
| 10 | 6 × 5 | 17 | Seeded board |

**Sample seed 2026**

| # | Size | junctions | |
|---|---|---:|---|
| Easy | 3 × 3 | 2 |  |
| Medium | 4 × 4 | 6 |  |
| Hard | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/06-inflow/manual.pdf) · [README](docs/edition/06-inflow/README.md) · [Code](src/logic/inflow.mjs)

</details>

<details>
<summary>07 · Underpass</summary>

**Lines. Count incident ends and propagate limits**

**Rules and goal:** Fill the gaps with horizontal or vertical strokes. Each clue counts adjacent ends pointing at it.

**Symbols and clues:** Numbers: endpoint quotas; strokes: horizontal or vertical orientation.

**Controls:** Press the same cell to cycle: horizontal, vertical, then blank. Choose a symbol first only to place it directly in the next cell. One stroke can meet two clues. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Test which neighbouring slots can contribute to a clue. An orientation that does not touch it contributes nothing.

**Common mistake:** A stroke next to a clue counts only when an end actually points toward that clue.

**Advanced approach:** When two clues share a choice, check what each stroke does at both ends. If a clue is full, none of its remaining neighbours may point into it.

**Progression:** More shared neighbours turn one decision into a chain of restrictions.

[![Independent practice diagram: Underpass](docs/edition/07-underpass/practice.png)](docs/edition/07-underpass/practice.png)

<a href="docs/galeria/jogos/07-desktop-light.webp"><img src="docs/galeria/jogos/07-desktop-light.webp" width="225" alt="Underpass · Real screenshots"></a>
<a href="docs/galeria/jogos/07-mobile-dark.webp"><img src="docs/galeria/jogos/07-mobile-dark.webp" width="225" alt="Underpass · Real screenshots"></a>

**Ten campaign positions**

| # | Size | cells touching multiple clues | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Reference |
| 02 | 3 × 3 | 5 | Seeded board |
| 03 | 4 × 4 | 8 | Reference |
| 04 | 4 × 4 | 7 | Seeded board |
| 05 | 5 × 5 | 12 | Reference |
| 06 | 5 × 5 | 11 | Seeded board |
| 07 | 6 × 6 | 18 | Reference |
| 08 | 7 × 7 | 18 | Seeded board |
| 09 | 7 × 7 | 24 | Reference |
| 10 | 8 × 8 | 29 | Seeded board |

**Sample seed 2026**

| # | Size | cells touching multiple clues | |
|---|---|---:|---|
| Easy | 4 × 4 | 6 |  |
| Medium | 5 × 5 | 10 |  |
| Hard | 6 × 6 | 13 |  |

[Manual PDF](docs/edition/07-underpass/manual.pdf) · [README](docs/edition/07-underpass/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>08 · Cascade</summary>

**Patterns. Infer a local rule in either direction**

**Rules and goal:** Each lower shape comes from the two above. If they differ, use the missing shape. If they match, take the next shape in the cycle.

**Symbols and clues:** Dot, triangle and square: cycle; fixed symbols: clues; blank cells: assignments.

**Controls:** Press the same cell to cycle: dot, triangle, square, then blank. Choose a symbol first only to place it directly in the next cell. Printed shapes can also give clues upwards. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Read two parents and the child directly below them. Equal parents cycle to the next symbol; different parents produce the missing symbol.

**Common mistake:** Equal inputs do not copy their symbol: use the next symbol in the cycle.

**Advanced approach:** When a lower symbol is fixed, list the pairs that produce it. Intersect this set with the pairs allowed by its neighbour before guessing either parent.

**Progression:** Sparse upper rows invite inference from fixed symbols farther down.

[![Independent practice diagram: Cascade](docs/edition/08-cascade/practice.png)](docs/edition/08-cascade/practice.png)

<a href="docs/galeria/jogos/08-desktop-light.webp"><img src="docs/galeria/jogos/08-desktop-light.webp" width="225" alt="Cascade · Real screenshots"></a>
<a href="docs/galeria/jogos/08-mobile-dark.webp"><img src="docs/galeria/jogos/08-mobile-dark.webp" width="225" alt="Cascade · Real screenshots"></a>

**Ten campaign positions**

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 rows | 3 | Reference |
| 02 | 4 rows | 5 | Seeded board |
| 03 | 4 rows | 6 | Reference |
| 04 | 4 rows | 6 | Seeded board |
| 05 | 5 rows | 10 | Reference |
| 06 | 5 rows | 10 | Seeded board |
| 07 | 6 rows | 14 | Reference |
| 08 | 7 rows | 18 | Seeded board |
| 09 | 7 rows | 20 | Reference |
| 10 | 8 rows | 28 | Seeded board |

**Sample seed 2026**

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 4 rows | 5 |  |
| Medium | 5 rows | 9 |  |
| Hard | 7 rows | 20 |  |

[Manual PDF](docs/edition/08-cascade/manual.pdf) · [README](docs/edition/08-cascade/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>09 · Offset</summary>

**Position. Cross-check two permutations**

**Rules and goal:** Place one dot per row and column. A left clue gives the column gap between dots in neighbouring rows. A top clue gives the row gap between dots in neighbouring columns.

**Symbols and clues:** Left numbers: column gap across rows; top numbers: row gap across columns; fixed dots count.

**Controls:** Tap repeatedly: mark → × (note) → empty. Fixed dots count; compare the visible gaps across both axes. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Apply the row and column constraints independently. A spot that fits a row can still contradict its column.

**Common mistake:** A horizontal gap in the left margin tells you nothing about which of the two dots lies farther right.

**Advanced approach:** A gap of N−1 uses the two extreme positions of that axis. Test which orientation can also fit the clues on the other axis; a gap alone does not give a direction.

**Progression:** Missing clues and greater widths leave more assignments to eliminate across both axes.

[![Independent practice diagram: Offset](docs/edition/09-offset/practice.png)](docs/edition/09-offset/practice.png)

<a href="docs/galeria/jogos/09-desktop-light.webp"><img src="docs/galeria/jogos/09-desktop-light.webp" width="225" alt="Offset · Real screenshots"></a>
<a href="docs/galeria/jogos/09-mobile-dark.webp"><img src="docs/galeria/jogos/09-mobile-dark.webp" width="225" alt="Offset · Real screenshots"></a>

**Ten campaign positions**

| # | Size | hidden gaps | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Reference |
| 02 | 4 × 4 | 0 | Seeded board |
| 03 | 4 × 4 | 0 | Reference |
| 04 | 4 × 4 | 1 | Seeded board |
| 05 | 5 × 5 | 0 | Reference |
| 06 | 5 × 5 | 2 | Seeded board |
| 07 | 6 × 6 | 0 | Reference |
| 08 | 6 × 6 | 1 | Seeded board |
| 09 | 7 × 7 | 0 | Reference |
| 10 | 7 × 7 | 3 | Seeded board |

**Sample seed 2026**

| # | Size | hidden gaps | |
|---|---|---:|---|
| Easy | 4 × 4 | 1 |  |
| Medium | 5 × 5 | 2 |  |
| Hard | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/09-offset/manual.pdf) · [README](docs/edition/09-offset/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>10 · Misprint</summary>

**Patterns. Identify an outlier after rotation**

**Rules and goal:** Each rotated print gained or lost one dot. Mark the error in each.

**Symbols and clues:** Four rotated prints; rotation labels identify the copies; contour marks an error.

**Controls:** Tap repeatedly: mark → × (note) → empty. Align the prints or enlarge a copy. Tap the extra dot or its blank position. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Align the four impressions before comparing positions. Prefer the common motif to an isolated mark made by one impression.

**Common mistake:** The minority position may be empty; do not limit the search to printed dots.

**Advanced approach:** Use alignment before judging an almost-symmetric shape. A missing mark is still the error: select its empty position in that copy rather than an adjacent mark.

**Progression:** More ink and near-symmetries make comparison unreliable until corresponding positions are aligned.

[![Independent practice diagram: Misprint](docs/edition/10-misprint/practice.png)](docs/edition/10-misprint/practice.png)

<a href="docs/galeria/jogos/10-desktop-light.webp"><img src="docs/galeria/jogos/10-desktop-light.webp" width="225" alt="Misprint · Real screenshots"></a>
<a href="docs/galeria/jogos/10-mobile-dark.webp"><img src="docs/galeria/jogos/10-mobile-dark.webp" width="225" alt="Misprint · Real screenshots"></a>

**Ten campaign positions**

| # | Size | visible marks | |
|---|---|---:|---|
| 01 | 2 × 2 | 8 | Reference |
| 02 | 3 × 3 | 10 | Seeded board |
| 03 | 3 × 3 | 16 | Reference |
| 04 | 3 × 3 | 20 | Seeded board |
| 05 | 4 × 4 | 28 | Reference |
| 06 | 5 × 5 | 34 | Seeded board |
| 07 | 5 × 5 | 52 | Reference |
| 08 | 6 × 6 | 54 | Seeded board |
| 09 | 6 × 6 | 72 | Reference |
| 10 | 7 × 7 | 64 | Seeded board |

**Sample seed 2026**

| # | Size | visible marks | |
|---|---|---:|---|
| Easy | 3 × 3 | 14 |  |
| Medium | 5 × 5 | 38 |  |
| Hard | 7 × 7 | 68 |  |

[Manual PDF](docs/edition/10-misprint/manual.pdf) · [README](docs/edition/10-misprint/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>11 · Skip Turn</summary>

**Lines. Plan alternating lengths while tracking two waypoints.**

**Rules and goal:** Connect the hollow circle to the dot and land on both diamonds. Alternate one-cell and two-cell steps, beginning with one. Turn 90° after each step and never reuse a point.

**Symbols and clues:** Hollow circle: start; filled dot: finish; diamonds: mandatory landings; outline: current tip.

**Controls:** Tap the landing cell. A two-cell move cannot cross the old route or skip a diamond or the finish. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Check the intermediate cell on every two-cell move. A longer step cannot skip a diamond or the finish.

**Common mistake:** Passing through a diamond on a two-cell move does not count as landing on it; the jump is not allowed.

**Advanced approach:** Work backward from each diamond with both step lengths, then compare which arrival leaves room for the following turn.

**Progression:** Longer paths make the order of the diamonds and the phase of the length alternation harder to satisfy together.

[![Independent practice diagram: Skip Turn](docs/edition/11-skip-turn/practice.png)](docs/edition/11-skip-turn/practice.png)

<a href="docs/galeria/jogos/11-desktop-light.webp"><img src="docs/galeria/jogos/11-desktop-light.webp" width="225" alt="Skip Turn · Real screenshots"></a>
<a href="docs/galeria/jogos/11-mobile-dark.webp"><img src="docs/galeria/jogos/11-mobile-dark.webp" width="225" alt="Skip Turn · Real screenshots"></a>

**Ten campaign positions**

| # | Size | route steps | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Reference |
| 02 | 4 × 4 | 5 | Seeded board |
| 03 | 5 × 5 | 8 | Reference |
| 04 | 5 × 5 | 8 | Seeded board |
| 05 | 5 × 5 | 8 | Reference |
| 06 | 6 × 6 | 12 | Seeded board |
| 07 | 7 × 7 | 15 | Reference |
| 08 | 7 × 7 | 16 | Seeded board |
| 09 | 7 × 7 | 19 | Reference |
| 10 | 8 × 8 | 23 | Seeded board |

**Sample seed 2026**

| # | Size | route steps | |
|---|---|---:|---|
| Easy | 5 × 5 | 5 |  |
| Medium | 6 × 6 | 10 |  |
| Hard | 7 × 7 | 12 |  |

[Manual PDF](docs/edition/11-skip-turn/manual.pdf) · [README](docs/edition/11-skip-turn/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>12 · Pulse Ring</summary>

**Patterns. Infer pulse sources from overlapping outgoing and incoming constraints.**

**Rules and goal:** Activate four positions. Each sends a pulse to the next two clockwise and the opposite position. Match the targets.

**Symbols and clues:** Lit positions are active emitters; the fractions show pulses received over the target. Unlabelled positions have no printed target.

**Controls:** Tap repeatedly: mark → × (note) → empty. Choose up to four emitters. The fraction shows received pulses over the target. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A zero target rules out every switch that would send it a pulse. Count incoming signals, not switches next to the target.

**Common mistake:** A target is not a count of active positions near it; only the two previous positions and the opposite position can send it a pulse.

**Advanced approach:** Compare two printed targets that share an emitter, then account for how many of the four switches remain unused.

**Progression:** Difficulty changes by which targets are shown and how their sources overlap, not by making the ring larger.

[![Independent practice diagram: Pulse Ring](docs/edition/12-pulse-ring/practice.png)](docs/edition/12-pulse-ring/practice.png)

<a href="docs/galeria/jogos/12-desktop-light.webp"><img src="docs/galeria/jogos/12-desktop-light.webp" width="225" alt="Pulse Ring · Real screenshots"></a>
<a href="docs/galeria/jogos/12-mobile-dark.webp"><img src="docs/galeria/jogos/12-mobile-dark.webp" width="225" alt="Pulse Ring · Real screenshots"></a>

**Ten campaign positions**

| # | Size | missing targets | |
|---|---|---:|---|
| 01 | 12 positions | 0 | Reference |
| 02 | 12 positions | 1 | Seeded board |
| 03 | 12 positions | 3 | Reference |
| 04 | 12 positions | 4 | Seeded board |
| 05 | 12 positions | 5 | Reference |
| 06 | 12 positions | 5 | Seeded board |
| 07 | 12 positions | 6 | Reference |
| 08 | 12 positions | 6 | Seeded board |
| 09 | 12 positions | 7 | Reference |
| 10 | 12 positions | 8 | Seeded board |

**Sample seed 2026**

| # | Size | missing targets | |
|---|---|---:|---|
| Easy | 12 positions | 2 |  |
| Medium | 12 positions | 5 |  |
| Hard | 12 positions | 6 |  |

[Manual PDF](docs/edition/12-pulse-ring/manual.pdf) · [README](docs/edition/12-pulse-ring/README.md) · [Code](src/logic/rings.mjs)

</details>

<details>
<summary>13 · Seams</summary>

**Lines. Match neighbours under overlapping local counts.**

**Rules and goal:** Pair every dot with a side neighbour. Each clue counts complete pairs in the four surrounding cells.

**Symbols and clues:** Dots are endpoints; a line is a pair; each number at an intersection belongs to its four surrounding cells.

**Controls:** Tap two side neighbours to connect them. Tap the first one again to cancel. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A clue counts whole pairs inside its four cells, not single endpoints. Check that your pair does not take away space needed by another seam.

**Common mistake:** A pair counts only when both endpoints are in the four-cell window, not when just one is inside.

**Advanced approach:** An internal pair shared by overlapping windows consumes one unit in both clues and occupies both endpoints.

**Progression:** More endpoints and overlapping windows make seemingly legal local matches compete for neighbours.

[![Independent practice diagram: Seams](docs/edition/13-seams/practice.png)](docs/edition/13-seams/practice.png)

<a href="docs/galeria/jogos/13-desktop-light.webp"><img src="docs/galeria/jogos/13-desktop-light.webp" width="225" alt="Seams · Real screenshots"></a>
<a href="docs/galeria/jogos/13-mobile-dark.webp"><img src="docs/galeria/jogos/13-mobile-dark.webp" width="225" alt="Seams · Real screenshots"></a>

**Ten campaign positions**

| # | Size | intersection clues | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Reference |
| 02 | 6 × 2 | 3 | Seeded board |
| 03 | 4 × 3 | 3 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 4 × 4 | 4 | Reference |
| 06 | 6 × 4 | 8 | Seeded board |
| 07 | 5 × 6 | 6 | Reference |
| 08 | 6 × 6 | 15 | Seeded board |
| 09 | 6 × 6 | 8 | Reference |
| 10 | 6 × 6 | 10 | Seeded board |

**Sample seed 2026**

| # | Size | intersection clues | |
|---|---|---:|---|
| Easy | 4 × 4 | 6 |  |
| Medium | 6 × 4 | 7 |  |
| Hard | 8 × 6 | 14 |  |

[Manual PDF](docs/edition/13-seams/manual.pdf) · [README](docs/edition/13-seams/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>14 · Quarter Turn</summary>

**Patterns. Transform four pieces and reconcile constraints spanning the entire mosaic.**

**Rules and goal:** Rotate the tiles. Use each quarter turn once and match the full row and column totals.

**Symbols and clues:** Dots move with their tile, angle badges show orientation, and underlined rim counts already match.

**Controls:** Tap a tile or its angle to turn it 90° clockwise. A matching total is underlined. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Track where the marks move when a tile turns. A half-turn is two quarter-turns; a rotation is not a reflection.

**Common mistake:** Do not count each tile in isolation: an annotated row or column runs across two tiles.

**Advanced approach:** If two angles fit one count, use an intersecting clue or reserve the angle forced by a different tile.

**Progression:** Fewer printed rim counts and larger tiles press you to use the four-angle constraint jointly with the totals.

[![Independent practice diagram: Quarter Turn](docs/edition/14-quarter-turn/practice.png)](docs/edition/14-quarter-turn/practice.png)

<a href="docs/galeria/jogos/14-desktop-light.webp"><img src="docs/galeria/jogos/14-desktop-light.webp" width="225" alt="Quarter Turn · Real screenshots"></a>
<a href="docs/galeria/jogos/14-mobile-dark.webp"><img src="docs/galeria/jogos/14-mobile-dark.webp" width="225" alt="Quarter Turn · Real screenshots"></a>

**Ten campaign positions**

| # | Size | missing totals | |
|---|---|---:|---|
| 01 | 2 × 2 | 0 | Reference |
| 02 | 3 × 3 | 2 | Seeded board |
| 03 | 3 × 3 | 4 | Reference |
| 04 | 3 × 3 | 6 | Seeded board |
| 05 | 3 × 3 | 7 | Reference |
| 06 | 4 × 4 | 4 | Seeded board |
| 07 | 4 × 4 | 12 | Reference |
| 08 | 5 × 5 | 9 | Seeded board |
| 09 | 5 × 5 | 17 | Reference |
| 10 | 5 × 5 | 17 | Seeded board |

**Sample seed 2026**

| # | Size | missing totals | |
|---|---|---:|---|
| Easy | 3 × 3 | 3 |  |
| Medium | 4 × 4 | 9 |  |
| Hard | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/14-quarter-turn/manual.pdf) · [README](docs/edition/14-quarter-turn/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>15 · Overprint</summary>

**Patterns. Invert a visual union by separating necessary marks from alternatives.**

**Rules and goal:** Recover the original using its totals. The print is the union of the original and its 90° clockwise copy.

**Symbols and clues:** Hollow rings in the print need ink, filled print dots are met targets, and the rim counts apply to the original.

**Controls:** Tap repeatedly: mark → × (note) → empty. Tap the original grid; both dots appear in the print. An empty circle still needs ink. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A mark prints at its own position and at its rotated copy. Two hits can overlap without erasing the ink.

**Common mistake:** Two marks at the same printed cell count as one dot, not two.

**Advanced approach:** Trace a target mark back to both possible source cells and use row and column totals to break a tie.

**Progression:** Bigger prints can hide more collisions, so covering all rings visually is not enough without the original totals.

[![Independent practice diagram: Overprint](docs/edition/15-overprint/practice.png)](docs/edition/15-overprint/practice.png)

<a href="docs/galeria/jogos/15-desktop-light.webp"><img src="docs/galeria/jogos/15-desktop-light.webp" width="225" alt="Overprint · Real screenshots"></a>
<a href="docs/galeria/jogos/15-mobile-dark.webp"><img src="docs/galeria/jogos/15-mobile-dark.webp" width="225" alt="Overprint · Real screenshots"></a>

**Ten campaign positions**

| # | Size | possible overlaps | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Reference |
| 02 | 3 × 3 | 4 | Seeded board |
| 03 | 3 × 3 | 6 | Reference |
| 04 | 4 × 4 | 9 | Seeded board |
| 05 | 4 × 4 | 10 | Reference |
| 06 | 5 × 5 | 13 | Seeded board |
| 07 | 5 × 5 | 15 | Reference |
| 08 | 6 × 6 | 19 | Seeded board |
| 09 | 6 × 6 | 24 | Reference |
| 10 | 6 × 6 | 27 | Seeded board |

**Sample seed 2026**

| # | Size | possible overlaps | |
|---|---|---:|---|
| Easy | 4 × 4 | 5 |  |
| Medium | 5 × 5 | 16 |  |
| Hard | 6 × 6 | 17 |  |

[Manual PDF](docs/edition/15-overprint/manual.pdf) · [README](docs/edition/15-overprint/README.md) · [Code](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>16 · Fold</summary>

**Position. Think in mirrored distances while maintaining one placement per line in each half.**

**Rules and goal:** Place one dot per row and column in each half. Fold along the red line. The clue is the distance between the dots in that row after folding.

**Symbols and clues:** Red axis: fold; row number: post-fold gap; double ring on the folded diagram: overlapping dots.

**Controls:** Tap repeatedly: mark → × (note) → empty. The smaller board reflects the two halves as you play. A double ring means two dots overlap. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Compare corresponding positions across the fold. Measure the gap after folding, not the distance across the unfolded board.

**Common mistake:** Do not measure across the unfolded grid; count columns outward from the fold on each side, then take the difference.

**Advanced approach:** Keep both possible offsets for a nonzero clue until existing column occupations remove one.

**Progression:** As the halves widen, matching distances leave more candidate lanes and different rows compete for the same column.

[![Independent practice diagram: Fold](docs/edition/16-fold/practice.png)](docs/edition/16-fold/practice.png)

<a href="docs/galeria/jogos/16-desktop-light.webp"><img src="docs/galeria/jogos/16-desktop-light.webp" width="225" alt="Fold · Real screenshots"></a>
<a href="docs/galeria/jogos/16-mobile-dark.webp"><img src="docs/galeria/jogos/16-mobile-dark.webp" width="225" alt="Fold · Real screenshots"></a>

**Ten campaign positions**

| # | Size | distinct distances | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Reference |
| 02 | 6 × 3 | 2 | Seeded board |
| 03 | 6 × 3 | 2 | Reference |
| 04 | 8 × 4 | 2 | Seeded board |
| 05 | 8 × 4 | 3 | Reference |
| 06 | 8 × 4 | 3 | Seeded board |
| 07 | 10 × 5 | 4 | Reference |
| 08 | 10 × 5 | 5 | Seeded board |
| 09 | 12 × 6 | 3 | Reference |
| 10 | 12 × 6 | 5 | Seeded board |

**Sample seed 2026**

| # | Size | distinct distances | |
|---|---|---:|---|
| Easy | 8 × 4 | 2 |  |
| Medium | 10 × 5 | 4 |  |
| Hard | 12 × 6 | 3 |  |

[Manual PDF](docs/edition/16-fold/manual.pdf) · [README](docs/edition/16-fold/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>17 · Margin</summary>

**Position. Split a total between two perpendicular intervals and respect independent line placements.**

**Rules and goal:** Place one dot per row and column, avoiding clue cells. A clue adds the cells strictly between it and its row dot, and between it and its column dot.

**Symbols and clues:** Numbered cells are clues and cannot hold dots; the empty cells are playable.

**Controls:** Tap repeatedly: mark → × (note) → empty. A clue cell cannot hold a dot, but another clue can count as a cell in a gap. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Find the scope of each clue before counting. A zero can rule out several spots at once.

**Common mistake:** Exclude the endpoints of an interval, not the clue cells that happen to lie between them.

**Advanced approach:** Reserve both possible splits of a small positive clue and compare them against rows and columns already occupied.

**Progression:** As grids widen, totals have more competing decompositions and overlap indirectly through the one-dot rule.

[![Independent practice diagram: Margin](docs/edition/17-margin/practice.png)](docs/edition/17-margin/practice.png)

<a href="docs/galeria/jogos/17-desktop-light.webp"><img src="docs/galeria/jogos/17-desktop-light.webp" width="225" alt="Margin · Real screenshots"></a>
<a href="docs/galeria/jogos/17-mobile-dark.webp"><img src="docs/galeria/jogos/17-mobile-dark.webp" width="225" alt="Margin · Real screenshots"></a>

**Ten campaign positions**

| # | Size | numbered clues | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 5 | Seeded board |
| 03 | 4 × 4 | 2 | Reference |
| 04 | 5 × 5 | 6 | Seeded board |
| 05 | 5 × 5 | 3 | Reference |
| 06 | 6 × 6 | 6 | Seeded board |
| 07 | 6 × 6 | 3 | Reference |
| 08 | 7 × 7 | 10 | Seeded board |
| 09 | 7 × 7 | 5 | Reference |
| 10 | 8 × 8 | 12 | Seeded board |

**Sample seed 2026**

| # | Size | numbered clues | |
|---|---|---:|---|
| Easy | 4 × 4 | 7 |  |
| Medium | 5 × 5 | 9 |  |
| Hard | 7 × 7 | 13 |  |

[Manual PDF](docs/edition/17-margin/manual.pdf) · [README](docs/edition/17-margin/README.md) · [Code](src/logic/placement.mjs)

</details>

<details>
<summary>18 · Reverse</summary>

**Lines. Anticipate forced straight runs and save turns for useful exits.**

**Rules and goal:** Go from the upper-left to the lower-right corner, one side step at a time. If the last two circles match, keep going straight; if they differ, turn 90°. Never revisit a cell.

**Symbols and clues:** Hollow and filled circles are compared with the preceding cell; the outlined cell marks the route tip.

**Controls:** The marked cell is the tip. Compare its circle with the preceding one before choosing a direction. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Compare the last two circles, not the next one. Equal means straight; different means a right-angle turn.

**Common mistake:** Matching circles require continuing in the same direction, not reversing on the same axis.

**Advanced approach:** At a turn, trace each branch through forced straight moves until it reaches another decision or a dead end.

**Progression:** Longer paths make an early turn affect a distant exit after several forced segments.

[![Independent practice diagram: Reverse](docs/edition/18-reverse/practice.png)](docs/edition/18-reverse/practice.png)

<a href="docs/galeria/jogos/18-desktop-light.webp"><img src="docs/galeria/jogos/18-desktop-light.webp" width="225" alt="Reverse · Real screenshots"></a>
<a href="docs/galeria/jogos/18-mobile-dark.webp"><img src="docs/galeria/jogos/18-mobile-dark.webp" width="225" alt="Reverse · Real screenshots"></a>

**Ten campaign positions**

| # | Size | route turns | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 5 × 5 | 6 | Seeded board |
| 05 | 5 × 5 | 9 | Reference |
| 06 | 6 × 6 | 10 | Seeded board |
| 07 | 6 × 6 | 10 | Reference |
| 08 | 6 × 6 | 12 | Seeded board |
| 09 | 7 × 7 | 12 | Reference |
| 10 | 8 × 8 | 14 | Seeded board |

**Sample seed 2026**

| # | Size | route turns | |
|---|---|---:|---|
| Easy | 4 × 4 | 3 |  |
| Medium | 5 × 5 | 5 |  |
| Hard | 7 × 7 | 7 |  |

[Manual PDF](docs/edition/18-reverse/manual.pdf) · [README](docs/edition/18-reverse/README.md) · [Code](src/logic/trails.mjs)

</details>

<details>
<summary>19 · Core</summary>

**Patterns. Cross line uniqueness with sums that ignore repeated values.**

**Rules and goal:** Use each digit from 1 to the grid width once in each row and column. A circle adds only the digits that occur once in its four surrounding cells.

**Symbols and clues:** Cell digits are entries, printed digits are fixed, and a circle at a crossing describes its four neighbouring cells.

**Controls:** Press the same cell to cycle: 1 through the largest digit, then blank. Choose a symbol first only to place it directly in the next cell. Equal diagonals in a block cancel out; two pairs give zero. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** In a clue’s four-cell block, exclude both copies of a repeated digit. Still check each full row and column for repetition.

**Common mistake:** A digit that occurs twice contributes zero to that clue, not one copy of its value.

**Advanced approach:** When a candidate repeats on a diagonal, remove both occurrences from that sum and check what the remaining positions must contribute.

**Progression:** A wider digit alphabet and overlapping blocks increase the number of possible cancellations before line uniqueness resolves them.

[![Independent practice diagram: Core](docs/edition/19-core/practice.png)](docs/edition/19-core/practice.png)

<a href="docs/galeria/jogos/19-desktop-light.webp"><img src="docs/galeria/jogos/19-desktop-light.webp" width="225" alt="Core · Real screenshots"></a>
<a href="docs/galeria/jogos/19-mobile-dark.webp"><img src="docs/galeria/jogos/19-mobile-dark.webp" width="225" alt="Core · Real screenshots"></a>

**Ten campaign positions**

| # | Size | block sums | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 3 × 3 | 3 | Seeded board |
| 03 | 4 × 4 | 4 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 4 × 4 | 4 | Reference |
| 06 | 5 × 5 | 6 | Seeded board |
| 07 | 5 × 5 | 7 | Reference |
| 08 | 5 × 5 | 7 | Seeded board |
| 09 | 5 × 5 | 6 | Reference |
| 10 | 6 × 6 | 9 | Seeded board |

**Sample seed 2026**

| # | Size | block sums | |
|---|---|---:|---|
| Easy | 3 × 3 | 2 |  |
| Medium | 4 × 4 | 5 |  |
| Hard | 5 × 5 | 10 |  |

[Manual PDF](docs/edition/19-core/manual.pdf) · [README](docs/edition/19-core/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>20 · Dial</summary>

**Patterns. Combine arithmetic matching with a non-crossing circular arrangement.**

**Rules and goal:** Pair the numbers to make the listed sums without crossing any lines.

**Symbols and clues:** Circle numbers are endpoints, lines are pairs, and the separate totals list supplies the sums to match.

**Controls:** Tap two positions to join them. Tap your first choice again to cancel. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Subtract a chosen end value from a pending target to find its partner. Check whether that chord would cross another.

**Common mistake:** A correct sum is not enough if the chord crosses a placed link or divides the free endpoints into odd groups.

**Advanced approach:** For each candidate chord, count the free endpoints in the two arcs it separates; both must be even before checking sums inside them.

**Progression:** More endpoints mean more candidate sums share a number or create chords that compete for the same arc.

[![Independent practice diagram: Dial](docs/edition/20-dial/practice.png)](docs/edition/20-dial/practice.png)

<a href="docs/galeria/jogos/20-desktop-light.webp"><img src="docs/galeria/jogos/20-desktop-light.webp" width="225" alt="Dial · Real screenshots"></a>
<a href="docs/galeria/jogos/20-mobile-dark.webp"><img src="docs/galeria/jogos/20-mobile-dark.webp" width="225" alt="Dial · Real screenshots"></a>

**Ten campaign positions**

| # | Size | pairs matching a total | |
|---|---|---:|---|
| 01 | 4 positions | 2 | Reference |
| 02 | 6 positions | 5 | Seeded board |
| 03 | 6 positions | 7 | Reference |
| 04 | 6 positions | 7 | Seeded board |
| 05 | 8 positions | 12 | Reference |
| 06 | 10 positions | 13 | Seeded board |
| 07 | 10 positions | 21 | Reference |
| 08 | 12 positions | 26 | Seeded board |
| 09 | 12 positions | 29 | Reference |
| 10 | 12 positions | 27 | Seeded board |

**Sample seed 2026**

| # | Size | pairs matching a total | |
|---|---|---:|---|
| Easy | 6 positions | 4 |  |
| Medium | 8 positions | 8 |  |
| Hard | 12 positions | 21 |  |

[Manual PDF](docs/edition/20-dial/manual.pdf) · [README](docs/edition/20-dial/README.md) · [Code](src/logic/rings.mjs)

</details>

<details>
<summary>21 · Wave</summary>

**Patterns. Track transitions across two axes.**

**Rules and goal:** Fill with vertical and horizontal strokes. Each side clue counts changes between neighbours in its row or column.

**Symbols and clues:** Vertical and horizontal strokes; edge numbers count transitions in the corresponding row or column.

**Controls:** Press the same cell to cycle: vertical, horizontal, then blank. Choose a symbol first only to place it directly in the next cell. Count transitions, not the strokes themselves. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Count changes between consecutive strokes, not the number pointing in one direction. A zero forces the whole line to match.

**Common mistake:** Two neighbouring horizontal strokes add no transition; a horizontal next to a vertical adds one.

**Advanced approach:** Use parity at the ends: a line with an even clue starts and finishes with the same orientation, while an odd clue gives different ends. Cross this fact with a perpendicular clue. In a long run of equal strokes, only the boundaries of that run contribute changes.

**Progression:** Move from uniform lines to interacting rows and columns whose totals permit several runs. Keep track of where runs begin and end, not just how many cells have been filled.

[![Independent practice diagram: Wave](docs/edition/21-wave/practice.png)](docs/edition/21-wave/practice.png)

<a href="docs/galeria/jogos/21-desktop-light.webp"><img src="docs/galeria/jogos/21-desktop-light.webp" width="225" alt="Wave · Real screenshots"></a>
<a href="docs/galeria/jogos/21-mobile-dark.webp"><img src="docs/galeria/jogos/21-mobile-dark.webp" width="225" alt="Wave · Real screenshots"></a>

**Ten campaign positions**

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 4 × 4 | 8 | Seeded board |
| 03 | 4 × 4 | 11 | Reference |
| 04 | 5 × 5 | 14 | Seeded board |
| 05 | 5 × 5 | 18 | Reference |
| 06 | 5 × 5 | 21 | Seeded board |
| 07 | 6 × 6 | 27 | Reference |
| 08 | 7 × 7 | 32 | Seeded board |
| 09 | 7 × 7 | 37 | Reference |
| 10 | 8 × 8 | 44 | Seeded board |

**Sample seed 2026**

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 3 × 3 | 4 |  |
| Medium | 5 × 5 | 12 |  |
| Hard | 7 × 7 | 23 |  |

[Manual PDF](docs/edition/21-wave/manual.pdf) · [README](docs/edition/21-wave/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>22 · Perforate</summary>

**Lines. Tile a space without leaving gaps.**

**Rules and goal:** Use a solid dot and a hollow circle as opposite corners. Cover the board with rectangles that do not overlap or contain extra marks.

**Symbols and clues:** Filled dot and hollow circle mark opposite corners; shaded rectangles show occupied cells.

**Controls:** Tap the two opposite marks in either order. A rectangle may be one cell wide or high. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Read each proposed pair as part of a rectangle. Check the space it reserves before choosing another pair.

**Common mistake:** A one-cell-wide strip is a valid rectangle. Covering all the marks is not enough: every square must be covered exactly once.

**Advanced approach:** Check the board corners and narrow uncovered strips before filling the middle. List opposite-corner pairs whose rectangles reach each such area without enclosing another mark. If only one rectangle reaches a square, test that rectangle against neighbouring gaps before committing.

**Progression:** Begin by matching obvious corners; later rectangles compete for awkward strips, and consequences may only become visible in the remaining uncovered space.

[![Independent practice diagram: Perforate](docs/edition/22-perforate/practice.png)](docs/edition/22-perforate/practice.png)

<a href="docs/galeria/jogos/22-desktop-light.webp"><img src="docs/galeria/jogos/22-desktop-light.webp" width="225" alt="Perforate · Real screenshots"></a>
<a href="docs/galeria/jogos/22-mobile-dark.webp"><img src="docs/galeria/jogos/22-mobile-dark.webp" width="225" alt="Perforate · Real screenshots"></a>

**Ten campaign positions**

| # | Size | rectangles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Reference |
| 02 | 4 × 4 | 5 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 5 × 5 | 5 | Seeded board |
| 05 | 5 × 5 | 6 | Reference |
| 06 | 6 × 6 | 8 | Seeded board |
| 07 | 6 × 6 | 8 | Reference |
| 08 | 7 × 7 | 10 | Seeded board |
| 09 | 7 × 7 | 11 | Reference |
| 10 | 8 × 8 | 14 | Seeded board |

**Sample seed 2026**

| # | Size | rectangles | |
|---|---|---:|---|
| Easy | 4 × 4 | 6 |  |
| Medium | 6 × 6 | 8 |  |
| Hard | 8 × 8 | 10 |  |

[Manual PDF](docs/edition/22-perforate/manual.pdf) · [README](docs/edition/22-perforate/README.md) · [Code](src/logic/covers.mjs)

</details>

<details>
<summary>23 · Stride</summary>

**Lines. Follow an ordered sequence while planning exits.**

**Rules and goal:** Start from the hollow circle. Visit each dot once, following the distances in order. Move along rows or columns without jumping over any dot.

**Symbols and clues:** The hollow circle is the start; filled dots are stops; the printed list fixes the order of distances.

**Controls:** Tap the next dot; count gaps between cell centres. Already visited dots still block a move. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Count centre-to-centre gaps in order. A visited dot still blocks a jump.

**Common mistake:** Count the distance between centres, not the intervening empty cells. Previously visited dots still obstruct a segment.

**Advanced approach:** Compare two successive distances before choosing between legal landings. Consider the final distances from the other end too: a dot with few clear neighbours may need to be visited early or reserved for the finish. A move that skips an intervening dot is illegal even after that dot has been visited.

**Progression:** Short routes teach distance and clear sightlines. Longer lists repeat distances and can make distinct destinations look equally plausible until you check the next moves.

[![Independent practice diagram: Stride](docs/edition/23-stride/practice.png)](docs/edition/23-stride/practice.png)

<a href="docs/galeria/jogos/23-desktop-light.webp"><img src="docs/galeria/jogos/23-desktop-light.webp" width="225" alt="Stride · Real screenshots"></a>
<a href="docs/galeria/jogos/23-mobile-dark.webp"><img src="docs/galeria/jogos/23-mobile-dark.webp" width="225" alt="Stride · Real screenshots"></a>

**Ten campaign positions**

| # | Size | longest jump | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 2 | Reference |
| 04 | 4 × 4 | 3 | Seeded board |
| 05 | 5 × 5 | 2 | Reference |
| 06 | 6 × 6 | 4 | Seeded board |
| 07 | 6 × 6 | 3 | Reference |
| 08 | 7 × 7 | 6 | Seeded board |
| 09 | 7 × 7 | 4 | Reference |
| 10 | 8 × 8 | 7 | Seeded board |

**Sample seed 2026**

| # | Size | longest jump | |
|---|---|---:|---|
| Easy | 4 × 4 | 2 |  |
| Medium | 5 × 5 | 3 |  |
| Hard | 7 × 7 | 6 |  |

[Manual PDF](docs/edition/23-stride/manual.pdf) · [README](docs/edition/23-stride/README.md) · [Code](src/logic/paired-routes.mjs)

</details>

<details>
<summary>24 · Halfway</summary>

**Position. Match endpoints with exact central symmetry.**

**Rules and goal:** Pair each filled dot with an open circle. Each link must have a diamond at its exact midpoint. Use each diamond once. Links may cross.

**Symbols and clues:** Filled dots and hollow circles are endpoints; diamonds are required midpoints, not waypoints.

**Controls:** Select either endpoint and then one of the opposite kind. The link can run at any angle. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A diamond must be exactly halfway along the link, not merely somewhere on it. The link may be diagonal.

**Common mistake:** A segment passing through a diamond does not count if the diamond is off centre. Crossing another segment is not a violation.

**Advanced approach:** For each diamond, imagine reflecting a filled dot across it and check whether the image is an unused hollow circle. If two links contend for a diamond or an endpoint, see whether one of them has another option. Crossing lines are allowed; shared endpoints or midpoints are not.

**Progression:** Start by reflecting endpoints around isolated diamonds. Later, several pairs can share a potential midpoint; preserving unique endpoints and unused diamonds becomes decisive.

[![Independent practice diagram: Halfway](docs/edition/24-halfway/practice.png)](docs/edition/24-halfway/practice.png)

<a href="docs/galeria/jogos/24-desktop-light.webp"><img src="docs/galeria/jogos/24-desktop-light.webp" width="225" alt="Halfway · Real screenshots"></a>
<a href="docs/galeria/jogos/24-mobile-dark.webp"><img src="docs/galeria/jogos/24-mobile-dark.webp" width="225" alt="Halfway · Real screenshots"></a>

**Ten campaign positions**

| # | Size | pairs | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 4 × 4 | 3 | Seeded board |
| 03 | 4 × 4 | 4 | Reference |
| 04 | 4 × 4 | 5 | Seeded board |
| 05 | 5 × 5 | 6 | Reference |
| 06 | 6 × 6 | 9 | Seeded board |
| 07 | 6 × 6 | 8 | Reference |
| 08 | 6 × 6 | 10 | Seeded board |
| 09 | 7 × 7 | 11 | Reference |
| 10 | 8 × 8 | 15 | Seeded board |

**Sample seed 2026**

| # | Size | pairs | |
|---|---|---:|---|
| Easy | 4 × 4 | 3 |  |
| Medium | 6 × 6 | 6 |  |
| Hard | 7 × 7 | 10 |  |

[Manual PDF](docs/edition/24-halfway/manual.pdf) · [README](docs/edition/24-halfway/README.md) · [Code](src/logic/paired-routes.mjs)

</details>

<details>
<summary>25 · Slantwise</summary>

**Lines. Propagate constraints across shared vertices.**

**Rules and goal:** Draw one diagonal per cell. Each corner number counts the diagonal ends meeting there.

**Symbols and clues:** The two slash directions are the cell choices; vertex numbers count ends touching them.

**Controls:** Press the same cell to cycle: descending, ascending, then blank. Choose a symbol first only to place it directly in the next cell. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A zero corner excludes every diagonal that would touch it. Check each new slash against both endpoints.

**Common mistake:** A diagonal touches two corners, not four. Do not reject a loop simply because it is a loop; the rules only prescribe one stroke per cell and the numbered counts.

**Advanced approach:** At a numbered vertex, subtract the ends already drawn from the clue, then count the undecided cells that can still reach it. If the counts match, all those cells must contribute; if none are needed, every remaining diagonal must turn away. Check the other end of each forced stroke next.

**Progression:** Start from corner or edge clues with few adjacent cells. Later, connect deductions through interior vertices where several unfinished cells can still contribute.

[![Independent practice diagram: Slantwise](docs/edition/25-slantwise/practice.png)](docs/edition/25-slantwise/practice.png)

<a href="docs/galeria/jogos/25-desktop-light.webp"><img src="docs/galeria/jogos/25-desktop-light.webp" width="225" alt="Slantwise · Real screenshots"></a>
<a href="docs/galeria/jogos/25-mobile-dark.webp"><img src="docs/galeria/jogos/25-mobile-dark.webp" width="225" alt="Slantwise · Real screenshots"></a>

**Ten campaign positions**

| # | Size | solver deductions | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Reference |
| 02 | 3 × 3 | 9 | Seeded board |
| 03 | 3 × 3 | 9 | Reference |
| 04 | 4 × 4 | 16 | Seeded board |
| 05 | 4 × 4 | 16 | Reference |
| 06 | 5 × 5 | 25 | Seeded board |
| 07 | 5 × 5 | 25 | Reference |
| 08 | 6 × 6 | 36 | Seeded board |
| 09 | 6 × 6 | 36 | Reference |
| 10 | 7 × 7 | 49 | Seeded board |

**Sample seed 2026**

| # | Size | solver deductions | |
|---|---|---:|---|
| Easy | 3 × 3 | 9 |  |
| Medium | 4 × 4 | 16 |  |
| Hard | 5 × 5 | 25 |  |

[Manual PDF](docs/edition/25-slantwise/manual.pdf) · [README](docs/edition/25-slantwise/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>26 · Odd Tracks</summary>

**Patterns. Reason about parity across intersecting tracks.**

**Rules and goal:** Fill every circle. Each arrow flips all circles on its track up to the edge. Two flips on one circle cancel each other.

**Symbols and clues:** Exterior arrows switch tracks; circles are either full or empty; a filled arrow control is active.

**Controls:** Toggle any arrow. A filled button means that track is active; tap again to switch it off. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Follow an arrow all the way to the edge. Tracks can overlap; two flips restore a circle’s previous state.

**Common mistake:** A track flips circles rather than permanently filling them. A second active track through the same circle can empty it again.

**Advanced approach:** A circle reached by one track alone fixes whether that track is active. Where several tracks cross, treat two selected tracks as a cancelling pair and consider the parity of the remaining tracks: an initially empty circle needs an odd number of flips; an initially full one needs an even number.

**Progression:** Read isolated tracks first. In denser boards, greater overlap means a single useful flip may have to be matched by another flip elsewhere.

[![Independent practice diagram: Odd Tracks](docs/edition/26-odd-tracks/practice.png)](docs/edition/26-odd-tracks/practice.png)

<a href="docs/galeria/jogos/26-desktop-light.webp"><img src="docs/galeria/jogos/26-desktop-light.webp" width="225" alt="Odd Tracks · Real screenshots"></a>
<a href="docs/galeria/jogos/26-mobile-dark.webp"><img src="docs/galeria/jogos/26-mobile-dark.webp" width="225" alt="Odd Tracks · Real screenshots"></a>

**Ten campaign positions**

| # | Size | intersections | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Reference |
| 02 | 3 × 3 | 5 | Seeded board |
| 03 | 3 × 3 | 6 | Reference |
| 04 | 4 × 4 | 10 | Seeded board |
| 05 | 4 × 4 | 9 | Reference |
| 06 | 5 × 5 | 18 | Seeded board |
| 07 | 5 × 5 | 20 | Reference |
| 08 | 6 × 6 | 26 | Seeded board |
| 09 | 6 × 6 | 27 | Reference |
| 10 | 7 × 7 | 34 | Seeded board |

**Sample seed 2026**

| # | Size | intersections | |
|---|---|---:|---|
| Easy | 3 × 3 | 3 |  |
| Medium | 5 × 5 | 11 |  |
| Hard | 7 × 7 | 29 |  |

[Manual PDF](docs/edition/26-odd-tracks/manual.pdf) · [README](docs/edition/26-odd-tracks/README.md) · [Code](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>27 · Sight Line</summary>

**Position. Combine overlapping lines of sight.**

**Rules and goal:** Find the hidden dots. Each arrow counts dots in its direction up to the edge, even through other clues.

**Symbols and clues:** Arrows give direction and their numbers give the dot count on that ray; an underlined clue already has its count.

**Controls:** Tap repeatedly: mark → × (note) → empty. An underlined clue already sees as many dots as it asks for. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Trace each ray in the direction of its arrow. Follow it to the edge: other clues do not block the ray.

**Common mistake:** Other clues never stop a ray, but clue cells do not themselves hold hidden dots. A dot can satisfy more than one arrow.

**Advanced approach:** When a ray is already satisfied, its other squares cannot hold a dot. Remove them from the candidate pool of every crossing ray. An arrow pointing diagonally keeps that direction to the edge; a different arrow along the way is not an obstacle.

**Progression:** First work with rays whose eligible cells are easy to count. More complex layouts combine crossing directions so an exclusion on one ray narrows another at a distance.

[![Independent practice diagram: Sight Line](docs/edition/27-sight-line/practice.png)](docs/edition/27-sight-line/practice.png)

<a href="docs/galeria/jogos/27-desktop-light.webp"><img src="docs/galeria/jogos/27-desktop-light.webp" width="225" alt="Sight Line · Real screenshots"></a>
<a href="docs/galeria/jogos/27-mobile-dark.webp"><img src="docs/galeria/jogos/27-mobile-dark.webp" width="225" alt="Sight Line · Real screenshots"></a>

**Ten campaign positions**

| # | Size | directions | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Reference |
| 02 | 3 × 3 | 2 | Seeded board |
| 03 | 4 × 4 | 5 | Reference |
| 04 | 4 × 4 | 3 | Seeded board |
| 05 | 5 × 5 | 6 | Reference |
| 06 | 5 × 5 | 6 | Seeded board |
| 07 | 5 × 5 | 4 | Reference |
| 08 | 5 × 5 | 6 | Seeded board |
| 09 | 6 × 6 | 3 | Reference |
| 10 | 6 × 6 | 4 | Seeded board |

**Sample seed 2026**

| # | Size | directions | |
|---|---|---:|---|
| Easy | 4 × 4 | 5 |  |
| Medium | 5 × 5 | 5 |  |
| Hard | 6 × 6 | 5 |  |

[Manual PDF](docs/edition/27-sight-line/manual.pdf) · [README](docs/edition/27-sight-line/README.md) · [Code](src/logic/deductions.mjs)

</details>

<details>
<summary>28 · Tandem</summary>

**Position. Eliminate incompatible pairs across regional boundaries.**

**Rules and goal:** Place one side-by-side pair of dots in each bold region. Pairs in different regions may only touch diagonally.

**Symbols and clues:** Thick contours divide regions; the line joins the two adjacent dots; a cross records a hypothesis.

**Controls:** Press the same cell to cycle: dot, cross, then blank; the cross is just a note. Choose a symbol first only to place it directly in the next cell. Fixed dots count; the line joins a complete pair. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Treat neighbouring cells as pairs in each region. Before adding a dot, check that it does not block the next region across the boundary.

**Common mistake:** Across a boundary, diagonal contact is allowed; edge contact is not. Within a region, the two dots must touch by an edge, not by a corner.

**Advanced approach:** Compare whole pairs, not isolated dots. If every possible pair in one region occupies the same boundary cell, the neighbouring cells on the opposite side of that boundary are excluded. A fixed dot counts toward the pair, and a crossed-out cell is a personal note, not a printed clue.

**Progression:** Use fixed dots and narrow regions to start. Later, competing pairs along multiple boundaries make you test the consequences in neighbouring regions before committing.

[![Independent practice diagram: Tandem](docs/edition/28-tandem/practice.png)](docs/edition/28-tandem/practice.png)

<a href="docs/galeria/jogos/28-desktop-light.webp"><img src="docs/galeria/jogos/28-desktop-light.webp" width="225" alt="Tandem · Real screenshots"></a>
<a href="docs/galeria/jogos/28-mobile-dark.webp"><img src="docs/galeria/jogos/28-mobile-dark.webp" width="225" alt="Tandem · Real screenshots"></a>

**Ten campaign positions**

| # | Size | undecided regions | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Reference |
| 02 | 4 × 4 | 2 | Seeded board |
| 03 | 4 × 4 | 2 | Reference |
| 04 | 5 × 5 | 4 | Seeded board |
| 05 | 5 × 5 | 5 | Reference |
| 06 | 7 × 7 | 5 | Seeded board |
| 07 | 6 × 6 | 7 | Reference |
| 08 | 7 × 7 | 8 | Seeded board |
| 09 | 7 × 7 | 10 | Reference |
| 10 | 8 × 8 | 11 | Seeded board |

**Sample seed 2026**

| # | Size | undecided regions | |
|---|---|---:|---|
| Easy | 4 × 4 | 2 |  |
| Medium | 5 × 5 | 2 |  |
| Hard | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/28-tandem/manual.pdf) · [README](docs/edition/28-tandem/README.md) · [Code](src/logic/tandem.mjs)

</details>

<details>
<summary>29 · Split Vote</summary>

**Patterns. Compare overlapping four-cell quotas.**

**Rules and goal:** Fill with ● and △. Each clue covers the four surrounding cells: three of the symbol shown, or two of each for =.

**Symbols and clues:** Fill cells with ● or △; a circle or triangle clue asks for three of its own symbol; = asks for two of each.

**Controls:** Press the same cell to cycle: dot, triangle, then blank. Choose a symbol first only to place it directly in the next cell. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Compare two overlapping clues. Remove their shared cells mentally to see what each clue tells you about its own cells.

**Common mistake:** An equals clue constrains the whole four-cell block; it does not require matching diagonals or any particular arrangement.

**Advanced approach:** Express every clue as a count of filled circles out of four: a circle means three, a triangle means one, and an equals sign means two. Subtract the quotas of two adjacent clues; their shared cells cancel. A difference of two then forces both private cells of the higher-count block to be circles and both private cells of the other to be triangles.

**Progression:** Begin by completing a nearly full clue. Later, overlapping blocks leave several cells open at once; comparing their quotas can force symbols far from the initial givens.

[![Independent practice diagram: Split Vote](docs/edition/29-split-vote/practice.png)](docs/edition/29-split-vote/practice.png)

<a href="docs/galeria/jogos/29-desktop-light.webp"><img src="docs/galeria/jogos/29-desktop-light.webp" width="225" alt="Split Vote · Real screenshots"></a>
<a href="docs/galeria/jogos/29-mobile-dark.webp"><img src="docs/galeria/jogos/29-mobile-dark.webp" width="225" alt="Split Vote · Real screenshots"></a>

**Ten campaign positions**

| # | Size | empty cells | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Reference |
| 02 | 4 × 4 | 7 | Seeded board |
| 03 | 4 × 4 | 10 | Reference |
| 04 | 4 × 4 | 11 | Seeded board |
| 05 | 4 × 4 | 12 | Reference |
| 06 | 5 × 5 | 16 | Seeded board |
| 07 | 5 × 5 | 20 | Reference |
| 08 | 6 × 6 | 26 | Seeded board |
| 09 | 6 × 6 | 32 | Reference |
| 10 | 7 × 7 | 39 | Seeded board |

**Sample seed 2026**

| # | Size | empty cells | |
|---|---|---:|---|
| Easy | 3 × 3 | 4 |  |
| Medium | 4 × 4 | 9 |  |
| Hard | 5 × 5 | 16 |  |

[Manual PDF](docs/edition/29-split-vote/manual.pdf) · [README](docs/edition/29-split-vote/README.md) · [Code](src/logic/split-vote.mjs)

</details>

<a id="books"></a>
## Books

<a href="docs/edition/books/concept.pdf"><img src="docs/edition/books/concept-cover.png" width="100" alt="Concept and curation"></a> [Concept and curation](docs/edition/books/concept.pdf)

<a href="docs/edition/books/brand.pdf"><img src="docs/edition/books/brand-cover.png" width="100" alt="Brand manual"></a> [Brand manual](docs/edition/books/brand.pdf)

<a href="docs/edition/books/interface.pdf"><img src="docs/edition/books/interface-cover.png" width="100" alt="Interface and accessibility"></a> [Interface and accessibility](docs/edition/books/interface.pdf)

<a href="docs/edition/books/games.pdf"><img src="docs/edition/books/games-cover.png" width="100" alt="The complete game companion"></a> [The complete game companion](docs/edition/books/games.pdf)

<a href="docs/edition/books/levels.pdf"><img src="docs/edition/books/levels-cover.png" width="100" alt="Level design notebook"></a> [Level design notebook](docs/edition/books/levels.pdf)

<a href="docs/edition/books/generation.pdf"><img src="docs/edition/books/generation-cover.png" width="100" alt="Generation and hints"></a> [Generation and hints](docs/edition/books/generation.pdf)

<a id="verification"></a>
## Guides and verification

<details>
<summary>Guides and verification</summary>

Source files in `src/app` handle rendering, accessibility labels and progress; `src/logic` implements independent rule engines; `tools` reproduces campaigns, documents and offline assets; `tests` verifies rules and browser flows; `docs/referencia` preserves the approved reference. Use the engineering notes for limitations and run evidence. No external assets or licences are presumed.

- [Documentation](docs/README.md)
- [Player edition](docs/edition/README.md)
- [Engineering](docs/engenharia/README.md)
- [Matrix](docs/engenharia/matriz.csv)
- [Offline](docs/engenharia/pwa.md)
- [Difficulty review](docs/engenharia/dificuldade.md)
- [Tutorials](docs/engenharia/tutoriais.md)
- [Hints](docs/engenharia/dicas.md)
- [Original package](docs/referencia/Dot-and-Rule-Prompt.md)
- [Tests](tests/README.md)

```sh
node docs/referencia/testes/campanha.cjs
node docs/referencia/testes/inflow.cjs
node --test tests/*.test.mjs
node tools/build-campaign.mjs --check
node tools/build-tutorials.mjs --check
node tools/build-offline.mjs --check
node tools/generator-audit.mjs
python3 tools/check-edition.py
```

</details>
