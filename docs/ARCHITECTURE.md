# Architecture

## Overview

A static website: plain HTML, CSS and JavaScript. No framework, build step, server or database. That makes it free to host, and a static site on Render does not go to sleep.

```
index.html      screens and buttons
css/style.css   all styling
js/sprites.js   characters as SVG code
js/levels.js    level maps as data
js/engine.js    rules and physics, no browser code
js/audio.js     music, effects, vibration
js/voices.js    every spoken line, the story, the speaker
js/render.js    draws the world on a canvas
js/main.js      connects everything: screens, input, saving, main loop
fonts/          Bungee and Mukta, both under the free Open Font License
voices/         AI voice for every line, replaceable with your own
tests/play.mjs  a robot that plays every level
```

Scripts load in that order and share one global object, `KK`.

## How a frame works

1. `main.js` collects input: `{ l, r, j, t }` for left, right, jump, throw.
2. `world.step(1/60, input)` runs the rules, always in steps of 1/60 second, so speed is the same on every screen.
3. The engine reports events such as `vote`, `stomp`, `free` or `die`. `main.js` turns each into sound, vibration and speech.
4. `KK.draw(canvas, world, time)` draws the result and never changes it.

Keep this split. The engine must never touch the page, so that it stays testable.

## Protests

When Kumar reaches the crowd, the engine sets `W.ask` and the world waits. The page shows the riddle and calls `W.answer(i)` or `W.callPolice()`. Riddles are in `levels.js`.

## Two modes

Levels with `side: 'janata'` belong to Janata Mode. They must stay after the Kursi levels in `KK.LEVELS`, three of each. The engine only changes what the crowd power and the chai cost. `main.js` keeps the words that differ in `WORDS`, and uses the line group `m_x` in place of `x` when there is one. Stories are `MSTORY`, `MID` (by level index) and `MENDING` in `voices.js`.

## Smoothness and screen sizes

- `main.js` draws between the last two rule steps, so movement is even on 60, 90 and 120 Hz screens.
- `render.js` paints sky, buildings and characters to pixels once and reuses them.
- CSS uses container queries on `#app`, not media queries, because the game can be turned sideways inside an upright page (`.turn`).
- The size to test first is 735 x 262: an iPhone sideways with browser bars.

## Units

A tile is 40 px. The view is 400 px high and as wide as the screen allows. On very short screens (under 350 px) it shows 340 px, so everything is bigger. With touch buttons, the camera leaves free room at both ends of a level. The ground is at y = 320. Kumar jumps about 3.8 tiles high and 4.4 tiles far, so keep gaps to 3 tiles and steps to 3.

All tuning numbers are in `KK.TUNE` at the top of `engine.js`.

## Common changes

| To do this | Change |
|---|---|
| Add a level | A new entry in `levels.js`. The format is explained at the top. Then run the robot |
| Change a line | `LINES`, `STORY` or `ENDING` in `voices.js`. Write `c` in Hinglish and `s` in Devanagari |
| Add an opponent | Art in `sprites.js`, size and behaviour in `engine.js`, drawing in `render.js`, lines in `voices.js` |
| Add a riddle | `KK.RIDDLES` in `levels.js`. Everyday problems are fine, real people, parties and cases are not |
| Change difficulty | `KK.TUNE` |
| Use recorded voices | `voices/README.md` |

Only the last level of a mode should have a `boss`. A boss level has no exit: beating the boss makes the chair appear, and touching it starts the ending.

## Running it

```
npx serve .            then open the address it shows
node tests/play.mjs    plays all levels, fails if one cannot be finished
```

Opening `index.html` directly also works, except that the phone's voice is used in place of the recorded ones.

## Hosting on Render, free

1. Put this folder in a GitHub repository.
2. In Render choose New, Blueprint, and pick the repository. `render.yaml` does the rest.
3. Open the address on your phone.

There is nothing to fill in: no keys, no secrets, no database.

## Saved data

`localStorage` holds `kk-level` and `kk-jlevel` (levels unlocked in each mode), `kk-mode` (last mode played), `kk-sideways` and the three switches. Nothing leaves the phone. The fonts are in `fonts/`, so the game uses no outside service at all.

## If you add a leaderboard

Use a free Render web service with a free Neon Postgres database, as in the Rungle plan. Keep the game working when that server is asleep, and never trust a score sent by a phone without checks.
