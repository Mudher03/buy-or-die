import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { termsIn, defined, sample, shuffle, T } from "../lib/content";
import { sfx } from "../lib/sound";

// 1 · Match Rush: timed memory-match, terms ↔ definitions. Pairs found quickly keep the combo alive.
const PAIRS = 6, BOARDS = 2, FAST = 7000;
const brief = (t) => { const d = t.blankDef ? t.def : t.def; return d.length > 150 ? d.slice(0, d.lastIndexOf(" ", 146)) + "…" : d; };

export default function Match({ pool, onDone, onQuit, restart }) {
  const g = useGame({ id: pool ? "match-drill" : "match", time: 150, onDone, restart });
  const boards = useMemo(() => {
    let src = termsIn(pool).filter(defined); if (src.length < PAIRS) src = [...src, ...sample(termsIn(null).filter((t) => defined(t) && !src.includes(t)), PAIRS - src.length)];
    const chosen = sample(src, Math.min(src.length, PAIRS * BOARDS));
    return Array.from({ length: Math.ceil(chosen.length / PAIRS) }, (_, b) => shuffle(chosen.slice(b * PAIRS, b * PAIRS + PAIRS).flatMap((t) => [{ k: t.id + ":t", id: t.id, side: "term", text: t.short }, { k: t.id + ":d", id: t.id, side: "def", text: brief(t) }])));
  }, []); // eslint-disable-line
  const [b, setB] = useState(0); const cards = boards[b];
  const [open, setOpen] = useState([]); const [done, setDone] = useState({}); const [bad, setBad] = useState([]);
  const lastPair = useRef(0); const [focus, setFocus] = useState(0); const refs = useRef([]);
  const lock = useRef(false);

  const flip = (i) => {
    if (lock.current || g.over || done[cards[i].id] || open.includes(i)) return;
    g.start(); sfx.flip();
    if (open.length === 0) return setOpen([i]);
    const j = open[0]; const A = cards[j], B = cards[i]; setOpen([j, i]); lock.current = true;
    if (A.id === B.id && A.side !== B.side) {
      const now = Date.now(); const fast = now - lastPair.current < FAST; lastPair.current = now;
      setTimeout(() => {
        const t = T[A.id]; setDone((d) => ({ ...d, [A.id]: true })); setOpen([]); lock.current = false;
        g.correct({ term: A.id, why: `${t.name}: ${t.def}`, el: refs.current[i], block: false, bonus: fast ? 50 : 0 });
      }, 260);
    } else {
      setBad([j, i]);
      setTimeout(() => { setOpen([]); setBad([]); lock.current = false; }, 950);
      // a mismatch between two cards you have both seen costs the combo
      g.wrong({ term: A.side !== B.side ? (A.side === "term" ? A : B).id : undefined, block: false, hurt: false, why: A.side === B.side ? "Pair a term with its definition." : `“${(A.side === "term" ? A : B).text}” does not match that definition.` });
    }
  };
  useEffect(() => {
    if (Object.keys(done).length === cards.length / 2 && cards.length) {
      if (b + 1 < boards.length) setTimeout(() => { setB(b + 1); setDone({}); setOpen([]); setFocus(0); sfx.whoosh(); }, 700);
      else setTimeout(() => { g.addScore(Math.round(g.t / 100)); g.finish("win"); }, 700);
    }
  }, [done]); // eslint-disable-line
  useEffect(() => {
    const cols = window.innerWidth < 640 ? 3 : 4;
    const h = (e) => {
      const mv = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (mv) { e.preventDefault(); setFocus((f) => { const n = Math.max(0, Math.min(cards.length - 1, f + mv)); refs.current[n]?.focus(); return n; }); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [cards]);

  return (
    <GameFrame g={g} title="Match Rush" sub={`Board ${b + 1} of ${boards.length}`} onQuit={onQuit} help="Flip two cards: a term and its definition. Quick pairs build the combo." keys={[["← ↑ → ↓", "move"], ["Space", "flip"]]}>
      <div key={b} className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((c, i) => {
          const isOpen = open.includes(i) || done[c.id]; const isDone = done[c.id]; const isBad = bad.includes(i);
          return (
            <button key={c.k} ref={(el) => (refs.current[i] = el)} onClick={() => { setFocus(i); flip(i); }} tabIndex={i === focus ? 0 : -1} aria-label={isOpen ? `${c.side === "term" ? "Term" : "Definition"}: ${c.text}` : `Face-down card ${i + 1}`} disabled={isDone}
              className="press rise relative h-[124px] sm:h-[136px] rounded-2xl [perspective:900px]" style={{ "--i": i }}>
              <span className="absolute inset-0 block [transform-style:preserve-3d]" style={{ transform: isOpen ? "rotateY(180deg)" : "none", transition: "transform 300ms var(--ease-out)" }}>
                <span className="absolute inset-0 grid place-items-center rounded-2xl border-[3px] border-line bg-agency [backface-visibility:hidden] shadow-[0_4px_0_var(--color-line)]">
                  <span className="font-display font-black text-3xl text-line/70">?</span>
                </span>
                <span className={`absolute inset-0 grid place-items-center rounded-2xl border-[3px] p-2 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] ${isDone ? "bg-[#10382B] border-good" : isBad ? "bg-[#3D1420] border-rush" : c.side === "term" ? "bg-mo border-line text-line" : "bg-bg3 border-sage"}`}>
                  <span className={c.side === "term" ? "font-display font-extrabold text-[17px] sm:text-xl leading-tight" : "text-[12px] sm:text-[13px] leading-snug font-semibold"}>{c.text}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}
