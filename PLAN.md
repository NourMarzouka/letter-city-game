# مدينة الحروف — Letter City

A game where 5-year-olds learn the Arabic alphabet and build their own island city with the coins they earn.

## 1. Who it's for and how it's designed
- **Age 5, can't read yet.** All instructions are spoken aloud in Arabic using the browser's voice. The screen uses big icons, big buttons and very little text.
- **Easy to use.** Everything works with one tap. No timers that end the game and no "game over". A wrong answer gets a gentle "try again" and the child keeps going.
- **Lots of rewards.** Stars, confetti, coins that fly to the counter, and a happy owl mascot called **نونو**.
- **Small amounts at a time.** Kids start with 4 letters. A new letter unlocks once every current letter has been answered correctly on the first try 2 times.

## 2. Core loop
```
Play a letter game  →  earn coins  →  buy a building or land  →  the city grows  →  play again
```

## 3. Letter mini-games (each round lasts 1–2 minutes)
| Game | What the child does | Reward |
|---|---|---|
| 👂 **Listen & choose** (اسمع واختر) | Hears "أين حرف الباء؟" and taps the right one of 3 big letter cards | 2 coins (1 if it took more than one try) |
| 🖼️ **Picture & letter** (صورة وحرف) | Sees 🐰 أرنب and picks the letter the word starts with | 2 coins |
| 🎈 **Balloons** (البالونات) | Pops the floating balloons that show the target letter | 1 coin per pop |
| ✏️ **Trace the letter** (ارسم الحرف) | Traces a big letter with a finger in rainbow paint | 3 coins |

There's also a bonus in the city: letter bubbles sometimes appear above buildings. Tapping one says the letter out loud and gives +1 coin.

## 4. City and money
Coins pay for buildings, which get placed on the grass tiles of the island. **Expanding** turns sea into land (3×3 → 7×7).

| Item | Price |
|---|---|
| 🌳 Tree | 5 |
| 🌷 Flower garden | 8 |
| 🏠 House (3 colours) | 12 |
| 🏪 Shop | 20 |
| ⛲ Fountain | 25 |
| 🏫 School | 35 |
| 🏥 Hospital | 45 |
| 🕌 Mosque | 55 |
| 🏙️ Tower | 70 |
| 🏰 Castle | 100 |
| 🏝️ New land | 15 / 30 / 50 / 80 |

## 5. Graphics
- Hand-drawn **isometric SVG** buildings: houses with smoking chimneys, a fountain with flowing water, a flag that waves, a tower with a blinking light.
- An animated scene: sun, drifting clouds, sea waves, sailing boats, a whale.
- Rounded Arabic font for children (Baloo Bhaijaan 2), with bright candy colours.

## 6. Tech
- A single `index.html` file with no build step. It works offline once the font has loaded and plays well on tablets.
- Sound effects are made with WebAudio. Voice uses Web Speech `ar-*` voices; Microsoft Edge has the best Arabic voices.
- Progress is saved automatically in the browser (localStorage).

## 6b. Added later
- **Two languages:** the start screen asks Arabic (أ ب ت) or English (A B C). The city and coins are shared, but each language keeps its own letter progress.
- **Memory game (الذاكرة):** flip cards to match each letter with its picture.
- **Daily gift:** a present with 5 coins once a day.
- **Things to tap in the city:** the sun switches to night (moon and stars), the whale spouts water, boats honk, and birds carrying a letter fly past (tap one for +1 coin).
- **Party:** big buildings (mosque, tower, castle) set off confetti when placed.
- **Praise words:** only أحسنت, بارع and مجتهد.
- **Credit:** designed by Nour Eldin Salah, as a sadaqah jariyah for his parents (غفر الله لهما).
- **Source code:** https://github.com/Nourmarzouka/letter-city-game. The link is on the start screen and in the parents area.
- **Natural recorded voices:** every sentence is pre-recorded with Microsoft neural voices (Arabic: Zariyah, English: Emma, plus a child's "Yay! / Hooray! / Wow!" from Ana). The files live in `voice/` (about 14 MB) and play offline. Anything not recorded falls back to the browser voice.
  - Keep the `voice` folder next to `index.html`.
  - After changing words or sentences, run `node tools/list_phrases.js` and then `python tools/make_voices.py` (needs `pip install edge-tts` and internet). Only new sentences are recorded.

## 6b-2. Learning and parent fixes
- **Memory game:** mistakes are counted per letter. A wrong pair only affects the two letters flipped, so other letters still count as correct on the first try.
- **Balloons:** once the last balloon is popped, every balloon locks at once, so no extra coins or progress are given.
- **Tracing:** a green numbered dot shows where to start, a moving arrow shows the direction, and an orange ball demonstrates the strokes in order (body first, then dots, Arabic right to left). The 👆 button replays the demo. Stroke data is in `STROKES` in `index.html`. Going off the letter only wipes the grey marks; correct paint stays.
- **Parents area (book page, press and hold 2 s):**
  - It explains that progress lives only in this browser on this device.
  - Backup: download a file or copy a code.
  - Restore: from a code or a file.
  - Erase: press and hold 3 s, then confirm.

## 6c. Portable single file
- `portable/LetterCity.html` (about 13 MB) contains everything: the game, the fonts and all voices (shrunk to 32 kbps). It needs no internet and no other files.
- To rebuild it after changes, run `node tools/build_single.js` (needs ffmpeg).
- On phones, audio is unlocked by the child's first tap, so iPhones play the voices too.
- **Children's-voice version:** `portable/LetterCity-Kids.html`. English uses Ana, a real child voice. There is no Arabic child voice, so the Arabic voice (Zariyah) is pitched up by 45 Hz to sound young. The clips are in `voice_kids/`. Rebuild with `python tools/make_voices.py --kids`, then `node tools/build_single.js --kids`.

## 7. Ideas for later
- Recorded human voice clips instead of the browser's text-to-speech.
- Letter forms (beginning, middle and end of a word), short words, and harakat.
- Moving cars and people, and day/night.
- A progress report for parents.
