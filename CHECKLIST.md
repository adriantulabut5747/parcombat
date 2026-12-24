# Parcombat checklist

`[ ]` open · `[~]` built, not yet seen working in the game · `[x]` seen working in the running game.
Work the worst open item first. Finished = nothing open, every score 9+, and two rounds in a row that find nothing new.
How things are built and why: `docs/BUILD-NOTES.md`. Scores per round: `docs/RATINGS.md`.

## Rules that never bend
- [~] Every model, texture, icon and sound made here. No stock, no free packs.
- [x] No guns. No purple. No emoji, no default fonts, no plain boxes.
- [~] Nothing named or copied from another fighting game.
- [~] Big round head on every fighter. Nobody half finished on the select screen.
- [x] Real HP and damage. Nobody loses by being pushed off.
- [~] Only this repo is touched. Realtime: only broadcast channels starting `parcombat-`.

## Core fight
- [~] Rules at a fixed 60 steps a second, apart from graphics, same result on every machine
- [~] First to 3 rounds, 60 seconds each, time up = more health wins, draw handled
- [x] Fast, Heavy, Low, Grab, Skill; direction plus button; Fast x3 is a combo
- [x] High / mid / low; standing block (hold back), crouching block
- [~] Forward dash, back dash, run, sidestep both ways, tracking moves that catch sidesteps
- [~] Throws (3 each) and throw breaks with a window
- [~] Punishes (unsafe moves really are), counter hits, whiff punishes
- [~] Launchers, juggles, one slam extension, damage scaling, hard limit: no endless combos
- [~] Wall hits, wall splat, wall combo
- [~] Knockdown: lie, quick rise, roll in / out, rising kicks (mid and low), tech on landing, ground hits
- [~] Fury at low health: more damage, and one finisher with its own camera
- [~] Input buffer, instant taps, chip only where meant
- [~] No move beats everything (checked by bots)

## Hit feel
- [x] Freeze on hit, scaled by weight; camera kick; body bends where hit
- [~] Sparks, dust, water / mud / cloth bits by stage, weapon trails
- [~] Fist, blade or foot really touches (hit volumes come from the animation)
- [~] Deep layered sound per weight and per weapon
- [x] Slow last blow, KO camera

## Animation
- [~] Wind-up, snap, follow-through, recovery, weight; planted feet; no foot sliding
- [~] Coats, hair, ropes, chains, capes, tails on physics and colliding with the body
- [~] Faces: blink, angry, hurt, eyes shut on KO
- [x] Weapons stay in the hand; two-handed grips hold
- [~] Smooth changes between any two moves
- [ ] Sheet of every attack stepped picture by picture, per fighter

## Fighters (look · 25+ moves · 3 throws · stance, walk · block, hurt, fall, get up · entrance, win · voice · finisher · skill)
- [~] 1 Kalpe the Ninja · Smoke Step
- [~] 2 Shade · Vanish
- [~] 3 Mae the Canopy · Canopy Step
- [~] 4 Bourbon · Earth Wall
- [~] 5 Emman the Poacher · Bear Trap
- [~] 6 Ken the Trapper · Snare Net
- [~] 7 Harry the Angler · Reel In
- [~] 8 William the Mechanic · Good Dog (Greg)
- [~] 9 Calli the Dusk · Ink Tide
- [~] 10 Sniper · Long Shot (blade)
- [~] 11 King Henry · Cataract

## Stages (depth · own light · weather · music · breakables · last-round change)
- [x] 1 Storm Keep: rain, lightning, wet stone, shattering tiles
- [x] 2 The Hush: veils, candles that go out
- [x] 3 The Five Eaves: moon bridge, pond, lanterns, railing breaks to the bank
- [x] 4 The Kill Pit: log walls, mud, crocs behind stakes
- [x] 5 The Gorge Rig: timber, rope, dawn mist, wind, swinging planks
- [~] 6 The Great Falls: palace, gold, white water

## Look and camera
- [~] Stitched cloth, worn leather, scratched iron, wet skin, rim light, real shadows
- [~] Camera breathes, closes in on big hits, never through a wall, nothing covers a fighter
- [~] Bloom, grade, vignette tuned per stage
- [~] Fighters always stand off the background

## Modes
- [~] Arcade: 8 fights, King Henry last, an ending for each of the 11
- [~] Versus bots, 4 levels
- [~] Two players on one computer
- [~] Training: move list, shown buttons, frame numbers, hitting / blocking / copying dummy, 5 combo lessons each
- [~] Online by room code
- [x] Short teaching first fight

## Bots
- [~] Block, punish, throw, break throws, juggle, mix, change plans, make mistakes, never read buttons
- [~] 4 levels that feel different
- [ ] Thousands of bot matches, every pair near even, numbers in `docs/BALANCE.md`

## Online
- [x] Rollback over WebRTC, both sides always agree (checksums)
- [x] Fallback through the channel in bundles, about 10 messages a second each, delay shown on screen
- [x] Drop and return
- [~] Ping and rollback shown; rematch
- [ ] Checked against the real Supabase project

## Controls
- [~] Phone sideways: left thumb move, right thumb five buttons, size and place in settings
- [~] Keyboard, gamepad, remapping
- [~] Two players: keyboard halves, pads

## Screens
- [~] Loading · home · 3D select · stage select · versus · fight · results · move list · settings · pause
- [~] Metal, gold and paper, own typeface, own icons
- [~] Turn-your-phone screen, safe areas, no text over fighters

## Sound
- [~] Every action has a sound; weight in the low end; no beeps
- [~] Voices: own voice per fighter (effort, hurt, KO, win)
- [~] A theme per stage that rises in the last round, long loops; menu, select, versus, results music
- [~] Volumes in settings; sound wakes on the first tap on phones

## Smooth
- [~] Quality steps down and up by itself
- [~] Small first download; fighters and stages load when needed; loading never looks frozen
- [ ] Draw calls, triangles, texture memory measured and noted
- [~] No hitches: shaders and textures warmed before the fight
- [~] Lost graphics context handled, tab hidden handled

## Also in the best fighting games
- [~] Combo counter, damage shown, "Counter", "Punish", "Wall hit" words out of the fighters' way
- [~] Round markers, last hit shown, perfect / great / close calls
- [~] Rematch, change fighter, quick restart in training
- [~] Win streak and arcade progress saved
- [~] Colour variant when both pick the same fighter
- [x] Move list with level, damage, frames
- [~] Shake and flash can be turned down; subtitles for barks not needed (no words)

## Needs the owner
- [ ] Repo public and Pages on
- [ ] Allow adriantulabut5747.github.io (and the Supabase host) so the live game can be checked
