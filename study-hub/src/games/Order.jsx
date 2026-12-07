import React, { useEffect, useMemo, useRef, useState } from "react";
import { Reorder } from "framer-motion";
import { DotsSixVertical, CaretUp, CaretDown } from "@phosphor-icons/react";
import { useGame, GameFrame } from "./GameShell";
import { G, T, shuffle } from "../lib/content";
import { Btn, Kbd } from "../ui/kit";
import { sfx } from "../lib/sound";
import { useStore } from "../lib/store";

// 4 · Put It in Order: drag the steps into order against the clock.
// Keyboard: ↑/↓ choose a step, W/S move it, Enter checks.
const label = (set, x) => (set.items ? T[x].short : x);
export default function Order({ pool, opts = {}, onDone, onQuit, restart }) {
  const sets = useMemo(() => {
    const all = G.orderSets; const want = opts.sets ? opts.sets.map((id) => all.find((s) => s.id === id)) : pool?.eps ? all.filter((s) => pool.eps.includes(s.ep)) : pool?.terms ? all.filter((s) => (s.items || []).some((x) => pool.terms.includes(x))) : shuffle(all).slice(0, 4);
    return (want.length ? want : shuffle(all).slice(0, 3)).map((s) => { const right = s.items || s.raw; let sh = shuffle(right); while (sh.every((x, i) => x === right[i])) sh = shuffle(right); return { ...s, right, start: sh }; });
  }, []); // eslint-disable-line
  const g = useGame({ id: "order", time: sets.length * 45, onDone, restart, autoNext: 1700 });
  const set = sets[g.step];
  const [items, setItems] = useState(set?.start || []); const [sel, setSel] = useState(0); const [tries, setTries] = useState(0); const [marks, setMarks] = useState(null);
  const btn = useRef(null); const busy = useRef(false);
  useEffect(() => { busy.current = false; if (set) { setItems(set.start); setSel(0); setTries(0); setMarks(null); } }, [g.step]); // eslint-disable-line
  useEffect(() => { if (!g.over && g.step >= sets.length) { g.addScore(Math.round(g.t / 100)); g.finish("win"); } }); // eslint-disable-line

  const moveSel = (d) => { const j = sel + d; if (j < 0 || j >= items.length) return; const n = [...items]; [n[sel], n[j]] = [n[j], n[sel]]; setItems(n); setSel(j); setMarks(null); sfx.click(); g.start(); };
  const check = () => {
    if (!set || g.fb || g.over || busy.current) return; g.start();
    const ok = items.map((x, i) => x === set.right[i]);
    if (ok.every(Boolean)) { busy.current = true; g.correct({ term: set.items ? set.items[0] : null, why: set.why, el: btn.current, points: 200, bonus: tries === 0 ? 150 : 0 }); (set.items || []).slice(1).forEach((id) => useStore.getState().mark(id, true)); }
    else if (tries >= 2) { busy.current = true; setItems(set.right); setMarks(set.right.map(() => true)); g.wrong({ term: set.items ? items.find((x, i) => !ok[i]) : null, answer: set.right.map((x) => label(set, x)).join(" → "), why: set.why }); }
    else { setMarks(ok); setTries(tries + 1); g.wrong({ block: false, why: `${ok.filter(Boolean).length} of ${ok.length} are in the right place. ${2 - tries} ${2 - tries === 1 ? "try" : "tries"} left.` }); }
  };
  useEffect(() => {
    const h = (e) => {
      if (g.fb || g.over) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(items.length - 1, s + 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
      else if (e.key === "s" || e.key === "S") moveSel(1); else if (e.key === "w" || e.key === "W") moveSel(-1);
      else if (e.key === "Enter") { e.preventDefault(); check(); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  return (
    <GameFrame g={g} title="Put It in Order" sub={set ? set.title : ""} onQuit={onQuit} hint={set ? `Start with what comes first: ${set.hint.toLowerCase()}.` : null} help="Drag the steps into order, then check." keys={[["↑ ↓", "select"], ["W S", "move"], ["Enter", "check"]]}>
      {set && !g.over ? (
        <div key={g.step} className="max-w-[640px] mx-auto">
          <div className="text-[13px] text-dim font-bold mb-1">Set {g.step + 1} of {sets.length}</div>
          <h2 className="text-2xl sm:text-3xl">{set.title}</h2>
          <p className="text-dim mt-1 mb-4">{set.hint}</p>
          <Reorder.Group axis="y" values={items} onReorder={(v) => { setItems(v); setMarks(null); g.start(); }} className="space-y-2.5" as="ol">
            {items.map((x, i) => (
              <Reorder.Item key={x} value={x} dragListener={!g.fb} onDragStart={() => setSel(items.indexOf(x))} as="li" whileDrag={{ scale: 1.03, boxShadow: "0 10px 0 var(--color-line)" }} transition={{ type: "spring", duration: 0.3, bounce: 0.15 }}
                className={`flex items-center gap-3 rounded-2xl border-[3px] px-3 py-3 cursor-grab active:cursor-grabbing select-none touch-none ${marks ? (marks[i] ? "bg-[#10382B] border-good" : "bg-[#3D1420] border-rush") : i === sel ? "bg-bg3 border-mo" : "bg-bg2 border-ink/12"}`} onClick={() => setSel(i)}>
                <DotsSixVertical size={22} weight="bold" className="text-dim shrink-0" aria-hidden />
                <span className="num font-display font-extrabold text-dim w-5 text-center">{i + 1}</span>
                <span className="flex-1 font-display font-extrabold text-[17px] sm:text-lg leading-tight">{label(set, x)}</span>
                <span className="flex gap-1">
                  <button aria-label={`Move ${label(set, x)} up`} disabled={i === 0 || !!g.fb} onClick={(e) => { e.stopPropagation(); setSel(i); const n = [...items]; [n[i], n[i - 1]] = [n[i - 1], n[i]]; setItems(n); setSel(i - 1); setMarks(null); }} className="press hov grid place-items-center w-9 h-9 rounded-lg bg-line/40 disabled:opacity-30"><CaretUp size={16} weight="bold" /></button>
                  <button aria-label={`Move ${label(set, x)} down`} disabled={i === items.length - 1 || !!g.fb} onClick={(e) => { e.stopPropagation(); const n = [...items]; [n[i], n[i + 1]] = [n[i + 1], n[i]]; setItems(n); setSel(i + 1); setMarks(null); }} className="press hov grid place-items-center w-9 h-9 rounded-lg bg-line/40 disabled:opacity-30"><CaretDown size={16} weight="bold" /></button>
                </span>
              </Reorder.Item>
            ))}
          </Reorder.Group>
          <div className="mt-5 flex justify-center"><span ref={btn}><Btn size="lg" v="good" onClick={check} disabled={!!g.fb}>Check order <Kbd className="!bg-line/20 !border-line/30 !text-line">Enter</Kbd></Btn></span></div>
        </div>
      ) : null}
    </GameFrame>
  );
}
