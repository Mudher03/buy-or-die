import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, shuffle } from "../lib/content";
import { Kbd } from "../ui/kit";
import { useStore } from "../lib/store";
import { reduced } from "../lib/fx";

// 5 · Spot the Tactic: price tags and checkout screens fly past. Tag each one before it leaves.
const ALL = ["charm", "prestige", "bogof", "comparative", "visualhl", "default", "anchoring", "salience"];
const FAM = { nudge: "Nudge", price: "Price psychology" };

function Card({ c }) {
  const k = c.kind;
  return (
    <div className="w-[300px] sm:w-[340px] rounded-3xl bg-ink text-line border-[3px] border-line shadow-[0_6px_0_var(--color-line)] p-4">
      <div className="flex justify-between items-center mb-2"><span className="text-[11px] font-extrabold tracking-wide uppercase px-2 py-0.5 rounded-full" style={{ background: c.fam === "nudge" ? "#B26CFF" : "#FFB547" }}>{FAM[c.fam]}</span><span className="text-[11px] font-bold opacity-60">{k === "checkout" ? "Checkout" : k === "plans" ? "Pick a plan" : k === "speech" ? "Sales pitch" : "Shelf"}</span></div>
      {k === "tag" ? <div className="text-center py-2"><div className="text-sm font-bold opacity-70">{c.sub}</div><div className={`font-display font-black text-6xl num ${c.lux ? "tracking-tight" : ""}`} style={c.lux ? { fontFamily: "Georgia, serif", fontWeight: 700 } : null}>{c.price}</div></div> : null}
      {k === "banner" ? <div className="text-center py-5 rounded-2xl bg-rush font-display font-black text-2xl leading-tight px-2">{c.text}</div> : null}
      {k === "pair" ? <div className="grid grid-cols-2 gap-2 py-1">{[c.a, c.b].map(([n, p], i) => <div key={n} className={`rounded-2xl p-3 text-center border-[3px] ${i ? "border-line bg-good" : "border-line/20"}`}><div className="text-[13px] font-bold">{n}</div><div className="font-display font-black text-3xl num">{p}</div></div>)}</div> : null}
      {k === "strike" ? <div className="text-center py-2"><span className="inline-block px-2 py-0.5 rounded bg-rush font-black text-xs mb-1">{c.label}</span><div className="flex items-baseline justify-center gap-3"><span className="text-2xl font-bold line-through opacity-55 num">{c.old}</span><span className="font-display font-black text-6xl num">{c.now}</span></div></div> : null}
      {k === "checkout" ? <div className="space-y-2 py-1">{c.lines.map(([t, on]) => <div key={t} className="flex items-center gap-2.5 rounded-xl border-2 border-line/20 px-3 py-2.5 font-bold"><span className={`grid place-items-center w-6 h-6 rounded-md border-[3px] border-line ${on ? "bg-good" : "bg-white"}`}>{on ? <Check size={14} weight="bold" /> : null}</span>{t}</div>)}</div> : null}
      {k === "speech" ? <div className="py-4 text-center font-display font-black text-3xl leading-tight">{c.text}</div> : null}
      {k === "plans" ? <div className="grid grid-cols-3 gap-1.5 py-2">{c.plans.map((p, i) => <div key={p} className={`relative rounded-xl text-center py-5 font-display font-black text-lg border-[3px] ${i === c.hot ? "bg-gold border-line scale-105" : "border-line/20 opacity-70"}`}>{i === c.hot ? <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] px-1.5 py-0.5 rounded-full bg-rush">{c.badge}</span> : null}{p}</div>)}</div> : null}
    </div>
  );
}

export default function Tactic({ pool, opts = {}, onDone, onQuit, restart }) {
  const fam = opts.fam || (pool?.eps?.length === 1 ? (pool.eps[0] === 2 ? "nudge" : pool.eps[0] === 10 ? "price" : null) : null);
  const choices = useMemo(() => ALL.filter((id) => !fam || G.tactics.find((t) => t.t === id).fam === fam), [fam]);
  const cards = useMemo(() => { const src = G.tactics.filter((t) => choices.includes(t.t)); return [...shuffle(src), ...shuffle(src)].slice(0, fam ? 10 : 14); }, [choices]); // eslint-disable-line
  const perfect = useRef(true);
  const g = useGame({ id: fam ? `tactic-${fam}` : "tactic", lives: 3, restart, onDone: (r) => { if (r.kind === "win" && perfect.current && fam !== "nudge") useStore.getState().badge("price"); onDone?.(r); } });
  const c = cards[g.step]; const flyMs = Math.max(5000, 9500 - g.step * 320); const refs = useRef([]);
  const [x, setX] = useState(0); const xr = useRef(0);
  useEffect(() => { xr.current = 0; setX(0); }, [g.step]);
  useEffect(() => { if (!g.over && g.step >= cards.length) g.finish("win"); }); // eslint-disable-line
  useEffect(() => {
    if (!c || g.fb || g.over) return; let last = performance.now(), raf;
    const step = (now) => { xr.current = Math.min(1, xr.current + (now - last) / flyMs); last = now; setX(xr.current); if (xr.current >= 1) { perfect.current = false; return g.wrong({ term: c.t, answer: T[c.t].short, why: `It got away. ${G.tacticWhy[c.t]}` }); } raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [g.step, g.fb, g.over]); // eslint-disable-line
  const tag = (i) => { if (!c || g.fb || g.over) return; const id = choices[i]; if (!id) return; g.start(); if (id === c.t) g.correct({ term: c.t, why: G.tacticWhy[c.t], el: refs.current[i], bonus: Math.round((1 - xr.current) * 60) }); else { perfect.current = false; g.wrong({ term: c.t, answer: T[c.t].short, why: G.tacticWhy[c.t] }); } };
  useEffect(() => { const h = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= choices.length) tag(n - 1); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); });

  return (
    <GameFrame g={g} title="Spot the Tactic" sub={fam ? FAM[fam] : "Nudges and price psychology"} onQuit={onQuit} hint="A reference price is anchoring. Visual emphasis is salience. Pre-selected is default." help="Tag the tactic before the card leaves the screen." keys={[[`1–${choices.length}`, "tag"], ["Space", "next"]]}>
      <div className="text-[13px] text-dim font-bold mb-2">Card {Math.min(g.step + 1, cards.length)} of {cards.length}</div>
      <div className="relative h-[250px] rounded-3xl bg-bg2 border-2 border-ink/8 overflow-hidden">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-[repeating-linear-gradient(90deg,var(--color-bg3)_0_40px,var(--color-bg4)_40px_80px)]" />
        {c && !g.over ? <div key={g.step} className="absolute top-4" style={reduced() ? { left: "50%", transform: "translateX(-50%)" } : { left: 0, transform: `translateX(calc(${(1 - x) * 100}vw * 0.9 - ${x * 380}px))`, willChange: "transform" }}><Card c={c} /></div> : null}
      </div>
      <div className={`grid gap-2.5 mt-4 ${choices.length > 5 ? "grid-cols-2 sm:grid-cols-4" : choices.length === 5 ? "grid-cols-2 sm:grid-cols-5" : "grid-cols-3"}`}>
        {choices.map((id, i) => { const isAns = g.fb && c && c.t === id; return <button key={id} ref={(el) => (refs.current[i] = el)} onClick={() => tag(i)} disabled={!!g.fb} className={`press lift rounded-2xl border-[3px] px-3 py-3 min-h-[62px] flex items-center gap-2 text-left font-display font-extrabold text-[15px] leading-tight ${isAns ? "bg-[#10382B] border-good" : "bg-bg2 border-ink/12 hov"}`}><Kbd>{i + 1}</Kbd>{T[id].short}</button>; })}
      </div>
    </GameFrame>
  );
}
