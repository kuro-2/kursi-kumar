# Voices

Every line in the game has an AI voice here, one MP3 per line, listed in `list.json`.

They were made from one open Hindi text-to-speech voice ("rohan" for Piper), then given a different pitch and effect for each character. No politician, actor or other public figure was copied.

## Use your own voice

1. Record the line and save it over the matching MP3, for example `big-1.mp3`.
2. That's all. For a new line, also add it to `list.json`.

The name is the line's group in `js/voices.js` plus its number. `big-1` is the first line in `big`. The story is `story-1` to `story-4`, the ending `end-1` and `end-2`, freed places are `free-Kuan`, `free-School` and so on, and riddles are `riddle-gaon-1`, `riddle-news-2` and so on. Janata Mode files start with `m_`, such as `m_story-1`, plus `chamcha-1`. If a file is missing, the phone's own voice reads the line.

Use your own voice or a friend's, with their yes. Do not use the voice of a real politician or actor, or an AI copy of one.

## Credit, keep this notice

The protest, riddle, police and all Janata Mode lines were made with Piper 1.9.3 and `hi_IN-rohan-medium`. That voice's model card says it was fine-tuned from the "rdh" voice (CC0), not "lessac" as written below for the first 42 lines.

Speech data: IndicTTS Hindi, copyright 2016 TTS Consortium, TDIL, Meity, and IIT Madras. Licence: https://www.iitm.ac.in/donlab/indictts/downloads/license.pdf

The voice model was fine-tuned from the English "lessac" Piper voice. Before charging money for the game, check the terms of both.
