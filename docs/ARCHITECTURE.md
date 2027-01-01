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

## Units

A tile is 40 px. The view is always 400 px high and as wide as the screen allows. The ground is at y = 320. Kumar jumps about 3.8 tiles high and 4.4 tiles far, so keep gaps to 3 tiles and steps to 3.

All tuning numbers are in `KK.TUNE` at the top of `engine.js`.

## Common changes

| To do this | Change |
|---|---|
| Add a level | A new entry in `levels.js`. The format is explained at the top. Then run the robot |
| Change a line | `LINES`, `STORY` or `ENDING` in `voices.js`. Write `c` in Hinglish and `s` in Devanagari |
| Add an opponent | Art in `sprites.js`, size and behaviour in `engine.js`, drawing in `render.js`, lines in `voices.js` |
| Change difficulty | `KK.TUNE` |
| Use recorded voices | `voices/README.md` |

Only the last level should have a `boss`. A boss level has no exit: beating the boss makes the chair appear, and touching it starts the ending.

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

`localStorage` holds `kk-level` (levels unlocked) and the three switches. Nothing leaves the phone. The fonts are in `fonts/`, so the game uses no outside service at all.

## If you add a leaderboard

Use a free Render web service with a free Neon Postgres database, as in the Rungle plan. Keep the game working when that server is asleep, and never trust a score sent by a phone without checks.
