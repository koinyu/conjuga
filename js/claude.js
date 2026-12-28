// "Generate more" — asks Claude for new sentences. Claude only writes the sentence;
// the correct form is still computed by verbs.js, so a model slip can't teach a wrong answer.
import { VERBS, TENSES, PERSONS, conjugate } from "./verbs.js";
import { hash } from "./sentences.js";

const SDK_URL = "https://esm.sh/@anthropic-ai/sdk";

const SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          verb: { type: "string", enum: Object.keys(VERBS) },
          tense: { type: "string" },
          person: { type: "integer" },
          sentence: { type: "string" },
          english: { type: "string" },
        },
        required: ["verb", "tense", "person", "sentence", "english"],
        additionalProperties: false,
      },
    },
  },
  required: ["items"],
  additionalProperties: false,
};

function prompt(tenses, count, avoid) {
  const tenseList = tenses.map((t) => `- "${t}" = ${TENSES[t].pt} (${TENSES[t].en})`).join("\n");
  return `Write ${count} short drill sentences in EUROPEAN Portuguese (Portugal, AO90 spelling) for a learner at A2–B1 level who lives in Lisbon.

Each sentence has exactly one blank written as ___ where ONE conjugated verb goes. Do NOT write the verb form anywhere in the sentence.
Use these tenses (spread evenly):
${tenseList}

Persons (field "person"): 0 = eu, 1 = tu, 2 = ele/ela/você/a gente/a 3rd-person noun, 3 = nós, 4 = eles/elas/vocês/plural noun.
Spread persons evenly; use "tu" (not "você") for informal address.

Rules:
- Use only these verbs (infinitive in "verb"): ${Object.keys(VERBS).join(", ")}.
- The context must make the tense unambiguous: time markers (ontem, quando era criança, todos os dias…) for indicative tenses; clear triggers for the subjunctive (espero que, é importante que, talvez, embora — presente; se + conditional/imperfeito, queria que, como se — imperfeito; quando, se, assim que + future meaning — futuro).
- The grammatical subject of the blank must match "person". Mention the subject or make it obvious.
- Natural, everyday Portugal vocabulary (pequeno-almoço, autocarro, comboio, telemóvel, casa de banho…), 5–14 words, no Brazilianisms (no gerund progressive: use "estar a + infinitive").
- Never put a clitic pronoun right after the blank with a hyphen (avoid "___-me").
- "english": a natural English translation of the complete sentence.
- Vary topics: home, food, travel, work, surfing, weather, family, a dog, shopping, health, culture.
${avoid.length ? `- Do not repeat these existing sentences:\n${avoid.map((s) => "  " + s).join("\n")}` : ""}`;
}

/** One structured-output call. Returns the parsed JSON object. Throws Error with a user-readable message. */
async function ask({ apiKey, model, schema, content }) {
  if (!apiKey) throw new Error("Add your API key first (Settings).");
  let Anthropic;
  try {
    ({ default: Anthropic } = await import(SDK_URL));
  } catch {
    throw new Error("Couldn't load the Anthropic SDK — are you online?");
  }
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  const params = {
    model,
    max_tokens: 16000,
    output_config: { effort: "low", format: { type: "json_schema", schema } },
    messages: [{ role: "user", content }],
  };
  let res;
  try {
    // Opus: let the server retry on another model if a safety filter misfires.
    res = model.startsWith("claude-haiku")
      ? await client.messages.create(params)
      : await client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new Error("The API key was rejected.");
    if (e instanceof Anthropic.RateLimitError) throw new Error("Rate limited — try again in a minute.");
    if (e instanceof Anthropic.APIConnectionError) throw new Error("Network error — are you online?");
    if (e instanceof Anthropic.APIError) throw new Error(`API error ${e.status ?? ""}: ${e.message}`);
    throw e;
  }
  if (res.stop_reason === "refusal") throw new Error("Claude declined this request — try again.");
  if (res.stop_reason === "schema_enforcement_failed") throw new Error("Claude's answer didn't match the format — try again.");
  if (res.stop_reason === "max_tokens") throw new Error("Answer was cut off — try a smaller number.");
  const text = res.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Couldn't read Claude's answer — try again.");
  }
}

/** Returns validated sentence items ready for the drill. */
export async function generate({ apiKey, model, tenses, count, existing }) {
  const avoid = existing.slice(-40).map((it) => it.s);
  const data = await ask({ apiKey, model, schema: SCHEMA, content: prompt(tenses, count, avoid) });
  return validate(data.items || [], tenses, existing);
}

// ---------- vocabulary ----------
const WORD_SCHEMA = {
  type: "object",
  properties: {
    words: {
      type: "array",
      items: {
        type: "object",
        properties: {
          portuguese: { type: "string" },
          english: { type: "string" },
          example: { type: "string" },
          exampleEnglish: { type: "string" },
        },
        required: ["portuguese", "english", "example", "exampleEnglish"],
        additionalProperties: false,
      },
    },
  },
  required: ["words"],
  additionalProperties: false,
};

function wordPrompt(topicName, level, count, known) {
  return `List ${count} useful vocabulary items in EUROPEAN Portuguese (Portugal, AO90 spelling) on the topic "${topicName}", at CEFR level ${level} (choose words a ${level} learner should learn now — not easier, not much harder), for a learner who lives in Lisbon and surfs.

Rules:
- "portuguese": nouns WITH the definite article (o/a/os/as) so the gender is clear, e.g. "o autocarro", "a chávena". Adjectives in the masculine singular. Verbs in the infinitive. Short fixed expressions are fine.
- Use Portugal usage, never Brazilian (comboio not trem, telemóvel not celular, pequeno-almoço not café da manhã, casa de banho not banheiro).
- "english": a short, precise translation (add a second sense after ";" only if common).
- "example": one natural everyday Portugal sentence (5–12 words) using the item. "exampleEnglish": its translation.
- Prefer genuinely useful, frequent words; mix nouns, verbs, adjectives and expressions.
- Do NOT include any of these (already known):
${known.join(", ")}`;
}

/** Returns validated word items for one topic. */
export async function generateWords({ apiKey, model, topicName, level = "B1", count, existing }) {
  const known = existing.map((w) => w.pt).slice(-300);
  const data = await ask({ apiKey, model, schema: WORD_SCHEMA, content: wordPrompt(topicName, level, count, known) });
  const seen = new Set(existing.map((w) => w.pt.toLowerCase()));
  const out = [];
  for (const r of data.words || []) {
    const pt = (r.portuguese || "").trim();
    const en = (r.english || "").trim();
    if (!pt || !en || pt.length > 60 || pt.includes("|") || seen.has(pt.toLowerCase())) continue;
    seen.add(pt.toLowerCase());
    out.push({ pt, en, ex: (r.example || "").trim(), exEn: (r.exampleEnglish || "").trim() });
  }
  return out;
}

function validate(items, tenses, existing) {
  const seen = new Set(existing.map((it) => it.s));
  const out = [];
  for (const r of items) {
    const it = { t: r.tense, p: r.person, v: r.verb, s: (r.sentence || "").trim(), en: (r.english || "").trim(), ai: true };
    if (!VERBS[it.v] || !tenses.includes(it.t) || !(it.p >= 0 && it.p < PERSONS.length)) continue;
    if (it.s.split("___").length !== 2 || seen.has(it.s)) continue;
    const answer = conjugate(it.v)[it.t][it.p];
    if (it.s.toLowerCase().includes(" " + answer + " ")) continue; // leaked the answer
    it.id = "a" + hash(`${it.t}|${it.p}|${it.v}|${it.s}`);
    seen.add(it.s);
    out.push(it);
  }
  return out;
}
