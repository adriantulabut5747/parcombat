# Balance

Bots on Hard and Master played each other, both sides, first to 3 rounds, with the same rules as the game (`tools/balance.mjs`). After each batch a script moved everyone's power and health a little towards even; the moves themselves were fixed by hand where one stood out.

Last batch: **6,600 whole matches**, no changes after it. With 1,200 matches each, luck alone moves a number by about 3 either way; in the table of pairs (120 matches each) by about 9.

| Fighter | Wins |
|---|---|
| Kalpe | 50% |
| Shade | 47% |
| Mae | 50% |
| Bourbon | 49% |
| Emman | 49% |
| Ken | 51% |
| Harry | 49% |
| William | 51% |
| Calli | 50% |
| Sniper | 51% |
| Henry | 52% |

## Who beats whom (row against column, percent)

| | Kalpe | Shade | Mae | Bourbon | Emman | Ken | Harry | William | Calli | Sniper | Henry |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Kalpe** | - | 53 | 50 | 51 | 48 | 48 | 53 | 53 | 48 | 54 | 44 |
| **Shade** | 48 | - | 43 | 38 | 44 | 38 | 56 | 43 | 43 | 51 | 63 |
| **Mae** | 50 | 57 | - | 35 | 50 | 56 | 48 | 46 | 61 | 47 | 48 |
| **Bourbon** | 49 | 62 | 65 | - | 56 | 32 | 47 | 30 | 48 | 53 | 50 |
| **Emman** | 52 | 56 | 50 | 44 | - | 53 | 48 | 47 | 57 | 46 | 43 |
| **Ken** | 53 | 62 | 44 | 68 | 48 | - | 50 | 52 | 44 | 45 | 45 |
| **Harry** | 47 | 44 | 52 | 53 | 53 | 50 | - | 46 | 55 | 48 | 44 |
| **William** | 47 | 58 | 54 | 70 | 53 | 48 | 54 | - | 44 | 37 | 48 |
| **Calli** | 53 | 57 | 39 | 53 | 43 | 56 | 45 | 56 | - | 51 | 53 |
| **Sniper** | 46 | 49 | 53 | 47 | 54 | 55 | 52 | 63 | 49 | - | 43 |
| **Henry** | 56 | 37 | 53 | 50 | 57 | 55 | 56 | 53 | 48 | 58 | - |

Widest pairs: William against Bourbon (70 : 30), Ken against Bourbon (68 : 32), Bourbon against Mae (65 : 35), Shade against Henry (63 : 37). These are whole matches to three rounds, which make a small edge look big: 70 : 30 in matches is about 61 : 39 in single rounds. William and Ken are quick enough up close to stop the slow hermit; he in turn outlasts Mae. King Henry was once 28 : 72 against Shade; it turned out his body was 12% wider than everybody else's, so quick blades reached him early.

## Checks
- No endless combos: a combo is worth less with every hit and ends by rule; the longest the finder knows are in `src/gen/combos.json`.
- No move that beats everything: `tools/why.mjs` counts how often each move is thrown, lands, is guarded or misses, and what a miss costs; what stood out was fixed by hand.
- No move that misses at the distance it was made for: every blow was tried against every body from 0.8 m to 3 m; four had holes and were fixed.
- A newcomer who only walks in and presses buttons, guarding now and then, beats Easy almost always, Normal about 3 times in 4, Hard about 1 in 3, Master almost never.
