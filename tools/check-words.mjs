// Validates the word bank, typed-answer grading, distractors and the word SRS.
import { WORDS, TOPICS, gradeWord, wordDistractors, verbOf, makeWord, splitArticle, LEVEL_OF, WORD_LEVELS, spokenMatches, shadowDiff } from "../js/words.js";
let bad = 0;
const err = (...a) => { console.log("✗", ...a); bad++; };
const ids = new Set(), pts = new Set(), count = {};
for (const w of WORDS) {
  if (!TOPICS[w.topic] || w.topic === "mine") err("TOPIC", w.topic, w.pt);
  if (!w.pt || !w.en || !w.ex || !w.exEn) err("FIELDS", w.pt);
  if (ids.has(w.id)) err("DUP ID", w.pt); ids.add(w.id);
  if (pts.has(w.pt.toLowerCase())) err("DUP PT", w.pt); pts.add(w.pt.toLowerCase());
  for (const f of ["r", "p"]) {
    const d = wordDistractors(w, WORDS, f === "r" ? "en" : "pt");
    if (d.length !== 3 || new Set(d).size !== 3 || d.includes(f === "r" ? w.en : w.pt)) err("DISTRACT", w.pt, d);
  }
  count[w.topic] = (count[w.topic] || 0) + 1;
}
console.log("words", WORDS.length, count);
const allPts = new Set(WORDS.map((w) => w.pt));
for (const p of Object.keys(LEVEL_OF)) if (!allPts.has(p)) err("LEVEL LIST TYPO", p);
for (const w of WORDS) if (!WORD_LEVELS.includes(w.lvl)) err("LEVEL", w.pt);
const lv = {}; for (const w of WORDS) lv[w.lvl] = (lv[w.lvl] || 0) + 1; console.log("levels", lv);
if (!spokenMatches(["Apanhar o autocarro"], "apanhar o autocarro") || !spokenMatches(["chavena"], "a chávena") || spokenMatches(["carro"], "o autocarro")) err("SPOKEN MATCH");
if (shadowDiff("O autocarro está atrasado.", "o autocarro esta atrasado").score !== 100) err("SHADOW DIFF");
console.log("verb-linked:", WORDS.filter(verbOf).map((w) => `${w.pt}→${verbOf(w)}`).join(", "));
const cases = [
  ["o autocarro", "o autocarro", "ok"], ["O Autocarro.", "o autocarro", "ok"], ["autocarro", "o autocarro", "near"],
  ["a autocarro", "o autocarro", "near"], ["o autocaro", "o autocarro", "wrong"], ["a chavena", "a chávena", "near"],
  ["chávena", "a chávena", "near"], ["cansado", "cansado", "ok"], ["cansada", "cansado", "wrong"], ["o cansado", "cansado", "ok"],
  ["portanto", "portanto", "ok"], ["os pais", "os pais", "ok"], ["pais", "os pais", "near"], ["apanhar o autocarro", "apanhar o autocarro", "ok"],
];
for (const [t, a, want] of cases) { const g = gradeWord(t, a); if (g.result !== want) err("GRADE", t, a, g, "want", want); }
console.log("grading cases", cases.length, "split", splitArticle("Os Avós"), makeWord({ pt: " A Cave ", en: "cellar" }, "me"));
// SRS simulation on word cards
const mem = {}; globalThis.localStorage = { getItem: (k) => mem[k] ?? null, setItem: (k, v) => (mem[k] = v) };
const store = await import("../js/store.js");
const st = store.load(); const recent = [];
const pool = WORDS.filter((w) => w.topic === "cafe").flatMap((w) => ["r", "p"].map((d) => ({ id: `${w.id}:${d}`, word: w, dir: d })));
for (let i = 0; i < 200; i++) {
  const c = store.pickNext(st, pool, recent, st.wcards); recent.push(c.id); if (recent.length > 10) recent.shift();
  store.recordWord(st, c, Math.random() < 0.25 ? "wrong" : "ok");
}
const mistakes = pool.filter((c) => store.isMistake(st, c.id, st.wcards)).length;
console.log({ pool: pool.length, seen: Object.keys(st.wcards).length, verbCards: Object.keys(st.cards).length, mistakes, today: store.answeredToday(st), wtopic: st.wtopic.cafe, settings: st.settings });
console.log(bad ? `${bad} ERRORS` : "all good");
process.exit(bad ? 1 : 0);
