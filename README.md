# Conjuga 🇵🇹

European Portuguese conjugation drill + vocabulary builder for iPhone (PWA, works offline).

- Levels: **Presente → PPS → Imperfeito → Conjuntivo** (presente / imperfeito / futuro), optional "mix lower levels"
- Modes: **4 choices** (distractors = the real confusions: other tenses / persons of the same verb) or **type** (accent-forgiving: `estivessemos` counts as a near miss for `estivéssemos`)
- ~590 built-in sentences, ~100 verbs; answers are computed by a verb engine (`js/verbs.js`), never stored by hand
- Spaced repetition (Leitner boxes), "Review mistakes", stats per tense & verb, day streak
- ✨ Generate more sentences with your own Anthropic API key (stored only in the browser)

**Words tab (Aa)**
- ~390 built-in words in 16 topics (casa, café, cidade, saúde, praia & surf, conectores, falsos amigos…), EP usage, nouns with their article, each with an example sentence
- Level filter **A1 / A2 / B1 / B2** (combined with the topic filter)
- Modes: **4 choices** (PT→EN / EN→PT / both) · **Type** (missing/wrong article or accents = near miss, so gender gets learned) · **🔊 Listen** (hear the word, pick the meaning) · **🎤 Speak** (see English, say it; speech recognition checks it, or check yourself) · **🗣 Shadow** (go through example sentences)
- 🔊 everywhere with a Portugal voice (choose voice + speed in Settings); shadowing panel: listen, 🐢 slow, 🔁 loop with a gap to repeat, 🎙 record yourself and ▶︎ compare, 🎤 check which words came through
- Add your own words, paste a list (`portuguese = english` per line), or ✨ generate more per topic and level with your API key
- Verb words show their Presente/PPS forms and a "Drill in Verbs" link that focuses the verb drill on that verb
- Same spaced repetition, mistake review, streak; red badges on the tabs show reviews due

Install: open the site in Safari › Share › **Add to Home Screen**.

Dev: `node tools/check.mjs tables` validates the sentence bank and prints every conjugation table; `node tools/check-words.mjs` validates the word bank, grading and word SRS.
