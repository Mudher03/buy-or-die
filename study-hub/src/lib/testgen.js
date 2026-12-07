// AI Test Generator (unlocks after all 7 practice tests).
// The CODE decides what is asked: which term, the right answer, the wrong options, the why line and the
// whole free-response rubric all come from content.json (built from EXAM_CONTENT.md). The local model is
// only allowed to write the scenario wording around a term, and the code throws away anything that names
// the answer, mentions a term that is not in the content, or brings in new numbers. Rejected items are
// asked for once more, then filled by the code remix, so a test always comes out even with Ollama off.
import { TERMS, T, MCQ, C, shuffle, sample, defined, closeness } from "./content.js";
import { buildFR } from "./rubric.js";
import { grade, buildVocab } from "./grader.js";
import { clean } from "./text.js";

const vocab = buildVocab(TERMS);
const namesOf = (t) => [...new Set([t.name, t.short, ...(t.aka || [])])].map((n) => clean(n.replace(/\(.*?\)/g, ""))).filter((n) => n.length > 2);
const ALL_NAMES = TERMS.flatMap((t) => namesOf(t).map((n) => ({ id: t.id, n }))).filter((x) => x.n.length > 4);

function distractors(t) {
  const pool = shuffle(TERMS.filter((x) => x.id !== t.id && !x.fact && !x.quote && closeness(t, x) > 0)).sort((x, y) => closeness(t, y) - closeness(t, x));
  const out = []; for (const x of pool) { if (out.length >= 3) break; if (x.short !== t.short && !out.some((o) => o.short === x.short)) out.push(x); }
  return out;
}
const mk = (t, prompt, src, i) => { const ds = distractors(t); return ds.length < 3 ? null : { id: `g${i}-${t.id}`, ep: t.ep, diff: 3, src, term: t.id, prompt, options: [t.short, ...ds.map((d) => d.short)], answer: t.short, why: `${t.name}: ${t.def}` }; };

// ── validation of model-written scenarios
export function validScenario(t, text) {
  const s = String(text || "").trim(); const c = clean(s);
  if (s.length < 40 || s.length > 420) return "length";
  if (namesOf(t).some((n) => c.includes(n))) return "names the answer";
  if (ALL_NAMES.some((x) => x.id !== t.id && x.n.split(" ").length > 1 && c.includes(x.n))) return "names another term";
  const nums = s.match(/\d[\d.,]*%?/g) || []; const src = `${t.def} ${t.ex || ""}`;
  if (nums.some((n) => /%/.test(n) && !src.includes(n))) return "new statistic";
  if (/\b(according to|studies show|research shows|invented by|grew up|was born|born in|boom|era|decade|(19|20)\d\d|\d0s)\b/i.test(s)) return "new fact";
  return null;
}

// ── code remix (no AI): reuse the bank with fresh options, or flip a definition around
function remixQ(t, i) {
  const bank = MCQ.filter((q) => q.term === t.id && q.src === "bank");
  if (bank.length && Math.random() < 0.7) { const q = bank[Math.floor(Math.random() * bank.length)]; return { ...q, id: `g${i}-${t.id}`, diff: 3, src: "remix", options: shuffle(q.options) }; } // hand-written options stay as they are
  if (defined(t)) { // "Which one is the definition of X?" with the definitions of its neighbours
    const ds = distractors(t).filter(defined);
    if (ds.length >= 3) return { id: `g${i}-${t.id}`, ep: t.ep, diff: 3, src: "remix", term: t.id, prompt: `Which of these describes ${t.name}?`, options: [t.def, ...ds.slice(0, 3).map((d) => d.def)], answer: t.def, why: `${t.name}: ${t.def}` };
  }
  const any = MCQ.filter((q) => q.term === t.id); if (any.length) return { ...any[Math.floor(Math.random() * any.length)], id: `g${i}-${t.id}`, src: "remix" };
  return null;
}

// ── free response: same rubric JSON as the premade tests, built by the same builder
const canDefine = (t) => defined(t) && (t.kw || []).length > 0;
function frSpecs(weakIds) {
  const specs = []; const weak = weakIds.map((id) => T[id]).filter(Boolean);
  // 1) pairs from one group ("Define A and B, with an example of each")
  const groups = {}; for (const t of TERMS) if (canDefine(t)) (groups[t.group] ??= []).push(t);
  const ranked = shuffle(Object.values(groups).filter((g) => g.length >= 2)).sort((a, b) => b.filter((t) => weakIds.includes(t.id)).length - a.filter((t) => weakIds.includes(t.id)).length);
  for (const g of ranked.slice(0, 6)) {
    const pair = [...g].sort((a, b) => (weakIds.includes(b.id) ? 1 : 0) - (weakIds.includes(a.id) ? 1 : 0) || Math.random() - 0.5).slice(0, g.length >= 3 && Math.random() < 0.4 ? 3 : 2);
    const ex = pair.every((t) => (t.exk || []).length > 0);
    const list = pair.map((t) => t.name); const names = list.length === 2 ? list.join(" and ") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
    specs.push({ ep: pair[0].ep, prompt: ex ? `Define ${names}, and give an example of each.` : `Explain the difference between ${names}.`, items: pair.map((t) => ({ t: t.id, def: true, ex })) });
  }
  // 2) single weak concepts with an example
  for (const t of shuffle(weak.filter((t) => canDefine(t) && (t.exk || []).length))) specs.push({ ep: t.ep, prompt: `Define ${t.name} and give one example.`, items: [{ t: t.id, def: true, ex: true }] });
  return specs;
}
export function makeFR(weakIds, n = 4, stamp = Date.now()) {
  const out = []; const used = new Set();
  // premade prompts that hit a missed concept come first (about 60% of the free response)
  const hits = shuffle(C.fr.filter((f) => f.elements.some((e) => weakIds.includes(e.concept))));
  for (const f of hits.slice(0, Math.round(n * 0.5))) { out.push(f); f.elements.forEach((e) => e.item && used.add(e.item)); }
  for (const spec of frSpecs(weakIds)) {
    if (out.length >= n) break; if (spec.items.some((it) => used.has(it.t))) continue;
    let fr; try { fr = buildFR({ ...spec, id: `G${stamp}-${out.length}` }, T); } catch { continue; }
    if (grade(fr, fr.modelAnswer, { vocab }).points !== fr.maxPoints) continue; // the code must be able to mark it
    out.push(fr); spec.items.forEach((it) => used.add(it.t));
  }
  for (const f of shuffle(C.fr)) { if (out.length >= n) break; if (!out.includes(f)) out.push(f); }
  return out;
}

export function pickTerms(weakIds, n = 20) {
  const ok = (t) => !t.fact && !t.quote && (MCQ.some((q) => q.term === t.id) || defined(t));
  const weak = shuffle(weakIds.map((id) => T[id]).filter((t) => t && ok(t))).slice(0, Math.round(n * 0.6));
  const rest = shuffle(TERMS.filter((t) => ok(t) && !weak.includes(t)));
  const out = [...weak]; const perEp = {}; weak.forEach((t) => (perEp[t.ep] = (perEp[t.ep] || 0) + 1));
  for (const t of rest) { if (out.length >= n) break; if ((perEp[t.ep] || 0) >= 4) continue; out.push(t); perEp[t.ep] = (perEp[t.ep] || 0) + 1; }
  return { terms: shuffle(out), fromWeak: weak.length };
}

/**
 * Build a new test. `writer(items, seed)` is the optional local-model call (ollama.writeScenarios).
 * Returns { id, name, mcq: [question objects], fr: [rubrics], by: "ai" | "remix", stats }.
 */
export async function generateTest({ weakIds = [], writer = null, checker = null, onStep = () => {}, n = 20 } = {}) {
  const stamp = Date.now(); const { terms, fromWeak } = pickTerms(weakIds, n);
  const mcq = new Array(terms.length).fill(null); const stats = { ai: 0, rejected: 0, remix: 0, fromWeak };
  if (writer) {
    let todo = terms.map((t, i) => ({ t, i })).filter((x) => defined(x.t) && x.t.group !== "gennames" && TERMS.filter((y) => y.group === x.t.group).length >= 3);
    for (let round = 0; round < 2 && todo.length; round++) {
      onStep(round === 0 ? "Pix is writing fresh scenarios" : "Rewriting the ones that broke the rules");
      const next = [];
      for (let b = 0; b < todo.length; b += 7) {
        const batch = todo.slice(b, b + 7); const res = await writer(batch.map((x) => x.t), stamp % 1000 + round * 17 + b);
        if (!res) { next.push(...batch); if (round === 0 && b === 0) { round = 9; next.push(...todo.slice(b + 7)); break; } continue; } // model is off: stop asking
        const cand = [];
        for (const x of batch) {
          const r = res.find((q) => q.id === x.t.id); const bad = r ? validScenario(x.t, r.scenario) : "missing";
          if (bad) { stats.rejected++; next.push(x); continue; }
          const q = mk(x.t, r.scenario.trim().replace(/\s+/g, " "), "ai", x.i); if (q) cand.push({ x, q }); else next.push(x);
        }
        // the question must be answerable from the course definitions alone, with the intended answer
        let verdict = null;
        if (checker && cand.length) { onStep("Checking each new question against the course definitions"); verdict = await checker(cand.map(({ q }) => ({ id: q.id, scenario: q.prompt, options: shuffle(q.options).map((o) => { const t = TERMS.find((y) => y.short === o); return { name: o, definition: t ? t.def : "" }; }) }))); }
        for (const { x, q } of cand) {
          const ok = !checker || (verdict && verdict.find((v) => v.id === q.id)?.choice === q.answer);
          if (ok) { mcq[x.i] = q; stats.ai++; } else { stats.rejected++; next.push(x); }
        }
      }
      todo = next;
    }
  }
  onStep("Mixing in questions from your missed concepts");
  terms.forEach((t, i) => { if (!mcq[i]) { mcq[i] = remixQ(t, i); if (mcq[i]) stats.remix++; } });
  let qs = mcq.filter(Boolean);
  for (const q of shuffle(MCQ.filter((q) => q.diff >= 2))) { if (qs.length >= n) break; if (!qs.some((x) => x.term === q.term)) qs.push({ ...q, id: `g${qs.length}-${q.term}`, src: "remix" }); }
  // final gate: every question must point at a real term, with the answer among distinct options
  qs = qs.filter((q) => T[q.term] && q.options.includes(q.answer) && new Set(q.options).size === q.options.length && q.options.length >= 3);
  const fr = makeFR(weakIds, 4, stamp);
  return { id: `g-${stamp}`, name: "Generated Test", made: stamp, mcq: qs, fr, by: stats.ai ? "ai" : "remix", stats };
}
export const _test = { distractors, remixQ, sample };
