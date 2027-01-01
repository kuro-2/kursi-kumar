# Kursi Kumar

A finished, playable Hinglish comedy platform game. Plain HTML, CSS and JavaScript, no build step.

Read `docs/PRD.md` (rules and comedy limits), `docs/ARCHITECTURE.md` (how the code works) and `docs/DESIGN.md` (look) before changing anything.

- All characters stay invented. Do not add real people, parties, voices or look-alikes.
- `js/engine.js` must stay free of browser code.
- After any change to levels or rules, run `node tests/play.mjs`. All levels must pass.
- Every spoken line needs a Hinglish caption (`c`) and Devanagari (`s`).
- Check a sideways phone (844 x 390), one with browser bars showing (735 x 262) and an upright one (390 x 844).
- Ask before adding a server, database or paid service.

First job for a new owner: run the game with `npx serve .`, run the robot, then put it live using the steps in `docs/ARCHITECTURE.md`.
