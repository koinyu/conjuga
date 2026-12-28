import { TENSES, PERSONS, LEVELS, VERBS, answerFor, distractors, grade, shuffle, conjugate } from "./verbs.js";
import { SENTENCES } from "./sentences.js";
import * as store from "./store.js";
import { $, esc, bar, tiles, accentKeys } from "./ui.js";
import * as words from "./words-app.js";
import { speak } from "./speech.js";
const state = store.load();
const S = state.settings;
let current = null; // current sentence item
let answered = false;
let reviewMode = false;
let verbFocus = null; // drill only this verb (opened from the Words tab)
const recent = [];
let session = { n: 0, ok: 0 };

// ---------- pool ----------
const allItems = () => [...SENTENCES, ...state.ai];
function levelTenses() {
  const lv = LEVELS.find((l) => l.id === S.level);
  if (!S.cumulative) return lv.tenses;
  return LEVELS.filter((l) => l.id <= S.level).flatMap((l) => l.tenses);
}
function pool() {
  if (reviewMode) return allItems().filter((it) => store.isMistake(state, it.id));
  if (verbFocus) return allItems().filter((it) => it.v === verbFocus);
  const ts = levelTenses();
  return allItems().filter((it) => ts.includes(it.t));
}

// ---------- rendering ----------
function renderLevels() {
  $("levels").innerHTML = LEVELS.map(
    (l) => `<button data-level="${l.id}" class="${l.id === S.level && !reviewMode && !verbFocus ? "on" : ""}">${l.name}<small>Level ${l.id}</small></button>`,
  ).join("");
  $("mode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.mode));
  $("cumulative").checked = S.cumulative;
  const n = allItems().filter((it) => store.isMistake(state, it.id)).length;
  $("reviewCount").textContent = n;
  $("reviewBtn").classList.toggle("on", reviewMode);
  $("focusChip").hidden = !verbFocus;
  $("focusChip").innerHTML = verbFocus ? `Only <b>${esc(verbFocus)}</b> ✕` : "";
}

function sentenceHtml(it, fill, cls) {
  const [a, b] = it.s.split("___").map(esc);
  const inner = fill ? esc(fill) : "&nbsp;";
  return `${a}<span class="blank ${cls || ""}">${inner}</span>${b}`;
}

function next() {
  const p = pool();
  if (!p.length) {
    if (!reviewMode) return;
    reviewMode = false;
    renderLevels();
    toast("No mistakes left to review 🎉");
    return next();
  }
  current = store.pickNext(state, p, recent);
  recent.push(current.id);
  if (recent.length > 8) recent.shift();
  answered = false;
  const t = TENSES[current.t];
  $("tense").textContent = t.pt;
  $("tense").title = t.en;
  $("verb").textContent = current.v;
  $("verbEn").textContent = VERBS[current.v].en;
  $("person").textContent = PERSONS[current.p];
  $("sentence").innerHTML = sentenceHtml(current);
  $("en").textContent = current.en;
  $("en").hidden = true;
  $("hintBtn").hidden = !current.en;
  $("aiBadge").hidden = !current.ai;
  $("feedback").hidden = true;
  $("nextBtn").hidden = true;
  if (S.mode === "choice") renderChoices();
  else renderType();
  $("sessionInfo").textContent = session.n ? `${session.ok}/${session.n} this session` : `${p.length} sentences`;
}

function renderChoices() {
  $("typeForm").hidden = true;
  const box = $("choices");
  box.hidden = false;
  const answer = answerFor(current);
  const opts = shuffle([answer, ...distractors(current)]);
  box.innerHTML = opts.map((o) => `<button lang="pt-PT" data-opt="${esc(o)}">${esc(o)}</button>`).join("");
}

function renderType() {
  $("choices").hidden = true;
  $("typeForm").hidden = false;
  $("typed").value = "";
  $("typed").readOnly = false;
  $("checkBtn").hidden = false;
  setTimeout(() => $("typed").focus(), 50);
}

function finish(result, given) {
  answered = true;
  const answer = answerFor(current);
  store.record(state, current, result);
  session.n++;
  if (result !== "wrong") session.ok++;
  const cls = result === "ok" ? "ok" : result === "near" ? "near" : "bad";
  $("sentence").innerHTML = sentenceHtml(current, answer, cls);
  const fb = $("feedback");
  fb.className = "feedback " + cls;
  const head =
    result === "ok" ? "✓ Certo!"
    : result === "near" ? `≈ Almost — mind the accents: <b>${esc(answer)}</b>`
    : `✗ It's <b>${esc(answer)}</b>${given ? ` <span class="muted">(you: ${esc(given)}${whatIs(given)})</span>` : ""}`;
  const full = current.s.replace("___", answer);
  const sayBtn = "speechSynthesis" in window ? ` <button class="link" data-say="${esc(full)}" aria-label="Listen">🔊</button>` : "";
  fb.innerHTML = `${head}<div class="full" lang="pt-PT">${esc(full)}${sayBtn}</div>${current.en ? `<div class="muted small">${esc(current.en)}</div>` : ""}`;
  fb.hidden = false;
  $("en").hidden = true;
  $("nextBtn").hidden = false;
  renderLevels();
  updateBadges();
  if (result === "ok" && S.mode === "choice") setTimeout(() => answered && current && $("nextBtn").click(), 1100);
}

/** Explain a wrong form: "= PPS, nós" — the useful part of a mistake. */
function whatIs(form) {
  const table = conjugate(current.v);
  for (const [t, forms] of Object.entries(table)) {
    const p = forms.indexOf(form.trim().toLowerCase());
    if (p >= 0) return ` = ${TENSES[t].short}, ${PERSONS[p]}`;
  }
  return "";
}

// ---------- events ----------
$("levels").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-level]");
  if (!b) return;
  S.level = Number(b.dataset.level);
  reviewMode = false;
  verbFocus = null;
  store.save(state);
  renderLevels();
  next();
});
$("mode").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-mode]");
  if (!b) return;
  S.mode = b.dataset.mode;
  store.save(state);
  renderLevels();
  if (!answered) S.mode === "choice" ? renderChoices() : renderType();
});
$("cumulative").addEventListener("change", (e) => {
  S.cumulative = e.target.checked;
  store.save(state);
  next();
});
$("reviewBtn").addEventListener("click", () => {
  reviewMode = !reviewMode && Number($("reviewCount").textContent) > 0;
  verbFocus = null;
  renderLevels();
  next();
});
$("choices").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-opt]");
  if (!b || answered) return;
  const answer = answerFor(current);
  const chosen = b.dataset.opt;
  $("choices").querySelectorAll("button").forEach((x) => {
    x.disabled = true;
    if (x.dataset.opt === answer) x.classList.add("ok");
  });
  if (chosen !== answer) b.classList.add("bad");
  finish(chosen === answer ? "ok" : "wrong", chosen === answer ? "" : chosen);
});
$("typeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (answered) return $("nextBtn").click();
  const typed = $("typed").value;
  if (!typed.trim()) return;
  $("typed").readOnly = true;
  $("checkBtn").hidden = true;
  const r = grade(typed, answerFor(current));
  finish(r, r === "wrong" ? typed.trim() : "");
});
accentKeys($("accents"), $("typed"));
$("focusChip").addEventListener("click", () => {
  verbFocus = null;
  renderLevels();
  next();
});
$("nextBtn").addEventListener("click", next);
$("feedback").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-say]");
  if (b) speak(b.dataset.say, { voiceURI: S.voice, rate: Number(S.rate) || 0.9 });
});
$("hintBtn").addEventListener("click", () => ($("en").hidden = !$("en").hidden));

document.querySelector("nav").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-view]");
  if (b) showView(b.dataset.view);
});
function showView(v) {
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.view === v));
  document.querySelectorAll(".view").forEach((s) => s.classList.toggle("on", s.id === "view-" + v));
  if (v === "stats") renderStats();
  if (v === "settings") renderSettings();
  if (v === "words") words.show();
  else words.hide();
  updateBadges();
}

/** Opened from a verb word in the Words tab. */
function drillVerb(v) {
  verbFocus = v;
  reviewMode = false;
  showView("drill");
  renderLevels();
  next();
}

/** Due-review counts on the tab buttons: one daily habit across verbs and words. */
function updateBadges() {
  const set = (view, n) => {
    const b = document.querySelector(`nav button[data-view="${view}"]`);
    b.dataset.due = n > 0 ? (n > 99 ? "99+" : String(n)) : "";
  };
  set("drill", store.dueCount(state.cards, allItems().map((it) => it.id)));
  set("words", words.wordsDue());
}

// ---------- stats ----------
function renderStats() {
  const total = Object.values(state.tense).reduce((a, b) => a + b.n, 0);
  const mastered = Object.values(state.cards).filter((c) => c.box >= 3).length;
  $("tiles").innerHTML = tiles([
    [store.answeredToday(state), "today"],
    [store.streak(state) + "🔥", "day streak"],
    [total, "answers"],
    [Object.keys(state.cards).length, "sentences seen"],
    [mastered, "well known"],
    [allItems().filter((it) => store.isMistake(state, it.id)).length, "to review"],
  ]);
  $("tenseStats").innerHTML = Object.keys(TENSES).map((t) => bar(TENSES[t].pt, state.tense[t] || { n: 0, ok: 0 })).join("");
  const verbs = Object.entries(state.verb).filter(([, b]) => b.n >= 3).map(([v, b]) => [v, b, b.ok / b.n]);
  verbs.sort((a, b) => a[2] - b[2] || b[1].n - a[1].n);
  $("verbStats").innerHTML = verbs.slice(0, 10).map(([v, b]) => bar(v, b)).join("") || `<p class="muted small">Not enough answers yet.</p>`;
  words.renderStats();
  $("verbBest").innerHTML = verbs.slice(-5).reverse().map(([v, b]) => bar(v, b)).join("") || `<p class="muted small">Not enough answers yet.</p>`;
}

// ---------- settings / generation ----------
function renderSettings() {
  $("apiKey").value = S.apiKey || "";
  $("model").value = S.model;
  $("aiCount").textContent = state.ai.length;
  $("builtinCount").textContent = SENTENCES.length;
  $("genTenses").innerHTML = LEVELS.map(
    (l) => `<option value="${l.tenses.join(",")}" ${l.id === S.level ? "selected" : ""}>Level ${l.id} · ${l.tenses.map((t) => TENSES[t].pt).join(" + ")}</option>`,
  ).join("");
  words.renderSettings();
}
$("apiKey").addEventListener("change", (e) => { S.apiKey = e.target.value.trim(); store.save(state); });
$("model").addEventListener("change", (e) => { S.model = e.target.value; store.save(state); });
$("genBtn").addEventListener("click", async () => {
  const btn = $("genBtn");
  const status = $("genStatus");
  btn.disabled = true;
  status.textContent = "Asking Claude… (10–40 s)";
  try {
    const { generate } = await import("./claude.js");
    const items = await generate({
      apiKey: S.apiKey,
      model: S.model,
      tenses: $("genTenses").value.split(","),
      count: Number($("genCount").value),
      existing: allItems(),
    });
    state.ai.push(...items);
    store.save(state);
    status.textContent = `Added ${items.length} new sentences ✓`;
    $("aiCount").textContent = state.ai.length;
  } catch (e) {
    status.textContent = "⚠️ " + (e.message || e);
  } finally {
    btn.disabled = false;
  }
});
$("clearAi").addEventListener("click", () => {
  if (!confirm(`Delete ${state.ai.length} AI sentences?`)) return;
  state.ai = [];
  store.save(state);
  renderSettings();
});
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all progress and stats?")) return;
  store.reset(state);
  session = { n: 0, ok: 0 };
  renderSettings();
  renderLevels();
  next();
  updateBadges();
});

function toast(msg) {
  $("sessionInfo").textContent = msg;
}

// ---------- boot ----------
words.init(state, { onDrillVerb: drillVerb, onAnswer: updateBadges });
renderLevels();
next();
updateBadges();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
