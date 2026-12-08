import React, { useEffect, useRef, useState } from "react";
import { Check, Timer, ArrowRight, Warning, Play, PencilSimple } from "@phosphor-icons/react";
import { useStore } from "../lib/store";
import { Page, Btn } from "../ui/kit";
import { HOSTED, VIDEO, CHAPTERS, FINAL_TESTS, GAMES_PLAN, FLAGS, COPY_IN, FIXES, GUIDE } from "../lib/hour";

const STEPS = [["video", "Watch", 10], ["guide", "Review guide", 12], ["games", "Games", 13], ["tests", "Practice tests", 22], ["flags", HOSTED ? "Last look" : "Sticky flags", 3]];
const starts = STEPS.map((_, i) => STEPS.slice(0, i).reduce((a, s) => a + s[2], 0));
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const jump = (id) => document.getElementById(`hour-${id}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

function Step({ i, done, toggle, children, title }) {
  const [id, , min] = STEPS[i];
  return (
    <section id={`hour-${id}`} className="mt-9 scroll-mt-36">
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-2xl flex-1">{title}</h2>
        <span className="chip num">Minutes {starts[i]}–{starts[i] + min}</span>
        <Btn size="sm" v={done ? "good" : "ghost"} aria-pressed={!!done} onClick={() => toggle(id)}><Check size={16} weight="bold" /> {done ? "Done" : "Mark done"}</Btn>
      </div>
      {children}
    </section>
  );
}

export default function Hour() {
  const hour = useStore((s) => s.hour) || {}; const set = useStore((s) => s.set); const tests = useStore((s) => s.tests);
  const done = hour.done || {}; const [now, setNow] = useState(Date.now()); const vid = useRef(null); const [vidErr, setVidErr] = useState(false);
  useEffect(() => { const h = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(h); }, []);
  const gone = hour.start ? Math.max(0, Math.floor((now - hour.start) / 1000)) : 0; const left = Math.max(0, 3600 - gone);
  const at = hour.start ? STEPS.findLastIndex((_, i) => gone / 60 >= starts[i]) : -1;
  const toggle = (id) => set({ hour: { ...hour, done: { ...done, [id]: !done[id] } } });
  const seek = (t) => { if (!vid.current) return; vid.current.currentTime = t; vid.current.play(); jump("video"); };
  return (
    <Page wide title="The Final Hour" sub="One hour, in order. Start the clock and follow the steps.">
      <div className="sticky top-2 z-20 card-hi p-3 flex flex-wrap items-center gap-3">
        <span className={`num inline-flex items-center gap-2 font-display font-extrabold text-3xl ${hour.start && left < 600 ? "text-rush" : "text-mo"}`}><Timer size={28} weight="fill" />{mmss(hour.start ? left : 3600)}</span>
        {hour.start ? <Btn size="sm" v="quiet" onClick={() => set({ hour: { start: null, done: {} } })}>Reset</Btn> : <Btn onClick={() => { set({ hour: { start: Date.now(), done: {} } }); jump("video"); }}><Play size={18} weight="fill" /> Start the hour</Btn>}
        <div className="flex flex-wrap gap-1.5 lg:ml-auto">{STEPS.map(([id, name, min], i) => (
          <button key={id} onClick={() => jump(id)} aria-current={i === at ? "step" : undefined} className={`press px-3 py-1.5 rounded-xl text-[14px] font-bold inline-flex items-center gap-1.5 ${i === at ? "bg-mo text-line" : done[id] ? "bg-bg3 text-good" : "bg-bg3 hov"}`}>{done[id] ? <Check size={14} weight="bold" /> : null}{name} <span className="num opacity-70">{min}m</span></button>))}
        </div>
      </div>

      <Step i={0} title="1. Watch the whole course" done={done.video} toggle={toggle}>
        <div className="card p-3">
          {vidErr ? <p className="p-6 text-center font-bold">The video did not load. Start with the guide and reload in a few minutes.</p> : <video ref={vid} controls preload="metadata" src={`${__MEDIA_BASE__}${VIDEO}`} onError={() => setVidErr(true)} className="w-full rounded-xl bg-line aspect-video" />}
          <div className="flex flex-wrap gap-1.5 mt-3">{CHAPTERS.map(([t, n]) => <button key={t} onClick={() => seek(t)} className="press hov chip !text-ink"><span className="num text-dim">{mmss(t)}</span> {n}</button>)}</div>
        </div>
      </Step>

      <Step i={1} title="2. Review guide" done={done.guide} toggle={toggle}>
        <p className="text-dim mb-3">Cover the right side of each card and say it out loud. Orange cards are the likely written questions, so do those first.</p>
        <div className="columns-1 xl:columns-2 gap-4">{GUIDE.map((g) => (
          <article key={g.t} className="card p-4 mb-4 break-inside-avoid" style={g.hot ? { borderColor: "var(--color-mo)" } : undefined}>
            <h3 className="text-xl flex items-center gap-2">{g.t}{g.hot ? <span className="chip !bg-mo !text-line inline-flex items-center gap-1"><PencilSimple size={13} weight="bold" /> Likely written</span> : null}</h3>
            <dl className="mt-2 space-y-1.5 text-[15px]">{g.rows.map(([a, b]) => <div key={a} className="grid grid-cols-[132px_1fr] gap-3"><dt className="font-bold text-sage">{a}</dt><dd className="leading-snug">{b}</dd></div>)}</dl>
            {g.trap ? <p className="mt-3 rounded-xl bg-bg3 px-3 py-2 text-[14px] font-bold flex gap-2"><Warning size={18} weight="fill" color="var(--color-gold)" className="shrink-0 mt-0.5" />{g.trap}</p> : null}
          </article>))}
        </div>
      </Step>

      <Step i={2} title="3. Games" done={done.games} toggle={toggle}>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{GAMES_PLAN.map((g, i) => (
          <a key={g.name} href={`#${g.href}`} className="press lift card p-4 flex items-center gap-3"><span className="num grid place-items-center w-10 h-10 rounded-xl bg-agency text-line font-display font-extrabold text-lg shrink-0">{i + 1}</span><span className="flex-1 min-w-0"><span className="block font-display font-extrabold text-lg leading-tight">{g.name}</span><span className="block text-dim text-[14px] leading-snug">{g.why}</span></span><span className="num text-dim font-bold text-[14px] shrink-0">{g.min} min</span></a>))}
        </div>
        <p className="text-dim text-[14px] mt-2">About 15 minutes for all of them. Short on time? Do the first two.</p>
      </Step>

      <Step i={3} title="4. Practice tests" done={done.tests} toggle={toggle}>
        <div className="grid sm:grid-cols-2 gap-3">{Object.values(FINAL_TESTS).map((t) => <FinalCard key={t.id} t={t} rec={tests[t.id]} />)}</div>
      </Step>

      <Step i={4} title={HOSTED ? "5. Last look" : "5. Set up your notebook"} done={done.flags} toggle={toggle}>
        {HOSTED ? <div className="card p-4"><h3 className="text-xl mb-2">Write these from memory</h3><ul className="space-y-2 text-[15px] leading-snug list-disc pl-5">{COPY_IN.map((x) => <li key={x}>{x}</li>)}</ul></div> : <div className="grid lg:grid-cols-2 gap-4">
          <div className="card p-4"><h3 className="text-xl mb-2">Where the 4 flags go</h3>
            <ul className="space-y-2">{FLAGS.map((f) => <li key={f.name} className="flex items-center gap-3 rounded-xl bg-bg3 p-2.5"><span className="num grid place-items-center w-16 h-11 rounded-lg font-display font-extrabold text-line shrink-0" style={{ background: f.c }}>p{f.page}</span><span className="text-[14px] leading-snug"><b>{f.name}: write “{f.label}”</b><br /><span className="text-dim">{f.covers}</span></span></li>)}</ul>
          </div>
          <div className="card p-4"><h3 className="text-xl mb-2">Copy onto the blank part of page 25</h3>
            <ul className="space-y-2 text-[14px] leading-snug list-disc pl-5">{COPY_IN.map((x) => <li key={x}>{x}</li>)}</ul>
            <h3 className="text-xl mt-4 mb-2">Fix these in your notes</h3>
            <ul className="space-y-1.5 text-[14px] leading-snug">{FIXES.map(([p, x]) => <li key={p} className="grid grid-cols-[38px_1fr]"><b className="num text-mo">{p}</b><span>{x}</span></li>)}</ul>
          </div>
        </div>}
        <p className="card p-4 mt-4 font-bold">In the exam: multiple choice first, skip what you don't know. {HOSTED ? "Come back to the ones you skipped." : "Use your 5 minutes of notes only on the ones you skipped."} Written answers: define it, give an example, say what the marketer does.</p>
      </Step>
    </Page>
  );
}

export function FinalCard({ t, rec }) {
  return (
    <a href={`#/test/${t.id}`} className="press lift card p-4 flex items-center gap-4">
      <span className="flex-1"><span className="block font-display font-extrabold text-xl">{t.name}</span><span className="block text-dim text-[14px]">{t.blurb}</span><span className="inline-flex gap-1.5 mt-2"><span className="chip"><Timer size={14} weight="bold" /> {t.minutes} min</span>{rec ? <span className="chip num !text-gold">Best {rec.best.toFixed(1)} / 10</span> : null}</span></span>
      <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-mo">{rec ? "Retake" : "Start"} <ArrowRight size={18} weight="bold" /></span>
    </a>
  );
}
