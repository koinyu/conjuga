const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => (mem[k] = v) };
const store = await import("../js/store.js");
const { SENTENCES } = await import("../js/sentences.js");
const { answerFor, distractors, grade } = await import("../js/verbs.js");
const st = store.load(); const pool = SENTENCES.filter(s => s.t === "pps"); const recent = [];
let wrongIds = new Set(), repeatsOfWrong = 0;
for (let i = 0; i < 300; i++) {
  const it = store.pickNext(st, pool, recent); recent.push(it.id); if (recent.length > 8) recent.shift();
  if (wrongIds.has(it.id)) repeatsOfWrong++;
  const opts = [answerFor(it), ...distractors(it)]; if (new Set(opts).size !== 4) throw new Error("dup opts " + it.v);
  const r = Math.random() < 0.2 ? "wrong" : "ok"; if (r === "wrong") wrongIds.add(it.id);
  store.record(st, it, r);
}
const mistakes = SENTENCES.filter(s => store.isMistake(st, s.id)).length;
console.log({ seen: Object.keys(st.cards).length, pool: pool.length, wrong: wrongIds.size, mistakesQueue: mistakes, repeatsOfWrong, today: store.answeredToday(st), streak: store.streak(st), tense: st.tense });
console.log(grade(" Falámos ", "falámos"), grade("fomos", "fomos"), grade("estivessemos", "estivéssemos"));
