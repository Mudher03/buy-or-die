import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, shuffle } from "../lib/content";
import { Kbd, Bar } from "../ui/kit";
import { Toon } from "../ui/Cast";
import { useStore } from "../lib/store";
import { sfx } from "../lib/sound";

// 9 · Confusion Duel: a fighting-game bout between look-alike terms.
// A statement drops in. Send it to the term it belongs to. Right = Mo lands a hit. Wrong = Mo takes one.
const SIDE_COLORS = ["var(--color-sage)", "var(--color-rush)", "var(--color-good)"];
export default function Duel({ pool, opts = {}, onDone, onQuit, restart }) {
  const bouts = useMemo(() => {
    const all = G.duels; const want = opts.duels ? opts.duels.map((id) => all.find((d) => d.id === id)) : pool?.eps ? all.filter((d) => pool.eps.includes(d.ep)) : pool?.terms ? all.filter((d) => d.sides.some((s) => pool.terms.includes(s))) : shuffle(all).slice(0, 2);
    return (want.length ? want : shuffle(all).slice(0, 2)).slice(0, 3);
  }, []); // eslint-disable-line
  const rounds = useMemo(() => bouts.flatMap((d, di) => shuffle(d.rounds).slice(0, bouts.length > 2 ? 5 : 6).map(([text, side]) => ({ di, text, side }))), [bouts]);
  const flawless = useRef({});
  const g = useGame({ id: "duel", lives: 4, restart, onDone: (r) => { if (bouts.some((d, di) => d.id === "psy-beh" && flawless.current[di] !== false) && r.kind === "win") useStore.getState().badge("mind"); onDone?.(r); } });
  const r = rounds[g.step]; const d = r ? bouts[r.di] : null; const refs = useRef([]);
  const PER = 9000; const [left, setLeft] = useState(PER);
  useEffect(() => setLeft(PER), [g.step]);
  useEffect(() => { if (!g.over && g.step >= rounds.length) g.finish("win", { headline: "K.O.!" }); }); // eslint-disable-line
  const names = d ? d.sides.map((s, i) => (d.labels ? d.labels[i] : T[s].short)) : [];
  const whyOf = (si) => (d.generic ? d.hook : `${T[d.sides[si]].short}: ${T[d.sides[si]].idea || T[d.sides[si]].def}`);
  const miss = (why) => { flawless.current[r.di] = false; g.wrong({ term: d.sides[r.side], answer: names[r.side], why }); };
  useEffect(() => {
    if (!r || g.fb || g.over) return;
    const iv = setInterval(() => setLeft((t) => { const n = t - 100; if (n <= 3000 && Math.floor(n / 1000) !== Math.floor(t / 1000) && n > 0) sfx.tick(true); if (n <= 0) { clearInterval(iv); miss(`Too slow. ${whyOf(r.side)}`); return 0; } return n; }), 100);
    return () => clearInterval(iv);
  }, [g.step, g.fb, g.over]); // eslint-disable-line
  const send = (si) => { if (!r || g.fb || g.over || si >= d.sides.length) return; g.start(); if (si === r.side) { g.correct({ term: d.sides[si], why: whyOf(si), el: refs.current[si], bonus: Math.round(left / 150) }); sfx.hit(); } else miss(whyOf(r.side)); };
  useEffect(() => { const h = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= 3) return send(n - 1); if (d?.sides.length === 2) { if (e.key === "ArrowLeft") send(0); if (e.key === "ArrowRight") send(1); } }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); });

  const foeHp = rounds.length - g.right; const boutStart = r ? rounds.findIndex((x) => x.di === r.di) : 0;
  return (
    <GameFrame g={g} title="Confusion Duel" sub={d ? names.join(" vs ") : ""} onQuit={onQuit} hint={d ? d.hook : null} help="Send each statement to the term it belongs to." keys={[[d?.sides.length === 2 ? "← →  or  1 2" : "1 2 3", "send"], ["Space", "next"]]} accent="var(--color-rush)">
      {r && !g.over ? (
        <div className="max-w-[900px] mx-auto">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div><div className="flex justify-between text-[12px] font-bold"><span className="text-mo font-display text-base">MO</span><span className="num text-dim">{g.lives} / 4</span></div><Bar pct={g.lives / 4} color="var(--color-good)" h={14} className="border-2 border-line" label="Mo's health" /></div>
            <div className="font-display font-black text-2xl text-rush">VS</div>
            <div><div className="flex justify-between text-[12px] font-bold"><span className="num text-dim">{foeHp} / {rounds.length}</span><span className="text-rush font-display text-base">THE MIX-UP</span></div><Bar pct={foeHp / rounds.length} color="var(--color-rush)" h={14} className="border-2 border-line [&>div]:origin-right" label="Opponent health" /></div>
          </div>
          <div className="flex items-end justify-between mt-2 h-[170px]">
            <div style={{ transform: g.fb?.ok ? "translateX(40px)" : "none", transition: "transform 180ms var(--ease-out)" }}><Toon who="MO" pose={g.fb ? (g.fb.ok ? "point" : "shocked") : "angry"} size={165} /></div>
            <div key={g.step} className="pop flex-1 mx-2 sm:mx-6 mb-6 text-center">
              {g.step === boutStart ? <div className="text-[13px] font-bold text-gold mb-1">Round {r.di + 1}: {names.join(" vs ")}</div> : null}
              <div className="rounded-3xl bg-ink text-line border-[3px] border-line shadow-[0_6px_0_var(--color-line)] px-4 py-5 font-display font-extrabold text-xl sm:text-2xl leading-snug">{r.text}</div>
              <Bar pct={left / PER} color={left < 3000 ? "var(--color-rush)" : "var(--color-sage)"} h={8} className="mt-2.5" label="Time to answer" />
            </div>
            <div style={{ transform: g.fb && !g.fb.ok ? "translateX(-40px)" : "none", transition: "transform 180ms var(--ease-out)" }}><Toon who="ROBOMO" pose={g.fb ? (g.fb.ok ? "groan" : "smug") : "angry"} size={165} flip label="The Mix-Up, Mo's confused double" /></div>
          </div>
          <div className={`grid gap-3 mt-3 ${d.sides.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {d.sides.map((s, si) => { const isAns = g.fb && si === r.side; return (
              <button key={s} ref={(el) => (refs.current[si] = el)} onClick={() => send(si)} disabled={!!g.fb} className={`press lift rounded-2xl border-[3px] px-3 py-4 min-h-[76px] flex flex-col items-center justify-center gap-1.5 font-display font-black text-lg sm:text-xl leading-tight text-center ${isAns ? "bg-[#10382B] border-good" : "bg-bg2 hov"}`} style={isAns ? null : { borderColor: SIDE_COLORS[si] }}>
                <Kbd>{d.sides.length === 2 ? (si ? "→" : "←") : si + 1}</Kbd>{names[si]}
              </button>); })}
          </div>
        </div>
      ) : null}
    </GameFrame>
  );
}
