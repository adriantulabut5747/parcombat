# Balance

Bots on Hard and Master played each other, both sides, first to 3 rounds, with the same rules as the game (`tools/balance.mjs`). After each batch a script moved everyone's power and health a little towards even; the moves themselves were fixed by hand where one stood out.

Last batch: **6,600 whole matches**, no changes after it. With 1,200 matches each, luck alone moves a number by about 3 either way; in the table of pairs (120 matches each) by about 9.

| Fighter | Wins |
|---|---|
| Kalpe | 49% |
| Shade | 53% |
| Mae | 49% |
| Bourbon | 50% |
| Emman | 49% |
| Ken | 48% |
| Harry | 50% |
| William | 50% |
| Calli | 50% |
| Sniper | 51% |
| Henry | 50% |

## Who beats whom (row against column, percent)

| | Kalpe | Shade | Mae | Bourbon | Emman | Ken | Harry | William | Calli | Sniper | Henry |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Kalpe** | - | 50 | 47 | 54 | 43 | 54 | 48 | 43 | 43 | 53 | 55 |
| **Shade** | 50 | - | 48 | 43 | 45 | 47 | 57 | 51 | 47 | 68 | 72 |
| **Mae** | 53 | 52 | - | 41 | 49 | 53 | 42 | 57 | 57 | 45 | 43 |
| **Bourbon** | 46 | 57 | 59 | - | 57 | 44 | 51 | 40 | 48 | 53 | 46 |
| **Emman** | 57 | 55 | 51 | 43 | - | 53 | 40 | 50 | 53 | 46 | 46 |
| **Ken** | 46 | 53 | 47 | 56 | 47 | - | 42 | 52 | 52 | 43 | 48 |
| **Harry** | 52 | 43 | 58 | 49 | 60 | 58 | - | 45 | 52 | 43 | 43 |
| **William** | 57 | 49 | 43 | 60 | 50 | 48 | 55 | - | 49 | 40 | 50 |
| **Calli** | 58 | 53 | 43 | 52 | 48 | 48 | 48 | 51 | - | 50 | 48 |
| **Sniper** | 48 | 33 | 55 | 47 | 54 | 58 | 58 | 60 | 50 | - | 48 |
| **Henry** | 45 | 28 | 58 | 54 | 54 | 53 | 57 | 50 | 52 | 52 | - |

Widest pair: Shade against Henry (72 : 28): she is hard to catch for a slow king. Everybody else is inside 60 : 40, but for Shade against Sniper (68 : 33).

## Checks
- No endless combos: a combo is worth less with every hit and ends by rule; the longest the finder knows are in `src/gen/combos.json`.
- No move that beats everything: `tools/why.mjs` lists how often each move wins, what it costs when guarded, and flags outliers.
- A newcomer who only walks in and presses buttons, guarding now and then, beats Easy almost always, Normal about 3 times in 4, Hard about 1 in 3, Master almost never.
