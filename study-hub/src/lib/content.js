import data from "../data/content.json";

export const C = data;
export const TERMS = data.terms;
export const T = Object.fromEntries(data.terms.map((t) => [t.id, t]));
export const EPS = data.episodes;
export const MCQ = data.mcq;
export const MCQ_BY_ID = Object.fromEntries(data.mcq.map((q) => [q.id, q]));
export const FR = Object.fromEntries(data.fr.map((f) => [f.id, f]));
export const G = data.games;

// ── randomness
export const rnd = (n) => Math.floor(Math.random() * n);
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const sample = (a, n) => shuffle(a).slice(0, n);
export const pick = (a) => a[rnd(a.length)];
export function seeded(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const seededShuffle = (a, r) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const dayNumber = (iso = today()) => Math.floor(new Date(iso + "T12:00:00").getTime() / 86400000);

// ── question helpers. A "pool" narrows questions to episodes and/or term ids.
export const inPool = (q, pool) => !pool || ((!pool.eps || pool.eps.includes(q.ep)) && (!pool.terms || pool.terms.includes(q.term)));
export const questions = (pool, { maxDiff = 3, minDiff = 1 } = {}) => MCQ.filter((q) => inPool(q, pool) && q.diff >= minDiff && q.diff <= maxDiff);
// closeness of two terms for picking believable wrong options: 3 same group, 2 sibling group, 1 same episode
const clusterOf = (g) => (data.clusters || []).findIndex((c) => c.includes(g));
export const closeness = (a, b) => ((data.alsoTrue?.[a.id] || []).includes(b.id) ? 0 : a.group === b.group ? 3 : clusterOf(a.group) >= 0 && clusterOf(a.group) === clusterOf(b.group) ? 2 : a.ep === b.ep ? 1 : 0);
// answer positions spread evenly over a list of questions (never mostly one slot)
export const spread = (qs) => { let bag = []; return qs.map((q) => { const n = q.options.length; if (!bag.length) bag = shuffle([0, 1, 2, 3]); let k = bag.findIndex((x) => x < n); const slot = k < 0 ? rnd(n) : bag.splice(k, 1)[0]; const wrong = shuffle(q.options.filter((o) => o !== q.answer)); wrong.splice(slot, 0, q.answer); return { ...q, options: wrong }; }); };
export const present = (q) => ({ ...q, options: shuffle(q.options) });
export const termsIn = (pool) => TERMS.filter((t) => !pool || ((!pool.eps || pool.eps.includes(t.ep)) && (!pool.terms || pool.terms.includes(t.id))));
export const defined = (t) => !t.nodef && !t.fact && !t.quote && !!t.def;
export const epOf = (n) => EPS[n - 1];
export const dailyQuestions = (iso = today()) => { const r = seeded(dayNumber(iso) * 7919); const eps = seededShuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], r).slice(0, 5); return eps.map((ep) => { const qs = MCQ.filter((q) => q.ep === ep && q.diff >= 2); return qs[Math.floor(r() * qs.length)]; }); };

// The games each term appears in (used by the Glossary "play a game on this term" button and the coverage test).
export function gamesForTerm(id) {
  const t = T[id]; const out = [];
  if (defined(t)) out.push("match");
  if (G.sortSets.some((s) => s.buckets.includes(id))) out.push("sort");
  if (t.group === "risks") out.push("risk");
  if (G.orderSets.some((s) => (s.items || []).includes(id))) out.push("order");
  if (G.tactics.some((x) => x.t === id)) out.push("tactic");
  if (t.group === "poscore" || t.id === "percmap") out.push("map");
  if (t.group === "archetypes" || t.group === "aaker") out.push("who");
  if (t.group === "gens") out.push("gen");
  if (G.duels.some((d) => d.sides.includes(id))) out.push("duel");
  if (MCQ.some((q) => q.term === id)) out.push("sprint", "survival");
  if (blankFor(t)) out.push("blank");
  return out;
}
// Fill the Blank: the sentence with the term removed, and the accepted answers.
export function blankFor(t) {
  if (t.nodef && !t.blank) return null;
  if (t.quote) return { text: `${t.def}`, ask: "Who said it?", answers: [t.name, t.name.split(" ").pop()] };
  if (t.fact && t.blank) return { text: { ads: "The average person is exposed to _____ ads every day.", zaltman: "_____ of purchasing decisions are subconscious (Zaltman).", micro: "We make about _____ micro-decisions a day. That's roughly one per waking second." }[t.id], answers: [t.blank, t.blank.replace(/[,%]/g, ""), t.blank.replace("–", "-"), t.blank.replace(/,/g, "").replace("–", "-"), t.blank.replace("%", " percent")], numeric: true };
  if (!t.def) return null;
  return { text: t.blankDef || `_____: ${t.def}`, answers: [...new Set([t.name, t.short, ...t.aka].map((s) => s.replace(/\s*\(.+?\)/g, "")))] };
}
