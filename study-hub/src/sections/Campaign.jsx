import React, { useEffect, useRef, useState } from "react";
import { Lock, Play, Check, FilmSlate, Skull, ArrowRight } from "@phosphor-icons/react";
import { useStore, totalStars } from "../lib/store";
import { EPS, G } from "../lib/content";
import { go } from "../lib/router";
import { Toon, Speech } from "../ui/Cast";
import { Btn, Page, Stars, Kbd } from "../ui/kit";
import { GAME } from "../games";
import { sfx } from "../lib/sound";
import { nextLevel } from "./Home";

// node positions on a 1200×620 map
const POS = [[110, 500], [300, 420], [150, 280], [350, 170], [560, 250], [520, 470], [760, 520], [940, 400], [780, 280], [960, 150], [1110, 290]];
const BOSS_STARS = 15;
export const unlocked = (s, ep) => ep === 1 || (ep <= 10 && s.stars[ep - 1] >= 1) || (ep === 11 && s.stars[10] >= 1 && totalStars(s) >= BOSS_STARS);

export default function Campaign() {
  const s = useStore(); const stars = totalStars(s);
  const [at, setAt] = useState(() => Math.min(nextLevel(s), unlocked(s, 11) ? 11 : 10));
  const [walking, setWalking] = useState(false); const timer = useRef(0);
  const walk = (ep) => { if (ep === at || ep < 1 || ep > 11) return; setWalking(true); setAt(ep); sfx.whoosh(); clearTimeout(timer.current); timer.current = setTimeout(() => setWalking(false), 620); };
  const enter = (ep = at) => { if (!unlocked(s, ep)) return sfx.wrong(); go(ep === 11 ? "/play/finalboss" : `/level/${ep}`); };
  useEffect(() => {
    const h = (e) => { if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); walk(Math.min(11, at + 1)); } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); walk(Math.max(1, at - 1)); } else if (e.key === "Enter") enter(); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });
  const meta = EPS[at - 1]; const open = unlocked(s, at);
  const path = POS.map(([x, y], i) => (i ? `L ${x} ${y}` : `M ${x} ${y}`)).join(" ");
  return (
    <Page wide title="Campaign" sub="Eleven levels, one per episode. Earn stars at each mini-boss to open the road to the Exam Hall." right={<div className="chip !text-ink !text-[15px] !py-1.5 shrink-0"><Stars n={1} of={1} size={18} /> <span className="num">{stars}</span> / 30</div>}>
      <div className="grid min-[1560px]:grid-cols-[1fr_320px] gap-5">
        <div className="card overflow-x-auto">
          <div className="relative min-w-[860px]" style={{ aspectRatio: "1200 / 620" }}>
            <svg viewBox="0 0 1200 620" className="absolute inset-0 w-full h-full" aria-hidden>
              <defs><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#F5F1FF" opacity=".07" /></pattern></defs>
              <rect width="1200" height="620" fill="url(#dots)" />
              <path d={path} fill="none" stroke="#0B0915" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              <path d={path} fill="none" stroke="#3A3360" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
              <path d={path} fill="none" stroke="#F5F1FF" strokeOpacity=".5" strokeWidth="3" strokeDasharray="4 16" strokeLinecap="round" />
            </svg>
            {EPS.map((m, i) => {
              const ep = m.ep; const [x, y] = POS[i]; const ok = unlocked(s, ep); const st = s.stars[ep] || 0; const boss = ep === 11;
              return (
                <button key={ep} onClick={() => (at === ep ? enter(ep) : walk(ep))} aria-label={`Level ${ep}: ${m.place}. ${ok ? `${st} of 3 stars` : "Locked"}`} aria-current={at === ep ? "true" : undefined}
                  className="press absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group" style={{ left: `${(x / 1200) * 100}%`, top: `${(y / 620) * 100}%` }}>
                  <span className={`relative grid place-items-center rounded-full border-[4px] border-line shadow-[0_6px_0_var(--color-line)] ${boss ? "w-[86px] h-[86px] text-4xl" : "w-[68px] h-[68px] text-3xl"} ${at === ep ? "ring-4 ring-mo" : ""}`} style={{ background: ok ? m.accent : "#2A2547", filter: ok ? "none" : "saturate(.3)" }}>
                    <span aria-hidden style={{ opacity: ok ? 1 : 0.35 }}>{m.icon}</span>
                    {!ok ? <span className="absolute inset-0 grid place-items-center"><Lock size={26} weight="fill" /></span> : null}
                    {(boss ? s.boss : st === 3) ? <span className="absolute -top-1.5 -right-1.5 grid place-items-center w-6 h-6 rounded-full bg-good border-2 border-line text-line"><Check size={14} weight="bold" /></span> : null}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-line/85 font-display font-extrabold text-[13px] whitespace-nowrap">{ep}. {m.place}</span>
                  {!boss ? <Stars n={st} size={14} /> : <span className="text-[11px] font-bold text-dim">{BOSS_STARS} stars to enter</span>}
                </button>
              );
            })}
            <div className="absolute pointer-events-none" style={{ left: `${(POS[at - 1][0] / 1200) * 100}%`, top: `${(POS[at - 1][1] / 620) * 100}%`, transform: "translate(-50%, -128%)", transition: "left 600ms var(--ease-in-out), top 600ms var(--ease-in-out)" }}>
              <Toon who="MO" pose={walking ? "celebrate" : "neutral"} size={92} />
            </div>
          </div>
        </div>
        <aside className="card-hi p-5 self-start" aria-live="polite">
          <div className="text-[13px] font-bold" style={{ color: meta.accent }}>Level {at} · {meta.place}</div>
          <h2 className="text-2xl mt-1">{at === 11 ? "Final Boss: Mo vs The Exam" : meta.title}</h2>
          <p className="text-dim mt-1.5">{meta.topic}</p>
          {at < 11 ? <div className="mt-3"><Stars n={s.stars[at] || 0} size={30} /></div> : null}
          {at === 11 ? <p className="mt-3 text-[15px]">A mixed gauntlet from every episode. The boss has a health bar, you have 5 hearts, and combos hit twice.</p> : null}
          {open ? <Btn className="mt-4 w-full" size="lg" v={at === 11 ? "danger" : "primary"} onClick={() => enter()}>{at === 11 ? <><Skull size={20} weight="fill" /> Fight the boss</> : <>Enter level <ArrowRight size={18} weight="bold" /></>}</Btn>
            : <div className="mt-4 rounded-xl bg-line/50 p-3 text-[14px] font-semibold flex gap-2"><Lock size={18} weight="fill" className="shrink-0 mt-0.5" />{at === 11 ? `Earn ${BOSS_STARS} stars (you have ${stars}) and at least 1 star on level 10.` : `Earn at least 1 star on level ${at - 1} to unlock.`}</div>}
          <p className="mt-4 text-[13px] text-dim flex flex-wrap items-center gap-x-3 gap-y-1"><span className="inline-flex items-center gap-1.5"><Kbd>←</Kbd><Kbd>→</Kbd>walk</span><span className="inline-flex items-center gap-1.5"><Kbd>Enter</Kbd>go in</span></p>
        </aside>
      </div>
    </Page>
  );
}

export function Level({ ep }) {
  const s = useStore(); const meta = EPS[ep - 1]; const games = G.campaign[ep] || []; const steps = s.steps[ep] || {};
  if (!meta || ep > 10) { go("/campaign"); return null; }
  if (!unlocked(s, ep)) { go("/campaign"); return null; }
  const played = games.filter((_, i) => steps["g" + i]).length; const bossOpen = played >= 2; const st = s.stars[ep] || 0;
  const Row = ({ n, done, title, sub, action, locked, icon }) => (
    <li className={`rise flex items-center gap-4 rounded-2xl border-2 p-4 ${locked ? "border-ink/8 bg-bg2/60 opacity-70" : done ? "border-good/50 bg-bg2" : "border-ink/12 bg-bg2"}`} style={{ "--i": n }}>
      <span className={`grid place-items-center w-11 h-11 rounded-xl shrink-0 font-display font-black text-lg ${done ? "bg-good text-line" : "bg-bg3"}`}>{done ? <Check size={22} weight="bold" /> : icon || n}</span>
      <div className="flex-1 min-w-0"><div className="font-display font-extrabold text-lg leading-tight">{title}</div><div className="text-dim text-[14px]">{sub}</div></div>
      {locked ? <Lock size={22} weight="fill" className="text-dim" /> : action}
    </li>
  );
  return (
    <Page back="/campaign" title={`Level ${ep}: ${meta.place}`} sub={`${meta.title} · ${meta.topic}`} right={<Stars n={st} size={30} className="shrink-0 mt-1" />}>
      <div className="grid lg:grid-cols-[1fr_280px] gap-5">
        <ol className="space-y-3">
          <Row n={1} icon={<FilmSlate size={22} weight="fill" />} done={!!s.watched[ep]} title="Watch the episode" sub={s.watched[ep] ? "Watched. Rewatch any time." : "Optional, and worth 40 XP."} action={<Btn v="ghost" onClick={() => go(`/episodes/${ep}?from=level`)}><Play size={16} weight="fill" /> Watch</Btn>} />
          {games.map(([id, o], i) => <Row key={i} n={i + 2} done={!!steps["g" + i]} title={GAME[id].name} sub={GAME[id].blurb} action={<Btn v={steps["g" + i] ? "ghost" : "primary"} onClick={() => go(`/play/${id}?ep=${ep}&slot=${i}`)}>{steps["g" + i] ? "Replay" : "Play"}</Btn>} />)}
          <Row n={games.length + 2} icon={<Skull size={22} weight="fill" />} done={st > 0} locked={!bossOpen} title="Mini-boss quiz" sub={bossOpen ? "8 questions. 60% = 1 star, 80% = 2, 100% = 3." : `Finish 2 mini-games to unlock (${played} of 2).`} action={<Btn v="danger" onClick={() => go(`/play/miniboss?ep=${ep}`)}>{st ? "Rematch" : "Fight"}</Btn>} />
        </ol>
        <aside className="space-y-4">
          <div className="flex items-end gap-2"><Toon who="RUSH" pose={st === 3 ? "celebrate" : "neutral"} size={86} /><Speech who="RUSH" className="flex-1 mb-4">{st === 3 ? "THREE STARS! Next level, go go go!" : st ? "One more star! You can beat that." : bossOpen ? "The mini-boss is open. Hit it!" : "Play two games, then we fight!"}</Speech></div>
          {meta.trap ? <div className="card p-4"><div className="text-[12px] font-bold text-rush">Don't confuse these</div><p className="text-[15px] mt-1 leading-snug">{meta.trap.replace(/\s*Remember it by Homer Simpson\./, "")}</p></div> : null}
          {st > 0 && ep < 10 ? <Btn v="good" className="w-full" onClick={() => go(`/level/${ep + 1}`)}>Next level <ArrowRight size={18} weight="bold" /></Btn> : null}
          <div className="flex gap-2"><Btn v="ghost" size="sm" className="flex-1" onClick={() => go(`/slides/${ep}`)}>Slides</Btn><Btn v="ghost" size="sm" className="flex-1" onClick={() => go(`/notes/${ep}`)}>Notes</Btn><Btn v="ghost" size="sm" className="flex-1" onClick={() => go(`/arena/${ep}`)}>Arena</Btn></div>
        </aside>
      </div>
    </Page>
  );
}
