// European Portuguese conjugation engine (AO90 spelling, EP forms: falámos, leem…)
// Persons: 0 eu · 1 tu · 2 ele/ela/você · 3 nós · 4 eles/elas/vocês

export const TENSES = {
  pres: { pt: "Presente", en: "Present", short: "Pres." },
  pps: { pt: "Pretérito perfeito", en: "Simple past (PPS)", short: "PPS" },
  imp: { pt: "Imperfeito", en: "Imperfect", short: "Imperf." },
  psubj: { pt: "Conjuntivo presente", en: "Present subjunctive", short: "Conj. pres." },
  isubj: { pt: "Conjuntivo imperfeito", en: "Imperfect subjunctive", short: "Conj. imperf." },
  fsubj: { pt: "Conjuntivo futuro", en: "Future subjunctive", short: "Conj. fut." },
};
export const TENSE_KEYS = Object.keys(TENSES);
export const PERSONS = ["eu", "tu", "ele/ela/você", "nós", "eles/elas/vocês"];

export const LEVELS = [
  { id: 1, name: "Presente", tenses: ["pres"] },
  { id: 2, name: "PPS", tenses: ["pps"] },
  { id: 3, name: "Imperfeito", tenses: ["imp"] },
  { id: 4, name: "Conjuntivo", tenses: ["psubj", "isubj", "fsubj"] },
];

// Verb data. Fields override the regular generator:
//  eu: present 1sg (stem changes / spelling), pres/pps/imp/psubj: full 5-form arrays,
//  fsubj: full override (rare), strong: true → irregular preterite (nós isubj gets é not ê).
export const VERBS = {
  // ---------- irregular ----------
  ser: { en: "to be", pres: ["sou", "és", "é", "somos", "são"], pps: ["fui", "foste", "foi", "fomos", "foram"], imp: ["era", "eras", "era", "éramos", "eram"], psubj: ["seja", "sejas", "seja", "sejamos", "sejam"] },
  estar: { en: "to be", pres: ["estou", "estás", "está", "estamos", "estão"], pps: ["estive", "estiveste", "esteve", "estivemos", "estiveram"], psubj: ["esteja", "estejas", "esteja", "estejamos", "estejam"], strong: true },
  ter: { en: "to have", pres: ["tenho", "tens", "tem", "temos", "têm"], pps: ["tive", "tiveste", "teve", "tivemos", "tiveram"], imp: ["tinha", "tinhas", "tinha", "tínhamos", "tinham"], strong: true },
  ir: { en: "to go", pres: ["vou", "vais", "vai", "vamos", "vão"], pps: ["fui", "foste", "foi", "fomos", "foram"], imp: ["ia", "ias", "ia", "íamos", "iam"], psubj: ["vá", "vás", "vá", "vamos", "vão"] },
  fazer: { en: "to do / make", pres: ["faço", "fazes", "faz", "fazemos", "fazem"], pps: ["fiz", "fizeste", "fez", "fizemos", "fizeram"], strong: true },
  dizer: { en: "to say", pres: ["digo", "dizes", "diz", "dizemos", "dizem"], pps: ["disse", "disseste", "disse", "dissemos", "disseram"], strong: true },
  poder: { en: "to be able to", pres: ["posso", "podes", "pode", "podemos", "podem"], pps: ["pude", "pudeste", "pôde", "pudemos", "puderam"], strong: true },
  querer: { en: "to want", pres: ["quero", "queres", "quer", "queremos", "querem"], pps: ["quis", "quiseste", "quis", "quisemos", "quiseram"], psubj: ["queira", "queiras", "queira", "queiramos", "queiram"], strong: true },
  saber: { en: "to know", pres: ["sei", "sabes", "sabe", "sabemos", "sabem"], pps: ["soube", "soubeste", "soube", "soubemos", "souberam"], psubj: ["saiba", "saibas", "saiba", "saibamos", "saibam"], strong: true },
  ver: { en: "to see", pres: ["vejo", "vês", "vê", "vemos", "veem"], pps: ["vi", "viste", "viu", "vimos", "viram"] },
  vir: { en: "to come", pres: ["venho", "vens", "vem", "vimos", "vêm"], pps: ["vim", "vieste", "veio", "viemos", "vieram"], imp: ["vinha", "vinhas", "vinha", "vínhamos", "vinham"], strong: true },
  dar: { en: "to give", pres: ["dou", "dás", "dá", "damos", "dão"], pps: ["dei", "deste", "deu", "demos", "deram"], psubj: ["dê", "dês", "dê", "demos", "deem"], strong: true },
  pôr: { en: "to put", pres: ["ponho", "pões", "põe", "pomos", "põem"], pps: ["pus", "puseste", "pôs", "pusemos", "puseram"], imp: ["punha", "punhas", "punha", "púnhamos", "punham"], psubj: ["ponha", "ponhas", "ponha", "ponhamos", "ponham"], strong: true },
  trazer: { en: "to bring", pres: ["trago", "trazes", "traz", "trazemos", "trazem"], pps: ["trouxe", "trouxeste", "trouxe", "trouxemos", "trouxeram"], strong: true },
  sair: { en: "to go out / leave", pres: ["saio", "sais", "sai", "saímos", "saem"], pps: ["saí", "saíste", "saiu", "saímos", "saíram"], imp: ["saía", "saías", "saía", "saíamos", "saíam"], fsubj: ["sair", "saíres", "sair", "sairmos", "saírem"] },
  ler: { en: "to read", pres: ["leio", "lês", "lê", "lemos", "leem"] },
  // ---------- stem / spelling changes ----------
  ouvir: { en: "to hear", eu: "ouço" },
  pedir: { en: "to ask for", eu: "peço" },
  perder: { en: "to lose / miss", eu: "perco" },
  dormir: { en: "to sleep", eu: "durmo" },
  sentir: { en: "to feel", eu: "sinto" },
  preferir: { en: "to prefer", eu: "prefiro" },
  vestir: { en: "to put on / wear", eu: "visto" },
  seguir: { en: "to follow", eu: "sigo" },
  servir: { en: "to serve", eu: "sirvo" },
  repetir: { en: "to repeat", eu: "repito" },
  conhecer: { en: "to know (people/places)" },
  esquecer: { en: "to forget" },
  oferecer: { en: "to offer" },
  parecer: { en: "to seem" },
  acontecer: { en: "to happen" },
  proteger: { en: "to protect" },
  ficar: { en: "to stay / be" },
  chegar: { en: "to arrive" },
  começar: { en: "to start" },
  pagar: { en: "to pay" },
  tocar: { en: "to play (instrument) / touch" },
  jogar: { en: "to play (game)" },
  explicar: { en: "to explain" },
  almoçar: { en: "to have lunch" },
  procurar: { en: "to look for" },
  ligar: { en: "to call / switch on" },
  // ---------- regular ----------
  falar: { en: "to speak" }, morar: { en: "to live (reside)" }, trabalhar: { en: "to work" },
  estudar: { en: "to study" }, gostar: { en: "to like" }, comprar: { en: "to buy" },
  tomar: { en: "to take / have (drink)" }, levar: { en: "to take / carry" }, andar: { en: "to walk / ride" },
  nadar: { en: "to swim" }, cozinhar: { en: "to cook" }, jantar: { en: "to have dinner" },
  lavar: { en: "to wash" }, chamar: { en: "to call" }, ajudar: { en: "to help" },
  esperar: { en: "to wait / hope" }, visitar: { en: "to visit" }, viajar: { en: "to travel" },
  passear: { en: "to stroll", pres: ["passeio", "passeias", "passeia", "passeamos", "passeiam"], psubj: ["passeie", "passeies", "passeie", "passeemos", "passeiem"] },
  acabar: { en: "to finish" }, deixar: { en: "to leave / let" }, entrar: { en: "to enter" },
  encontrar: { en: "to find / meet" }, mudar: { en: "to change / move" }, ouvir_: null,
  precisar: { en: "to need" }, usar: { en: "to use" }, voltar: { en: "to return" },
  cantar: { en: "to sing" }, dançar: { en: "to dance" }, arrumar: { en: "to tidy" },
  limpar: { en: "to clean" }, apanhar: { en: "to catch (bus/train)" }, alugar: { en: "to rent" },
  fechar: { en: "to close" }, mandar: { en: "to send" }, pensar: { en: "to think" },
  acordar: { en: "to wake up" }, deitar: { en: "to lay down" }, levantar: { en: "to lift / get up" },
  comer: { en: "to eat" }, beber: { en: "to drink" }, escrever: { en: "to write" },
  aprender: { en: "to learn" }, vender: { en: "to sell" }, viver: { en: "to live" },
  correr: { en: "to run" }, receber: { en: "to receive" }, compreender: { en: "to understand" },
  responder: { en: "to answer" }, chover: { en: "to rain" }, conseguir: { en: "to manage to", eu: "consigo" },
  abrir: { en: "to open" }, partir: { en: "to leave / break" }, decidir: { en: "to decide" },
  assistir: { en: "to watch (attend)" }, desistir: { en: "to give up" }, discutir: { en: "to argue / discuss" },
  dividir: { en: "to share / split" }, permitir: { en: "to allow" }, insistir: { en: "to insist" },
  existir: { en: "to exist" }, resolver: { en: "to solve" }, mexer: { en: "to stir / touch" },
};
delete VERBS.ouvir_;

const AR = {
  pres: ["o", "as", "a", "amos", "am"], pps: ["ei", "aste", "ou", "ámos", "aram"],
  imp: ["ava", "avas", "ava", "ávamos", "avam"], subj: ["e", "es", "e", "emos", "em"],
};
const ER = {
  pres: ["o", "es", "e", "emos", "em"], pps: ["i", "este", "eu", "emos", "eram"],
  imp: ["ia", "ias", "ia", "íamos", "iam"], subj: ["a", "as", "a", "amos", "am"],
};
const IR = {
  pres: ["o", "es", "e", "imos", "em"], pps: ["i", "iste", "iu", "imos", "iram"],
  imp: ["ia", "ias", "ia", "íamos", "iam"], subj: ["a", "as", "a", "amos", "am"],
};

/** -car → qu, -gar → gu, -çar → c before e (spelling) */
function arSoftStem(stem) {
  if (stem.endsWith("c")) return stem.slice(0, -1) + "qu";
  if (stem.endsWith("g")) return stem.slice(0, -1) + "gu";
  if (stem.endsWith("ç")) return stem.slice(0, -1) + "c";
  return stem;
}
/** -cer → ç, -ger/-gir → j before o/a (spelling) */
function erHardStem(stem) {
  if (stem.endsWith("c")) return stem.slice(0, -1) + "ç";
  if (stem.endsWith("g")) return stem.slice(0, -1) + "j";
  return stem;
}
const ACCENT = { a: "á", e: "ê", i: "í", o: "ô" };
const STRONG_ACCENT = { a: "á", e: "é", i: "í", o: "ô" };

function regularForms(inf, v) {
  const ending = inf.slice(-2);
  const stem = inf.slice(0, -2);
  const E = ending === "ar" ? AR : ending === "er" ? ER : IR;
  const pres = E.pres.map((e) => stem + e);
  if (ending !== "ar") pres[0] = erHardStem(stem) + "o";
  if (v.eu) pres[0] = v.eu;
  const pps = E.pps.map((e) => stem + e);
  if (ending === "ar") pps[0] = arSoftStem(stem) + "ei";
  const imp = E.imp.map((e) => stem + e);
  return { pres, pps, imp, ending, stem };
}

function subjFromEu(eu, ending) {
  const s = eu.slice(0, -1);
  if (ending === "ar") return AR.subj.map((e) => arSoftStem(s) + e);
  return ER.subj.map((e) => s + e);
}

function fromPreterite(pps3pl, strong) {
  const stem = pps3pl.slice(0, -3); // fizeram → fize
  const last = stem.slice(-1);
  const map = strong ? STRONG_ACCENT : ACCENT;
  const nosStem = map[last] ? stem.slice(0, -1) + map[last] : stem;
  return {
    isubj: [stem + "sse", stem + "sses", stem + "sse", nosStem + "ssemos", stem + "ssem"],
    fsubj: [stem + "r", stem + "res", stem + "r", stem + "rmos", stem + "rem"],
  };
}

const cache = new Map();
/** Full table { pres:[5], pps:[5], imp:[5], psubj:[5], isubj:[5], fsubj:[5] } */
export function conjugate(inf) {
  if (cache.has(inf)) return cache.get(inf);
  const v = VERBS[inf];
  if (!v) throw new Error("Unknown verb: " + inf);
  const ending = inf === "pôr" ? "er" : inf.slice(-2);
  const reg = inf === "pôr" ? {} : regularForms(inf, v);
  const pres = v.pres || reg.pres;
  const pps = v.pps || reg.pps;
  const imp = v.imp || reg.imp;
  const psubj = v.psubj || subjFromEu(pres[0], ending);
  const derived = fromPreterite(pps[4], !!v.strong);
  const t = { pres, pps, imp, psubj, isubj: derived.isubj, fsubj: v.fsubj || derived.fsubj };
  cache.set(inf, t);
  return t;
}

export function answerFor(item) {
  return conjugate(item.v)[item.t][item.p];
}

/** 3 wrong options: same person other tenses first (the real confusions), then other persons. */
export function distractors(item, rnd = Math.random) {
  const table = conjugate(item.v);
  const answer = table[item.t][item.p];
  const pool = new Set();
  const sameTense = table[item.t].filter((f) => f !== answer);
  const otherTenses = TENSE_KEYS.filter((k) => k !== item.t).map((k) => table[k][item.p]);
  shuffle(otherTenses, rnd).forEach((f) => f !== answer && pool.size < 2 && pool.add(f));
  shuffle(sameTense, rnd).forEach((f) => pool.size < 3 && pool.add(f));
  shuffle(otherTenses, rnd).forEach((f) => f !== answer && pool.size < 3 && pool.add(f));
  return [...pool];
}

export function shuffle(a, rnd = Math.random) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function stripAccents(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** "ok" | "near" (only accents/case differ) | "wrong" */
export function grade(typed, answer) {
  const a = typed.trim().toLowerCase().replace(/\s+/g, " ");
  if (a === answer) return "ok";
  if (stripAccents(a) === stripAccents(answer)) return "near";
  return "wrong";
}
