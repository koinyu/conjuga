import { VERBS, conjugate, TENSE_KEYS, distractors, grade } from "../js/verbs.js";
import { SENTENCES } from "../js/sentences.js";
let bad = 0; const ids = new Set(); const count = {};
for (const it of SENTENCES) {
  if (!VERBS[it.v]) { console.log("UNKNOWN VERB", it); bad++; continue; }
  if (it.s.split("___").length !== 2) { console.log("BLANKS", it.s); bad++; }
  if (!TENSE_KEYS.includes(it.t) || !(it.p >= 0 && it.p <= 4)) { console.log("BAD", it); bad++; }
  if (ids.has(it.id)) { console.log("DUP", it.s); bad++; } ids.add(it.id);
  const d = distractors(it); if (d.length !== 3) { console.log("DISTRACT", it.v, d); bad++; }
  count[it.t] = (count[it.t] || 0) + 1;
}
console.log("sentences", SENTENCES.length, count, "errors", bad);
console.log(grade("voce", "você"), grade("falámos", "falámos"), grade("falamos", "falámos"), grade("x", "y"));
if (process.argv[2] === "tables") for (const v of Object.keys(VERBS)) {
  const t = conjugate(v); console.log(v.padEnd(11), TENSE_KEYS.map(k => t[k].join(",")).join(" | "));
}
