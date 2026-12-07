// Turns a free-response spec into the rubric JSON the grader reads. Shared by the content build
// (premade tests) and the test generator, so generated tests have exactly the same format.
//
// spec item:  { t: termId, def, ex, action, applied?, nameOnly?, defLabel?, exLabel? }   → Term / Definition / Example / Marketer action
//         or  { fact: label, kw, need?, also?, needs?: termId, action?, example?, concept? } → one code-checked point
// rubric:     { id, maxPoints, modelAnswer, elements: [{ label, points: 1, terms, slideSynonyms, needsExample, needsMarketerAction, … }] }
import { clean } from "./text.js";
const dot = (s) => s.replace(/[.]?$/, ".");
export const exampleOf = (t) => t.products || t.brand || t.exFull || t.ex || "";

export function itemLine(t, it) {
  let s = t.short;
  if (it.def) s += `: ${t.modelDef ? `${t.modelDef} (${t.def.toLowerCase()} at stake)` : t.def}`;
  s = dot(s);
  if (it.ex && exampleOf(t)) s += ` ${it.exLabel || "Example"}: ${dot(exampleOf(t))}`;
  if (it.action) s += ` Marketer: ${dot(t.fixText || t.raise)}`;
  return s;
}

export function buildFR(f, byId, models = {}) {
  const elements = []; const lines = [];
  for (const it of f.items) {
    if (it.fact) { elements.push({ id: `${f.id}.f${elements.length}`, label: it.fact, points: 1, kind: it.action ? "action" : it.example ? "example" : "fact", item: it.needs || null, concept: it.concept || it.needs || null, kw: it.kw, also: it.also || null, need: it.need || 1, needsExample: !!it.example, needsMarketerAction: !!it.action }); continue; }
    const t = byId[it.t]; if (!t) throw new Error("free-response spec: unknown term " + it.t);
    const names = it.nameOnly || [t.name, t.short, ...(t.aka || [])];
    const base = { item: t.id, concept: t.id, points: 1 };
    elements.push({ ...base, id: `${f.id}.${t.id}.term`, kind: "term", label: `Names “${t.short}”`, terms: [...new Set(names)], slideSynonyms: t.aka || [], exact: !!t.exact, needsExample: false, needsMarketerAction: false });
    if (it.def) elements.push({ ...base, id: `${f.id}.${t.id}.def`, kind: "definition", label: it.applied ? `Applies ${t.short} to the example` : `${it.defLabel || "Defines"} ${t.short}`, kw: t.kw || [], need: it.applied ? 1 : t.group === "gens" ? 2 : t.need || 1, idea: t.idea || t.def, needsExample: false, needsMarketerAction: false });
    if (it.ex) elements.push({ ...base, id: `${f.id}.${t.id}.ex`, kind: "example", label: `${it.exLabel || "Example"} for ${t.short}`, exk: t.exk || [], idea: exampleOf(t), needsExample: true, needsMarketerAction: false });
    if (it.action) elements.push({ ...base, id: `${f.id}.${t.id}.act`, kind: "action", label: `Marketer action for ${t.short}`, kw: t.fix || [], need: 1, idea: t.fixText || t.raise, needsExample: false, needsMarketerAction: true });
    lines.push({ item: t.id, text: itemLine(t, it) });
  }
  // facts the item lines do not already state get their own sentence in the model answer
  for (const it of f.items) if (it.fact) { const have = clean(lines.map((l) => l.text).join(" ")); const hits = (it.kw || []).filter((k) => have.includes(clean(k))).length; if (hits < (it.need || 1)) lines.push({ item: it.needs || null, text: dot(it.fact) }); }
  const model = f.model && models[f.model] ? models[f.model].lines : lines.map((l) => l.text);
  const perItem = f.pick ? elements.filter((e) => e.item === f.pool[0]).length : 0;
  return { id: f.id, ep: f.ep, hw: !!f.hw, prompt: f.prompt, pick: f.pick || null, maxPoints: f.pick ? perItem * f.pick : elements.length, modelAnswer: (f.pick ? model.slice(0, f.pick) : model).join("\n"), elements };
}
