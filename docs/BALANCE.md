# Balance

Bots on Hard and Master played each other, both sides, first to 3 rounds, with the same rules as the game (`tools/balance.mjs`). After each batch a script moved everyone's power and health a little towards even; the moves themselves were fixed by hand where one stood out.

Last batch: **6,600 whole matches**, no changes after it. With 1,200 matches each, luck alone moves a number by about 3 either way; in the table of pairs (120 matches each) by about 9.

| Fighter | Wins |
|---|---|
| Kalpe | 51% |
| Shade | 48% |
| Mae | 52% |
| Bourbon | 49% |
| Emman | 51% |
| Ken | 51% |
| Harry | 50% |
| William | 48% |
| Calli | 49% |
| Sniper | 50% |
| Henry | 51% |

## Who beats whom (row against column, percent)

| | Kalpe | Shade | Mae | Bourbon | Emman | Ken | Harry | William | Calli | Sniper | Henry |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Kalpe** | - | 48 | 45 | 51 | 42 | 54 | 64 | 45 | 50 | 63 | 52 |
| **Shade** | 52 | - | 48 | 39 | 47 | 44 | 53 | 38 | 40 | 58 | 58 |
| **Mae** | 55 | 52 | - | 41 | 52 | 53 | 48 | 62 | 60 | 49 | 50 |
| **Bourbon** | 49 | 61 | 59 | - | 58 | 39 | 40 | 48 | 50 | 48 | 42 |
| **Emman** | 58 | 53 | 48 | 42 | - | 51 | 50 | 44 | 61 | 53 | 53 |
| **Ken** | 46 | 56 | 47 | 61 | 49 | - | 44 | 51 | 53 | 51 | 50 |
| **Harry** | 36 | 47 | 52 | 60 | 50 | 56 | - | 49 | 45 | 52 | 51 |
| **William** | 55 | 63 | 38 | 53 | 56 | 49 | 51 | - | 43 | 30 | 39 |
| **Calli** | 50 | 60 | 40 | 50 | 39 | 47 | 55 | 57 | - | 48 | 47 |
| **Sniper** | 38 | 43 | 51 | 53 | 47 | 49 | 48 | 70 | 52 | - | 46 |
| **Henry** | 48 | 42 | 50 | 58 | 47 | 50 | 49 | 61 | 53 | 54 | - |

Widest pairs: Sniper against William (70 : 30), Kalpe against Harry (64 : 36), William against Shade (63 : 37), Kalpe against Sniper (63 : 37). These are whole matches to three rounds, which make a small edge look big: 70 : 30 in matches is about 61 : 39 in single rounds. The long thin blade keeps William's short tools away; that is meant. Shade against King Henry was once 76 : 24: half her damage there came from running attacks and Vanish, which the slow King cannot stop in time, so those three blows were made lighter and easier to punish.

## Checks
- No endless combos: a combo is worth less with every hit and ends by rule; the longest the finder knows are in `src/gen/combos.json`.
- No move that beats everything: `tools/why.mjs` counts how often each move is thrown, lands, is guarded or misses, and what a miss costs; what stood out was fixed by hand.
- No move that misses at the distance it was made for: every blow was tried against every body from 0.8 m to 3 m; four had holes and were fixed.
- A newcomer who only walks in and presses buttons, guarding now and then, beats Easy almost always, Normal about 3 times in 4, Hard about 1 in 3, Master almost never.
