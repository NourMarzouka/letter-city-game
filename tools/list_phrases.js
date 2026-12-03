// Lists every sentence the game can speak, in both languages, as voice/phrases.json.
// Usage:  node tools/list_phrases.js
// Then:   python tools/make_voices.py   (needs: pip install edge-tts)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// the letters + texts block, marked in index.html
const data = html.split('/*VOICE-DATA-START*/')[1].split('/*VOICE-DATA-END*/')[0];
const BEN_SRC = html.match(/const BEN=\{[\s\S]*?\};/)[0];
const { LETTERS_AR, LETTERS_EN, TX, BEN, SPOKEN: spokenForm } = new Function(data + BEN_SRC + '\nreturn {LETTERS_AR,LETTERS_EN,TX,BEN,SPOKEN};')();
// the play-time rest sentences (block marked in index.html)
const RTX = new Function(html.split('/*REST-DATA-START*/')[1].split('/*REST-DATA-END*/')[0] + '\nreturn RTX;')();

// Arabic building names + messages, straight from the BUILDINGS list
const BAR = [...html.matchAll(/\{id:'(\w+)',name:'([^']+)',price:\d+,top:\d+,draw:\w+,msg:'([^']+)'\}/g)].map(m => ({ id: m[1], name: m[2], msg: m[3] }));
if (BAR.length !== 10) throw new Error('could not read the buildings list (' + BAR.length + ')');

// same hash as vhash() in index.html
function vhash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); }

const SPOKEN = ['shopOpen', 'needMoney', 'landBought', 'noSpace', 'taken', 'chooseGame', 'traceOff', 'traceMore', 'traceStart', 'memoryAsk', 'roundDone',
  'myLetters', 'locked', 'hello', 'welcomeBack', 'giftAsk', 'giftGot', 'night', 'day', 'demoAsk', 'demoDone'];
const PER_LETTER = ['isThis', 'bubble', 'tryAgain', 'listenAsk', 'pictureAsk', 'startsWith', 'balloonAsk', 'traceAsk', 'traceDone'];

const out = [];
for (const lang of ['ar', 'en']) {
  const T = TX[lang], set = new Set();
  T.praise.forEach(p => set.add(p));
  for (const k of ['restSay', 'restBack']) set.add(RTX[lang][k]); // play-time rest
  SPOKEN.forEach(k => set.add(T[k]));
  for (const L of lang === 'ar' ? LETTERS_AR : LETTERS_EN) {
    PER_LETTER.forEach(k => set.add(T[k](L)));
    set.add(T.letterCard(L, false)); set.add(T.letterCard(L, true));
    set.add(L.word);
  }
  for (const b of BAR) {
    const name = lang === 'en' ? BEN[b.id][0] : b.name, msg = lang === 'en' ? BEN[b.id][1] : b.msg;
    set.add(name); set.add(msg); set.add(T.placeAsk(name));
  }
  // record exactly what say() reads (see SPOKEN in index.html)
  for (const text of new Set([...set].map(spokenForm))) out.push({ lang, text, file: vhash(text) });
}
// kid cheers, used in both languages
for (const text of ['Yay!', 'Hooray!', 'Wow!']) out.push({ lang: 'cheer', text, file: vhash(text) });

fs.mkdirSync(path.join(root, 'voice'), { recursive: true });
fs.writeFileSync(path.join(root, 'voice', 'phrases.json'), JSON.stringify(out, null, 1));
console.log(out.length + ' phrases', { ar: out.filter(o => o.lang === 'ar').length, en: out.filter(o => o.lang === 'en').length });
