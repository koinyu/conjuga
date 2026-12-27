# Conjuga 🇵🇹

European Portuguese conjugation drill for iPhone (PWA, works offline).

- Levels: **Presente → PPS → Imperfeito → Conjuntivo** (presente / imperfeito / futuro), optional "mix lower levels"
- Modes: **4 choices** (distractors = the real confusions: other tenses / persons of the same verb) or **type** (accent-forgiving: `estivessemos` counts as a near miss for `estivéssemos`)
- ~590 built-in sentences, ~100 verbs; answers are computed by a verb engine (`js/verbs.js`), never stored by hand
- Spaced repetition (Leitner boxes), "Review mistakes", stats per tense & verb, day streak
- ✨ Generate more sentences with your own Anthropic API key (stored only in the browser)

Install: open the site in Safari › Share › **Add to Home Screen**.

Dev: `node tools/check.mjs tables` validates the sentence bank and prints every conjugation table.
