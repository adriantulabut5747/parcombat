# Balance

Bots on Hard and Master played each other, both sides, first to 3 rounds, with the same rules as the game (`tools/balance.mjs`). After each batch a script moved everyone's power and health a little towards even; the moves themselves were fixed by hand where one stood out.

Last batch: **6,600 whole matches**, no changes after it. With 1,200 matches each, luck alone moves a number by about 3 either way; in the table of pairs (120 matches each) by about 9.

| Fighter | Wins |
|---|---|
| Kalpe | 51% |
| Shade | 46% |
| Mae | 50% |
| Bourbon | 49% |
| Emman | 49% |
| Ken | 51% |
| Harry | 48% |
| William | 51% |
| Calli | 52% |
| Sniper | 51% |
| Henry | 53% |

## Who beats whom (row against column, percent)

| | Kalpe | Shade | Mae | Bourbon | Emman | Ken | Harry | William | Calli | Sniper | Henry |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Kalpe** | - | 53 | 51 | 51 | 48 | 45 | 57 | 52 | 52 | 53 | 45 |
| **Shade** | 47 | - | 43 | 38 | 52 | 37 | 54 | 43 | 37 | 51 | 63 |
| **Mae** | 49 | 57 | - | 35 | 53 | 53 | 49 | 47 | 59 | 47 | 48 |
| **Bourbon** | 49 | 62 | 65 | - | 48 | 32 | 48 | 31 | 51 | 53 | 50 |
| **Emman** | 52 | 48 | 48 | 53 | - | 54 | 44 | 47 | 51 | 52 | 38 |
| **Ken** | 55 | 63 | 48 | 68 | 46 | - | 52 | 49 | 42 | 46 | 46 |
| **Harry** | 43 | 46 | 51 | 52 | 56 | 48 | - | 43 | 50 | 49 | 43 |
| **William** | 48 | 58 | 53 | 69 | 53 | 51 | 58 | - | 41 | 37 | 44 |
| **Calli** | 48 | 63 | 41 | 49 | 49 | 58 | 50 | 59 | - | 48 | 51 |
| **Sniper** | 47 | 49 | 53 | 47 | 48 | 54 | 51 | 63 | 52 | - | 43 |
| **Henry** | 55 | 37 | 53 | 50 | 62 | 54 | 57 | 56 | 49 | 58 | - |

Widest pairs: William against Bourbon (69 : 31), Ken against Bourbon (68 : 32), Bourbon against Mae (65 : 35), Sniper against William (63 : 37). King Henry was once 28 : 72 against Shade; it turned out his body was 12% wider than everybody else's, so quick blades reached him early.

## Checks
- No endless combos: a combo is worth less with every hit and ends by rule; the longest the finder knows are in `src/gen/combos.json`.
- No move that beats everything: `tools/why.mjs` counts how often each move is thrown, lands, is guarded or misses, and what a miss costs; what stood out was fixed by hand.
- No move that misses at the distance it was made for: every blow was tried against every body from 0.8 m to 3 m; four had holes and were fixed.
- A newcomer who only walks in and presses buttons, guarding now and then, beats Easy almost always, Normal about 3 times in 4, Hard about 1 in 3, Master almost never.
