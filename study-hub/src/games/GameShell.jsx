import React, { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Fire, SpeakerHigh, SpeakerSlash, X, Timer, Trophy, ArrowClockwise, Lightning } from "@phosphor-icons/react";
import { useStore } from "../lib/store";
import { sfx } from "../lib/sound";
import { burst, party, fireworks, shake } from "../lib/fx";
import { T } from "../lib/content";
import { Toon, Speech } from "../ui/Cast";
import { Btn, Kbd, Bar, Stars } from "../ui/kit";

const fresh = (lives, time) => ({ score: 0, combo: 0, maxCombo: 0, lives, right: 0, wrong: 0, t: time * 1000, fb: null, note: null, over: null, step: 0, wrongRun: 0, misses: [], mood: "idle", started: false, result: null });
export const multOf = (combo) => Math.min(5, 1 + Math.floor(combo / 3));

// Shared game state: score, combo multiplier, hearts, clock, feedback strip, XP and personal bests.
export function useGame({ id, lives = 0, time = 0, onDone, autoNext = 1150, starsAt = null, restart }) {
  const [s, setS] = useState(() => fresh(lives, time));
  const ref = useRef(s); ref.current = s;
  const stage = useRef(null);
  const store = useStore;
  const pendingOver = useRef(null);

  const finish = useCallback((kind = "win", extra = {}) => {
    const cur = ref.current; if (cur.over) return;
    const total = cur.right + cur.wrong; const acc = total ? cur.right / total : 0;
    const xp = Math.round(cur.right * 4 + cur.maxCombo * 2 + (kind === "win" ? 20 : 5) + (extra.bonusXp || 0));
    const st = store.getState();
    const record = st.best(id, cur.score);
    st.addXp(xp); st.played();
    if (cur.maxCombo >= 10) st.badge("combo");
    const stars = starsAt ? (acc >= starsAt[2] ? 3 : acc >= starsAt[1] ? 2 : acc >= starsAt[0] ? 1 : 0) : null;
    const result = { kind, score: cur.score, right: cur.right, wrong: cur.wrong, acc, maxCombo: cur.maxCombo, xp, record, stars, misses: [...new Set(cur.misses)], ...extra };
    if (kind === "win" || record) { sfx.win(); (record ? fireworks : party)(); if (record) setTimeout(sfx.record, 700); } else sfx.lose();
    setS((p) => ({ ...p, over: kind, fb: null, result }));
    onDone?.(result);
  }, [id, onDone, starsAt]);

  // clock (pauses while a wrong-answer explanation is on screen, so reading the "why" is never punished)
  useEffect(() => {
    if (!time) return;
    const iv = setInterval(() => {
      const c = ref.current; if (c.over || !c.started || (c.fb && !c.fb.ok)) return;
      const t = c.t - 100;
      if (t <= 5000 && Math.floor(t / 1000) !== Math.floor(c.t / 1000) && t > 0) sfx.tick(true);
      if (t <= 0) { setS((p) => ({ ...p, t: 0 })); finish("time"); } else setS((p) => ({ ...p, t }));
    }, 100);
    return () => clearInterval(iv);
  }, [time, finish]);

  const advance = useCallback(() => { if (pendingOver.current) { const k = pendingOver.current; pendingOver.current = null; finish(k); return; } setS((p) => (p.fb ? { ...p, fb: null, step: p.step + 1, mood: "idle" } : p)); }, [finish]);
  const timer = useRef(0);
  const armAuto = (ms) => { clearTimeout(timer.current); if (ms) timer.current = setTimeout(advance, ms); };
  useEffect(() => () => clearTimeout(timer.current), []);

  const api = {
    ...s, id, stage, hearts: lives, clock: time, mult: multOf(s.combo), finish, advance,
    start: () => setS((p) => (p.started ? p : { ...p, started: true })),
    // points are multiplied by the combo multiplier. `block:false` shows the why without pausing play.
    correct: ({ term, why, points = 100, el, block = true, bonus = 0 } = {}) => {
      const c = ref.current; if (c.over) return;
      const combo = c.combo + 1; const gain = Math.round(points * multOf(combo) + bonus);
      store.getState().mark(term, true); sfx.correct(combo); burst(el || stage.current, 18 + Math.min(combo, 10) * 3);
      if (combo % 5 === 0) { shake(stage.current); setTimeout(() => sfx.combo(combo), 120); }
      setS((p) => ({ ...p, started: true, combo, maxCombo: Math.max(p.maxCombo, combo), right: p.right + 1, score: p.score + gain, wrongRun: 0, mood: "cheer", fb: block ? { ok: true, why, gain } : p.fb, note: block ? p.note : { ok: true, why, gain, k: Date.now() } }));
      if (block) armAuto(autoNext);
      return gain;
    },
    wrong: ({ term, why, answer, block = true, hurt = true } = {}) => {
      const c = ref.current; if (c.over) return;
      store.getState().mark(term, false); (lives && hurt ? sfx.hurt : sfx.wrong)(); shake(stage.current);
      const left = lives && hurt ? c.lives - 1 : c.lives;
      if (lives && left <= 0) pendingOver.current = "lose";
      clearTimeout(timer.current);
      setS((p) => ({ ...p, started: true, combo: 0, wrong: p.wrong + 1, lives: left, wrongRun: p.wrongRun + 1, misses: term ? [...p.misses, term] : p.misses, mood: "cry", fb: block ? { ok: false, why, answer } : p.fb, note: block ? p.note : { ok: false, why, answer, k: Date.now() } }));
      if (!block && lives && left <= 0) setTimeout(() => { pendingOver.current = null; finish("lose"); }, 900);
    },
    addScore: (n) => setS((p) => ({ ...p, score: p.score + n })),
    restart: () => { pendingOver.current = null; clearTimeout(timer.current); if (restart) restart(); else setS(fresh(lives, time)); },
  };
  return api;
}

// ── HUD + stage + the "why" strip (which never moves) + end screen
export function GameFrame({ g, title, sub, children, onQuit, hint, help, boss, accent = "var(--color-mo)", endExtra, keys }) {
  const mute = useStore((x) => x.mute); const setMute = useStore((x) => x.set);
  const best = useStore((x) => x.bests[g.id] || 0);

  useEffect(() => {
    const h = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") { if (e.key === "Escape") e.target.blur(); if (!(e.key === "Enter" && g.fb)) return; }
      if (e.key === "m" || e.key === "M") setMute({ mute: !useStore.getState().mute });
      else if (e.key === "Escape") onQuit?.();
      else if ((e.key === " " || e.key === "Enter") && g.over) { e.preventDefault(); if (g.result?.onFix) g.result.onFix(); else if (g.result?.cleared) onQuit?.(); else g.restart(); }
      else if ((e.key === " " || e.key === "Enter") && g.fb) { e.preventDefault(); g.advance(); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const total = g.right + g.wrong;
  const low = g.t <= 5000;
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <div className="sticky top-0 z-20 bg-bg/92 backdrop-blur border-b-2 border-ink/8">
        <div className="mx-auto max-w-[1100px] px-3 sm:px-5 h-[60px] flex items-center gap-2 sm:gap-4">
          <button aria-label="Quit game (Escape)" onClick={onQuit} className="press hov grid place-items-center w-10 h-10 rounded-xl bg-bg3 shrink-0"><X size={20} weight="bold" /></button>
          <div className="min-w-0 hidden sm:block">
            <div className="font-display font-extrabold text-[17px] truncate leading-tight">{title}</div>
            {sub ? <div className="text-[12px] text-dim truncate leading-tight">{sub}</div> : null}
          </div>
          <div className="flex-1" />
          {g.combo >= 2 ? (
            <div key={g.combo} className="pop flex items-center gap-1 px-2.5 h-9 rounded-xl font-display font-extrabold num" style={{ background: g.mult > 1 ? "var(--color-rush)" : "var(--color-bg3)", color: g.mult > 1 ? "var(--color-line)" : "var(--color-ink)" }} aria-label={`Combo ${g.combo}, multiplier ${g.mult}`}>
              <Fire size={18} weight="fill" /> {g.combo}{g.mult > 1 ? <span className="ml-1 text-[13px]">×{g.mult}</span> : null}
            </div>
          ) : null}
          {g.hearts ? (
            <div className="flex gap-0.5" role="img" aria-label={`${g.lives} lives left`}>
              {Array.from({ length: g.hearts }, (_, i) => <Heart key={i} size={24} weight="fill" color={i < g.lives ? "var(--color-rush)" : "var(--color-bg4)"} />)}
            </div>
          ) : null}
          {g.clock ? (
            <div className={`flex items-center gap-1.5 px-2.5 h-9 rounded-xl font-display font-extrabold num ${low ? "bg-rush text-line" : "bg-bg3"}`} role="timer" aria-label={`${Math.ceil(g.t / 1000)} seconds left`}>
              <Timer size={18} weight="bold" /> {Math.ceil(g.t / 1000)}
            </div>
          ) : null}
          <div className="text-right leading-none">
            <div className="font-display font-extrabold text-xl num" aria-label={`Score ${g.score}`}>{g.score.toLocaleString()}</div>
            <div className="text-[11px] text-dim num mt-0.5">best {Math.max(best, 0).toLocaleString()}</div>
          </div>
          <button aria-label={mute ? "Unmute (M)" : "Mute (M)"} aria-pressed={mute} onClick={() => setMute({ mute: !mute })} className="press hov grid place-items-center w-10 h-10 rounded-xl bg-bg3 shrink-0">{mute ? <SpeakerSlash size={20} weight="bold" /> : <SpeakerHigh size={20} weight="bold" />}</button>
        </div>
        {g.clock ? <div className="h-1.5 bg-line/60"><div className="h-full origin-left" style={{ transform: `scaleX(${g.t / (g.clock * 1000)})`, background: low ? "var(--color-rush)" : accent, transition: "transform 100ms linear" }} /></div> : null}
      </div>

      <div ref={g.stage} className="flex-1 mx-auto w-full max-w-[1100px] px-3 sm:px-5 pt-5 pb-48">
        {g.over ? <EndScreen g={g} title={title} extra={endExtra} onQuit={onQuit} /> : children}
      </div>

      {!g.over ? <WhyStrip g={g} hint={hint} help={help} keys={keys} /> : null}
    </div>
  );
}

function WhyStrip({ g, hint, help, keys }) {
  const fb = g.fb; const [note, setNote] = useState(null);
  useEffect(() => { if (!g.note) return; setNote(g.note); const t = setTimeout(() => setNote(null), 4200); return () => clearTimeout(t); }, [g.note]);
  const show = fb || note;
  const stuck = !fb && g.wrongRun >= 2 && hint;
  return (
    <div className="fixed bottom-0 inset-x-0 z-20 pointer-events-none">
      <div className="mx-auto max-w-[1100px] px-3 sm:px-5 pb-3 flex items-end gap-3">
        <div className="hidden sm:block w-[92px] shrink-0">
          {stuck ? <Toon who="SAGE" pose="think" size={92} talk={1} /> : <Toon who="RUSH" pose={g.mood === "cheer" ? "celebrate" : g.mood === "cry" ? "cry" : g.combo >= 5 ? "flare" : "neutral"} size={92} />}
        </div>
        <div className="flex-1 min-w-0 pointer-events-auto" aria-live="polite">
          {show ? (
            <div className={`rounded-2xl border-[3px] px-4 py-3 ${show.ok ? "bg-[#10382B] border-good" : "bg-[#3D1420] border-rush"}`}>
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className={`font-display font-extrabold text-[15px] ${show.ok ? "text-good" : "text-[#FF8A8A]"}`}>
                    {show.ok ? <>Correct{show.gain ? <span className="num"> +{show.gain}</span> : null}</> : show.answer ? <>Not quite. Answer: <span className="text-ink">{show.answer}</span></> : "Not quite."}
                  </div>
                  {show.why ? <p className="text-[15px] leading-snug text-ink mt-0.5">{show.why}</p> : null}
                </div>
                {fb ? <Btn v={fb.ok ? "good" : "primary"} size="sm" onClick={g.advance} silent>Next <Kbd className="!bg-line/20 !border-line/30 !text-line">Space</Kbd></Btn> : null}
              </div>
            </div>
          ) : stuck ? (
            <Speech who="SAGE">Hmm… let's think. {hint}</Speech>
          ) : (
            <div className="rounded-2xl bg-bg2/95 border-2 border-ink/8 px-4 py-2.5 text-[13px] text-dim flex flex-wrap items-center gap-x-4 gap-y-1">
              {help ? <span className="text-ink/90">{help}</span> : null}
              {(keys || [["1–4", "answer"], ["Space", "next"]]).map(([k, v]) => <span key={k} className="inline-flex items-center gap-1.5"><Kbd>{k}</Kbd>{v}</span>)}
              <span className="inline-flex items-center gap-1.5"><Kbd>M</Kbd>mute</span><span className="inline-flex items-center gap-1.5"><Kbd>Esc</Kbd>quit</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const HEAD = { win: ["LEVEL CLEAR!", "var(--color-good)"], lose: ["GAME OVER", "var(--color-rush)"], time: ["TIME!", "var(--color-mo)"] };
function EndScreen({ g, title, extra, onQuit }) {
  const r = g.result; const [n, setN] = useState(0);
  useEffect(() => { let raf, t0; const run = (t) => { t0 ??= t; const p = Math.min(1, (t - t0) / 800); setN(Math.round(r.score * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run); return () => cancelAnimationFrame(raf); }, [r.score]);
  useEffect(() => { if (r.stars) [0, 1, 2].slice(0, r.stars).forEach((i) => setTimeout(() => sfx.star(i), 500 + i * 260)); }, [r.stars]);
  const weak = r.kind !== "lose" && !r.headline && (r.acc ?? r.accuracy ?? 1) < 0.5;
  const [head, color] = weak ? ["KEEP GOING", "var(--color-mo)"] : r.headline ? [r.headline, r.kind === "lose" ? HEAD.lose[1] : HEAD.win[1]] : HEAD[r.kind] || HEAD.win;
  const happy = r.kind !== "lose" && !weak;
  return (
    <div className="max-w-[720px] mx-auto pt-2">
      <div className="flex items-end justify-center gap-4 sm:gap-8">
        <Toon who="RUSH" pose={happy ? "celebrate" : "cry"} size={120} talk={happy ? 1 : 0} />
        <div className="text-center pb-2">
          <div className="text-dim text-sm font-bold">{title}</div>
          <h2 className="pop text-5xl sm:text-6xl mt-1" style={{ color }}>{head}</h2>
        </div>
        <Toon who="SAGE" pose={happy ? "proud" : "worried"} size={104} flip />
      </div>
      {r.record ? <div className="pop mx-auto mt-4 w-fit flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold text-line font-display font-extrabold"><Trophy size={20} weight="fill" /> NEW RECORD!</div> : null}
      {r.stars !== null && r.stars !== undefined ? <div className="flex justify-center mt-4"><Stars n={r.stars} size={46} /></div> : null}
      <div className="card mt-5 p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <Stat label="Score" value={n.toLocaleString()} big />
        <Stat label="Accuracy" value={`${Math.round(r.acc * 100)}%`} />
        <Stat label="Best combo" value={<span className="inline-flex items-center gap-1"><Fire size={20} weight="fill" color="var(--color-rush)" />{r.maxCombo}</span>} />
        <Stat label="XP earned" value={<span className="inline-flex items-center gap-1 text-mo"><Lightning size={20} weight="fill" />+{r.xp}</span>} />
      </div>
      {extra?.(r)}
      {r.misses.length ? (
        <div className="card mt-4 p-5">
          <h3 className="text-lg">{r.onFix ? "Coming back next round" : "Lock these in"}</h3>
          <ul className="mt-2 space-y-2">
            {r.misses.slice(0, 6).map((id) => <li key={id} className="text-[15px] leading-snug"><span className="font-bold text-mo">{T[id].name}:</span> <span className="text-ink/90">{T[id].def || T[id].note || "one of the list items to know by name."}</span></li>)}
          </ul>
        </div>
      ) : null}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        {r.onFix ? <>
          <Btn size="lg" v="good" onClick={r.onFix}><ArrowClockwise size={20} weight="bold" /> {r.fixLabel} <Kbd className="!bg-line/20 !border-line/30 !text-line">Space</Kbd></Btn>
          {r.inFix ? null : <Btn size="lg" v="ghost" onClick={g.restart}>Play again from the start</Btn>}
          <Btn size="lg" v="ghost" onClick={onQuit}>{r.backLabel || "Back"}</Btn>
        </> : r.cleared ? <>
          <Btn size="lg" onClick={onQuit}>{r.backLabel || "Back"} <Kbd className="!bg-line/20 !border-line/30 !text-line">Space</Kbd></Btn>
        </> : <>
          <Btn size="lg" onClick={g.restart}><ArrowClockwise size={20} weight="bold" /> Try again <Kbd className="!bg-line/20 !border-line/30 !text-line">Space</Kbd></Btn>
          <Btn size="lg" v="ghost" onClick={onQuit}>{r.backLabel || "Back"}</Btn>
        </>}
      </div>
    </div>
  );
}
const Stat = ({ label, value, big }) => <div><div className={`font-display font-extrabold num ${big ? "text-4xl" : "text-2xl"}`}>{value}</div><div className="text-[12px] text-dim font-bold mt-0.5">{label}</div></div>;
