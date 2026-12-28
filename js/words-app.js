// Words tab: vocabulary flashcards sharing Conjuga's spaced repetition, streak and settings.
import { TOPICS, WORDS, makeWord, gradeWord, wordDistractors, verbOf } from "./words.js";
import { conjugate, shuffle } from "./verbs.js";
import { SENTENCES } from "./sentences.js";
import * as store from "./store.js";
import { $, esc, bar, tiles, accentKeys } from "./ui.js";

let state, S, hooks;
let current = null; // { id, word, dir: "r" (PT→EN) | "p" (EN→PT) }
let answered = false;
let reviewMode = false;
const recent = [];
let session = { n: 0, ok: 0 };

// ---------- pool ----------
export const allWords = () => [...WORDS, ...state.words];
const cardOf = (word, dir) => ({ id: `${word.id}:${dir}`, word, dir });
function dirs() {
  if (S.wmode === "type") return ["p"]; // typing English answers is too fuzzy to grade
  return S.wdir === "both" ? ["r", "p"] : [S.wdir];
}
const allCards = (ds = ["r", "p"]) => allWords().flatMap((w) => ds.map((d) => cardOf(w, d)));
const mistakes = () => allCards(dirs()).filter((c) => store.isMistake(state, c.id, state.wcards));
function pool() {
  if (reviewMode) return mistakes();
  const ws = S.wtopic === "all" ? allWords() : allWords().filter((w) => w.topic === S.wtopic);
  return ws.flatMap((w) => dirs().map((d) => cardOf(w, d)));
}
export const wordsDue = () => store.dueCount(state.wcards, allCards().map((c) => c.id));

// ---------- drill rendering ----------
function renderControls() {
  const counts = {};
  for (const w of allWords()) counts[w.topic] = (counts[w.topic] || 0) + 1;
  const topicBtn = (k, label, n) =>
    `<button data-topic="${k}" class="${k === S.wtopic && !reviewMode ? "on" : ""}">${esc(label)} <small>${n}</small></button>`;
  $("wtopics").innerHTML = topicBtn("all", "All", allWords().length) +
    Object.entries(TOPICS).filter(([k]) => counts[k]).map(([k, l]) => topicBtn(k, l, counts[k])).join("") +
    (counts.mine ? "" : topicBtn("mine", "Mine", 0));
  $("wmode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.wmode));
  $("wdir").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.dir === S.wdir));
  $("wdir").hidden = S.wmode === "type";
  $("wreviewCount").textContent = mistakes().length;
  $("wreviewBtn").classList.toggle("on", reviewMode);
}

function next() {
  const p = pool();
  if (!p.length) return emptyPool();
  current = store.pickNext(state, p, recent, state.wcards);
  recent.push(current.id);
  if (recent.length > 10) recent.shift();
  answered = false;
  const { word, dir } = current;
  $("wcard").hidden = false;
  $("wtopicLabel").textContent = TOPICS[word.topic] || word.topic;
  $("wdirLabel").textContent = dir === "r" ? "PT → EN" : "EN → PT";
  $("wprompt").textContent = dir === "r" ? word.pt : word.en;
  $("wprompt").lang = dir === "r" ? "pt-PT" : "en";
  $("whintBtn").hidden = !(dir === "r" ? word.ex : word.exEn);
  $("whint").hidden = true;
  $("whint").textContent = dir === "r" ? word.ex : word.exEn;
  $("wbadge").hidden = word.src === "b";
  $("wbadge").textContent = word.src === "ai" ? "AI" : "mine";
  $("wfeedback").hidden = true;
  $("wnextBtn").hidden = true;
  if (S.wmode === "choice") renderChoices();
  else renderType();
  $("wsessionInfo").textContent = session.n ? `${session.ok}/${session.n} this session` : `${p.length} cards`;
}

function emptyPool() {
  if (reviewMode) {
    reviewMode = false;
    renderControls();
    $("wsessionInfo").textContent = "No mistakes left to review 🎉";
    return next();
  }
  current = null;
  for (const id of ["wcard", "wchoices", "wtypeForm", "wfeedback", "wnextBtn"]) $(id).hidden = true;
  $("wsessionInfo").textContent = S.wtopic === "mine" ? "No words of your own yet — add one below." : "No words here.";
}

const answerOf = (c) => (c.dir === "r" ? c.word.en : c.word.pt);

function renderChoices() {
  $("wtypeForm").hidden = true;
  const box = $("wchoices");
  box.hidden = false;
  const field = current.dir === "r" ? "en" : "pt";
  const opts = shuffle([answerOf(current), ...wordDistractors(current.word, allWords(), field)]);
  box.className = "choices" + (opts.some((o) => o.length > 16) ? " long" : "");
  box.innerHTML = opts.map((o) => `<button lang="${field === "pt" ? "pt-PT" : "en"}" data-opt="${esc(o)}">${esc(o)}</button>`).join("");
}

function renderType() {
  $("wchoices").hidden = true;
  $("wtypeForm").hidden = false;
  $("wtyped").value = "";
  $("wtyped").readOnly = false;
  $("wcheckBtn").hidden = false;
  setTimeout(() => $("wtyped").focus(), 50);
}

function finish(result, given, note) {
  answered = true;
  store.recordWord(state, current, result);
  session.n++;
  if (result !== "wrong") session.ok++;
  const { word } = current;
  const cls = result === "ok" ? "ok" : result === "near" ? "near" : "bad";
  const head =
    result === "ok" ? "✓ Certo!"
    : result === "near" ? `≈ Almost: <b lang="pt-PT">${esc(word.pt)}</b>${note ? ` <span class="small">${esc(note)}</span>` : ""}`
    : `✗ It's <b>${esc(answerOf(current))}</b>${given ? ` <span class="muted">(you: ${esc(given)})</span>` : ""}`;
  const pair = `<div class="pair"><b lang="pt-PT">${esc(word.pt)}</b> = ${esc(word.en)}</div>`;
  const ex = word.ex ? `<div class="full" lang="pt-PT">${esc(word.ex)}</div><div class="muted small">${esc(word.exEn)}</div>` : "";
  const fb = $("wfeedback");
  fb.className = "feedback " + cls;
  fb.innerHTML = head + (result === "ok" ? "" : pair) + ex + verbBox(word);
  fb.hidden = false;
  $("whint").hidden = true;
  $("wnextBtn").hidden = false;
  renderControls();
  hooks.onAnswer();
  if (result === "ok" && S.wmode === "choice" && !verbOf(word)) setTimeout(() => answered && current && $("wnextBtn").click(), 1400);
}

/** Bridge to the verb drill: show the verb's key forms and offer to drill it. */
function verbBox(word) {
  const v = verbOf(word);
  if (!v) return "";
  const t = conjugate(v);
  const has = SENTENCES.some((s) => s.v === v) || state.ai.some((s) => s.v === v);
  return `<div class="verbbox"><div class="small"><span class="muted">Presente</span> <span lang="pt-PT">${t.pres.join(", ")}</span></div>
    <div class="small"><span class="muted">PPS</span> <span lang="pt-PT">${t.pps.join(", ")}</span></div>
    ${has ? `<button class="link" data-drill="${esc(v)}">Drill “${esc(v)}” in Verbs →</button>` : ""}</div>`;
}

// ---------- events ----------
function bindDrill() {
  $("wtopics").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-topic]");
    if (!b) return;
    S.wtopic = b.dataset.topic;
    reviewMode = false;
    store.save(state);
    renderControls();
    next();
  });
  $("wmode").addEventListener("click", (e) => setOpt(e, "button[data-mode]", "wmode", "mode"));
  $("wdir").addEventListener("click", (e) => setOpt(e, "button[data-dir]", "wdir", "dir"));
  $("wreviewBtn").addEventListener("click", () => {
    reviewMode = !reviewMode && mistakes().length > 0;
    renderControls();
    next();
  });
  $("wchoices").addEventListener("click", onChoice);
  $("wtypeForm").addEventListener("submit", onType);
  accentKeys($("waccents"), $("wtyped"));
  $("wnextBtn").addEventListener("click", next);
  $("whintBtn").addEventListener("click", () => ($("whint").hidden = !$("whint").hidden));
  $("wfeedback").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-drill]");
    if (b) hooks.onDrillVerb(b.dataset.drill);
  });
}
function setOpt(e, sel, key, data) {
  const b = e.target.closest(sel);
  if (!b) return;
  S[key] = b.dataset[data];
  store.save(state);
  renderControls();
  next();
}
function onChoice(e) {
  const b = e.target.closest("button[data-opt]");
  if (!b || answered) return;
  const answer = answerOf(current);
  $("wchoices").querySelectorAll("button").forEach((x) => {
    x.disabled = true;
    if (x.dataset.opt === answer) x.classList.add("ok");
  });
  const right = b.dataset.opt === answer;
  if (!right) b.classList.add("bad");
  finish(right ? "ok" : "wrong", right ? "" : b.dataset.opt);
}
function onType(e) {
  e.preventDefault();
  if (answered) return $("wnextBtn").click();
  const typed = $("wtyped").value;
  if (!typed.trim()) return;
  $("wtyped").readOnly = true;
  $("wcheckBtn").hidden = true;
  const { result, note } = gradeWord(typed, current.word.pt);
  finish(result, result === "wrong" ? typed.trim() : "", note);
}

// ---------- adding words ----------
function addWords(list, src, topic = "mine") {
  const have = new Set(allWords().map((w) => w.pt.toLowerCase()));
  const fresh = [];
  for (const it of list) {
    const w = makeWord({ ...it, topic }, src);
    if (!w.pt || !w.en || have.has(w.pt.toLowerCase())) continue;
    have.add(w.pt.toLowerCase());
    fresh.push(w);
  }
  state.words.push(...fresh);
  store.save(state);
  return fresh.length;
}

/** "portuguese = english" per line; also accepts a tab or " - " as separator. */
export function parseList(text) {
  return text.split("\n").map((l) => l.split(/\s*=\s*|\t|\s+[-–—]\s+/)).filter((p) => p.length >= 2 && p[0].trim() && p[1].trim())
    .map(([pt, en, ex = ""]) => ({ pt, en, ex }));
}

function bindAdd() {
  $("addForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = addWords([{ pt: $("addPt").value, en: $("addEn").value, ex: $("addEx").value }], "me");
    $("addStatus").textContent = n ? `Added “${$("addPt").value.trim()}” to Mine ✓` : "Already in your list (or empty).";
    if (n) ["addPt", "addEn", "addEx"].forEach((id) => ($(id).value = ""));
    renderControls();
    $("addPt").focus();
  });
  $("importBtn").addEventListener("click", () => {
    const list = parseList($("importText").value);
    const n = addWords(list, "me");
    $("importStatus").textContent = `Imported ${n} of ${list.length} lines${n < list.length ? " (the rest were duplicates)" : ""} ✓`;
    if (n) $("importText").value = "";
    renderSettings();
  });
  $("wgenBtn").addEventListener("click", generateMore);
  $("myWords").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-del]");
    if (!b) return;
    state.words = state.words.filter((w) => w.id !== b.dataset.del);
    store.save(state);
    renderSettings();
  });
  $("clearAiWords").addEventListener("click", () => {
    const n = state.words.filter((w) => w.src === "ai").length;
    if (!n || !confirm(`Delete ${n} AI words?`)) return;
    state.words = state.words.filter((w) => w.src !== "ai");
    store.save(state);
    renderSettings();
  });
}

async function generateMore() {
  const btn = $("wgenBtn");
  const status = $("wgenStatus");
  const topic = $("wgenTopic").value;
  btn.disabled = true;
  status.textContent = "Asking Claude… (10–40 s)";
  try {
    const { generateWords } = await import("./claude.js");
    const items = await generateWords({
      apiKey: S.apiKey, model: S.model, topicName: TOPICS[topic], count: Number($("wgenCount").value), existing: allWords(),
    });
    const n = addWords(items, "ai", topic);
    status.textContent = `Added ${n} new words to “${TOPICS[topic]}” ✓`;
  } catch (e) {
    status.textContent = "⚠️ " + (e.message || e);
  } finally {
    btn.disabled = false;
    renderSettings();
  }
}

// ---------- settings + stats ----------
export function renderSettings() {
  $("wgenTopic").innerHTML = Object.entries(TOPICS).filter(([k]) => k !== "mine")
    .map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("");
  const mine = state.words.filter((w) => w.src === "me");
  $("wordCounts").textContent = `${WORDS.length} built-in · ${mine.length} yours · ${state.words.length - mine.length} AI`;
  $("myWords").innerHTML = state.words.length
    ? state.words.map((w) => `<li><span lang="pt-PT">${esc(w.pt)}</span> <span class="muted">= ${esc(w.en)}${w.src === "ai" ? " · AI" : ""}</span> <button class="link" data-del="${w.id}" aria-label="Delete">✕</button></li>`).join("")
    : `<li class="muted">None yet.</li>`;
  renderControls();
}

export function renderStats() {
  const seen = Object.keys(state.wcards).length;
  const known = Object.values(state.wcards).filter((c) => c.box >= 3).length;
  $("wtiles").innerHTML = tiles([[seen, "cards seen"], [known, "well known"], [mistakes().length, "to review"]]);
  $("wtopicStats").innerHTML = Object.entries(TOPICS).filter(([k]) => state.wtopic[k])
    .map(([k, l]) => bar(l, state.wtopic[k])).join("") || `<p class="muted small">No word answers yet.</p>`;
}

/** Called when the Words tab is opened. */
export function show() {
  renderControls();
  if (!current) next();
}

export function init(appState, appHooks) {
  state = appState;
  S = state.settings;
  hooks = appHooks;
  bindDrill();
  bindAdd();
}
