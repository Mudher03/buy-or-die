import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, shuffle } from "../lib/content";
import { Kbd } from "../ui/kit";
import { useStore } from "../lib/store";
import { sfx } from "../lib/sound";

// 6 · Map It: place invented brands on a perceptual map from their clues, then find the gap.
const QUADS = ["TL", "TR", "BL", "BR"];
const quadText = (m, q) => `${q[1] === "L" ? m.x[0] : m.x[1]}, ${q[0] === "T" ? m.y[1] : m.y[0]}`.toLowerCase();
export default function MapIt({ opts = {}, onDone, onQuit, restart }) {
  const maps = useMemo(() => shuffle(G.maps).slice(0, opts.short ? 2 : 3).map((m) => ({ ...m, brands: shuffle(m.brands) })), []); // eslint-disable-line
  // one step per brand, plus one "find the gap" step per map
  const steps = useMemo(() => maps.flatMap((m, mi) => [...m.brands.map((b, bi) => ({ mi, bi })), { mi, gap: true }]), [maps]);
  const clean = useRef(true);
  const g = useGame({ id: "map", restart, onDone: (r) => { if (r.kind === "win" && clean.current && !opts.short) useStore.getState().badge("mapper"); onDone?.(r); } });
  const st = steps[g.step]; const m = st ? maps[st.mi] : null;
  const placed = m ? m.brands.slice(0, st.gap ? 3 : st.bi + (g.fb?.ok ? 1 : 0)) : [];
  const refs = useRef({}); const [drag, setDrag] = useState(null); const [over, setOver] = useState(null);
  useEffect(() => { if (!g.over && g.step >= steps.length) g.finish("win"); }); // eslint-disable-line

  const choose = (q) => {
    if (!st || g.fb || g.over) return; g.start();
    if (st.gap) {
      if (q === m.gap) g.correct({ term: "percmap", points: 150, el: refs.current[q], why: `The gap: ${m.gapText} Once you know where you are and where you want to be, you use tactics to move.` });
      else { clean.current = false; g.wrong({ term: "percmap", answer: quadText(m, m.gap), why: `That quadrant already has a brand in it. ${m.gapText}` }); }
    } else {
      const [name, quad, clue] = m.brands[st.bi];
      if (q === quad) { sfx.drop(); g.correct({ term: "positioning", el: refs.current[q], why: `${name}: “${clue}” → ${quadText(m, quad)}. The axes are product attributes.` }); }
      else { clean.current = false; g.wrong({ term: "positioning", answer: quadText(m, quad), why: `${name}: “${clue}” Read each axis one at a time.` }); }
    }
  };
  useEffect(() => { const h = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= 4) choose(QUADS[n - 1]); }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); });
  const hit = (x, y) => QUADS.find((q) => { const el = refs.current[q]; if (!el) return false; const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }) || null;
  const down = (e) => { if (g.fb || st?.gap) return; e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); setDrag({ dx: e.clientX - r.left, dy: e.clientY - r.top, x: r.left, y: r.top }); };
  const move = (e) => { if (!drag) return; setDrag((d) => ({ ...d, x: e.clientX - d.dx, y: e.clientY - d.dy })); setOver(hit(e.clientX, e.clientY)); };
  const up = (e) => { if (!drag) return; const q = hit(e.clientX, e.clientY); setDrag(null); setOver(null); if (q) choose(q); };

  const cur = st && !st.gap ? m.brands[st.bi] : null;
  return (
    <GameFrame g={g} title="Map It" sub="Perceptual maps" onQuit={onQuit} hint="Take one axis at a time: left or right first, then top or bottom." help="Drag the brand onto the map (or press 1–4). Then find the gap." keys={[["1–4", "pick a quadrant"], ["Space", "next"]]}>
      {m && !g.over ? (
        <div className="grid lg:grid-cols-[1fr_340px] gap-5 max-w-[980px] mx-auto">
          <div>
            <div className="text-[13px] text-dim font-bold mb-2">Map {st.mi + 1} of {maps.length} · {st.gap ? "find the gap" : `brand ${st.bi + 1} of 3`}</div>
            <div className="relative pl-7 pb-7">
              <div className="grid grid-cols-2 grid-rows-2 gap-1.5 aspect-[4/3] rounded-3xl bg-line/60 p-1.5 border-2 border-ink/10">
                {QUADS.map((q, qi) => {
                  const here = placed.filter((b) => b[1] === q); const gapShown = st.gap && g.fb && q === m.gap;
                  return (
                    <button key={q} ref={(el) => (refs.current[q] = el)} onClick={() => choose(q)} disabled={!!g.fb} aria-label={`Quadrant ${qi + 1}: ${quadText(m, q)}`}
                      className={`press relative rounded-2xl border-[3px] border-dashed flex flex-col items-center justify-center gap-1.5 p-2 ${gapShown ? "border-good bg-[#10382B]" : over === q ? "border-mo bg-bg4" : "border-ink/15 bg-bg2 hov"}`}>
                      <Kbd className="absolute top-2 left-2">{qi + 1}</Kbd>
                      {here.map((b) => <span key={b[0]} className="pop px-3 py-1 rounded-full bg-mo text-line font-display font-black text-lg border-[3px] border-line">{b[0]}</span>)}
                      {gapShown ? <span className="font-display font-black text-good text-xl">THE GAP</span> : null}
                    </button>
                  );
                })}
              </div>
              <div className="absolute left-7 right-0 bottom-0 flex justify-between text-[12px] font-bold text-dim"><span>← {m.x[0]}</span><span>{m.x[1]} →</span></div>
              <div className="absolute left-0 top-0 bottom-7 flex flex-row justify-between text-[12px] font-bold text-dim [writing-mode:vertical-rl] rotate-180"><span>← {m.y[0]}</span><span>{m.y[1]} →</span></div>
            </div>
          </div>
          <div className="space-y-3">
            {cur ? (
              <div key={g.step} className="card-hi p-4 rise">
                <div className="text-[12px] font-bold text-dim">Place this brand</div>
                <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="mt-1.5 w-fit select-none touch-none cursor-grab active:cursor-grabbing px-4 py-1.5 rounded-full bg-mo text-line font-display font-black text-2xl border-[3px] border-line shadow-[0_4px_0_var(--color-line)]" style={drag ? { position: "fixed", left: drag.x, top: drag.y, zIndex: 50 } : null}>{cur[0]}</div>
                <p className="mt-3 font-display font-bold text-xl leading-snug">“{cur[2]}”</p>
              </div>
            ) : (
              <div className="card-hi p-4 rise">
                <div className="text-[12px] font-bold text-dim">Last step</div>
                <p className="mt-1 font-display font-bold text-xl leading-snug">Three brands are placed. Which quadrant is the gap?</p>
              </div>
            )}
            <div className="card p-4 text-[14px] leading-snug text-ink/90"><span className="font-bold text-mo">Perceptual map:</span> {T.percmap.def}</div>
          </div>
        </div>
      ) : null}
    </GameFrame>
  );
}
