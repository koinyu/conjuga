// Words tab: vocabulary flashcards sharing Conjuga's spaced repetition, streak and settings.
// Modes: 4 choices · Type · Listen (hear → meaning) · Speak (meaning → say it) · Shadow (repeat examples).
import { TOPICS, WORDS, WORD_LEVELS, makeWord, gradeWord, wordDistractors, verbOf, spokenMatches } from "./words.js";
import { conjugate, shuffle } from "./verbs.js";
import { SENTENCES } from "./sentences.js";
import * as store from "./store.js";
import * as speech from "./speech.js";
import { renderShadow, stopAll as stopShadow } from "./shadow.js";
import { $, esc, bar, tiles, accentKeys } from "./ui.js";

let state, S, hooks;
// current card: { id, word, dir } — dir: "r" PT→EN · "p" EN→PT (typed or chosen) · "l" listen · "s" speak
let current = null;
let answered = false;
let reviewMode = false;
const recent = [];
let session = { n: 0, ok: 0 };

const DIR_LABEL = { r: "PT → EN", p: "EN → PT", l: "🔊 Listen", s: "🎤 Speak", x: "🗣 Shadow" };
const voice = () => ({ voiceURI: S.voice, rate: Number(S.rate) || 0.9 });
const say = (text, rate) => speech.speak(text, { voiceURI: S.voice, rate: rate || voice().rate });

// ---------- pool ----------
export const allWords = () => [...WORDS, ...state.words];
const inLevel = (w) => S.wlevel === "all" || !w.lvl || w.lvl === S.wlevel; // your own words show at every level
const levelWords = () => allWords().filter(inLevel);
const cardOf = (word, dir) => ({ id: `${word.id}:${dir}`, word, dir });
function dirs() {
  if (S.wmode === "type") return ["p"]; // typing English answers is too fuzzy to grade
  if (S.wmode === "listen") return ["l"];
  if (S.wmode === "speak") return ["s"];
  if (S.wmode === "shadow") return ["x"];
  return S.wdir === "both" ? ["r", "p"] : [S.wdir];
}
const allCards = (ds = ["r", "p", "l", "s"]) => allWords().flatMap((w) => ds.map((d) => cardOf(w, d)));
const mistakes = () => (S.wmode === "shadow" ? [] : allCards(dirs()).filter((c) => store.isMistake(state, c.id, state.wcards)));
function pool() {
  if (reviewMode) return mistakes();
  let ws = levelWords();
  if (S.wtopic !== "all") ws = ws.filter((w) => w.topic === S.wtopic);
  if (S.wmode === "shadow") ws = ws.filter((w) => w.ex);
  return ws.flatMap((w) => dirs().map((d) => cardOf(w, d)));
}
export const wordsDue = () => store.dueCount(state.wcards, allCards().map((c) => c.id));

// ---------- controls ----------
function renderControls() {
  const counts = {};
  for (const w of levelWords()) counts[w.topic] = (counts[w.topic] || 0) + 1;
  const topicBtn = (k, label, n) =>
    `<button data-topic="${k}" class="${k === S.wtopic && !reviewMode ? "on" : ""}">${esc(label)} <small>${n}</small></button>`;
  $("wtopics").innerHTML = topicBtn("all", "All", levelWords().length) +
    Object.entries(TOPICS).filter(([k]) => counts[k]).map(([k, l]) => topicBtn(k, l, counts[k])).join("") +
    (counts.mine ? "" : topicBtn("mine", "Mine", 0));
  $("wlevel").innerHTML = ["all", ...WORD_LEVELS].map((l) => `<button data-level="${l}" class="${l === S.wlevel ? "on" : ""}">${l === "all" ? "All levels" : l}</button>`).join("");
  $("wmode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.mode === S.wmode));
  $("wdir").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.dir === S.wdir));
  $("wdir").hidden = S.wmode !== "choice";
  $("wreviewBtn").hidden = S.wmode === "shadow";
  $("wreviewCount").textContent = mistakes().length;
  $("wreviewBtn").classList.toggle("on", reviewMode);
}

// ---------- card ----------
function next() {
  const p = pool();
  if (!p.length) return emptyPool();
  stopShadow();
  current = S.wmode === "shadow" ? pickShadow(p) : store.pickNext(state, p, recent, state.wcards);
  recent.push(current.id);
  if (recent.length > 10) recent.shift();
  answered = false;
  renderCard();
  for (const id of ["wchoices", "wtypeForm", "wspeak", "wshadow", "wfeedback", "wnextBtn"]) $(id).hidden = true;
  if (current.dir === "x") return renderShadowCard();
  if (current.dir === "s") renderSpeak();
  else if (S.wmode === "type") renderType();
  else renderChoices();
  if (current.dir === "l") say(current.word.pt);
  $("wsessionInfo").textContent = session.n ? `${session.ok}/${session.n} this session` : `${p.length} cards`;
}
const pickShadow = (p) => {
  const fresh = p.filter((c) => !recent.includes(c.id));
  const from = fresh.length ? fresh : p;
  return from[Math.floor(Math.random() * from.length)];
};

function renderCard() {
  const { word, dir } = current;
  $("wcard").hidden = false;
  $("wtopicLabel").textContent = `${TOPICS[word.topic] || word.topic}${word.lvl ? " · " + word.lvl : ""}`;
  $("wdirLabel").textContent = DIR_LABEL[dir];
  const prompt = dir === "r" ? word.pt : dir === "l" ? "" : dir === "x" ? word.pt : word.en;
  $("wprompt").textContent = prompt;
  $("wprompt").lang = dir === "r" || dir === "x" ? "pt-PT" : "en";
  $("wprompt").hidden = dir === "l";
  $("wbigSay").hidden = dir !== "l";
  $("wsay").hidden = !(dir === "r" || dir === "x") || !speech.canSpeak();
  const hint = dir === "l" ? word.pt : dir === "r" ? word.ex : dir === "x" ? word.en : word.exEn;
  $("whintBtn").textContent = dir === "l" ? "Show text" : dir === "x" ? "Show meaning" : "Show example";
  $("whintBtn").hidden = !hint;
  $("whint").textContent = hint || "";
  $("whint").hidden = true;
  $("wbadge").hidden = word.src === "b";
  $("wbadge").textContent = word.src === "ai" ? "AI" : "mine";
}

function emptyPool() {
  if (reviewMode) {
    reviewMode = false;
    renderControls();
    $("wsessionInfo").textContent = "No mistakes left to review 🎉";
    return next();
  }
  current = null;
  stopShadow();
  for (const id of ["wcard", "wchoices", "wtypeForm", "wspeak", "wshadow", "wfeedback", "wnextBtn"]) $(id).hidden = true;
  $("wsessionInfo").textContent = S.wtopic === "mine" ? "No words of your own yet — add one below." : "No words here at this level.";
}

const answerOf = (c) => (c.dir === "r" || c.dir === "l" ? c.word.en : c.word.pt);

function renderChoices() {
  const box = $("wchoices");
  box.hidden = false;
  const field = current.dir === "p" ? "pt" : "en";
  const opts = shuffle([answerOf(current), ...wordDistractors(current.word, allWords(), field)]);
  box.className = "choices" + (opts.some((o) => o.length > 16) ? " long" : "");
  box.innerHTML = opts.map((o) => `<button lang="${field === "pt" ? "pt-PT" : "en"}" data-opt="${esc(o)}">${esc(o)}</button>`).join("");
}

function renderType() {
  $("wtypeForm").hidden = false;
  $("wtyped").value = "";
  $("wtyped").readOnly = false;
  $("wcheckBtn").hidden = false;
  setTimeout(() => $("wtyped").focus(), 50);
}

// ---------- speak mode ----------
function renderSpeak() {
  $("wspeak").hidden = false;
  $("wmic").hidden = !speech.canRecognize();
  $("wmic").disabled = false;
  $("wmic").textContent = "🎤 Tap and say it in Portuguese";
  $("wselfGrade").hidden = true;
  $("wrevealBtn").hidden = false;
  $("wdict").value = "";
  $("wheard").textContent = speech.canRecognize() ? "" : "Use the keyboard 🎤 above, or say it aloud and check the answer.";
}
/** Keyboard-dictation (or typed) attempt in Speak mode — graded like speech. */
function onDictate(e) {
  e.preventDefault();
  const heard = $("wdict").value.trim();
  if (!heard || answered) return;
  if (spokenMatches([heard], current.word.pt)) return finish("ok", "", "", heard);
  $("wheard").innerHTML = `Heard: “<span lang="pt-PT">${esc(heard)}</span>” — try again, or check the answer.`;
  $("wdict").select();
}
async function onMic() {
  const btn = $("wmic");
  btn.disabled = true;
  btn.textContent = "Listening…";
  $("wheard").textContent = "";
  try {
    const alts = await speech.recognize();
    if (spokenMatches(alts, current.word.pt)) return finish("ok", "", "", alts[0]);
    $("wheard").innerHTML = alts.length ? `Heard: “<span lang="pt-PT">${esc(alts[0])}</span>” — try again, or check the answer.` : "Didn't catch that — try again.";
  } catch (e) {
    $("wheard").textContent = "⚠️ " + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = "🎤 Try again";
  }
}
function onReveal() {
  $("wrevealBtn").hidden = true;
  $("wmic").hidden = true;
  $("wselfGrade").hidden = false;
  $("wheard").innerHTML = `<b lang="pt-PT" class="reveal">${esc(current.word.pt)}</b> — did you say it?`;
  say(current.word.pt);
}

// ---------- answer + feedback ----------
function finish(result, given, note, heard) {
  answered = true;
  store.recordWord(state, current, result);
  session.n++;
  if (result !== "wrong") session.ok++;
  $("wspeak").hidden = true;
  const fb = $("wfeedback");
  fb.className = "feedback " + (result === "ok" ? "ok" : result === "near" ? "near" : "bad");
  fb.innerHTML = feedbackHead(result, given, note, heard) + feedbackBody(current.word, result) + verbBox(current.word);
  fb.hidden = false;
  $("whint").hidden = true;
  $("wnextBtn").hidden = false;
  if (S.autoSpeak && (current.dir !== "s" || heard)) say(current.word.pt);
  renderControls();
  hooks.onAnswer();
  if (result === "ok" && S.wmode === "choice" && !verbOf(current.word)) setTimeout(() => answered && current && !$("wshadow").childElementCount && $("wnextBtn").click(), 1600);
}
function feedbackHead(result, given, note, heard) {
  const { word } = current;
  if (result === "ok") return `✓ Certo!${heard ? ` <span class="muted small">(heard “${esc(heard)}”)</span>` : ""}`;
  if (result === "near") return `≈ Almost: <b lang="pt-PT">${esc(word.pt)}</b>${note ? ` <span class="small">${esc(note)}</span>` : ""}`;
  return `✗ It's <b>${esc(answerOf(current))}</b>${given ? ` <span class="muted">(you: ${esc(given)})</span>` : ""}`;
}
function feedbackBody(word, result) {
  const sayBtn = (t) => (speech.canSpeak() ? ` <button class="link" data-say="${esc(t)}" aria-label="Listen">🔊</button>` : "");
  const pair = `<div class="pair"><b lang="pt-PT">${esc(word.pt)}</b> = ${esc(word.en)}${sayBtn(word.pt)}</div>`;
  const ex = word.ex
    ? `<div class="full" lang="pt-PT">${esc(word.ex)}${sayBtn(word.ex)}</div><div class="muted small">${esc(word.exEn)}</div>
       <button class="link shadow-open" data-shadow="1">🗣 Shadow this example</button>`
    : "";
  return (result === "ok" && current.dir !== "l" && current.dir !== "s" ? "" : pair) + ex;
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

// ---------- shadow ----------
function renderShadowCard() {
  const { word } = current;
  $("wshadow").hidden = false;
  renderShadow($("wshadow"), word.ex, word.exEn, voice());
  $("wnextBtn").hidden = false;
  $("wsessionInfo").textContent = "Shadowing — listen, repeat, compare";
  say(word.ex);
}
function openShadow() {
  const { word } = current;
  $("wshadow").hidden = false;
  renderShadow($("wshadow"), word.ex, word.exEn, voice());
  $("wshadow").scrollIntoView?.({ behavior: "smooth", block: "nearest" });
  say(word.ex);
}

// ---------- events ----------
function bindDrill() {
  $("wtopics").addEventListener("click", (e) => setFilter(e, "button[data-topic]", "wtopic", "topic"));
  $("wlevel").addEventListener("click", (e) => setFilter(e, "button[data-level]", "wlevel", "level"));
  $("wmode").addEventListener("click", (e) => setFilter(e, "button[data-mode]", "wmode", "mode"));
  $("wdir").addEventListener("click", (e) => setFilter(e, "button[data-dir]", "wdir", "dir"));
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
  $("wsay").addEventListener("click", () => say(current.dir === "x" ? current.word.ex : current.word.pt));
  $("wbigSay").addEventListener("click", () => say(current.word.pt));
  $("wbigSay").addEventListener("dblclick", () => say(current.word.pt, 0.6));
  $("wmic").addEventListener("click", onMic);
  $("wrevealBtn").addEventListener("click", onReveal);
  $("wdictForm").addEventListener("submit", onDictate);
  $("wselfGrade").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-self]");
    if (b && !answered) finish(b.dataset.self === "ok" ? "ok" : "wrong");
  });
  $("wfeedback").addEventListener("click", onFeedbackClick);
}
function onFeedbackClick(e) {
  const drill = e.target.closest("button[data-drill]");
  if (drill) return hooks.onDrillVerb(drill.dataset.drill);
  const sayB = e.target.closest("button[data-say]");
  if (sayB) return say(sayB.dataset.say);
  if (e.target.closest("button[data-shadow]")) openShadow();
}
function setFilter(e, sel, key, data) {
  const b = e.target.closest(sel);
  if (!b) return;
  S[key] = b.dataset[data];
  if (key !== "wdir" && key !== "wmode") reviewMode = false;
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
function addWords(list, src, topic = "mine", lvl = "") {
  const have = new Set(allWords().map((w) => w.pt.toLowerCase()));
  const fresh = [];
  for (const it of list) {
    const w = makeWord({ ...it, topic, lvl }, src);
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
  const lvl = $("wgenLevel").value;
  btn.disabled = true;
  status.textContent = "Asking Claude… (10–40 s)";
  try {
    const { generateWords } = await import("./claude.js");
    const items = await generateWords({
      apiKey: S.apiKey, model: S.model, topicName: TOPICS[topic], level: lvl, count: Number($("wgenCount").value), existing: allWords(),
    });
    const n = addWords(items, "ai", topic, lvl);
    status.textContent = `Added ${n} new ${lvl} words to “${TOPICS[topic]}” ✓`;
  } catch (e) {
    status.textContent = "⚠️ " + (e.message || e);
  } finally {
    btn.disabled = false;
    renderSettings();
  }
}

// ---------- voice settings ----------
function renderVoice() {
  const vs = speech.ptVoices();
  $("voice").innerHTML = vs.length
    ? vs.map((v) => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === S.voice ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")
    : `<option value="">Default</option>`;
  $("rate").value = String(S.rate);
  $("autoSpeak").checked = !!S.autoSpeak;
  $("voiceStatus").textContent = !speech.canSpeak()
    ? "⚠️ This browser can't speak."
    : speech.hasPortugalVoice()
      ? `Speech recognition: ${speech.canRecognize() ? "available ✓" : "not available here (Speak mode lets you check yourself)"}`
      : "⚠️ No Portugal voice found — on iPhone: Settings › Accessibility › Spoken Content › Voices › Portuguese › Portugal (download Joana or Catarina, Enhanced if offered), then reopen the app.";
}
function bindVoice() {
  $("voice").addEventListener("change", (e) => { S.voice = e.target.value; store.save(state); say("Olá! Vamos praticar português."); });
  $("rate").addEventListener("change", (e) => { S.rate = Number(e.target.value); store.save(state); say("O autocarro está atrasado outra vez."); });
  $("autoSpeak").addEventListener("change", (e) => { S.autoSpeak = e.target.checked; store.save(state); });
  $("voiceTest").addEventListener("click", () => say("Uma bica e um pastel de nata, se faz favor."));
  $("recTest").addEventListener("click", testRecognition);
}

/** Diagnostic: run one recognition and show every event, so a failure can be pinned down. */
async function testRecognition() {
  const log = $("recLog");
  const t0 = Date.now();
  const lines = [`supported: ${speech.canRecognize()} · home-screen app: ${speech.isStandalone()} · ${navigator.userAgent.match(/OS [\d_]+|Version\/[\d.]+/g)?.join(" ") || ""}`];
  const show = () => { log.hidden = false; log.textContent = lines.join("\n"); };
  const add = (name, detail = "") => { lines.push(`${((Date.now() - t0) / 1000).toFixed(1)}s  ${name}${detail ? "  " + detail : ""}`); show(); };
  $("recTest").disabled = true;
  add("listening… speak now");
  try {
    const alts = await speech.recognize({ onEvent: add });
    add(alts.length ? `✅ RESULT: ${alts.join(" | ")}` : "⚠️ finished without hearing any words");
  } catch (e) {
    add("❌ " + e.message);
  } finally {
    $("recTest").disabled = false;
  }
}

// ---------- settings + stats ----------
export function renderSettings() {
  $("wgenTopic").innerHTML = Object.entries(TOPICS).filter(([k]) => k !== "mine")
    .map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("");
  $("wgenLevel").innerHTML = WORD_LEVELS.map((l) => `<option ${l === (S.wlevel === "all" ? "B1" : S.wlevel) ? "selected" : ""}>${l}</option>`).join("");
  const mine = state.words.filter((w) => w.src === "me");
  $("wordCounts").textContent = `${WORDS.length} built-in · ${mine.length} yours · ${state.words.length - mine.length} AI`;
  $("myWords").innerHTML = state.words.length
    ? state.words.map((w) => `<li><span lang="pt-PT">${esc(w.pt)}</span> <span class="muted">= ${esc(w.en)}${w.src === "ai" ? ` · AI ${w.lvl || ""}` : ""}</span> <button class="link" data-del="${w.id}" aria-label="Delete">✕</button></li>`).join("")
    : `<li class="muted">None yet.</li>`;
  renderVoice();
  renderControls();
}

export function renderStats() {
  const seen = Object.keys(state.wcards).length;
  const known = Object.values(state.wcards).filter((c) => c.box >= 3).length;
  $("wtiles").innerHTML = tiles([[seen, "cards seen"], [known, "well known"], [allCards().filter((c) => store.isMistake(state, c.id, state.wcards)).length, "to review"]]);
  $("wtopicStats").innerHTML = Object.entries(TOPICS).filter(([k]) => state.wtopic[k])
    .map(([k, l]) => bar(l, state.wtopic[k])).join("") || `<p class="muted small">No word answers yet.</p>`;
}

/** Called when the Words tab is opened / left. */
export function show() {
  renderControls();
  if (!current) next();
}
export const hide = () => stopShadow();

export function init(appState, appHooks) {
  state = appState;
  S = state.settings;
  hooks = appHooks;
  bindDrill();
  bindAdd();
  bindVoice();
}
