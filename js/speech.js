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
const REC_ERRORS = {
  "not-allowed": "Microphone or speech recognition not allowed — check Settings › Safari (or the app) › Microphone, and that Siri & Dictation is on.",
  "service-not-allowed": "Speech recognition isn't available here — turn on Siri & Dictation in iPhone Settings.",
  "no-speech": "Didn't hear anything — try again a bit louder.",
  "audio-capture": "No microphone found.",
  network: "Speech recognition needs a connection.",
};

/** Listen once in European Portuguese. Resolves to an array of transcripts (best first). */
export function recognize({ timeoutMs = 8000 } = {}) {
  if (!Recognition) return Promise.reject(new Error("Speech recognition isn't supported in this browser."));
  return new Promise((resolve, reject) => {
    const r = new Recognition();
    r.lang = "pt-PT";
    r.interimResults = false;
    r.maxAlternatives = 5;
    r.continuous = false;
    let done = false;
    const finish = (fn, v) => { if (!done) { done = true; clearTimeout(t); fn(v); } };
    const t = setTimeout(() => { r.stop(); }, timeoutMs);
    r.onresult = (e) => finish(resolve, [...e.results[0]].map((a) => a.transcript));
    r.onerror = (e) => finish(reject, new Error(REC_ERRORS[e.error] || `Speech recognition error: ${e.error}`));
    r.onend = () => finish(resolve, []);
    r.start();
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
