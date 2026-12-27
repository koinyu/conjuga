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

/** Returns validated items ready for the drill. Throws Error with a user-readable message. */
export async function generate({ apiKey, model, tenses, count, existing }) {
  if (!apiKey) throw new Error("Add your API key first.");
  let Anthropic;
  try {
    ({ default: Anthropic } = await import(SDK_URL));
  } catch {
    throw new Error("Couldn't load the Anthropic SDK — are you online?");
  }
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  const avoid = existing.slice(-40).map((it) => it.s);
  const params = {
    model,
    max_tokens: 16000,
    output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
    messages: [{ role: "user", content: prompt(tenses, count, avoid) }],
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
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Couldn't read Claude's answer — try again.");
  }
  return validate(data.items || [], tenses, existing);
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
