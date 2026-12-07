// Local Ollama (free, on this computer) through the Vite proxy at /ollama. Everything here fails soft:
// if Ollama is missing, slow or returns junk, callers get null and fall back to code-only behavior.
const PREFER = ["qwen2.5:7b", "qwen2.5", "llama3.1", "llama3.2", "mistral", "gemma"];
let cached; // { model } | null

async function fetchT(url, opts = {}, ms = 4000) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctl.signal }); } finally { clearTimeout(t); }
}
export async function ollamaModel(force = false) {
  if (cached !== undefined && !force) return cached?.model || null;
  try {
    const r = await fetchT("/ollama/api/tags", {}, 2500); if (!r.ok) throw new Error("no ollama");
    const names = ((await r.json()).models || []).map((m) => m.name);
    const model = PREFER.map((p) => names.find((n) => n === p || n.startsWith(p))).find(Boolean) || names.find((n) => !/embed/.test(n)) || null;
    cached = model ? { model } : null;
  } catch { cached = null; }
  return cached?.model || null;
}
async function chatJSON(system, user, { ms = 45000, seed = 7, num_predict = 700 } = {}) {
  const model = await ollamaModel(); if (!model) return null;
  try {
    const r = await fetchT("/ollama/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model, stream: false, format: "json", options: { temperature: 0, seed, num_predict }, messages: [{ role: "system", content: system }, { role: "user", content: user }] }) }, ms);
    if (!r.ok) return null;
    return JSON.parse((await r.json()).message?.content || "null");
  } catch { return null; }
}

// The judge only sees definition and example elements. It never sees or awards term points.
const JUDGE = `You are a strict exam marker. You receive a student's answer and a list of rubric elements.
For each element decide if the student's answer contains it. Rules:
- "definition": award if the answer expresses the same core idea as "required", in the source's words or in the student's own words (a correct paraphrase counts). Do not award if the idea is different, only partly there, or just the term name repeated.
- "example": award only if the answer gives a specific, concrete example (a product, brand, price, person or situation) that fits. Generic words do not count.
- Vague wording ("things", "stuff", "etc.", "various factors") never earns a point.
- If you award, "quote" must be copied word for word from the student's answer (5 to 25 words). If you cannot quote it, do not award.
- If the idea is clearly missing or wrong, do not award.
Return JSON only: {"results":[{"element":"<id>","awarded":true|false,"quote":"<exact words from the answer or empty>"}]}`;

export async function judge(fr, answer, only = null) {
  const els = fr.elements.filter((e) => (e.kind === "definition" || (e.kind === "example" && !e.kw)) && (!only || only.includes(e.id)));
  if (!els.length || String(answer || "").trim().length < 8) return null;
  const list = els.map((e) => ({ element: e.id, type: e.kind, about: e.label, required: e.kind === "definition" ? e.idea : `a specific example such as: ${e.idea || "a concrete product or situation"}` }));
  const out = await chatJSON(JUDGE, `QUESTION: ${fr.prompt}\n\nSTUDENT ANSWER:\n"""${answer}"""\n\nELEMENTS:\n${JSON.stringify(list, null, 1)}`, { num_predict: 120 + els.length * 70 });
  const res = out && Array.isArray(out.results) ? out.results : null; if (!res) return null;
  const ids = new Set(els.map((e) => e.id));
  return res.filter((r) => r && ids.has(r.element)).map((r) => ({ element: r.element, awarded: r.awarded === true, quote: String(r.quote || "") }));
}

// Test generator: the model only writes scenario wording around a term the code picked. See testgen.js.
const WRITER = `You write multiple-choice exam questions for a consumer behavior course.
You are given concepts, each with its exact definition from the course. For each one write ONE short, concrete scenario (1 to 2 sentences, an invented shopper or invented brand, no real brands) that illustrates that concept and no other concept on the list.
Rules: never use the concept's name or its key words in the scenario. Do not add facts. Do not define the concept. End with a question like "Which concept is this?".
Return JSON only: {"questions":[{"id":"<id>","scenario":"<text>"}]}`;
export async function writeScenarios(items, seed) {
  const out = await chatJSON(WRITER, JSON.stringify(items.map((t) => ({ id: t.id, concept: t.name, definition: t.def })), null, 1), { ms: 90000, seed, num_predict: 200 + items.length * 90 });
  return out && Array.isArray(out.questions) ? out.questions.filter((q) => q && typeof q.id === "string" && typeof q.scenario === "string") : null;
}

// Second pass: the model must be able to answer its own question from the course definitions alone.
// A scenario it cannot pin to the intended term is ambiguous, so the code drops it.
const CHECK = `You answer multiple-choice questions for a consumer behavior course using ONLY the definitions supplied with each question. For each question pick the single option whose definition fits the scenario best. If two fit equally, answer "unclear".
Return JSON only: {"answers":[{"id":"<id>","choice":"<exact option name or unclear>"}]}`;
export async function answerScenarios(qs, seed = 3) {
  const out = await chatJSON(CHECK, JSON.stringify(qs, null, 1), { ms: 90000, seed, num_predict: 80 + qs.length * 40 });
  return out && Array.isArray(out.answers) ? out.answers.filter((a) => a && typeof a.id === "string") : null;
}
