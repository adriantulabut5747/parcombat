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
