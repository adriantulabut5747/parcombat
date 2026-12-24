# Parcombat

A 3D fighting game with the heroes of Parcade. It runs in the browser, on a phone held sideways or on a computer.

**Play:** https://adriantulabut5747.github.io/parcombat

One against one, first to three rounds, sixty seconds each. Eleven fighters, six places, five ways to play: Arcade, Versus bots, Two players, Online by room code, Training.

## Hands

| | Phone | Keyboard | Second player | Gamepad |
|---|---|---|---|---|
| Walk, block (hold back), crouch | left thumb | A D S | arrows | stick or cross |
| Step into / out of the picture | left thumb up, two halves | W E | up, right Shift | up, L1 / L2 |
| Fast · Heavy · Low | right thumb | J K L | , . / or Num 1 2 3 | X · Y · A |
| Grab · Skill | right thumb | U I | ; ' or Num 4 5 | B · R1 |
| Finisher, when your health is low | appears by itself | O | Enter or Num 6 | R2 |

Fast three times is a combo. A direction with a button gives the real moves; every one is in the move list, and Training teaches five combos for each fighter.

## Files

- `index.html`, `game/`: what the browser loads. `assets/`: models, pictures and sounds, all made by the scripts in `art/`.
- `src/`: the game. The rules (`src/sim`) run apart from the picture, sixty steps a second.
- `tools/build.mjs` bundles `src/` into `game/`. `tools/bake.mjs`, `combos.mjs`, `balance.mjs` measure reach, find combos and let bots fight.
- `docs/BUILD-NOTES.md` says how and why, `docs/BALANCE.md` who beats whom, `docs/RATINGS.md` the scores, `CHECKLIST.md` what is done.

Everything here was made for this game: no stock or free models, pictures, sounds or fonts. The only outside code is three.js.
