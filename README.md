**[Play on mobile](https://luigiscofano.github.io/dot-and-rule/)** · **[Play on desktop](https://luigiscofano.github.io/dot-and-rule/)**

Re-entering a puzzle starts with a fresh board; completion credit is kept. The optional game timer in Settings starts disabled, counts active time without a limit, displays the elapsed time in bold and stops on victory. With the timer on, a completed attempt can set a personal best; the victory card celebrates first times and faster records across all games, by game, by difficulty and by game/difficulty, separately for assisted and unassisted play. Open **Progress → Personal bests** to filter the fastest times and their puzzle origin. Untimed attempts and previous completions without measured time do not produce records; backups preserve the fastest measured result.

**Ready-made magazines:** every active game has an edition with 40 official puzzles (10 easy, 10 medium, 10 hard, 10 very hard), an editorial cover and numbered pages. Select 1, 2 or 4 puzzles per A4 sheet; the 40 compact solutions appear separately at the end, four per sheet. Choose 1–2 puzzles per sheet for larger boards. Personalized notebooks remain separate and allow reordering, adding and deleting saved phases.

**Oficina Viva:** the original wordmark and red, blue and yellow game families now guide the entire interface. Uniform desktop cards wrap naturally; a real daily challenge offers an optional starting point. Game screens keep just the game name and the category dot, with coloured moves, tactile controls, a neutral blue hint and a clear next-level action. The four main pages have consistent navigation and distinct actions; printing remains white and monochrome.

**Progress** highlights consecutive days with at least one real win in any game and difficulty (campaign, daily or random). A 1,800-level meter separates unassisted, assisted and older completions; expand **Progress by game** for the 18 individual bars, difficulty filter and custom ordering. Daily streaks remain below, per game. Victory dates start with this update and are included in backups; old completion dates cannot be reconstructed accurately. **On Paper** lets you save several named booklets on this device, add any of the 1,800 campaign levels across all 18 active games, and print one, two or four puzzles per A4 page, with answers at the end. Filter the preview and PDF to one game without changing the saved booklet. The booklet library lets you select, create and delete individual booklets with confirmation, without affecting game progress. The “Pencil Puzzles” subtitle appears in the header on every page and game screen. Progress defaults to the catalog order; use the stacked chevrons to open Reorder, then drag a raised game card or move it with arrows, save a personal order or restore the menu order. The editorial interface uses larger game emblems, rounded paper cards, solid-colored compact tiles and category-colored progress bars; the same game boards, rules, levels and print formats are preserved. Game cards lift subtly on mouse hover or sustained touch without changing their text or icon colours; reduced-motion preferences are respected. A seal over the upper-right corner of a game card marks completion of every official level: a blue check with a silver gradient frame for completed levels with help (or older records with unknown help status), and the original gold imperial outline with a gold gradient frame for levels all recorded without help. Asking for a hint now counts as help; earlier records are preserved. Every game card displays completed campaign levels out of the total, including 0/100 before the first win.

**Progress:** the seven most recent official dates (Brasília clock) show real days with wins and today’s daily challenges, followed by the global campaign meter, expandable game details and personal bests. There is no suggested continuation card. In On Paper, create a notebook, choose one from the shelf, or explore ready-made magazines; the separate editor keeps content and print options together.

If an older menu is still showing, [open the current build](https://luigiscofano.github.io/dot-and-rule/jogar/) in the same browser. Do not clear site data: it stores your progress.

**Daily Puzzle** offers a separate board for every game, every day. Select a game in the menu to open today’s board. Use the calendar beside its card for earlier dates, and the steps icon next to the calendar for **Levels**. The campaign picker is also available inside the game. Daily progress is saved separately from the campaign; unfinished boards remain saved in their games.

Each of the 18 active games has **100 campaign levels**: Easy (1–10), Medium (11–25), Hard (26–50), Very hard (51–75) and Extremely hard (76–100). Previous boards and saved progress retain their stable IDs. Of the 800 previous boards, 795 are unchanged and five historical Inflow boards were repaired to enforce a unique solution. Difficulty bands were reassigned; a few Inflow positions may move without changing saved identifiers. Difficulty follows reproducible, game-specific measures rather than a universal estimate of human effort. The ten-board tables below document the original campaign by stable ID, not its current displayed positions. [Campaign design and verification](docs/engenharia/campanha-50.md).

Since 22 December 2026, daily boards have been generated independently of the campaign. New daily boards are checked against all 100 campaign levels and the daily archive for the same game. The board is shared by all players and changes at midnight in São Paulo (America/Sao_Paulo). Difficulty rotates among Easy, Medium, Hard, Very hard and Extremely hard.
Play in your browser. No sign-in required. On iPhone, open in Safari; to install, tap Share → Add to Home Screen.

On desktop, the board sits to the left of Undo, Hint and illustrated Quick rules. On mobile, these controls and How to play sit below the board. Use the phase button to change levels and the ⋯ menu for random puzzles and assisted play. The circular arrow next to Undo and Hint restarts the current puzzle.


The illustrated guide integrates each rule into a side-by-side correct/incorrect board comparison, with marked cells and a fully solved quick-rule example. These examples are separate from the currently played puzzle and checked by the game engine.
The quick-rule cards use two small, labelled vector examples that explain a specific allowed and forbidden configuration, with one short reminder.
For Slantwise, Sight Line and Tandem, **Print level** opens a black-and-white worksheet with the clues and a solution on a separate page. Use the browser print dialog to print or save a PDF.

[Experimental paper puzzle booklet · 9 printable levels](docs/caderno-de-papel/README.md) (Portuguese; separate from the main catalogue).

On mobile, the hint and its marked position come into view automatically, with no extra button; on a tall board the card can move immediately above it. The visible hint uses short coordinates (R/C), while its accessible announcement expands them. A hint gives one action and its brief logical reason, without repeating the full rules. The same calm blue marks next steps and incompatible areas on a paper-colored card; dashed and double outlines distinguish them without a defeat-style red warning. A satisfied clue gains a continuous, tinted outline in its game category colour; undoing or contradicting the count removes it. The marker reflects the current board, not the answer. Closed dashed vector outlines use symmetric corners and evenly spaced segments, without a join artefact.

<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>

[English](README.md) · [Português brasileiro](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md)

# Dot & Rule.

An editorial collection of visual logic puzzles in the pencil-and-paper tradition, with deduction and pattern recognition. **Luigi Scofano de Araujo.**

[![Tandem · Real screenshots](docs/galeria/jogos/28-desktop-light.webp)](docs/galeria/jogos/28-desktop-light.webp)

The approved reference contains 145 boards. The current application connects 16 rule engines to 100 campaign boards per game and five seeded settings (Easy, Medium, Hard, Very hard and Extremely hard; [how difficulty is verified](docs/engenharia/dificuldade-muito-dificil.md)). A campaign board can be playable and still be a difficulty candidate.

New Very hard puzzles are benchmarked against the original level 10 of each game for both board size and the complexity of its own clues or routes.

The playable edition is published on GitHub Pages.

[Play locally](#play) · [Game collection](#games) · [Books](#books) · [Guides and verification](#verification)

<a id="play"></a>
The personal booklet library, name, contents and print settings now share one continuous workspace, with dividers rather than independent cards. Ready-made magazines remain on their own shelf.

Every ready-made edition and personal booklet starts with a white editorial cover, then two A4 quick-reference pages with eight games each (all 16). Correct and incorrect monochrome examples accompany the concise rules. Puzzle pages contain boards, phase titles and puzzle-specific clues only, with a white background in preview and PDF; compact solutions follow four per sheet.

Hint contours stay inside each piece, including board edges and mirror axes. Inflow colors the entire active channel blue with separate opposing arrows; an incompatible Perforate rectangle has a red perimeter and internal hatch, while the hint card stays neutral.

## Play locally

Run the command below from a checkout and open the local address. On Windows, use `py` instead of `python3`. Start immediately; no account, setup or personal data is required.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/)

Created by Luigi Scofano de Araujo. See the [copyright notice](COPYRIGHT.md).

**Menu and daily puzzles:** On a phone, use the bottom bar or swipe between Games, Progress, On Paper and Settings. You can start a swipe in the blank space above the bottom bar. On desktop, use the page buttons. Settings is its own page for language, light/dark theme and catalog layout. Each game shows a check when today’s puzzle is solved and its own streak of consecutive UTC days. Streaks are stored on this device. Every game has its own calendar: open it to play earlier daily puzzles on their original boards and see the days you have solved. Future dates are not playable. A hollow circle marks a playable day and a circled check marks a solved one. A flame replaces today’s check once you solve at least two days in a row in that game.

<details>
<summary>Layout, languages, installation and themes</summary>

Save data stays in the browser. From localhost or HTTPS, use the browser installation command where available; in iOS Safari use Share → Add to Home Screen. The first complete visit is required before offline use. The installed app requests upright portrait mode on compatible phones; regular browser tabs and iPhone use the device’s rotation settings.

The app icon uses the original red cursive ampersand and final dot on a paper background.

English is the default; Brazilian Portuguese, Spanish and French are available. The wordmark and game names do not change. Light and dark themes use separate palettes. Navigation and labels do not depend on language or colour.

The app opens directly below the wordmark with games grouped by category. On phones the default view is a single list; on desktops the first row has four games. Select a title from the catalogue, which displays all games grouped by style. The Menu button returns to the catalogue without losing your progress. Opening a game, switching levels and returning to the catalogue always start at the top. The opening respects reduced motion. The finished logo holds briefly before the menu appears. In a game, the header shows the level or the random difficulty; the seed stays internal. The header uses line-drawn moon and sun icons to switch to dark and light mode. The game does not show a turn panel by default; select Hint to open the reasoning panel.

The blue Lines category lists Slantwise, Underpass, Inflow, Seams and Wave, in that order. Perforate is third in the yellow Patterns category. The default Progress order and On Paper game lists follow the menu, while custom orders and saved booklets remain unchanged. Halfway is third in the red Positions category, and Silk Mill closes the yellow Patterns category. Settings has a compact view with light cards: Calendar and Levels sit side by side below the game name on every screen. Settings also lets you change the language or appearance. The browser remembers those preferences. About the project sits alongside the Preferences card on desktop and below it on phones. The calendar and stair-step controls keep their original shapes and dimensions, with a subtle red, blue or gold stroke gradient matching each category in light and dark themes.

Free play is the default. Turn on Assisted mode inside any game to reject a move when it proves impossible to finish the puzzle; no solution is shown. If a difficult search cannot decide, the game says it could not verify the move. Hint, Undo and Restart are separate controls. Restart asks for confirmation inside the game and leaves completed levels intact. Hint uses the current board: it shows an opening move, highlights one valid continuation after you play, or points to a conflicting move you can review. With at least three proven incompatible decisions, Hint can restore the most recent position you reached that still had a solution (even an empty board). Undo reverses the restoration. It never adds solution pieces or reveals the full solution. The hint card shows the piece to place using the same shape as the board, with accessible text. Pencil-mark × entries are notes, not constraints.

The compact, illustrated How to play and Assisted mode controls stay easy to tap: their visible faces are 32 px tall, with 44 px touch targets. The framed Your turn note stays separate from the board.

[Offline](docs/engenharia/pwa.md)

Use **Menu** to return to the catalogue. The **⋯** button on the same row opens game options, including random levels, and dims the background. For language, theme or catalogue layout, return to Menu and open Settings. Finish a board to reveal a brief victory animation and navigate between levels of the same game.

A fresh victory briefly gathers three colored dots around the authentic cursive brand mark at the center of the board. The final period lands, small puzzle shapes celebrate, and the animation disappears; the result and navigation remain visible. Reduced motion skips the celebration.

Campaign levels have a solid outline after an unassisted-mode win and a dotted outline if assisted mode was used; older wins without a recorded mode show a checkmark only. The completion status is on the level button, without a separate in-game legend.

</details>

<a id="games"></a>
## Play preferences

Settings also offer optional confirmation before using a hint, quick rules expanded or collapsed by default, stronger board-only contrast, auxiliary markers distinguished by shape, and a 1/2/4 puzzles-per-page default for new custom notebooks. The original gameplay behavior is the default; cancellation never uses assistance or starts the hint cooldown, and existing notebooks retain their own layout. The five preferences are stored locally and included in versioned backups; older backups without them preserve current choices.

## Game collection

<details>
<summary>01 · Mirror Line</summary>

**Positions. Perpendicular symmetry**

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

**Ten original boards (stable IDs)**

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
<summary>03 · Ripple</summary>

**Positions. Distance and exclusion**

**Rules and goal:** Use the fewest hidden dots possible (the counter shows the proven minimum). A clue is its distance to the nearest dot, counting side steps even across clues.

**Symbols and clues:** Numbers: nearest-dot distances; crosses: impossible cells; counter: dots found.

**Controls:** Tap repeatedly: mark → × (note) → empty. Dots cannot be closer to a clue than the distance it shows. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Use distance along rows and columns, not diagonals. Compare the possible locations nearest to each numbered clue.

**Common mistake:** A clue is not a wall and is never a place to mark a hidden dot.

**Advanced approach:** A large clue rules out every cell closer than its number. Cross these forbidden zones before looking for a dot that can satisfy two clues at once.

**Progression:** Overlapping distance bands require combining deductions across clues.

[![Independent practice diagram: Ripple](docs/edition/03-ripple/practice.png)](docs/edition/03-ripple/practice.png)

<a href="docs/galeria/jogos/03-desktop-light.webp"><img src="docs/galeria/jogos/03-desktop-light.webp" width="225" alt="Ripple · Real screenshots"></a>
<a href="docs/galeria/jogos/03-mobile-dark.webp"><img src="docs/galeria/jogos/03-mobile-dark.webp" width="225" alt="Ripple · Real screenshots"></a>

**Ten original boards (stable IDs)**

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
<summary>06 · Inflow</summary>

Arrowheads remain clear of the numbered nodes even on dense boards; opposing arrows are drawn in separate lanes in free play.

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

**Ten original boards (stable IDs)**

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

**Ten original boards (stable IDs)**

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

**Ten original boards (stable IDs)**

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
<summary>13 · Seams</summary>

**Lines. Match neighbours under overlapping local counts.**

**Rules and goal:** Pair every dot with a side neighbour. Each clue counts complete pairs in the four surrounding cells.

**Symbols and clues:** Dots are endpoints; a line is a pair; each number at an intersection belongs to its four surrounding cells.

**Controls:** Tap two side neighbours to connect them. Tap the first one again to cancel. Tap either linked endpoint to remove the connection. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A clue counts whole pairs inside its four cells, not single endpoints. Check that your pair does not take away space needed by another seam.

**Common mistake:** A pair counts only when both endpoints are in the four-cell window, not when just one is inside.

**Advanced approach:** An internal pair shared by overlapping windows consumes one unit in both clues and occupies both endpoints.

**Progression:** More endpoints and overlapping windows make seemingly legal local matches compete for neighbours.

[![Independent practice diagram: Seams](docs/edition/13-seams/practice.png)](docs/edition/13-seams/practice.png)

<a href="docs/galeria/jogos/13-desktop-light.webp"><img src="docs/galeria/jogos/13-desktop-light.webp" width="225" alt="Seams · Real screenshots"></a>
<a href="docs/galeria/jogos/13-mobile-dark.webp"><img src="docs/galeria/jogos/13-mobile-dark.webp" width="225" alt="Seams · Real screenshots"></a>

**Ten original boards (stable IDs)**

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
<summary>20 · Dial</summary>

**Patterns. Combine arithmetic matching with a non-crossing circular arrangement.**

**Rules and goal:** Pair the numbers to make the listed sums without crossing any lines.

**Symbols and clues:** Circle numbers are endpoints, lines are pairs, and the separate totals list supplies the sums to match.

**Controls:** Tap two positions to join them. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Subtract a chosen end value from a pending target to find its partner. Check whether that chord would cross another.

**Common mistake:** A correct sum is not enough if the chord crosses a placed link or divides the free endpoints into odd groups.

**Advanced approach:** For each candidate chord, count the free endpoints in the two arcs it separates; both must be even before checking sums inside them.

**Progression:** More endpoints mean more candidate sums share a number or create chords that compete for the same arc.

[![Independent practice diagram: Dial](docs/edition/20-dial/practice.png)](docs/edition/20-dial/practice.png)

<a href="docs/galeria/jogos/20-desktop-light.webp"><img src="docs/galeria/jogos/20-desktop-light.webp" width="225" alt="Dial · Real screenshots"></a>
<a href="docs/galeria/jogos/20-mobile-dark.webp"><img src="docs/galeria/jogos/20-mobile-dark.webp" width="225" alt="Dial · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

**Lines. Track transitions across two axes.**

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

**Ten original boards (stable IDs)**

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

**Patterns. Tile a space without leaving gaps.**

**Rules and goal:** Use a solid dot and a hollow circle as opposite corners. Cover the board with rectangles that do not overlap or contain extra marks.

**Symbols and clues:** Filled dot and hollow circle mark opposite corners; shaded rectangles show occupied cells.

**Controls:** Tap the two opposite marks in either order, or drag from one to the other to preview and place the rectangle. A rectangle may be one cell wide or high. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection. On a computer, click or focus a control and press Enter; on touchscreens, tap it. The next short touch after dragging is accepted even if the browser suppresses its native click.

**First approach:** Read each proposed pair as part of a rectangle. Check the space it reserves before choosing another pair.

**Common mistake:** A one-cell-wide strip is a valid rectangle. Covering all the marks is not enough: every square must be covered exactly once.

**Advanced approach:** Check the board corners and narrow uncovered strips before filling the middle. List opposite-corner pairs whose rectangles reach each such area without enclosing another mark. If only one rectangle reaches a square, test that rectangle against neighbouring gaps before committing.

**Progression:** Begin by matching obvious corners; later rectangles compete for awkward strips, and consequences may only become visible in the remaining uncovered space.

[![Independent practice diagram: Perforate](docs/edition/22-perforate/practice.png)](docs/edition/22-perforate/practice.png)

<a href="docs/galeria/jogos/22-desktop-light.webp"><img src="docs/galeria/jogos/22-desktop-light.webp" width="225" alt="Perforate · Real screenshots"></a>
<a href="docs/galeria/jogos/22-mobile-dark.webp"><img src="docs/galeria/jogos/22-mobile-dark.webp" width="225" alt="Perforate · Real screenshots"></a>

**Ten original boards (stable IDs)**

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
<summary>24 · Halfway</summary>

**Positions. Match endpoints with exact central symmetry.**

**Rules and goal:** Pair each filled dot with an open circle. Each link must have a diamond at its exact midpoint. Use each diamond once. Campaign levels 1–25 forbid crossings; later levels allow them.

**Symbols and clues:** Filled dots and hollow circles are endpoints; diamonds are required midpoints, not waypoints. When a midpoint shares a square with an endpoint, a larger outlined diamond surrounds the dot or circle without covering it. A dashed outline marks a used midpoint.

**Controls:** Select either endpoint and then one of the opposite kind. The link can run at any angle. Tap your first choice again to cancel. Tap either linked endpoint to remove the connection. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A diamond must be exactly halfway along the link, not merely somewhere on it. The link may be diagonal.

**Common mistake:** A segment passing through a diamond does not count if the diamond is off centre. Crossing another segment is prohibited in campaign levels 1–25.

**Advanced approach:** For each diamond, imagine reflecting a filled dot across it and check whether the image is an unused hollow circle. If two links contend for a diamond or an endpoint, see whether one of them has another option. Campaign levels 26–100 allow crossings; no level allows sharing endpoints or midpoints.

**Progression:** Start by reflecting endpoints around isolated diamonds. Later, several pairs can share a potential midpoint; preserving unique endpoints and unused diamonds becomes decisive.

All 100 campaign levels were made much more accessible: one pair in levels 1–10, two in 11–50, three in 51–75 and four in 76–100. Boards are 3 × 3 to 5 × 5. The first 25 still forbid crossings; solutions through level 75 have none. The last two levels retain examples of shared midpoints, with at most two crossing or touching segments. Every board has a unique solution through forced links, without guessing. Measured editorial load is about 40–54% lower across all bands. Previously published daily puzzles, random seeds and completion credits are unchanged.

[![Independent practice diagram: Halfway](docs/edition/24-halfway/practice.png)](docs/edition/24-halfway/practice.png)

<a href="docs/galeria/jogos/24-desktop-light.webp"><img src="docs/galeria/jogos/24-desktop-light.webp" width="225" alt="Halfway · Real screenshots"></a>
<a href="docs/galeria/jogos/24-mobile-dark.webp"><img src="docs/galeria/jogos/24-mobile-dark.webp" width="225" alt="Halfway · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

**Controls:** Press the same cell to cycle: descending, ascending, then blank. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** A zero corner excludes every diagonal that would touch it. Check each new slash against both endpoints.

**Hint:** The game prefers a forced diagonal from a zero, a full corner/edge/interior vertex, or a clue whose remaining quota determines all adjacent open cells. It highlights one cell and the relevant numbered vertex, explains why, and never places the diagonal for you.

**Common mistake:** A diagonal touches two corners, not four. Do not reject a loop simply because it is a loop; the rules only prescribe one stroke per cell and the numbered counts.

**Advanced approach:** At a numbered vertex, subtract the ends already drawn from the clue, then count the undecided cells that can still reach it. If the counts match, all those cells must contribute; if none are needed, every remaining diagonal must turn away. Check the other end of each forced stroke next.

**Progression:** Start from corner or edge clues with few adjacent cells. Later, connect deductions through interior vertices where several unfinished cells can still contribute.

[![Independent practice diagram: Slantwise](docs/edition/25-slantwise/practice.png)](docs/edition/25-slantwise/practice.png)

<a href="docs/galeria/jogos/25-desktop-light.webp"><img src="docs/galeria/jogos/25-desktop-light.webp" width="225" alt="Slantwise · Real screenshots"></a>
<a href="docs/galeria/jogos/25-mobile-dark.webp"><img src="docs/galeria/jogos/25-mobile-dark.webp" width="225" alt="Slantwise · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

**Ten original boards (stable IDs)**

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

**Positions. Combine overlapping lines of sight.**

**Rules and goal:** Find the hidden dots. Each arrow counts dots in its direction up to the edge, even through other clues.

**Symbols and clues:** Arrows give direction and their numbers give the dot count on that ray; an outlined, tinted clue already has its count.

**Controls:** Tap repeatedly: mark → × (note) → empty. An outlined, tinted clue already sees the requested number of dots. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Trace each ray in the direction of its arrow. Follow it to the edge: other clues do not block the ray.

**Common mistake:** Other clues never stop a ray, but clue cells do not themselves hold hidden dots. A dot can satisfy more than one arrow.

**Advanced approach:** When a ray is already satisfied, its other squares cannot hold a dot. Remove them from the candidate pool of every crossing ray. An arrow pointing diagonally keeps that direction to the edge; a different arrow along the way is not an obstacle.

**Progression:** First work with rays whose eligible cells are easy to count. More complex layouts combine crossing directions so an exclusion on one ray narrows another at a distance.

[![Independent practice diagram: Sight Line](docs/edition/27-sight-line/practice.png)](docs/edition/27-sight-line/practice.png)

<a href="docs/galeria/jogos/27-desktop-light.webp"><img src="docs/galeria/jogos/27-desktop-light.webp" width="225" alt="Sight Line · Real screenshots"></a>
<a href="docs/galeria/jogos/27-mobile-dark.webp"><img src="docs/galeria/jogos/27-mobile-dark.webp" width="225" alt="Sight Line · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

**Positions. Eliminate incompatible pairs across regional boundaries.**

**Rules and goal:** Place one side-by-side pair of dots in each bold region. Pairs in different regions may only touch diagonally.

**Symbols and clues:** Thick contours divide regions; the line joins the two adjacent dots; a cross records a hypothesis.

**Controls:** Press the same cell to cycle: dot, cross, then blank; the cross is just a note. Choose a symbol first only to place it directly in the next cell. Fixed dots count; the line joins a complete pair. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Treat neighbouring cells as pairs in each region. Before adding a dot, check that it does not block the next region across the boundary.

**Common mistake:** Across a boundary, diagonal contact is allowed; edge contact is not. Within a region, the two dots must touch by an edge, not by a corner.

**Advanced approach:** Compare whole pairs, not isolated dots. If every possible pair in one region occupies the same boundary cell, the neighbouring cells on the opposite side of that boundary are excluded. A fixed dot counts toward the pair, and a crossed-out cell is a personal note, not a printed clue.

**Progression:** Use fixed dots and narrow regions to start. Later, competing pairs along multiple boundaries make you test the consequences in neighbouring regions before committing. The ten easy campaign levels remain unchanged. Levels 11–100 use a higher measured workload; the final challenge is a 16 × 16 board with 58 regions and four fixed dots, requiring deduction across multiple boundaries and a contradiction proof.

[![Independent practice diagram: Tandem](docs/edition/28-tandem/practice.png)](docs/edition/28-tandem/practice.png)

<a href="docs/galeria/jogos/28-desktop-light.webp"><img src="docs/galeria/jogos/28-desktop-light.webp" width="225" alt="Tandem · Real screenshots"></a>
<a href="docs/galeria/jogos/28-mobile-dark.webp"><img src="docs/galeria/jogos/28-mobile-dark.webp" width="225" alt="Tandem · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

**Majority revision:** Four equal symbols satisfy a majority clue. All 100 campaign boards have a unique solution established by logical deductions without guessing; only 81 boards required replacement. Stable IDs, difficulty bands, dimensions and completion credits are preserved.

**Patterns. Compare overlapping four-cell quotas.**

**Rules and goal:** Fill with ● and △. Each clue covers the four surrounding cells: three or four of the symbol shown, or exactly two of each for =.

**Symbols and clues:** Fill cells with ● or △; a circle or triangle clue asks for three or four of its own symbol; = asks for exactly two of each.

**Controls:** Press the same cell to cycle: dot, triangle, then blank. Choose a symbol first only to place it directly in the next cell. On a computer, click or focus a control and press Enter; on touchscreens, tap it.

**First approach:** Compare the allowed ranges in overlapping clues. Establish which symbols are still forced, without treating a majority as an exact count.

**Common mistake:** An equals clue constrains the whole four-cell block; it does not require matching diagonals or any particular arrangement.

**Advanced approach:** Think in ranges: a dot clue allows three or four dots; a triangle clue allows zero or one dot; equality requires two. Check what each overlapping block can still contain. Three matching symbols alone cannot determine the fourth; use another clue.

**Progression:** Begin by completing a nearly full clue. Later, overlapping blocks leave several cells open at once; comparing their quotas can force symbols far from the initial givens.

[![Independent practice diagram: Split Vote](docs/edition/29-split-vote/practice.png)](docs/edition/29-split-vote/practice.png)

<a href="docs/galeria/jogos/29-desktop-light.webp"><img src="docs/galeria/jogos/29-desktop-light.webp" width="225" alt="Split Vote · Real screenshots"></a>
<a href="docs/galeria/jogos/29-mobile-dark.webp"><img src="docs/galeria/jogos/29-mobile-dark.webp" width="225" alt="Split Vote · Real screenshots"></a>

**Ten original boards (stable IDs)**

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

<details>
<summary>Legacy games</summary>

Retired from the live catalogue; preserved with rules, strategy and level design.

[Illustrated legacy PDF](docs/legacy/dot-and-rule-jogos-legados.pdf) · [Índice](docs/legacy/README.md)

- [Blackout](docs/legacy/02-blackout/README.md)
- [Rigid Line](docs/legacy/04-rigid-line/README.md)
- [Beacon Run](docs/legacy/05-beacon-run/README.md)
- [Offset](docs/legacy/09-offset/README.md)
- [Misprint](docs/legacy/10-misprint/README.md)
- [Skip Turn](docs/legacy/11-skip-turn/README.md)
- [Pulse Ring](docs/legacy/12-pulse-ring/README.md)
- [Quarter Turn](docs/legacy/14-quarter-turn/README.md)
- [Overprint](docs/legacy/15-overprint/README.md)
- [Fold](docs/legacy/16-fold/README.md)
- [Margin](docs/legacy/17-margin/README.md)
- [Reverse](docs/legacy/18-reverse/README.md)
- [Core](docs/legacy/19-core/README.md)
- [Stride](docs/legacy/23-stride/README.md)

</details>


<details>
<summary>30 · Backbeat</summary>

**Patterns. Cross-check equal intervals in the rows against exact column totals.**

**Rules and goal:** Place exactly three equally spaced beats in every row. Each column must match the number above it. Mark all other cells ×.

**Symbols and clues:** A dot is a beat. A cross confirms empty; a blank cell is undecided. Fixed clues cannot be edited.

**Controls:** Tap to cycle: beat → × (empty) → undecided. Fixed cells cannot change. On a computer, click or focus a control and press Enter; on touchscreens, tap it. The counter to the right of each row shows beats placed out of three, including fixed dots.

**First approach:** List the equally spaced triples that fit a row, then compare the columns they use.

**Common mistake:** Three beats in a row are not enough if the two gaps differ, even when the column totals match.

**Advanced approach:** Compare the capacity of two or three columns together before choosing the row’s interval.

**Progression:** The original Pulso puzzles progress from simple column quotas to the combined capacity of several columns.

[![Independent practice diagram: Backbeat](docs/edition/30-backbeat/practice.png)](docs/edition/30-backbeat/practice.png)


**Ten original boards (stable IDs)**

| # | Size | unfilled cells | |
|---|---|---:|---|
| 01 | 7 × 4 | 24 | Seeded board |
| 02 | 6 × 5 | 25 | Seeded board |
| 03 | 8 × 5 | 34 | Seeded board |
| 04 | 8 × 6 | 42 | Seeded board |
| 05 | 9 × 6 | 47 | Seeded board |
| 06 | 7 × 4 | 24 | Seeded board |
| 07 | 8 × 5 | 33 | Seeded board |
| 08 | 9 × 6 | 47 | Seeded board |
| 09 | 9 × 6 | 47 | Seeded board |
| 10 | 9 × 6 | 47 | Seeded board |

**Sample seed 2026**

| # | Size | unfilled cells | |
|---|---|---:|---|
| Easy | 5 × 3 | 8 |  |
| Medium | 6 × 4 | 16 |  |
| Hard | 8 × 5 | 32 |  |

[Manual PDF](docs/edition/30-backbeat/manual.pdf) · [README](docs/edition/30-backbeat/README.md) · [Code](src/logic/backbeat.mjs)

</details>

<details>
<summary>31 · Crownwake</summary>

[Crownwake](docs/crownwake.md) — 100 phases. The centre sets the required crown total; each number on an edge counts steps across the section between consecutive crowns. An optional × marks an empty seat.

[![Crownwake](docs/edition/31-crownwake/practice.png)](docs/edition/31-crownwake/practice.png)

[PDF](docs/edition/31-crownwake/manual.pdf) · [README](docs/edition/31-crownwake/README.md) · [Source](src/logic/crownwake.mjs)

</details>

<details>
<summary>32 · Silk Mill</summary>

[Silk Mill](docs/edition/32-silk-mill/ENGINE.md) — 100 phases. Connect identical border symbols with independent threads; use straight crossings, curves or mirrored curves. Every cell must be filled and internal loops are forbidden. Easy levels use the first two pieces; mirrored curves enter in Medium and are necessary from Hard.

[![Silk Mill](docs/edition/32-silk-mill/practice.png)](docs/edition/32-silk-mill/practice.png)

[PDF](docs/edition/32-silk-mill/manual.pdf) · [README](docs/edition/32-silk-mill/README.md) · [Source](src/logic/silkmill.mjs)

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
- [Hints](docs/engenharia/dicas.md) — After each hint, the same puzzle’s Hint button becomes available again in 5 seconds; a gray fill recedes from right to left. The hint explains the move and prioritizes deductions that you can check on the current board.
- [Original package](docs/referencia/Dot-and-Rule-Prompt.md)
- [Tests](tests/README.md)

**How to play** opens a detailed guide for every game, with step-by-step explanations and still illustrations.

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

<details>
<summary>Playing, keyboard and sharing</summary>

New players can try the first campaign puzzle from the daily board. On desktop, small boards scale down and larger boards retain more space. On phones, boards fit the available width without a separate enlargement control. During touch play, including Safari on iPhone/iPad and the installed app, the viewport requests scale 1 and blocks pinch gestures at the document level. One-finger scrolling and zoom outside play remain available; the browser retains control of its accessibility zoom. The arrow keys move focus, Enter cycles the mark; U/H/R undo, hint, restart. In cell-cycle games, 1–3 select the available marks and 0 erases. The victory panel next to the controls keeps the solved board visible and offers a shareable card without the solution or private saved data.

</details>

<details>
<summary>Release refinements</summary>

### Complete rules and error hints

How to play now distinguishes permitted and forbidden moves, including edge cases, in all four languages. Quick rules include essential totals and constraints. Proven mistakes highlight the conflicting marks and implicated regions or endpoints, explain the contradiction, and suggest how to revise; uncertain positions are never treated as incorrect.

**Progress and preferences:** see completions with and without assistance, the next unfinished level and each game’s daily streak. Settings include system appearance and independent sound, vibration (where supported), and reduced motion options. Export or import a JSON backup of completions and notebooks; importing preserves existing data and does not import unfinished games.

The main flame in Progress gently flickers; a new streak day triggers a stronger sway on the first visit after the win, then returns to its subtle movement. Repeat wins on the same day do not replay the effect. Both reduced-motion settings are respected.

The catalogue shows today's difficulty next to campaign progress. Levels opens an overlay with all five bands and a shortcut to the first unsolved level; the board stays in place. Calendar streaks use the same Brasa gradient flame throughout. Page transitions move only the newly opened page, respecting reduced motion.

Three thematic editions complement the per-game magazines: First steps (36), Weekly challenge (28), For experts (36).

</details>

**On Paper library.** Open My booklets to create, edit or delete a named booklet. Pick a game and an optional end level to add a range (duplicates are skipped), expand the contiguous game groups to reorder individual levels, and choose a visual 1/2/4-puzzle A4 layout. Ready-made booklets is a separate shelf with three special editions and category filters. Existing saved layouts and print rules are unchanged.

`node --test tests/crownwake.test.mjs tests/silkmill.test.mjs`

The Daily shortcut keeps its streak or completion badge beside the calendar, with the label on a separate row. In On Paper, **My booklets** and **Ready-made booklets** remain visible in the library and editor; switching tabs preserves saved booklets.

## Code quality

Development uses readable JS/CSS and Python, with purposeful Brazilian Portuguese comments. Install the pinned development tools with `npm ci` and `python -m pip install -r requirements-dev.txt`. Run `npm run format:check` and `python -m black --line-length 100 --check tools/*.py`. This does not add a production dependency. See [formatting, generated assets and parity checks](docs/engenharia/qualidade-codigo.md).

The application now has explicit controllers for printing, hints, campaign selection and random generation; session and board modules retain their original public imports. See the [application architecture](docs/engenharia/arquitetura-app.md).

The puzzle engines for Silk Mill, Crownwake, deductions, covers, trails, and pattern grids separate generation from solving and certification, keeping the same public imports and seeded results. See the [source inventory and audit](docs/engenharia/auditoria-codigo.md).

The fourth review separates the command dispatch, hub/game rendering and quick-rule SVG drawing layers. See the [flow and illustration parity checks](docs/engenharia/fluxos-e-desenhos.md).


## Copyright and attribution

© 2026–2027 Luigi Scofano de Araujo, as to original material for which he holds rights. Read the [reserved-rights notice](LICENSE) and [scope, third-party rights and attribution](COPYRIGHT.md). Earlier permissions, specific licenses and legal exceptions remain intact. No trademark registration is claimed.
