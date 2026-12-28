// Speech: text-to-speech (Portugal voice), speech recognition, and voice recording for shadowing.
// Everything degrades gracefully: each feature reports whether it is available.

const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
const Recognition = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : undefined;

export const canSpeak = () => !!synth;
export const canRecognize = () => !!Recognition;
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined");

// ---------- voices ----------
let voices = [];
function loadVoices() {
  voices = synth ? synth.getVoices().filter((v) => /^pt/i.test(v.lang)) : [];
}
if (synth) {
  loadVoices();
  synth.addEventListener?.("voiceschanged", loadVoices);
}
const isPT = (v) => /pt[-_]PT/i.test(v.lang);
/** Portuguese voices, Portugal first, then higher-quality ones. */
export function ptVoices() {
  if (!voices.length) loadVoices();
  const q = (v) => (isPT(v) ? 0 : 2) + (/enhanced|premium|neural/i.test(v.name) ? 0 : 1);
  return [...voices].sort((a, b) => q(a) - q(b));
}
export const hasPortugalVoice = () => ptVoices().some(isPT);

/** Speak Portuguese text. opts: { voiceURI, rate }. Resolves when finished (or immediately if unsupported). */
export function speak(text, { voiceURI = "", rate = 0.9 } = {}) {
  if (!synth || !text) return Promise.resolve();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const all = ptVoices();
  const v = all.find((x) => x.voiceURI === voiceURI) || all[0];
  if (v) u.voice = v;
  u.lang = v ? v.lang : "pt-PT";
  u.rate = rate;
  return new Promise((resolve) => {
    u.onend = u.onerror = () => resolve();
    synth.speak(u);
  });
}
export const stopSpeaking = () => synth?.cancel();

// ---------- recognition ----------
/** iOS home-screen apps run "standalone"; Apple has often blocked speech recognition there. */
export const isStandalone = () =>
  !!(navigator.standalone || (typeof matchMedia !== "undefined" && matchMedia("(display-mode: standalone)").matches));

function errorText(code) {
  const where = isStandalone() ? " iPhone may block this in home-screen apps — open the site in Safari, or use keyboard dictation." : "";
  const msgs = {
    "not-allowed": "Microphone / speech recognition not allowed. Check iPhone Settings › Safari › Microphone (Allow), and Settings › Siri › Siri & Dictation is on." + where,
    "service-not-allowed": "Speech recognition is blocked here. Turn on Siri & Dictation in iPhone Settings." + where,
    "no-speech": "Didn't hear anything — tap, wait a moment, then speak.",
    "audio-capture": "No microphone available (is another app using it?).",
    network: "Speech recognition needs an internet connection.",
    "language-not-supported": "Portuguese (Portugal) recognition isn't available — add Portuguese (Portugal) under Settings › General › Keyboard › Dictation Languages.",
    aborted: "Listening was interrupted — try again.",
  };
  return msgs[code] || `Speech recognition error “${code}”.` + where;
}

/**
 * Listen once in European Portuguese. Resolves to transcripts (best first), [] if nothing was heard.
 * iOS often only delivers interim results, so the latest interim text counts when no final one arrives.
 * onEvent(name, detail) receives a log of what happened (for the diagnostic test).
 */
export function recognize({ timeoutMs = 8000, onEvent = () => {} } = {}) {
  if (!Recognition) return Promise.reject(new Error("Speech recognition isn't supported in this browser — use keyboard dictation."));
  return new Promise((resolve, reject) => {
    const r = new Recognition();
    r.lang = "pt-PT";
    r.interimResults = true;
    r.maxAlternatives = 3;
    r.continuous = false;
    let done = false;
    let interim = [];
    const timers = [];
    const finish = (fn, v) => { if (!done) { done = true; timers.forEach(clearTimeout); try { r.abort(); } catch { /* already stopped */ } fn(v); } };
    for (const ev of ["start", "audiostart", "soundstart", "speechstart", "speechend", "audioend", "nomatch"]) r.addEventListener?.(ev, () => onEvent(ev));
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      const alts = [...res].map((a) => a.transcript.trim()).filter(Boolean);
      onEvent(res.isFinal ? "final" : "interim", alts[0] || "");
      if (res.isFinal && alts.length) finish(resolve, alts);
      else if (alts.length) interim = alts;
    };
    r.onerror = (e) => {
      onEvent("error", e.error);
      if (e.error === "no-speech" || (e.error === "aborted" && interim.length)) return finish(resolve, interim);
      finish(reject, new Error(errorText(e.error)));
    };
    r.onend = () => { onEvent("end"); finish(resolve, interim); };
    timers.push(setTimeout(() => { onEvent("timeout → stop"); try { r.stop(); } catch { /* ignore */ } }, timeoutMs));
    timers.push(setTimeout(() => finish(resolve, interim), timeoutMs + 2500)); // some iOS versions never fire "end"
    try {
      r.start();
    } catch (err) {
      finish(reject, new Error("Couldn't start speech recognition: " + (err.message || err)));
    }
  });
}

// ---------- recording (shadowing) ----------
/** Start recording the mic. Returns { stop(): Promise<string objectURL> }. */
export async function startRecording() {
  if (!canRecord()) throw new Error("Recording isn't supported in this browser.");
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    throw new Error("Microphone not allowed — check your browser's microphone permission.");
  }
  const rec = new MediaRecorder(stream);
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();
  return {
    stop: () => new Promise((resolve) => {
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/mp4" })));
      };
      rec.stop();
    }),
  };
}
