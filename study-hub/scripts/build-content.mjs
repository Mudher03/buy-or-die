// Builds src/data/content.json from ../EXAM_CONTENT.md (the only source of facts).
// Fails if any definition part in terms.mjs is not word for word in the source.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TERMS, EP_META } from "./terms.mjs";
import { buildFR } from "../src/lib/rubric.js";
import { MCQ, FR, TEST_FR, TEST_META, SORT_SETS, RISK_CUSTOMERS, ORDER_SETS, TACTICS, TACTIC_WHY, MAPS, GEN_PERSONAS, DUELS, CAMPAIGN } from "./bank.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "../../EXAM_CONTENT.md");
const OUT = path.resolve(here, "../src/data/content.json");
const raw = fs.readFileSync(SRC, "utf8");

const norm = (s) => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\*+/g, "").replace(/^\s*(?:[-•]|\d+\.)\s+/gm, " ").replace(/\|/g, " ").replace(/\s+/g, " ").toLowerCase().trim();
const SRCN = norm(raw);
const SRCL = raw.split("\n").map((l) => norm(l)).join(" ¶ "); // keeps line breaks, so list items are not glued together

// ── 1. verify every definition part word for word
const bad = [];
for (const t of TERMS) {
  for (const part of t.d) if (!SRCN.includes(norm(part))) bad.push(`${t.id}: "${part}"`);
  for (const k of ["ex", "exFull", "raise", "atStake", "sensitive", "purchases", "fixText", "modelDef", "products", "def2"]) if (t[k]) for (const seg of t[k].split(/;\s*/)) if (!SRCN.includes(norm(seg).replace(/\.$/, ""))) bad.push(`${t.id}.${k}: "${seg}"`);
}
if (bad.length) { console.error("NOT WORD FOR WORD IN EXAM_CONTENT.md:\n" + bad.join("\n")); process.exit(1); }

// ── 2. terms
const join = (parts) => parts.reduce((a, p, i) => { if (!a) return p; if (/^[,.;:)]/.test(p)) return a + p; const adj = /[.?!:]$/.test(a) || SRCL.includes(norm(parts[i - 1] + " " + p)); return a + (adj ? " " : "; ") + p; }, "");
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const GEN_LABELS = ["Context", "Behavior", "Consumption"];
const terms = TERMS.map((t) => {
  const labels = t.labels || (t.group === "gens" ? GEN_LABELS : null);
  let def = "";
  if (labels) def = t.d.map((p, i) => `${labels[i]}: ${p.replace(/^fears /, "")}`).join(" · ");
  else if (t.quote) def = `“${t.d[0]}”`;
  else def = cap(join(t.d));
  return { ...t, labels, def, short: t.short || t.name, long: t.long || t.name, aka: t.aka || [] };
});
const byId = Object.fromEntries(terms.map((t) => [t.id, t]));
const nameKey = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const byName = {};
for (const t of terms) for (const n of [t.name, t.short, ...t.aka]) byName[nameKey(n)] ??= t.id;

// ── 3. parse episodes: trap lines, quiz MCQs, homework prompt
const epBlocks = raw.split(/^## EPISODE /m).slice(1).map((b) => b.split(/^## /m)[0]);
const mcq = [];
const episodes = EP_META.map((m) => {
  const block = epBlocks[m.ep - 1] || "";
  const trap = (block.match(/\*\*Trap:\*\*\s*(.+)/) || [])[1]?.replace(/\*/g, "") || null;
  const hw = (block.match(/Open-ended:\s*"(.+?)"\s*$/m) || [])[1] || null;
  const quiz = block.split(/\*\*Quiz\*\*/)[1] || "";
  const re = /- MCQ: "(.+?)"\s*\n((?:\s+- .+\n?)+)/g;
  let mm, i = 0;
  while ((mm = re.exec(quiz))) {
    const opts = mm[2].trim().split("\n").map((l) => l.replace(/^\s*-\s*/, "").trim());
    const answer = opts.find((o) => /\(correct\)/.test(o)).replace(/\*\*/g, "").replace(/\s*\(correct\)/, "").trim();
    const options = opts.map((o) => o.replace(/\*\*/g, "").replace(/\s*\(correct\)/, "").trim());
    const tid = byName[nameKey(answer)] || byName[nameKey(answer.replace(/ risk$| pricing$/i, ""))] || byName[nameKey(answer.split(" / ")[0])] || (TERMS.find((x) => x.ep === m.ep && (x.d || []).join(" ").toLowerCase().includes(answer.toLowerCase())) || {}).id || null;
    if (!tid) throw new Error(`source quiz: no term for "${answer}" (EP${m.ep})`);
    const t = tid && byId[tid];
    mcq.push({ id: `s${m.ep}-${++i}`, ep: m.ep, diff: 1, src: "source", term: tid, prompt: mm[1].replace(/'/g, "’").replace(/’(.+?)’/g, "“$1”"), options, answer, why: t && t.def ? `${t.name}: ${t.def}` : `${answer}.` });
  }
  return { ...m, trap, homework: hw };
});

// ── 4. auto definition MCQs (difficulty 1)
const mask = (def, t) => { let s = def; for (const n of [t.name, t.short].sort((a, b) => b.length - a.length)) s = s.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?", "ig"), "_____"); return s; };
// Wrong options come from the closest concepts first: same group, then a sibling group, then the same episode.
const CLUSTERS = [["econ", "systems"], ["laws1", "laws"], ["nudgecore", "nudges"], ["gens", "gennames"], ["neuro3", "tools5"], ["segcore", "segbases", "motives"], ["percore", "stages"], ["memory", "memflow", "forget"], ["poscore", "attrs", "posdims"], ["invcore", "involvement", "risks"], ["motcore", "theories", "needwant", "conflicts"], ["brand", "aaker", "archetypes"], ["priceterms", "approaches", "survey", "pricepsych"]];
const clusterOf = (g) => CLUSTERS.findIndex((c) => c.includes(g));
// options that would also be a right answer (a default option IS a nudge; True Gen IS Gen Z)
const ALSO_TRUE = { default: ["nudge"], anchoring: ["nudge"], salience: ["nudge"], truegen: ["genz"], megen: ["geny"], genz: ["truegen"], geny: ["megen"] };
const pick3 = (t) => {
  const ok = (x) => x.id !== t.id && !x.fact && !x.quote && !(ALSO_TRUE[t.id] || []).includes(x.id); const cl = clusterOf(t.group);
  const tiers = [terms.filter((x) => x.id !== t.id && x.group === t.group && !(ALSO_TRUE[t.id] || []).includes(x.id)), terms.filter((x) => ok(x) && x.group !== t.group && cl >= 0 && clusterOf(x.group) === cl), terms.filter((x) => ok(x) && x.ep === t.ep), terms.filter((x) => ok(x) && Math.abs(x.ep - t.ep) === 1)];
  const out = []; let seed = [...t.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  for (const list of tiers) { const l = [...list]; while (l.length && out.length < 3) { const x = l.splice(seed++ % l.length, 1)[0]; if (!out.some((o) => o.short === x.short) && x.short !== t.short) out.push(x); } }
  return out.map((x) => x.short);
};
for (const t of terms) {
  if (t.nodef || t.fact || t.quote || !t.def) continue;
  const body = t.blankDef || mask(t.def, t);
  mcq.push({ id: `d-${t.id}`, ep: t.ep, diff: 1, src: "def", term: t.id, prompt: t.blankDef ? `Fill the gap: ${body}` : `Which term is this? ${body}`, options: [t.short, ...pick3(t)], answer: t.short, why: `${t.name}: ${t.def}` });
}
// ── 5. bank scenario MCQs
MCQ.forEach((q, i) => {
  const t = byId[q.term]; if (!t) throw new Error("bank MCQ unknown term " + q.term);
  const answer = q.a || t.short;
  if (q.wrong.includes(answer)) throw new Error("bank MCQ answer among distractors: " + q.prompt);
  mcq.push({ id: `b${i}`, ep: q.ep, diff: q.diff, src: "bank", term: q.term, prompt: q.prompt, options: [answer, ...q.wrong], answer, why: whyOf(q, answer) });
});
const CLOSER = { "s1-2": ["Conformity", "Short-sightedness", "Irrationality"], b2: ["Conformity", "Narcissism", "Generational myopia"], "s3-1": ["Empathy map", "Value proposition canvas", "Understanding memory"] };
for (const q of mcq) if (CLOSER[q.id]) q.options = [q.answer, ...CLOSER[q.id]];
for (const q of mcq) if (new Set(q.options).size !== q.options.length || /^[A-D][).:]/.test(q.options[0])) throw new Error("bad options: " + q.id);

// ── 6. model answers
const maBlock = raw.split(/^## Model answers.*$/m)[1].split(/^## /m)[0];
const models = {};
for (const part of maBlock.split(/^\*\*(V\d+):/m).slice(1).reduce((a, x, i, arr) => (i % 2 ? a : [...a, [x, arr[i + 1]]]), [])) {
  const [id, body] = part; const lines = body.split("\n");
  models[id] = { title: lines[0].replace(/\*\*/g, "").trim(), lines: lines.slice(1).map((l) => l.replace(/^\s*(?:-|\d+\.)\s*/, "").replace(/\*+/g, "").trim()).filter(Boolean) };
}

function whyOf(q, answer) {
  if (q.why && q.why.replace(/[.]$/, "").trim().toLowerCase() !== answer.toLowerCase() && q.why.length > 8) return q.why;
  const t = byId[q.term];
  if (t.def) return `${t.name}: ${t.def}`;
  const sibs = TERMS.filter((x) => x.group === t.group).map((x) => x.name);
  return `${t.long || t.name} is one of the ${sibs.length} items on this list: ${sibs.join(", ")}.`;
}
// ── 7. free-response rubrics
const fr = FR.map((f) => buildFR(f, byId, models));
const frById = Object.fromEntries(fr.map((f) => [f.id, f]));

// ── 8. the seven premade tests: 20 MCQ (2 per episode), harder each time, no repeats until the pool runs dry
const used = new Set();
const mix = [[1, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 3]];
const tests = TEST_META.map((m, ti) => {
  const ids = [];
  for (let ep = 1; ep <= 10; ep++) {
    mix[ti].forEach((d, k) => {
      const want = (q) => q.ep === ep && !ids.includes(q.id);
      const order = [d, d === 1 ? 2 : d - 1, d === 3 ? 2 : d + 1, 1, 2, 3];
      let q;
      for (const dd of order) { q = mcq.find((x) => want(x) && x.diff === dd && !used.has(x.id) && (dd > 1 || ti % 2 === k % 2 ? true : x.src !== "def") ) || mcq.find((x) => want(x) && x.diff === dd && !used.has(x.id)); if (q) break; }
      q ||= mcq.filter(want)[(ti * 7 + k * 3) % mcq.filter(want).length];
      used.add(q.id); ids.push(q.id);
    });
  }
  for (const id of TEST_FR[ti]) if (!frById[id]) throw new Error("test FR missing " + id);
  return { ...m, mcq: ids, fr: TEST_FR[ti] };
});

// ── 9. game data checks
const need = (id, where) => { if (!byId[id]) throw new Error(`${where}: unknown term ${id}`); };
SORT_SETS.forEach((s) => { s.buckets.forEach((b) => need(b, s.id)); s.items.forEach(([, b]) => { if (!s.buckets.includes(b)) throw new Error(s.id + " bad bucket " + b); }); });
RISK_CUSTOMERS.forEach(([r]) => need(r, "risk"));
ORDER_SETS.forEach((s) => (s.items || []).forEach((i) => need(i, s.id)));
TACTICS.forEach((t) => need(t.t, "tactic"));
GEN_PERSONAS.forEach(([g]) => need(g, "gen"));
DUELS.forEach((d) => d.sides.forEach((s) => need(s, d.id)));

const content = { builtFrom: "EXAM_CONTENT.md", clusters: CLUSTERS, alsoTrue: ALSO_TRUE, episodes, terms, mcq, fr, models, tests, games: { sortSets: SORT_SETS, riskCustomers: RISK_CUSTOMERS, orderSets: ORDER_SETS, tactics: TACTICS, tacticWhy: TACTIC_WHY, maps: MAPS, genPersonas: GEN_PERSONAS, duels: DUELS, campaign: CAMPAIGN } };
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(content));
console.log(`content.json: ${terms.length} terms, ${mcq.length} MCQs (${mcq.filter((q) => q.src === "source").length} from the source quiz), ${fr.length} free-response prompts, ${tests.length} tests`);
