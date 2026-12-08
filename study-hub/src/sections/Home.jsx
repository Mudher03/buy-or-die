import React, { useState } from "react";
import { Lightning, Fire, Star, CalendarCheck, Target, ArrowRight, Check, Hourglass } from "@phosphor-icons/react";
import { useStore, levelProgress, rankOf, weakTerms, totalStars, testsDone } from "../lib/store";
import { EPS, today, dayNumber } from "../lib/content";
import { go } from "../lib/router";
import { Toon, Speech } from "../ui/Cast";
import { Btn, Bar } from "../ui/kit";
import { GAMES } from "../games";

export function nextLevel(s) { for (let ep = 1; ep <= 10; ep++) if (!(s.stars[ep] >= 1)) return ep; return 11; }

export default function Home() {
  const s = useStore(); const p = levelProgress(s.xp); const weak = weakTerms(s, 6);
  const dailyDone = s.daily[today()] !== undefined; const ep = nextLevel(s); const meta = EPS[ep - 1];
  const days = s.examDate ? dayNumber(s.examDate) - dayNumber() : null;
  const [editing, setEditing] = useState(false);
  const line = days === null ? "Set your exam date and I'll count it down." : days > 1 ? `${days} days to the exam. One level a day keeps the panic away.` : days === 1 ? "Exam tomorrow. Weak spots first, then sleep." : days === 0 ? "It's exam day. You've got this." : "The exam date has passed. Set a new one any time.";
  return (
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-6 pb-28 lg:pb-10">
      <div className="card-hi p-4 mb-5 flex items-center gap-4" style={{ borderColor: "var(--color-mo)" }}>
        <div className="grid place-items-center w-14 h-14 rounded-2xl shrink-0 bg-mo text-line"><Hourglass size={30} weight="fill" /></div>
        <div className="flex-1 min-w-0"><h2 className="text-xl">The Final Hour</h2><p className="text-dim text-[14px]">One hour to the exam: video, review guide, games and two tests, in order.</p></div>
        <Btn onClick={() => go("/hour")}>Start <ArrowRight size={18} weight="bold" /></Btn>
      </div>
      <section className="grid lg:grid-cols-[1.25fr_1fr] gap-5 items-stretch">
        <div className="card p-5 sm:p-7 flex gap-4 sm:gap-6 items-end overflow-hidden">
          <button onClick={() => go("/locker")} aria-label="Open Mo's locker" className="press shrink-0 -mb-2"><Toon who="MO" pose="wave" size={230} /></button>
          <div className="flex-1 min-w-0 pb-1">
            <h1 className="text-4xl sm:text-5xl">BUY <span className="text-rush">OR</span> DIE</h1>
            <p className="text-dim font-semibold mt-1">Play your way to the Consumer Behavior final.</p>
            <div className="mt-5 flex items-center justify-between text-sm font-bold"><span className="inline-flex items-center gap-1.5 text-mo text-lg font-display font-extrabold"><Lightning size={20} weight="fill" /> Level {p.level}</span><span className="text-dim">{rankOf(p.level)}</span></div>
            <Bar pct={p.pct} h={14} className="mt-1.5 border-2 border-line" label="XP to next level" />
            <div className="num text-[13px] text-dim font-bold mt-1">{p.into} / {p.span} XP to level {p.level + 1}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip !text-ink !bg-bg3"><Fire size={16} weight="fill" color="var(--color-rush)" /><span className="num">{s.streak.n}</span>-day streak</span>
              <span className="chip !text-ink !bg-bg3"><Star size={16} weight="fill" color="var(--color-gold)" /><span className="num">{totalStars(s)}</span> / 30 stars</span>
              <span className="chip !text-ink !bg-bg3"><Check size={16} weight="bold" color="var(--color-good)" /><span className="num">{testsDone(s)}</span> / 7 tests</span>
            </div>
          </div>
        </div>
        <div className="grid gap-5">
          <div className="card p-5 flex items-center gap-4" style={{ borderColor: dailyDone ? undefined : "var(--color-mo)" }}>
            <div className={`grid place-items-center w-14 h-14 rounded-2xl shrink-0 ${dailyDone ? "bg-bg3" : "bg-mo text-line pulse-ring"}`}><CalendarCheck size={30} weight="fill" /></div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl">Daily Challenge</h2>
              <p className="text-dim text-[14px]">{dailyDone ? `Done today: ${s.daily[today()]} of 5. New questions tomorrow.` : "5 mixed questions. New every day."}</p>
            </div>
            <Btn v={dailyDone ? "ghost" : "primary"} onClick={() => go("/play/daily")}>{dailyDone ? "Replay" : "Play"}</Btn>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="grid place-items-center w-14 h-14 rounded-2xl shrink-0 text-3xl" style={{ background: meta.accent + "33" }} aria-hidden>{meta.icon}</div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl">Continue campaign</h2>
              <p className="text-dim text-[14px] truncate">Level {ep}: {meta.place} · {meta.topic}</p>
            </div>
            <Btn v="good" onClick={() => go(ep === 11 ? "/campaign" : `/level/${ep}`)}>Go <ArrowRight size={18} weight="bold" /></Btn>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-[1fr_1fr] gap-5 mt-5">
        <div className="card p-5">
          <div className="flex items-center gap-2"><Target size={22} weight="fill" color="var(--color-rush)" /><h2 className="text-xl flex-1">Weak topics</h2>{weak.length ? <Btn size="sm" v="danger" onClick={() => go("/drill")}>Drill my weak spots</Btn> : null}</div>
          {weak.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">{weak.map((t) => <li key={t.id}><a href={`#/glossary?q=${encodeURIComponent(t.name)}`} className="press hov chip !text-ink !text-[14px] !py-1.5 border-2 border-rush/50">{t.short}<span className="text-dim font-semibold">EP{t.ep}</span></a></li>)}</ul>
          ) : <p className="text-dim mt-2 text-[15px]">Nothing missed yet. Every wrong answer in a game or test lands here, and the drill is built from it.</p>}
        </div>
        <div className="card p-5 flex items-center gap-4">
          <Toon who="SAGE" pose={days !== null && days <= 2 ? "worried" : "think"} size={96} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2"><Hourglass size={20} weight="fill" color="var(--color-sage)" /><h2 className="text-xl">Exam countdown</h2></div>
            {days !== null && days >= 0 ? <div className="font-display font-black text-5xl num text-sage mt-1">{days}<span className="text-lg text-dim font-bold ml-2">{days === 1 ? "day" : "days"}</span></div> : null}
            <p className="text-dim text-[14px] mt-1">{line}</p>
            {editing || !s.examDate ? (
              <label className="mt-2 flex items-center gap-2 text-[13px] font-bold text-dim">Exam date
                <input type="date" value={s.examDate} min={today()} onChange={(e) => { s.set({ examDate: e.target.value }); setEditing(false); }} className="rounded-lg bg-bg3 border-2 border-ink/15 px-2 py-1 text-ink font-semibold" />
              </label>
            ) : <button onClick={() => setEditing(true)} className="press mt-1 text-[13px] font-bold text-sage underline underline-offset-4">Change date</button>}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between mb-3"><h2 className="text-2xl">Jump into a game</h2><a href="#/arcade" className="text-[14px] font-bold text-mo underline underline-offset-4">All 12 games</a></div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {GAMES.slice(0, 12).map((g, i) => (
            <a key={g.id} href={`#/play/${g.id}`} className="press lift rise card p-3.5 flex flex-col gap-2 min-h-[112px]" style={{ "--i": i }}>
              <span className="grid place-items-center w-10 h-10 rounded-xl text-line" style={{ background: g.color }}><g.Icon size={22} weight="fill" /></span>
              <span className="font-display font-extrabold text-[15px] leading-tight">{g.name}</span>
              <span className="num text-[12px] text-dim font-bold mt-auto">best {(s.bests[g.id] || 0).toLocaleString()}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
