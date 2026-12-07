import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, TERMS, shuffle, sample } from "../lib/content";
import { Kbd, Bar } from "../ui/kit";
import { Toon } from "../ui/Cast";
import { LOOKS } from "../ui/chars";
import { sfx } from "../lib/sound";

// 3 · Fix the Risk: a customer walks up with a worry. Name the risk, then hand over the right fix
// before their patience runs out.
const RISKS = TERMS.filter((t) => t.group === "risks");
const FACES = ["GRANDPA", "MOM", "COUSIN", "STUDENT"];
const PATIENCE = 16000;
export default function Risk({ opts = {}, onDone, onQuit, restart }) {
  const g = useGame({ id: "risk", lives: 3, onDone, restart });
  const customers = useMemo(() => { const by = {}; shuffle(G.riskCustomers).forEach((c) => (by[c[0]] ??= []).push(c)); const two = RISKS.flatMap((r) => by[r.id].slice(0, 2)); return shuffle(two).slice(0, opts.short ? 8 : 10).map((c, i) => ({ risk: c[0], say: c[1], icon: c[2], face: FACES[i % 4], fixes: shuffle(RISKS.map((r) => r.id)) })); }, []); // eslint-disable-line
  const c = customers[g.step];
  const [phase, setPhase] = useState(0); const [left, setLeft] = useState(PATIENCE); const refs = useRef([]);
  useEffect(() => { setPhase(0); setLeft(PATIENCE); }, [g.step]);
  useEffect(() => { if (!g.over && g.step >= customers.length) g.finish("win"); }); // eslint-disable-line
  const whyOf = (r) => `${r.name}: ${r.atStake.toLowerCase()} at stake (${r.modelDef}). Fix: ${r.fixText}${r.maybe ? " (one possible answer)" : ""}.`;
  useEffect(() => {
    if (!c || g.fb || g.over) return;
    const iv = setInterval(() => setLeft((t) => { const n = t - 100; if (n <= 4000 && Math.floor(n / 1000) !== Math.floor(t / 1000) && n > 0) sfx.tick(true); if (n <= 0) { clearInterval(iv); const r = T[c.risk]; g.wrong({ term: c.risk, answer: `${r.short} risk → ${r.fixText}`, why: `The customer walked out. ${whyOf(r)}` }); return 0; } return n; }), 100);
    return () => clearInterval(iv);
  }, [g.step, g.fb, g.over, c]); // eslint-disable-line

  const choose = (idx) => {
    if (!c || g.fb || g.over) return; g.start(); const r = T[c.risk];
    if (phase === 0) {
      const id = RISKS[idx]?.id; if (!id) return;
      if (id === c.risk) { sfx.correct(g.combo); setPhase(1); }
      else g.wrong({ term: c.risk, answer: `${r.short} risk`, why: whyOf(r) });
    } else {
      const id = c.fixes[idx]; if (!id) return;
      if (id === c.risk) g.correct({ term: c.risk, why: whyOf(r), el: refs.current[idx], bonus: Math.round(left / 200) });
      else g.wrong({ term: c.risk, answer: r.fixText, why: `“${T[id].fixText}” is the fix for ${T[id].short.toLowerCase()} risk. ${whyOf(r)}` });
    }
  };
  useEffect(() => { const h = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= 5) choose(n - 1); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); });

  const mood = g.fb ? (g.fb.ok ? "celebrate" : "angry") : left < 5000 ? "panic" : "think";
  return (
    <GameFrame g={g} title="Fix the Risk" sub="Name the risk, then hand over the fix" onQuit={onQuit} hint="Ask what is at stake: money, the job it does, the body, what others think, or how they feel about themselves." help="Step 1: name the risk. Step 2: hand the customer the right fix." keys={[["1–5", "choose"], ["Space", "next"]]}>
      {c && !g.over ? (
        <div className="max-w-[900px] mx-auto">
          <div className="flex items-center justify-between text-[13px] text-dim font-bold mb-2"><span>Customer {g.step + 1} of {customers.length}</span><span>Patience</span></div>
          <Bar pct={left / PATIENCE} color={left < 5000 ? "var(--color-rush)" : "var(--color-good)"} h={10} label="Customer patience" />
          <div key={g.step} className="flex items-end gap-3 sm:gap-6 mt-4">
            <div className="rise shrink-0"><Toon who={c.face} look={{ ...LOOKS[c.face], item: "none" }} pose={mood} size={210} label="Customer" /></div>
            <div className="flex-1 mb-10 pop">
              <div className="relative rounded-3xl bg-ink text-line px-5 py-4 border-[3px] border-line shadow-[0_5px_0_var(--color-line)]">
                <span className="text-3xl mr-2" aria-hidden>{c.icon}</span>
                <span className="font-display font-extrabold text-xl sm:text-2xl leading-snug">“{c.say}”</span>
                <span aria-hidden className="absolute -left-3 bottom-6 w-6 h-6 bg-ink border-l-[3px] border-b-[3px] border-line rotate-45" />
              </div>
            </div>
          </div>
          <h2 className="text-lg mt-1 mb-2.5">{phase === 0 ? "1. Which risk is this?" : <>2. <span className="text-good">{T[c.risk].name}.</span> Now hand over the fix.</>}</h2>
          {phase === 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {RISKS.map((r, i) => <button key={r.id} onClick={() => choose(i)} disabled={!!g.fb} className="press hov lift rounded-2xl border-[3px] border-ink/12 bg-bg2 px-3 py-3 min-h-[64px] flex items-center gap-2 font-display font-extrabold text-[16px] text-left"><Kbd>{i + 1}</Kbd>{r.short}</button>)}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-2.5">
              {c.fixes.map((id, i) => <button key={id} ref={(el) => (refs.current[i] = el)} onClick={() => choose(i)} disabled={!!g.fb} className="press hov lift rise rounded-2xl border-[3px] border-ink/12 bg-bg2 px-4 py-3 min-h-[60px] flex items-center gap-3 font-semibold text-[16px] text-left leading-snug" style={{ "--i": i }}><Kbd>{i + 1}</Kbd>{T[id].fixText}</button>)}
            </div>
          )}
        </div>
      ) : null}
    </GameFrame>
  );
}
