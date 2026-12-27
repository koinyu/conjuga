// Progress, spaced repetition (Leitner boxes) and stats — all in localStorage.
const KEY = "conjuga.v1";
const DAY = 24 * 60 * 60 * 1000;
const MIN = 60 * 1000;
// Box → wait before the card is due again
const INTERVALS = [0, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];

const blank = () => ({
  cards: {}, // id → { box, due, seen, wrong, last }
  tense: {}, // tense → { n, ok }
  verb: {}, // verb → { n, ok }
  days: {}, // "YYYY-MM-DD" → answers that day
  ai: [], // generated sentences
  settings: { level: 1, mode: "choice", cumulative: false, model: "claude-opus-5-6", apiKey: "" },
});

export function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) return { ...blank(), ...s, settings: { ...blank().settings, ...s.settings } };
  } catch { /* corrupted → start over */ }
  return blank();
}
export function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
export function reset(state) {
  const keep = { ...state.settings };
  const ai = state.ai;
  Object.assign(state, blank(), { settings: keep, ai });
  save(state);
}

const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD local

/** result: "ok" | "near" | "wrong" */
export function record(state, item, result) {
  const now = Date.now();
  const c = state.cards[item.id] || { box: 0, due: 0, seen: 0, wrong: 0 };
  c.seen++;
  c.last = now;
  if (result === "wrong") {
    c.box = 0;
    c.wrong++;
    c.due = now + 2 * MIN; // comes back later in this session
  } else if (result === "near") {
    c.due = now + 10 * MIN; // accents slipped: see it again soon, keep the box
  } else {
    c.box = Math.min(c.box + 1, INTERVALS.length - 1);
    c.due = now + INTERVALS[c.box];
  }
  state.cards[item.id] = c;
  const okish = result === "wrong" ? 0 : result === "near" ? 0.5 : 1;
  for (const [bucket, k] of [[state.tense, item.t], [state.verb, item.v]]) {
    const b = bucket[k] || { n: 0, ok: 0 };
    b.n++;
    b.ok += okish;
    bucket[k] = b;
  }
  state.days[today()] = (state.days[today()] || 0) + 1;
  save(state);
}

export function isMistake(state, id) {
  const c = state.cards[id];
  return !!c && c.wrong > 0 && c.box < 2;
}

/**
 * Pick the next sentence from the pool.
 * Priority: due reviews (wrong ones first) → unseen → the one due soonest.
 */
export function pickNext(state, pool, recent) {
  const now = Date.now();
  const fresh = pool.filter((it) => !recent.includes(it.id));
  const usable = fresh.length ? fresh : pool;
  const due = usable.filter((it) => state.cards[it.id] && state.cards[it.id].due <= now);
  const unseen = usable.filter((it) => !state.cards[it.id]);
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  if (due.length && (Math.random() < 0.7 || !unseen.length)) {
    due.sort((a, b) => state.cards[a.id].box - state.cards[b.id].box);
    const lowest = state.cards[due[0].id].box;
    return rnd(due.filter((it) => state.cards[it.id].box === lowest));
  }
  if (unseen.length) return rnd(unseen);
  return [...usable].sort((a, b) => state.cards[a.id].due - state.cards[b.id].due)[0];
}

export function streak(state) {
  let n = 0;
  const d = new Date();
  if (!state.days[today()]) d.setDate(d.getDate() - 1); // today not started yet: don't break the streak
  while (state.days[d.toLocaleDateString("sv")]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
export const answeredToday = (state) => state.days[today()] || 0;
