import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { shuffle, T, EPS } from "../lib/content";
import { Kbd, Bar } from "../ui/kit";
import { Toon } from "../ui/Cast";
import { sfx } from "../lib/sound";

// The multiple-choice engine behind Sprint, Survival, Who Am I?, Generation Guess, the Daily Challenge,
// every mini-boss and the Final Boss. Options are always named by the term; number keys only pick a position.
export function Quiz({ id, title, sub, qs, next, count = null, lives = 0, time = 0, perQ = 0, autoNext, starsAt, boss = null, fixedOptions = false, renderPrompt, accent, onDone, onQuit, restart, endExtra, help }) {
  const g = useGame({ id, lives, time, onDone, starsAt, restart, autoNext });
  const list = useRef(qs ? [...qs] : []);
  const q = useMemo(() => {
    if (next && !list.current[g.step]) list.current[g.step] = next(g.step, list.current);
    const raw = list.current[g.step]; if (!raw) return null;
    return { ...raw, options: fixedOptions ? raw.options : shuffle(raw.options) };
  }, [g.step]); // eslint-disable-line
  const total = count ?? (qs ? qs.length : null);
  const refs = useRef([]);
  const [picked, setPicked] = useState(null);
  const [qt, setQt] = useState(perQ * 1000);
  const bossHp = boss ? Math.max(0, boss.hp - g.right - (boss.bonusHits?.current || 0)) : 0;

  useEffect(() => { setPicked(null); setQt(perQ * 1000); }, [g.step, perQ]);
  useEffect(() => { if (!g.over && ((total !== null && g.step >= total) || !q || (boss && bossHp <= 0))) g.finish("win", boss ? { headline: "BOSS DEFEATED!", bonusXp: 150 } : {}); }); // eslint-disable-line

  const answer = (i) => {
    if (!q || g.fb || g.over || picked !== null) return;
    const opt = q.options[i]; if (opt === undefined) return;
    setPicked(i); g.start();
    if (opt === q.answer) { const speed = perQ ? Math.round((qt / (perQ * 1000)) * 50) : 0; if (boss && g.combo + 1 >= 6 && boss.bonusHits) boss.bonusHits.current += 1; g.correct({ term: q.term, why: q.why, el: refs.current[i], bonus: speed }); if (boss) sfx.hit(); }
    else g.wrong({ term: q.term, why: q.why, answer: q.answer });
  };
  // per-question countdown
  useEffect(() => {
    if (!perQ || g.fb || g.over || !q) return;
    const iv = setInterval(() => setQt((t) => { const n = t - 100; if (n <= 3000 && Math.floor(n / 1000) !== Math.floor(t / 1000) && n > 0) sfx.tick(true); if (n <= 0) { clearInterval(iv); setPicked(-1); g.wrong({ term: q.term, why: q.why, answer: q.answer }); return 0; } return n; }), 100);
    return () => clearInterval(iv);
  }, [g.step, g.fb, g.over, perQ, q]); // eslint-disable-line
  useEffect(() => {
    const h = (e) => { if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return; const n = parseInt(e.key, 10); if (n >= 1 && n <= 9) answer(n - 1); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const wrongOpt = q ? q.options.find((o) => o !== q.answer) : null;
  const hint = q ? (q.hint || `It isn't “${wrongOpt}”. ${q.term && T[q.term] ? `Think about ${EPS[T[q.term].ep - 1].topic}.` : ""}`) : null;
  return (
    <GameFrame g={g} title={title} sub={sub} onQuit={onQuit} hint={hint} accent={accent} endExtra={endExtra} help={help} keys={[[`1–${q ? q.options.length : 4}`, "answer"], ["Space", "next"]]}>
      {boss ? (
        <div className="flex items-end gap-4 mb-4">
          <Toon who="BOSS" size={150} hurt={g.fb?.ok ? 1 : 0} talk={g.fb && !g.fb.ok ? 1 : 0} label="The Exam Boss" />
          <div className="flex-1 pb-3">
            <div className="flex justify-between text-sm font-bold"><span className="font-display text-lg">THE EXAM BOSS</span><span className="num text-dim">{bossHp} / {boss.hp} HP</span></div>
            <Bar pct={bossHp / boss.hp} color="var(--color-rush)" h={18} className="mt-1 border-2 border-line" label="Boss health" />
            <p className="text-[13px] text-dim mt-1.5">Every correct answer is a hit. A combo of 6 or more hits twice.</p>
          </div>
          <Toon who="MO" size={130} pose={g.fb?.ok ? "celebrate" : g.fb ? "shocked" : "point"} flip />
        </div>
      ) : null}
      {q && !g.over ? (
        <div key={g.step} className="max-w-[820px] mx-auto">
          <div className="flex items-center justify-between text-[13px] text-dim font-bold mb-2">
            <span>{total !== null ? `Question ${Math.min(g.step + 1, total)} of ${total}` : `Question ${g.step + 1}`}</span>
            {q.ep ? <span className="chip" style={{ color: EPS[q.ep - 1].accent }}>EP{q.ep} · {EPS[q.ep - 1].topic}</span> : null}
          </div>
          {perQ ? <Bar pct={qt / (perQ * 1000)} color={qt < 3000 ? "var(--color-rush)" : "var(--color-sage)"} h={8} className="mb-3" label="Time for this question" /> : null}
          <div className="card-hi p-5 sm:p-6 rise">
            {renderPrompt ? renderPrompt(q, g) : <p className="font-display font-bold text-[21px] sm:text-2xl leading-snug">{q.prompt}</p>}
          </div>
          <div className={`grid gap-3 mt-4 ${q.options.length > 4 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {q.options.map((o, i) => {
              const done = picked !== null || g.fb; const isAns = o === q.answer; const mine = picked === i;
              const cls = done ? (isAns ? "bg-[#10382B] border-good text-ink" : mine ? "bg-[#3D1420] border-rush text-ink" : "bg-bg2 border-ink/8 text-dim") : "bg-bg2 border-ink/12 hov lift";
              return (
                <button key={o} ref={(el) => (refs.current[i] = el)} disabled={!!done} onClick={() => answer(i)}
                  className={`press rise text-left flex items-center gap-3 rounded-2xl border-[3px] px-4 py-3.5 min-h-[60px] font-semibold text-[17px] leading-snug ${cls}`} style={{ "--i": i + 1 }}>
                  <Kbd>{i + 1}</Kbd><span className="flex-1">{o}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </GameFrame>
  );
}
