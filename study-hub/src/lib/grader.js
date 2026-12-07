// The free-response grader. Pure functions, no browser APIs, so `npm test` can run it.
//
// Rules (from the brief):
//  · Every rubric element is worth 1 point, all or nothing. No impression marks.
//  · Checked in code: is the term named (1 typo allowed, 2 if the term is over 8 letters, and only if the
//    word is not closer to a different term), vague wording, list item counts, repeated fixes.
//  · Definition and example points only count if the term itself was named.
//  · The local AI (optional) only judges definitions and examples, must quote the answer word for word,
//    and can never award a term point. Without it, keyword matching on the source wording is used.
import { clean, lev, typosAllowed } from "./text.js";

export const VAGUE = ["things", "stuff", "etc", "and so on", "and so forth", "various factors", "various things", "various reasons", "various ways", "many factors", "some factors", "different factors", "technological things", "something like that", "or something", "and more(?=\\s*([.,;!?)]|$))", "and others(?=\\s*([.,;!?)]|$))"];
const VAGUE_RE = new RegExp(`(^|[^a-z])(${VAGUE.map((v) => v.includes("(?=") ? v : v.replace(/ /g, "\\s+")).join("|")})(?![a-z])`, "i");
export const vagueIn = (s) => { const m = VAGUE_RE.exec(String(s).toLowerCase().replace(/[’]/g, "'")); return m ? m[2].replace(/\s+/g, " ") : null; };

// ── tokens and sentences
export function tokenize(raw) {
  const text = String(raw || ""); const tokens = []; const re = /[\p{L}\p{N}€$%'’+×]+(?:[.,][0-9]+)*/gu; let m;
  // sentence breaks: . ! ? followed by space/end, or a newline, or a semicolon
  const breaks = []; for (let i = 0; i < text.length; i++) { const c = text[i]; if (c === "\n" || c === ";" || ((c === "." || c === "!" || c === "?") && (i + 1 >= text.length || /\s/.test(text[i + 1])) && !/\b(e\.g|i\.e|vs|etc)$/i.test(text.slice(Math.max(0, i - 4), i)))) breaks.push(i); }
  let b = 0, sent = 0;
  while ((m = re.exec(text))) { while (b < breaks.length && breaks[b] < m.index) { b++; sent++; } tokens.push({ w: clean(m[0]).replace(/ /g, ""), start: m.index, end: m.index + m[0].length, sent }); }
  return { text, tokens: tokens.filter((t) => t.w) };
}

// ── find where a term is named
function findAlias(tokens, alias, exact, vocab, selfId) {
  const target = clean(alias).replace(/\(.*?\)/g, "").split(" ").filter(Boolean); if (!target.length) return [];
  const key = target.join(""); const allow = typosAllowed(alias, exact); const out = [];
  for (let i = 0; i < tokens.length; i++) {
    for (const len of [target.length, target.length - 1, target.length + 1]) {
      if (len < 1 || i + len > tokens.length) continue;
      if (len !== target.length && !allow) continue;
      const cand = tokens.slice(i, i + len).map((t) => t.w).join("");
      if (Math.abs(cand.length - key.length) > allow) continue;
      const d = cand === key ? 0 : lev(cand, key);
      if (d > allow) continue;
      if (d > 0) {
        if (cand[0] !== key[0] || cand.replace(/\D/g, "") !== key.replace(/\D/g, "")) continue; // typos rarely change the first letter, and digits must match exactly
        // not if the word is closer (or just as close) to a different term
        if (vocab.some((v) => v.id !== selfId && Math.abs(v.key.length - cand.length) <= d && lev(cand, v.key) <= d)) continue;
      }
      out.push({ i, len, d });
    }
  }
  return out;
}

export function buildVocab(terms) { const v = []; for (const t of terms) for (const n of new Set([t.name, t.short, ...(t.aka || [])])) { const key = clean(n).replace(/\(.*?\)/g, "").replace(/ /g, ""); if (key) v.push({ id: t.id, key }); } return v; }

// Mentions of every rubric item, longest match wins where they overlap.
export function mentionsOf(fr, tk, vocab) {
  const all = [];
  for (const e of fr.elements) if (e.kind === "term") for (const alias of e.terms) for (const m of findAlias(tk.tokens, alias, e.exact, vocab, e.item)) all.push({ ...m, item: e.item });
  // "the opposite of charm", "unlike System 1": a comparison, not a switch of topic
  const CMP = new Set(["of", "unlike", "than", "versus", "vs", "not", "from", "to", "like"]);
  for (const m of all) m.cmp = m.i > 0 && CMP.has(tk.tokens[m.i - 1].w) && tk.tokens[m.i - 1].sent === tk.tokens[m.i].sent;
  all.sort((a, b) => b.len - a.len || a.d - b.d || a.i - b.i);
  const taken = new Set(); const keep = [];
  for (const m of all) { let free = true; for (let k = m.i; k < m.i + m.len; k++) if (taken.has(k)) free = false; if (!free) continue; for (let k = m.i; k < m.i + m.len; k++) taken.add(k); keep.push(m); }
  return keep.sort((a, b) => a.i - b.i);
}

// Each stretch of the answer belongs to the term named in it (or the last term named before it).
export function segmentsOf(tk, mentions) {
  const owner = new Array(tk.tokens.length).fill(null); let current = null; let s = 0;
  while (s < tk.tokens.length) {
    let e = s; while (e + 1 < tk.tokens.length && tk.tokens[e + 1].sent === tk.tokens[s].sent) e++;
    let here = mentions.filter((m) => m.i >= s && m.i <= e); const lead = here.filter((m) => !m.cmp); if (lead.length) here = lead; else if (current && here.length) here = [];
    if (!here.length) for (let k = s; k <= e; k++) owner[k] = current;
    else { for (let k = s; k <= e; k++) { let own = here[0].item; for (const m of here) if (m.i <= k) own = m.item; owner[k] = own; } current = here[here.length - 1].item; }
    s = e + 1;
  }
  // per item: sentences (text pieces) it owns
  const seg = {};
  for (let k = 0; k < owner.length; k++) {
    const id = owner[k] ?? "_"; const t = tk.tokens[k]; const list = (seg[id] ??= []); const last = list[list.length - 1];
    if (last && last.lastTok === k - 1 && last.sent === t.sent) { last.end = t.end; last.lastTok = k; } else list.push({ start: t.start, end: t.end, sent: t.sent, lastTok: k });
  }
  const out = {};
  for (const [id, list] of Object.entries(seg)) out[id] = list.map((p) => { let end = p.end; while (end < tk.text.length && /[^\s\p{L}\p{N}]/u.test(tk.text[end]) && tk.text[end] !== "\n") end++; return tk.text.slice(p.start, end); });
  return out;
}

const hitCount = (pieces, kws, okOnly = true) => { const good = pieces.filter((p) => !okOnly || !vagueIn(p)).map(clean).join(" | "); const seen = new Set(); for (const k of kws || []) { const c = clean(k); if (c && good.includes(c)) seen.add(c); } return seen.size; };
const CUE = /\b(for example|example|e\.g|eg|for instance|such as|like|imagine|think of|product|products|brand)\b/i;

function scoreByCode(e, pieces, whole) {
  // returns { awarded, vague }
  const scope = e.item ? pieces : whole;
  if (e.kind === "definition" || e.kind === "action" || e.kind === "fact" || (e.kind === "example" && e.kw)) {
    const need = e.need || 1; const strict = hitCount(scope, e.kw) >= need && (!e.also || e.also.every((a) => clean(scope.join(" ")).includes(clean(a))));
    const loose = hitCount(scope, e.kw, false) >= need;
    return { awarded: strict, vague: !strict && loose };
  }
  if (e.kind === "example") {
    const ok = scope.filter((p) => !vagueIn(p)); const txt = clean(ok.join(" | ")); const allTxt = clean(scope.join(" | "));
    const cue = ok.some((p) => CUE.test(p));
    const hits = (e.exk || []).map(clean).filter((k) => k && txt.includes(k));
    const strong = hits.some((k) => !(e.defKw || []).some((d) => { const c = clean(d); return c.includes(k) || k.includes(c); }));
    const cued = ok.some((p) => { const m = CUE.exec(p); return m && clean(p.slice(m.index + m[0].length)).split(" ").filter((w) => w.length > 2).length >= 2; });
    const awarded = !!(strong || (hits.length > 0 && cue) || (!e.exk?.length && cued) || (e.allowCue && cued));
    return { awarded, vague: !awarded && (e.exk || []).map(clean).some((k) => k && allTxt.includes(k)) && scope.some(vagueIn) };
  }
  return { awarded: false, vague: false };
}

// The clause that states the fix, used to spot "same fix for every item".
const fixClause = (pieces) => { const t = pieces.join(" "); const m = /(?:→|->|=>|fix(?:ed)?(?: is| by|:)?|reduce(?:d|s)?(?: it)?(?: by| with)?|solution(?: is|:)?|marketer(?:s)?(?: can| should| could)?(?:\s*:)?|offer(?:ing)?|give|provide|use)\s+(.{6,})$/i.exec(t.replace(/\s+/g, " ").trim()); return m ? clean(m[1]) : ""; };

/**
 * Grade one free-response answer.
 * @param fr      rubric from content.json
 * @param answer  the student's text
 * @param opts    { vocab, ai } where ai = [{ element, awarded, quote }] from the local model (optional)
 */
export function grade(fr, answer, { vocab = [], ai = null } = {}) {
  const tk = tokenize(answer); const mentions = mentionsOf(fr, tk, vocab); const seg = segmentsOf(tk, mentions);
  const named = new Set(mentions.map((m) => m.item)); const whole = Object.values(seg).flat();
  const aiBy = ai ? Object.fromEntries(ai.map((r) => [r.element, r])) : null; const answerClean = clean(answer);
  const defKw = {}; for (const e of fr.elements) if (e.kind === "definition") defKw[e.item] = e.kw;
  const flags = []; const results = [];
  for (const e of fr.elements) {
    const r = { id: e.id, label: e.label, kind: e.kind, item: e.item, concept: e.concept, awarded: false, reason: "missing", by: "code", quote: "" };
    const pieces = e.item ? seg[e.item] || [] : whole;
    if (e.kind === "term") { r.awarded = named.has(e.item); r.reason = r.awarded ? "ok" : "term not named"; results.push(r); continue; }
    if (e.item && !named.has(e.item)) { r.reason = "term not named"; results.push(r); continue; }
    const code = scoreByCode({ ...e, defKw: defKw[e.item] }, pieces, whole);
    let awarded = code.awarded, by = "keywords", quote = "";
    const judged = aiBy && (e.kind === "definition" || (e.kind === "example" && !e.kw)) ? aiBy[e.id] : null;
    if (judged) {
      const q = String(judged.quote || "").trim(); const qc = clean(q);
      const verified = judged.awarded === true && qc.split(" ").length >= 2 && answerClean.includes(qc); // quote must be in the answer word for word
      if (verified && !vagueIn(q)) { awarded = true; by = "ai"; quote = q; }
      else if (verified && vagueIn(q)) { code.vague = true; awarded = false; }
      else if (e.kind === "example" && !(e.exk || []).some((k) => clean(pieces.join(" ")).includes(clean(k)))) awarded = false; // generic cue-only examples need the AI's yes
    }
    r.awarded = awarded; r.by = by; r.quote = quote;
    if (!awarded && code.vague) { r.reason = "too vague: name the term"; const p = pieces.find(vagueIn) || ""; flags.push({ type: "vague", phrase: vagueIn(p), text: p.trim(), element: e.id }); }
    else r.reason = awarded ? "ok" : e.kind === "example" ? "no specific example" : e.kind === "action" ? "no fix from the course for this one" : "the key idea is missing";
    results.push(r);
  }
  // any vague phrase anywhere gets flagged, even if it cost nothing
  for (const p of whole) { const v = vagueIn(p); if (v && !flags.some((f) => f.text === p.trim())) flags.push({ type: "vague", phrase: v, text: p.trim(), element: null }); }
  // the same generic fix repeated across list items earns 1 point in total
  const acts = fr.elements.filter((e) => e.kind === "action" && e.item);
  if (acts.length >= 3) {
    const by = {}; for (const e of acts) { const c = fixClause(seg[e.item] || []); if (c && c.split(" ").length >= 2) (by[c] ??= []).push(e.id); }
    for (const [clause, ids] of Object.entries(by)) if (ids.length >= 2) { let kept = false; for (const id of ids) { const r = results.find((x) => x.id === id); if (r.awarded && !kept) kept = true; else if (r.awarded) { r.awarded = false; r.reason = "same fix repeated"; } else r.reason = "same fix repeated"; } flags.push({ type: "repeat", text: clause, count: ids.length }); }
  }
  // "pick N of the list" prompts: the best N items count
  let counted = results;
  if (fr.pick) { const items = [...new Set(fr.elements.map((e) => e.item))]; const best = items.map((it) => ({ it, pts: results.filter((r) => r.item === it && r.awarded).length })).sort((a, b) => b.pts - a.pts).slice(0, fr.pick).map((x) => x.it); counted = results.filter((r) => best.includes(r.item)); }
  const points = counted.filter((r) => r.awarded).length;
  return { id: fr.id, points, max: fr.maxPoints, elements: counted, flags, named: [...named], segments: seg, missedConcepts: [...new Set(counted.filter((r) => !r.awarded && r.concept).map((r) => r.concept))] };
}

// A full-marks rewrite of the student's OWN answer: keep every part that earned all its points,
// swap in the model wording for the parts that did not. Verified by grading it again.
export function rewrite(fr, answer, result, opts = {}) {
  const model = grade(fr, fr.modelAnswer, opts); const out = []; const items = [...new Set(result.elements.filter((e) => e.item).map((e) => e.item))];
  const kept = [];
  for (const it of items) {
    const full = result.elements.filter((e) => e.item === it).every((e) => e.awarded);
    const mine = (result.segments[it] || []).join(" ").trim(); const theirs = (model.segments[it] || []).join(" ").trim();
    if (full && mine) { out.push(mine); kept.push(it); } else if (theirs) out.push(theirs);
  }
  for (const e of result.elements) if (!e.item && !e.awarded) { const def = fr.elements.find((x) => x.id === e.id); const sents = fr.modelAnswer.split(/\n|(?<=[.!?])\s+/); const s = sents.find((x) => (def.kw || []).some((k) => clean(x).includes(clean(k)))); if (s && !out.join(" ").includes(s.trim())) out.push(s.trim()); }
  for (const e of result.elements) if (!e.item && e.awarded) { const def = fr.elements.find((x) => x.id === e.id); const mineS = (result.segments._ || []).concat(Object.values(result.segments).flat()).find((x) => (def.kw || []).some((k) => clean(x).includes(clean(k)))); if (mineS && !out.join(" ").includes(mineS.trim())) out.push(mineS.trim()); }
  let text = out.map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean).map((s) => (/[.!?”"]$/.test(s) ? s : s + ".")).join("\n");
  let check = grade(fr, text, opts); let usedModel = false;
  if (check.points < fr.maxPoints) { text = fr.modelAnswer; usedModel = true; check = model; }
  return { text, keptOwn: usedModel ? 0 : kept.length, items: items.length, usedModel, full: check.points >= fr.maxPoints };
}

// LCC 10-point scale: 10 × (0.4 × MCQ% + 0.6 × free-response%), one decimal.
export function finalScore(mcqRight, mcqTotal, frPoints, frMax) {
  const m = mcqTotal ? mcqRight / mcqTotal : 0; const f = frMax ? frPoints / frMax : 0;
  const w = mcqTotal && frMax ? 10 * (0.4 * m + 0.6 * f) : 10 * (mcqTotal ? m : f);
  return { score: Math.round(w * 10) / 10, mcqPct: m, frPct: f };
}
// How close the retyped rewrite is to the target (0–1), ignoring case, punctuation and spacing.
export function similarity(a, b) { const x = clean(a), y = clean(b); if (!x || !y) return 0; if (Math.abs(x.length - y.length) > Math.max(x.length, y.length) * 0.5) return 0; return 1 - lev(x, y) / Math.max(x.length, y.length); }
