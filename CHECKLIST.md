# Parcombat checklist

`[ ]` open · `[~]` built, not yet fully checked · `[x]` seen working in the running game on the build machine.
The last pass repeats everything on the live address; until that is done nothing here counts as finished.
Work the worst open item first. Finished = nothing open, every score 9+, and two rounds in a row that find nothing new.
How things are built and why: `docs/BUILD-NOTES.md`. Scores per round: `docs/RATINGS.md`.

## Rules that never bend
- [x] Every model, texture, icon and sound made here. No stock, no free packs.
- [x] No guns. No purple. No emoji, no default fonts, no plain boxes.
- [x] Nothing named or copied from another fighting game.
- [x] Big round head on every fighter. Nobody half finished on the select screen.
- [x] Real HP and damage. Nobody loses by being pushed off.
- [x] Only this repo is touched. Realtime: only broadcast channels starting `parcombat-`.

## Core fight
- [x] Rules at a fixed 60 steps a second, apart from graphics, same result on every machine
- [x] First to 3 rounds, 60 seconds each, time up = more health wins, draw handled
- [x] Fast, Heavy, Low, Grab, Skill; direction plus button; Fast x3 is a combo
- [x] High / mid / low; standing block (hold back), crouching block
- [x] Forward dash, back dash, run, sidestep both ways, tracking moves that catch sidesteps
- [x] Throws (3 each) and throw breaks with a window
- [x] Punishes (unsafe moves really are), counter hits, whiff punishes
- [x] Launchers, juggles, one slam extension, damage scaling, hard limit: no endless combos
- [x] Wall hits, wall splat, wall combo
- [x] Knockdown: lie, quick rise, roll in / out, rising kicks (mid and low), tech on landing, ground hits
- [x] Fury at low health: more damage, and one finisher with its own camera
- [x] Input buffer, instant taps, chip only where meant
- [x] No move beats everything (checked by bots)

## Hit feel
- [x] Freeze on hit, scaled by weight; camera kick; body bends where hit
- [x] Sparks, dust, water / mud / cloth bits by stage, weapon trails
- [x] Fist, blade or foot really touches (hit volumes come from the animation)
- [~] Deep layered sound per weight and per weapon (levels and spectrum measured; nobody has listened yet)
- [x] Slow last blow, KO camera

## Animation
- [x] Wind-up, snap, follow-through, recovery, weight; planted feet; no foot sliding
- [x] Coats, hair, ropes, chains, capes, tails on physics and colliding with the body
- [x] Faces: blink, angry, hurt, eyes shut on KO
- [x] Weapons stay in the hand; two-handed grips hold
- [x] Smooth changes between any two moves (every joint measured frame by frame over whole matches)
- [x] Hands, elbows and weapons stay out of the fighter's own head and chest (measured over whole matches)
- [x] Faces: smile and smirk when they win, brows down in anger, up in pain
- [x] Sheet of every attack stepped picture by picture, per fighter

## Fighters (look · 25+ moves · 3 throws · stance, walk · block, hurt, fall, get up · entrance, win · voice · finisher · skill)
- [x] 1 Kalpe the Ninja · Smoke Step
- [x] 2 Shade · Vanish
- [x] 3 Mae the Canopy · Canopy Step
- [x] 4 Bourbon · Earth Wall
- [x] 5 Emman the Poacher · Bear Trap
- [x] 6 Ken the Trapper · Snare Net
- [x] 7 Harry the Angler · Reel In
- [x] 8 William the Mechanic · Good Dog (Greg)
- [x] 9 Calli the Dusk · Ink Tide
- [x] 10 Sniper · Long Shot (blade)
- [x] 11 King Henry · Cataract

## Stages (depth · own light · weather · music · breakables · last-round change)
- [x] 1 Storm Keep: rain, lightning, wet stone, shattering tiles
- [x] 2 The Hush: veils, candles that go out
- [x] 3 The Five Eaves: moon bridge, pond, lanterns, railing breaks to the bank
- [x] 4 The Kill Pit: log walls, mud, crocs behind stakes
- [x] 5 The Gorge Rig: timber, rope, dawn mist, wind, swinging planks
- [x] 6 The Great Falls: palace, gold, white water

## Look and camera
- [x] Stitched cloth, worn leather, scratched iron, wet skin, rim light, real shadows
- [x] Camera breathes, closes in on big hits, never through a wall, nothing covers a fighter
- [x] Bloom, grade, vignette tuned per stage
- [x] Fighters always stand off the background

## Modes
- [x] Arcade: 8 fights, King Henry last, an ending for each of the 11
- [x] Versus bots, 4 levels
- [x] Two players on one computer
- [x] Training: move list, shown buttons, frame numbers, hitting / blocking / copying dummy, 5 combo lessons each
- [x] Online by room code
- [x] Short teaching first fight

## Bots
- [x] Block, punish, throw, break throws, juggle, mix, change plans, make mistakes, never read buttons
- [x] 4 levels that feel different
- [x] Thousands of bot matches, every fighter near even (48–52 %), numbers in `docs/BALANCE.md`

## Online
- [x] Rollback over WebRTC, both sides always agree (checksums)
- [x] Fallback through the channel in bundles, about 10 messages a second each, delay shown on screen
- [x] Drop and return
- [x] Ping and rollback shown; rematch
- [ ] Checked against the real Supabase project

## Controls
- [x] Phone sideways: left thumb move, right thumb five buttons, size and place in settings
- [x] Keyboard, gamepad, remapping
- [x] Two players: keyboard halves, pads

## Screens
- [x] Loading · home · 3D select · stage select · versus · fight · results · move list · settings · pause
- [x] Metal, gold and paper, own typeface, own icons
- [x] Turn-your-phone screen, safe areas, no text over fighters

## Sound
- [~] Every action has a sound; weight in the low end; no beeps (every sound the fight can ask for was played in the running game: none missing, light to heavy −16 to −5 dB, nothing over full scale; not heard by a person)
- [~] Voices: own voice per fighter (effort, hurt, KO, win)
- [~] A theme per stage that rises in the last round, long loops; menu, select, versus, results music
- [x] Volumes in settings; sound wakes on the first tap (asleep before the tap, running after it, sliders measured; on an emulated phone)

## Smooth
- [x] Quality steps down and up by itself
- [x] Small first download; fighters and stages load when needed; loading never looks frozen
- [x] Draw calls, triangles, texture memory measured and noted (`docs/BUILD-NOTES.md`)
- [~] No hitches: everything a fight can show is on the graphics card before the bell (counted on all six stages with all eleven fighters: nothing arrives later); frame times on real phones are unknown, no phone or graphics card here
- [x] Lost graphics context handled, tab hidden handled

## Also in the best fighting games
- [x] Combo counter, damage shown, "Counter", "Punish", "Wall hit" words out of the fighters' way
- [x] Round markers, last hit shown, perfect / great / close calls
- [x] Rematch, change fighter, quick restart in training
- [x] Win streak and arcade progress saved
- [x] Colour variant when both pick the same fighter
- [x] Move list with level, damage, frames
- [x] Shake and flash can be turned down; subtitles for barks not needed (no words)

## Needs the owner
- [ ] Live pass: every mode once on the live address, phone size and computer size
- [x] Repo public and Pages on
- [ ] Allow adriantulabut5747.github.io (and the Supabase host) so the live game can be checked
