// Small helpers shared by the support screens (Episodes, Flashcards, Glossary, Slides, Notes, Arena).
import React, { useEffect, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { EPS, TERMS } from "../lib/content";

export const reduced = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
export const fmtTime = (s) => { const n = Math.max(0, Math.floor(s || 0)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`; };
export const typing = (e) => { const el = e.target; return !!el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable); };
export const modKey = (e) => e.metaKey || e.ctrlKey || e.altKey;

// The episode trap line, without the one sentence we never show.
export const trapOf = (ep) => { const t = EPS[ep - 1]?.trap; return t ? t.replace(/\s*Remember it by Homer Simpson\./i, "").trim() : null; };

// Layout labels for the term groups. The terms and definitions themselves always come from content.json.
export const GROUP_TITLE = {
  facts: "Numbers to know", econ: "Homo vs Homer", systems: "System 1 and System 2", laws1: "Laws of human nature", laws: "Laws of human nature", quotes: "Quotes",
  nudgecore: "The nudge", nudges: "The three nudge types", gens: "The generations", gennames: "Generation nicknames",
  neuro3: "What neuromarketing measures", tools5: "The marketer's toolkit",
  segcore: "Segmentation basics", segbases: "The 5 segmentation bases", motives: "Utilitarian vs hedonic",
  percore: "Sensation and perception", stages: "The 6 stages of perception", memory: "The memory flow", memflow: "The memory flow", forget: "Why we forget",
  poscore: "Positioning and the perceptual map", attrs: "Functional vs symbolic attributes", posdims: "The 8 positioning dimensions",
  invcore: "Involvement", involvement: "The 3 types of involvement", risks: "The 5 perceived risks",
  motcore: "Motivation", theories: "Drive and expectancy", needwant: "Need vs want", maslow: "Maslow's hierarchy", conflicts: "The 3 motivational conflicts",
  brand: "Brand basics", aaker: "Aaker's 5 dimensions", archetypes: "The 12 archetypes",
  priceterms: "Price terms", approaches: "Price research approaches", survey: "Van Westendorp and Gabor-Granger", pricepsych: "Price psychology",
};

// The groups of one episode, in the order they first appear. Some groups share a slide.
const MERGE = { laws: "laws1", memflow: "memory", involvement: "invcore" };
export function groupsOf(ep) {
  const out = [];
  for (const t of TERMS) {
    if (t.ep !== ep) continue;
    const key = MERGE[t.group] || t.group;
    let g = out.find((x) => x.key === key);
    if (!g) { g = { key, title: GROUP_TITLE[t.group === "involvement" ? "involvement" : key] || key, terms: [] }; out.push(g); }
    if (t.group === "involvement") g.title = GROUP_TITLE.involvement;
    g.terms.push(t);
  }
  return out;
}

// ── /api/episodes, polled every 20 s so a freshly rendered MP4 shows up on its own.
let cache = null;
export function useEpisodes() {
  const [list, setList] = useState(cache);
  useEffect(() => {
    let alive = true;
    const load = () => fetch(__EPISODES_URL__).then((r) => (r.ok ? r.json() : [])).then((d) => { if (!alive) return; cache = Array.isArray(d) ? d : []; setList(cache); }).catch(() => { if (alive) { cache = cache || []; setList(cache); } });
    load(); const id = setInterval(load, 20000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  return list;
}

// Best chapter for a term: match the chapter label against the term's name, short name and aliases.
const SKIP = /^(quiz\b|title$|recap$|homework$)/i;
const HINT = {
  stages: "stages of perception", memory: "memory:", memflow: "memory:", forget: "why we forget", posdims: "positioning dimensions", aaker: "aaker", archetypes: "12 archetypes",
  laws: "laws of human nature", laws1: "law of least effort", approaches: "approaches", attrs: "attributes", gens: "generation", gennames: "generation", nudges: "nudge", risks: "risk",
  maslow: "maslow", conflicts: "conflict", involvement: "involvement", needwant: "need", theories: "theor", neuro3: "neuromarketing", tools5: "tool", quotes: "quote",
};
export function chapterFor(term, chapters) {
  if (!chapters?.length) return null;
  const hint = HINT[term.group];
  const byHint = () => (hint && chapters.find((c) => !SKIP.test(c.label) && c.label.toLowerCase().includes(hint))) || null;
  if (term.nodef && byHint()) return byHint(); // list items live in their list's chapter
  const cands = [...new Set([term.name, term.short, term.long, ...(term.aka || [])].filter(Boolean).map((s) => s.toLowerCase().replace(/\s*\(.+?\)/g, "").trim()))].filter((s) => s.length >= 3);
  let best = null, score = 0;
  for (const c of chapters) {
    const raw = c.label.toLowerCase().trim(); if (SKIP.test(raw)) continue;
    const mix = raw.startsWith("don't confuse"); const label = raw.replace(/^quote:\s*/, "").replace(/\s*·.*$/, "");
    let s = 0;
    for (const k of cands) {
      if (label === k) s = Math.max(s, 4);
      else if (label.includes(k) || (label.length >= 4 && k.includes(label))) s = Math.max(s, mix ? 2 : 3);
    }
    if (s > score) { score = s; best = c; }
  }
  return best || byHint();
}

// A select that matches the house style.
export function EpSelect({ value, onChange, id = "ep-filter", label = "Episode", max = 10 }) {
  return (
    <label htmlFor={id} className="inline-flex items-center gap-2 text-sm font-bold text-dim">
      {label}
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="h-10 rounded-xl bg-bg2 border-2 border-ink/12 px-3 text-ink font-bold">
        <option value="all">All episodes</option>
        {EPS.slice(0, max).map((e) => <option key={e.ep} value={e.ep}>EP{e.ep} · {e.topic}</option>)}
      </select>
    </label>
  );
}

// A grid of episode tiles used by the pickers.
export function EpGrid({ href, max = 10, badge, sub }) {
  return (
    <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {EPS.slice(0, max).map((e, i) => (
        <li key={e.ep} className="rise" style={{ "--i": i }}>
          <a href={`#${href(e.ep)}`} className="press lift card p-4 flex items-center gap-3.5 h-full min-h-[84px]">
            <span className="grid place-items-center w-12 h-12 rounded-2xl text-2xl shrink-0" style={{ background: e.accent + "33" }} aria-hidden>{e.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block num text-[12px] font-bold text-dim">EP{e.ep} · {e.topic}</span>
              <span className="block font-display font-extrabold text-[17px] leading-tight">{e.title}</span>
              {sub ? <span className="block text-[13px] text-dim leading-snug mt-0.5">{sub(e)}</span> : null}
            </span>
            {badge ? badge(e) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
export const Tick = ({ label = "Done" }) => <span className="grid place-items-center w-7 h-7 rounded-full bg-good shrink-0" role="img" aria-label={label}><Check size={16} weight="bold" color="#0B0915" /></span>;
