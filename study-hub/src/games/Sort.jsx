import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, shuffle, pick } from "../lib/content";
import { Kbd } from "../ui/kit";
import { sfx } from "../lib/sound";
import { reduced } from "../lib/fx";

// 2 · Sort It: cards fall, you drag each into its bucket before it hits the floor.
// Keyboard: number keys send the falling card to that bucket. Clicking a bucket works too.
const PER_RUN = 14;
export default function Sort({ pool, opts = {}, onDone, onQuit, restart }) {
  const free = !opts.sets && !pool; // arcade play: you may pick the set
  const set = useMemo(() => {
    const all = G.sortSets; const want = opts.sets ? all.filter((s) => opts.sets.includes(s.id)) : pool?.eps ? all.filter((s) => pool.eps.includes(s.ep)) : pool?.terms ? all.filter((s) => s.buckets.some((b) => pool.terms.includes(b))) : all;
    const chosen = free ? all.find((x) => x.id === sessionStorage.getItem("bod-sort-set")) : null; // the set picked from the chips below
    return chosen || pick(want.length ? want : all);
  }, []); // eslint-disable-line
  const choose = (id) => { if (id) sessionStorage.setItem("bod-sort-set", id); else sessionStorage.removeItem("bod-sort-set"); restart?.(); };
  const cards = useMemo(() => shuffle(set.items).slice(0, PER_RUN), [set]);
  const g = useGame({ id: `sort-${set.id}`, lives: 3, onDone, restart, autoNext: 900 });
  const i = g.step; const card = cards[i];
  const fallMs = Math.max(5200, 10500 - i * 380) * (set.buckets.length > 5 ? 1.25 : 1);
  const [drag, setDrag] = useState(null); const [over, setOver] = useState(null);
  const bucketRefs = useRef([]); const cardRef = useRef(null); const field = useRef(null);
  const [y, setY] = useState(0); const raf = useRef(0); const t0 = useRef(0); const yRef = useRef(0); const paused = !!g.fb || !!drag || g.over || (free && !g.started); // in the arcade the first card waits while you pick a set

  useEffect(() => { if (!g.over && i >= cards.length) g.finish("win"); }); // eslint-disable-line
  useEffect(() => { yRef.current = 0; setY(0); setDrag(null); }, [i]);
  // fall: progress 0 → 1 over fallMs, paused while dragging or reading feedback
  useEffect(() => {
    if (paused || !card) return; let last = performance.now();
    const step = (now) => { const dt = now - last; last = now; yRef.current = Math.min(1, yRef.current + dt / fallMs); setY(yRef.current); if (yRef.current >= 1) return land(null); raf.current = requestAnimationFrame(step); };
    raf.current = requestAnimationFrame(step); return () => cancelAnimationFrame(raf.current);
  }, [paused, i, fallMs]); // eslint-disable-line

  const whyFor = (b) => { const t = T[b]; return t.idea || t.def ? `${t.short}: ${t.idea || t.def}` : `That line positions the brand by ${t.short.toLowerCase()}.`; };
  function land(bi) {
    if (!card || g.fb || g.over) return; cancelAnimationFrame(raf.current); g.start();
    const right = card[1]; const chosen = bi === null ? null : set.buckets[bi];
    if (chosen === right) { sfx.drop(); g.correct({ term: right, why: `“${card[0]}” → ${whyFor(right)}`, el: bucketRefs.current[bi] }); }
    else g.wrong({ term: right, answer: T[right].short, why: bi === null ? `It hit the floor. “${card[0]}” → ${whyFor(right)}` : `“${card[0]}” → ${whyFor(right)}` });
  }
  useEffect(() => {
    const h = (e) => { const n = parseInt(e.key, 10); if (n >= 1 && n <= set.buckets.length) land(n - 1); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });
  // pointer drag
  const hit = (x, yy) => bucketRefs.current.findIndex((el) => { if (!el) return false; const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && yy >= r.top - 12 && yy <= r.bottom + 12; });
  const down = (e) => { if (g.fb) return; e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); setDrag({ dx: e.clientX - r.left, dy: e.clientY - r.top, x: r.left, y: r.top, w: r.width }); g.start(); };
  const move = (e) => { if (!drag) return; setDrag((d) => ({ ...d, x: e.clientX - d.dx, y: e.clientY - d.dy })); setOver(hit(e.clientX, e.clientY)); };
  const up = (e) => { if (!drag) return; const bi = hit(e.clientX, e.clientY); setDrag(null); setOver(null); if (bi >= 0) land(bi); };

  const H = 300;
  return (
    <GameFrame g={g} title="Sort It" sub={set.title} onQuit={onQuit} hint={card ? `Ask: what does “${card[0]}” describe?` : null} help={`Drag the card into the right bucket before it lands. ${set.note || ""}`} keys={[[`1–${set.buckets.length}`, "drop in bucket"], ["Space", "next"]]}>
      {free && !g.started && !g.over ? (
        <div className="mb-3">
          <div className="text-[13px] font-bold text-dim mb-1.5">Pick what to tell apart</div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => choose(null)} className={`press hov rounded-full px-3 py-1.5 text-[13px] font-bold border-2 ${sessionStorage.getItem("bod-sort-set") ? "border-ink/15 bg-bg2" : "border-mo bg-bg3 text-mo"}`}>Surprise me</button>
            {G.sortSets.map((x) => <button key={x.id} onClick={() => choose(x.id)} aria-pressed={x.id === set.id} className={`press hov rounded-full px-3 py-1.5 text-[13px] font-bold border-2 ${x.id === set.id ? "border-mo bg-bg3 text-mo" : "border-ink/15 bg-bg2"}`}>{x.title}</button>)}
          </div>
        </div>
      ) : null}
      <div className="flex items-center justify-between text-[13px] text-dim font-bold mb-2"><span>Card {Math.min(i + 1, cards.length)} of {cards.length}</span><span>{set.title}</span></div>
      <div ref={field} className="relative rounded-3xl bg-bg2 border-2 border-ink/8 overflow-hidden" style={{ height: H }}>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(45deg,var(--color-rush)_0_12px,var(--color-line)_12px_24px)] opacity-80" />
        {card && !g.over ? (
          <div key={i} ref={cardRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            className="absolute left-1/2 w-[min(88%,440px)] select-none touch-none cursor-grab active:cursor-grabbing rounded-2xl border-[3px] border-line bg-ink text-line px-5 py-4 text-center font-display font-extrabold text-xl sm:text-2xl leading-tight shadow-[0_6px_0_var(--color-line)]"
            style={drag ? { position: "fixed", left: drag.x, top: drag.y, width: drag.w, zIndex: 50, transform: "rotate(-2deg) scale(1.03)" } : { top: 10, transform: `translate(-50%, ${y * (H - 110)}px)` }}>
            {card[0]}
          </div>
        ) : null}
      </div>
      <div className={`grid gap-2.5 mt-3 ${set.buckets.length > 5 ? "grid-cols-2 sm:grid-cols-4" : set.buckets.length === 5 ? "grid-cols-2 sm:grid-cols-5" : set.buckets.length === 4 ? "grid-cols-2 sm:grid-cols-4" : set.buckets.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {set.buckets.map((b, bi) => {
          const isAns = g.fb && card && card[1] === b;
          return (
            <button key={b} ref={(el) => (bucketRefs.current[bi] = el)} onClick={() => land(bi)} disabled={!!g.fb}
              className={`press min-h-[76px] rounded-2xl border-[3px] border-dashed px-2 py-2.5 flex flex-col items-center justify-center gap-1 text-center font-display font-extrabold text-[15px] leading-tight ${isAns ? "border-good bg-[#10382B]" : over === bi ? "border-mo bg-bg4" : "border-ink/25 bg-bg2 hov"}`}>
              <Kbd>{bi + 1}</Kbd>{T[b].short}
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}
