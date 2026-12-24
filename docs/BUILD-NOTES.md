# How Parcombat is built, and every call made without asking

Read this first after a break. Newest calls at the bottom of each list.

## Shape
- `src/` the game (ES modules) → bundled by `tools/build.mjs` (esbuild) into `game/`. `index.html` at the root loads it. Pages serves `main`, root.
- `src/sim/` rules only: no DOM, no graphics, runs in Node. Only + - * / and sqrt, own sin/cos, so every machine gets the same numbers.
- `src/anim/` the pose engine (plain maths): keyframes → IK → bones. The rules use the same engine to get hit volumes, so what you see is what hits.
- `src/fighters/<name>.js` one file each: numbers, moves, animations.
- `src/render/` three.js scene, own shaders, effects, camera. `src/ui/` screens. `src/audio/` sound. `src/net/` online.
- `art/` Python: `lib/` patch modeller + texture painter, one file per fighter and stage → `assets/`. Blender (bpy) for light baking and backdrops.
- `sound/` Python synthesis → `assets/audio`.

## Research (Dec 23)
What was found, and what it became here. The frame-data sites themselves could not be opened from the build machine, so exact tables come from
search summaries plus general knowledge of the genre; all our numbers are our own and are tuned by bot matches.
- Fastest moves at 10 frames; anything -10 or worse on block can be punished; -15 is launch-punishable
  ([hotspawn](https://www.hotspawn.com/guide/tekken-8-beginner-series-understanding-frame-data), [steam](https://steamcommunity.com/app/1778820/discussions/0/4202490424034407984)).
- Big sweeping lows about 16 frames, about -23 on block; tiny crouch jab 10 frames, -5, +6 ([tekkendocs](https://tekkendocs.com/kazuya)).
- Throws about 12 frames, about 20 frames to break, most lose to sidestep ([throw break](https://tekken8.pages.dev/mechanics/throw-break)).
- A tech roll takes 32 frames, safe for 20, able to guard for the last 12, 10-frame input window ([wavu](https://wavu.wiki/t/Tech_recovery)).
- Hit freeze 8 / 12 / 16 frames for light / medium / heavy in one big 2D game; both fighters must freeze
  ([Capcom seminar](https://game.capcom.com/cfn/sfv/column/131545?lang=en)). 3D fighters use less, so ours is 4 / 7 / 11, more on the last blow.
- Even one frame of wind-up reads; strong silhouettes ([GDC, Cartwright](https://www.gdcvault.com/play/1020575/Animation-Bootcamp-Fluid-and-Powerful)).
- Rollback: rules must run apart from input, drawing and sound, and be able to save and load ([GGPO](https://github.com/pond3r/ggpo), [Infil](https://words.infil.net/w02-netcode-p5.html)).
- Phones: stay near 100 draw calls, 50-100 thousand triangles ([MDN](https://developer.mozilla.org/en-US/docs/WebGL/WebGL_best_practices), [three.js forum](https://discourse.threejs.org/t/what-are-your-best-practices-for-keeping-three-js-scenes-performant-on-mobile-devices/95775)).

## Calls made
- Look: real materials (cloth, leather, iron) on Parcade's shapes: big round heads, ink eyes, black mitts. No ink outline; rim light does its job.
- Fight on a long, shallow floor. Sidesteps are real 3D, the camera turns with the pair up to about 45 degrees, so each stage is built for that view.
- Crouch blocks lows by itself; back blocks highs and mids. Easier on a phone, same depth.
- Skill runs on a cooldown ring, not a meter: one thing to read. Fury (under 25% health) gives +10% damage and one finisher per match round.
- Sidestep: up goes into the screen, double-tap down comes out.
- Fighters are mirrored by side, so the chest always faces the camera and the weapon hand is always seen.
- Numbers: the floor is about 12 metres long and 3 deep, fighters start 2.2 metres apart, health is about 158 to 200 by weight.
- Ken fights with bare hands and thrown rope, so nobody shares a weapon. The Sniper aims his blade like a rifle and has no gun. Henry holds the trident upright and is dressed in Parcademy's black and gold.
- Fighters follow the painted heroes of Parcade: same silhouettes, same colours, same tiny eyes.

## Stages
- Everything near is one painted atlas with light baked in Cycles. Everything far is one wide painting, rendered once with haze, real leaves and its own light. What moves is drawn live: flames, water, mist, rays, lanterns, crocodiles, falling water.
- Wet floors get a mirror pass; phones on "low" skip it.
- The Hush: candles go out one crowd after another in the last round and the moon takes over. The Five Eaves: the bridge gate breaks once per match and the fight goes on at the bank. The Kill Pit: the sun goes, the fires stay. The Gorge Rig: the sun comes up and a rope snaps. The Great Falls: the gates open and evening comes.
- The far painting is stored bent: the middle, which the fight looks at, gets twice the points (`unbend` in `art/lib/stage.py`, `panUV` in the shaders).
- The mountains behind the Falls are a real height field: ridged noise, worn by slope, snow where it can lie, walked ray by ray (`art/lib/mountains.py`).
- The veils of the Hush are thin: in the light bake each side takes over part of the light on its other side (`thin=` in `art/lib/stage.py`), so candles behind them glow through.
- `STEPS=p python3 art/stage_x.py` redoes only the far painting, `STEPS=n` everything but that. `Q=.4` is a fast draft.

## Bodies, things, sounds
- In throws and finishers a small shift, worked out while loading, keeps the held fighter's head and body out of the thrower's (`src/view/part.js`).
- When both pick the same fighter the second one wears other colours: families of colour are swapped in the shader, skin and greys stay.
- Umbrella, fan, book and every entrance have their own small sounds, timed by the pose itself (`src/view/foley.js`).
- The heads are big, so arms need care: the skeleton itself keeps hands, elbows and weapons out of the fighter's own head (`clear` in `src/anim/rig.js`). A point near the middle of the head is led round the front. Attack paths are baked from the same skeleton, so after any change there run `node tools/bake.mjs <id>` for all eleven.
- A mouth below nought is a smile: the shader lifts the corners and flattens the upper lip (`uGrin`). Brows above nought are angry, below are hurt.
- No motion jumps: every change blends from the pose that is on screen, with its speed. Blows blend hard and fast, a change of side turns the body round instead of flipping it, feet that change their plan step over instead of sliding (`src/view/actor.js`).
- "Calm" in the settings turns flashes down to a fifth and stops the camera breathing.
- If the phone takes the graphics away in the middle of a fight, the page loads again and goes back to the same round.

## Online
- The room code is five letters without I and O. The channel is `parcombat-CODE`; it only carries greetings, the WebRTC handshake, and buttons when no direct road opens.
- Both sides run the whole fight. Buttons get 2 frames of delay, wrong guesses are replayed up to 9 frames back (20 on the shared line). Every 90 frames both compare a checksum; if they ever differ, the one who opened the room sends its state.
- Only STUN, no relay server: a TURN server costs money. The shared channel is the fallback, 10 bundles a second each, 5 frames of delay, shown under the clock.
- A dropped player has 30 seconds. A reloaded page finds its way back into the same fight by itself.

## Endings
- Three pictures and three lines for each of the eleven, played by the real fighters in the real stages: the terrace after the last fight, a close look, and the place they went back to.

## What a picture costs (measured in the running game, shadows and reflections included)
| Quality | Draw calls | Triangles | Texture memory | First download (home screen) |
|---|---|---|---|---|
| 0, weak phone | 23–28 | 196–249 k | ~40 MB | 1.5 MB |
| 1, usual phone | 25–36 | 266–383 k | ~160 MB | 2.3 MB |
| 3, best | 29–49 | 320–490 k | ~228 MB | 2.3 MB |

The number of textures stays the same from stage to stage (nothing is left behind). The build machine has no graphics card, so frame times on real phones are not known; the game measures its own frame time and steps the quality down or up.

## No hitches
While the loading picture is up, `Fight.warm` builds everything these two fighters and this place can ever show (log, crows, traps, net, dog, ink, wave, broken pieces), makes it all visible and draws it once into a hidden target, shadows included. Shaders, pictures and shapes are then on the graphics card. Checked by counting `linkProgram`, texture and large buffer calls after the first bell.

## Blows end where they land
`Fight.stop` looks along the blade after both fighters are posed. If the end would come out behind the other's head or trunk, `rig.pull` draws the weapon back along itself: a long shaft slides through the hand, a hilt takes the arm with it. `Fight.halt` does the same for whips, chains and lines, and remembers the strike until the move is over. Only the picture changes; reach and rules do not.

## Script time
Rules, poses, cloth and effects for one step, drawing left out, processor slowed five times: 3.8 ms typical, 7.4 ms in the heavy ones (before the cloth was rewritten on flat arrays: 7.5 and 16.8). The new cloth was run beside the old one through 480 steps for each fighter and gives the same bones.

## Sound levels
Every sound the fight can ask for was played in the running game and measured (loudest 50 ms): light blow about -14 dB, medium -11, heavy -8, heaviest -5; blade swings -22 to -14; steps -24; voices about -10; music -15 to -19 at its fullest. After the limiter sits a soft ceiling, so the sum of a hard blow, a shout and thunder never goes over full scale. Levels are measured, taste is not: nobody has listened yet.

## Contact
- The rules decide a hit by volumes taken from the animation; a juggled body has a taller volume than it is drawn. So that no blow lands in the air, a falling body goes to the blade or fist during the stop of the hit and is let go again (`caught` in `src/view/fight.js`). Gap between blow and body over 280 hits: half under 2 cm, nine in ten under 15 cm (before: 7 and 28).
- Two big heads never share one place: the upper bodies lean apart, the feet stay (`room` in the same file).
- A blow on its way never carries its owner past the other body (`ahead` in `src/sim/sim.js`).


## The floor
`FighterView.update` tells the skeleton where the ground is (`rig.floor`). After the spine is set, `Rig.solve` looks whether the round head would lie in it: the back bends upwards from the waist; the more upright the line from waist to head (a roll, a headstand), the more the whole body is lifted instead. Palms and, for tumbling bodies, soles stop at the same height. The pull that brings a victim to the fist (`mag`) never goes below the floor either.
How a thrown fighter ends up (on the back or on the face) is read off the last pose in `fighter()` in `kit.js`, so rules and picture cannot disagree. Checks: move the feet of every attack (no low foot may travel more than 10 cm in one step), count every joint below the ground in bot fights.
Knees and elbows that would lie in the ground swing out to their side (`limb`), and the floor has the last word about a weapon: both of its ends stay on it (end of `armSolve`).

## The walls
`Fight.wall` measures after the pose how far head, trunk, hands and feet reach past the wall (`half + 0.47`) and moves the picture of that fighter in by as much (`actor.wal`); the rules know nothing of it. In a throw both move. Low railings (`low` in the stage) only count for who falls, lies or gets up. `rig.wall` tells the skeleton the same plane, so a carried weapon leans along it; not while a blow is on its way.
`Sim.move`: every state that has no business in the air falls (`f.y` with gravity). A new state that lifts somebody has to be named there.
