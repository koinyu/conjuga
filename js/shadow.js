// Shadowing panel: hear the example (normal / slow / loop), record yourself, compare,
// and optionally let speech recognition show which words came through.
import { speak, stopSpeaking, canRecord, canRecognize, startRecording, recognize } from "./speech.js";
import { shadowDiff } from "./words.js";
import { esc } from "./ui.js";

let active = null; // { recording, url, looping } for the panel on screen

/** Render a shadowing panel into `box` for one Portuguese sentence. voice = { voiceURI, rate } */
export function renderShadow(box, text, en, voice) {
  stopAll();
  active = { recording: null, url: "", looping: false };
  box.innerHTML = `<div class="shadow">
    <p class="shadow-text" lang="pt-PT">${esc(text)}</p>
    ${en ? `<p class="muted small">${esc(en)}</p>` : ""}
    <div class="shadow-btns">
      <button type="button" data-sh="play">▶︎ Listen</button>
      <button type="button" data-sh="slow">🐢 Slow</button>
      <button type="button" data-sh="loop">🔁 Loop</button>
      ${canRecord() ? `<button type="button" data-sh="rec">🎙 Record me</button><button type="button" data-sh="mine" disabled>▶︎ Me</button>` : ""}
      ${canRecognize() ? `<button type="button" data-sh="check">🎤 Check</button>` : ""}
    </div>
    <form class="dictform" data-shdict autocomplete="off">
      <input lang="pt-PT" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="…or dictate with the keyboard 🎤">
      <button type="submit" class="chip">Check</button>
    </form>
    <p class="small shadow-out" aria-live="polite">${canRecord() || canRecognize() ? "Listen, then say it along with the voice — or right after it." : "Listen and repeat aloud (recording isn't supported in this browser)."}</p>
  </div>`;
  box.onsubmit = (e) => {
    e.preventDefault();
    const heard = box.querySelector("[data-shdict] input").value.trim();
    if (heard) showDiff(box.querySelector(".shadow-out"), text, [heard]);
  };
  box.onclick = (e) => {
    const b = e.target.closest("button[data-sh]");
    if (b) handle(b.dataset.sh, b, box, text, voice);
  };
}

function handle(action, btn, box, text, voice) {
  const out = box.querySelector(".shadow-out");
  if (action === "play") return say(text, voice.rate, voice);
  if (action === "slow") return say(text, Math.min(voice.rate, 0.9) * 0.7, voice);
  if (action === "loop") return toggleLoop(btn, text, voice);
  if (action === "rec") return toggleRecord(btn, box, out);
  if (action === "mine" && active.url) return new Audio(active.url).play().catch(() => {});
  if (action === "check") return check(btn, out, text);
}

function say(text, rate, voice) {
  stopLoop();
  return speak(text, { voiceURI: voice.voiceURI, rate });
}

async function toggleLoop(btn, text, voice) {
  if (active.looping) return stopLoop();
  const me = active;
  me.looping = true;
  btn.classList.add("on");
  while (me.looping && active === me) {
    await speak(text, { voiceURI: voice.voiceURI, rate: voice.rate });
    await new Promise((r) => setTimeout(r, 1500 + text.length * 45)); // a gap to repeat in
  }
  btn.classList.remove("on");
}
function stopLoop() {
  if (active?.looping) {
    active.looping = false;
    stopSpeaking();
  }
}

async function toggleRecord(btn, box, out) {
  if (active.recording) {
    const url = await active.recording.stop();
    active.recording = null;
    active.url = url;
    btn.textContent = "🎙 Record again";
    btn.classList.remove("rec");
    box.querySelector('[data-sh="mine"]').disabled = false;
    out.textContent = "Now compare: ▶︎ Listen, then ▶︎ Me.";
    return;
  }
  stopLoop();
  try {
    active.recording = await startRecording();
    btn.textContent = "■ Stop";
    btn.classList.add("rec");
    out.textContent = "Recording… say the sentence, then tap Stop.";
  } catch (e) {
    out.textContent = "⚠️ " + e.message;
  }
}

async function check(btn, out, text) {
  stopLoop();
  btn.disabled = true;
  out.textContent = "Listening… say the whole sentence.";
  try {
    const alts = await recognize({ timeoutMs: 12000 });
    if (!alts.length) {
      out.textContent = "Didn't catch that — try again.";
      return;
    }
    showDiff(out, text, alts);
  } catch (e) {
    out.textContent = "⚠️ " + e.message;
  } finally {
    btn.disabled = false;
  }
}

function showDiff(out, text, alts) {
  const best = alts.map((a) => ({ a, ...shadowDiff(text, a) })).sort((x, y) => y.score - x.score)[0];
  const marked = best.marks.map((m) => `<span class="${m.hit ? "hit" : "miss"}">${esc(m.w)}</span>`).join(" ");
  out.innerHTML = `<b>${best.score}%</b> ${best.score >= 90 ? "— excelente! 🎉" : best.score >= 70 ? "— quase!" : ""}<br><span lang="pt-PT">${marked}</span><br><span class="muted">Heard: “${esc(best.a)}”</span>`;
}

/** Stop audio/recording when the panel goes away. */
export function stopAll() {
  stopLoop();
  stopSpeaking();
  if (active?.recording) active.recording.stop().catch?.(() => {});
  active = null;
}
