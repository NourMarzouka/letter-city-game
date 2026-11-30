# مدينة الحروف — Letter City

لعبة لتعليم الأطفال (حوالي ٥ سنوات) الحروف العربية والإنجليزية. يلعب الطفل ألعاب الحروف، ويجمع القطع النقدية، ويبني بها مدينته على جزيرة.

A game for children around age 5 to learn the Arabic and English alphabets. They play short letter games, earn coins and build their own island city.

🤍 تصميم: نور الدين صلاح — صدقة جارية عن والديه، غفر الله لهما
Designed by Nour Eldin Salah — a sadaqah jariyah for his parents, may God forgive them.

## العب الآن / Play

▶️ **العب مباشرة في المتصفح / Play in the browser:** https://nourmarzouka.github.io/letter-city-game/ (أصوات أطفال / children's voices)

بصوت امرأة / With a woman's voice: https://nourmarzouka.github.io/letter-city-game/portable/LetterCity.html

نزّل أحد الملفين التاليين وافتحه في أي متصفح، على الهاتف أو الكمبيوتر. لا يحتاج إلى إنترنت.
Download one file and open it in any browser, on a phone or a computer. No internet needed.

- [`portable/LetterCity-Kids.html`](portable/LetterCity-Kids.html): children's voices
- [`portable/LetterCity.html`](portable/LetterCity.html): a woman's voice

## ما في اللعبة / What's inside

- **Letter games:**
  - 👂 Listen & choose
  - 🖼️ Picture & letter
  - 🎈 Balloons
  - ✏️ Trace the letter, with a start dot, direction arrows and a demo of the stroke order
  - 🃏 Memory
- **City building:** spend coins on houses, a school, a mosque and more, and expand the island.
- **Every sentence is spoken** with full harakat in Arabic, using recorded natural voices.
- **Praise uses only** أحسنت، بارع، مجتهد.
- **Parents area:** in the letters book, press and hold «للأهل». It lets you back up and restore progress, or erase it.

## للمطوّرين / For developers

- `index.html` is the game, and it uses the children's voices in `voice_kids/`. To use the woman's voice in `voice/` instead, change `voice_kids` to `voice` in both the manifest `<script>` tag and `VOICE_DIR`. Serve the folder, for example with `python -m http.server`.
- `node tools/list_phrases.js` lists every spoken sentence. Then `python tools/make_voices.py` records any new ones (it needs `pip install edge-tts`). Add `--kids` to record the children's voices.
- `node tools/build_single.js` builds the single offline file in `portable/`; `--kids` builds the children's-voice version. Both need ffmpeg.
- Design notes are in `PLAN.md`.

The voices were generated with Microsoft neural text-to-speech, and the font is Baloo Bhaijaan 2 (SIL Open Font License).
