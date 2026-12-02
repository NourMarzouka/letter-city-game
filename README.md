# مدينة الحروف — Letter City

لعبة لتعليم الأطفال (حوالي ٥ سنوات) الحروف العربية والإنجليزية. يلعب الطفل ألعاب الحروف، ويجمع القطع النقدية، ويبني بها مدينته على جزيرة.

A game for children around age 5 to learn the Arabic and English alphabets. They play short letter games, earn coins and build their own island city.

🤍 تصميم: نور الدين صلاح — صدقة جارية عن والديه، غفر الله لهما
Designed by Nour Eldin Salah — a sadaqah jariyah for his parents, may God forgive them.

## العب الآن / Play

▶️ **العب مباشرة في المتصفح / Play in the browser:** https://nourmarzouka.github.io/letter-city-game/

⬇️ **تحميل للعب بدون إنترنت / Download for offline play:** https://nourmarzouka.github.io/letter-city-game/portable/LetterCity.html

بدون إنترنت: نزّل الملف [`portable/LetterCity.html`](portable/LetterCity.html) وافتحه في أي متصفح، على الهاتف أو الكمبيوتر.
Offline: download [`portable/LetterCity.html`](portable/LetterCity.html) and open it in any browser, on a phone or a computer. No internet needed.

## ما في اللعبة / What's inside

- **Letter games:**
  - 👂 Listen & choose
  - 🖼️ Picture & letter
  - 🎈 Balloons
  - ✏️ Trace the letter, with a start dot, direction arrows and a demo of the stroke order
  - 🃏 Memory
- **City building:** spend coins on houses, a school, a mosque and more, and expand the island.
- **Every sentence is spoken** in children's voices, with full harakat in Arabic.
- **Praise uses only** أحسنت، بارع، مجتهد.
- **Parents area:** in the letters book, press and hold «للأهل». It lets you back up and restore progress, or erase it.

## للمطوّرين / For developers

- `index.html` is the game, and the recorded voices are in `voice/`. Serve the folder, for example with `python -m http.server`.
- `node tools/list_phrases.js` lists every spoken sentence. Then `python tools/make_voices.py` records any new ones (it needs `pip install edge-tts`).
  - Speech uses `SPOKEN()` in `index.html`: a ta marbuta at the end of a word is read as a clear «هْ» (سَمَكَة is read as سَمَكَهْ).
- `node tools/build_single.js` builds the single offline file `portable/LetterCity.html`. It needs ffmpeg.
- Design notes are in `PLAN.md`.

The voices were generated with Microsoft neural text-to-speech, and the font is Baloo Bhaijaan 2 (SIL Open Font License).
