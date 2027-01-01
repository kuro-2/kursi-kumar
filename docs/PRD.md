# Kursi Kumar: product requirements

**Status:** version 1 is built and playable. This file says what it does, and what to build next.

## 1. The idea

A side-scrolling comedy game in Hinglish. Kursi Kumar, an invented neta, loves only his chair. Schoolteacher Sawaal Singh takes it away until Kumar frees public things from his tycoon friend, Seth Sabkuchh. When Kumar finally reaches the chair, the janata is already there, because it was always theirs.

**The message:** stand on your own feet, understand what a government does for and to a country, don't trust anyone blindly, and don't treat powerful people as gods.

## 2. Comedy rules

These keep the satire fair and the game safe to share.

1. Every character is invented. No real person's name, face, voice, catchphrase, costume or nickname, and no near copy of one.
2. No real party names, symbols, slogans or colour pairs. No real temples, companies, channels or events.
3. Jokes are about behaviour (greed, shouting, side-switching, paperwork), never religion, caste, region, language, gender or looks.
4. The janata is never the joke. They win.
5. Keep the line on the title screen saying all characters are fictional.

## 3. Characters

| Character | Role | What they do | How to beat them |
|---|---|---|---|
| Kursi Kumar | Hero | Runs, jumps, eats votes, throws promises | |
| Sawaal Singh | Takes the chair, and is right | Story, and hints when you miss a lock | |
| Paltu Ram | Opponent | Walks, and switches side and colour without warning | Jump on him or hit with a promise |
| Breaking Bhaiya | Opponent | Stands still and shouts sound waves every 2.6 s | Jump the wave, then jump on him |
| File Babu | Opponent | Throws red tape. It slows you for 1.8 s | Same |
| Selfie Star | Opponent | Flash blinds you for 1.3 s if you are near | Same |
| Seth Sabkuchh | Final boss | Throws bills, jumps. Faster below 4 health | 5 hits: jump on him or throw true promises |
| Naara Didi | Protest leader | Blocks the road with the crowd and asks a riddle | Answer correctly |
| Seeti Hawaldar | Police, brown uniform, whistle for a head | Clears a protest by force, as slapstick in a dust cloud | |
| Janata | Owners of the chair | React, and appear in the ending | |

## 4. How it plays

| Thing | Rule |
|---|---|
| Votes | +1 vote to throw, +0.5 trust. 12 eaten without being hit: Bada Neta (bigger, survives one hit) |
| Mat peti | Hit from below for a vote, 4 times |
| True promise | Costs 1 vote. Defeats an opponent or takes 1 from the boss |
| False promise | Thrown when you have no votes. Free, but −3 trust, and it turns round and comes for you |
| Chanda bag | 6 s of speed and no damage, then 4 s of tiredness. −12 trust |
| Protest | One per level, always on invented issues. The crowd blocks the road until Kumar solves a riddle about being answerable, often a resignation. Right: +10 trust and 5 votes. Wrong: −6 trust and another riddle |
| Police whistle | Collect it, then use it on the riddle screen. The road opens, but −25 trust and no votes. The signs left behind say the question is still alive, so the janata is never the loser |
| Locks | 3 per level. Touch one to free it: +8 trust, and it becomes the restart point. The exit opens when all 3 are free |
| Saal | 5 lives, as 5 years in office. A new level starts with at least 3 |
| Bharosa | Trust from 0 to 100, starts at 50. At 0 the game ends |

| Level | Place | Free these | New here |
|---|---|---|---|
| 1 Chunavi Gaon | Village in election season | Kuan, School, Sadak | Basics |
| 2 Breaking Nagar | City of news towers | Radio, Hospital, Bijli | Breaking Bhaiya, wider gaps |
| 3 Seth Tower | Everything belongs to Seth & Co. | Bus, Rail, Paani | Final boss |

## 5. Screens

Title, how to play, 4-part story with skip, level select (levels unlock in order), game, pause, level done, two game-over messages, 2-part ending, final message with a trust result. Pictures are in `design/`.

## 6. Sound, voice and vibration

- Four original tunes and about 25 effects, all made in code.
- Every line has a Hinglish caption and an AI voice in `voices/` (42 files, about 600 KB), with its own effect for each character. The protest and police lines have no file yet, so the phone's Hindi voice reads them. If a file cannot load, the phone's own Hindi voice reads the line.
- Your own recordings replace any line. See `voices/README.md`. Use only voices of people who agreed, and never an imitation or AI copy of a real public figure.
- Vibration works in most Android browsers. iPhone browsers mostly ignore it.
- Sound, speech and vibration each have a switch on the pause screen, and choices are remembered.

## 7. Quality bar

- Works on phones sideways and upright, tablets and computers. Touch and keyboard.
- No sign-up, no data collected. Progress stays on the device.
- Flashes are one soft fade, never a strobe. Reduced-motion settings are respected.
- First load under 250 KB, fonts included. Voices load after the first tap.

## 8. Next

- P1: difficulty choice, a second boss, 3 more levels, a score for trust and time
- P1: play offline (installing to the home screen works already)
- P2: share card with your trust result, daily challenge, level editor
- P2: online leaderboard. This would be the first feature that needs a server and a database

## 9. Before sharing it widely

- [ ] Finish all 3 levels on a real Android phone and a real iPhone
- [ ] Check sound and voices on both
- [ ] Ask three people who support different parties to play. All of them should laugh, and none should be sure who Kumar is
