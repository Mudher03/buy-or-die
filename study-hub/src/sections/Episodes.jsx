import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, Play, PresentationChart, Notepad, PencilLine, ArrowRight, ArrowLeft, FilmSlate } from "@phosphor-icons/react";
import { EPS } from "../lib/content";
import { useStore } from "../lib/store";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";
import { burst } from "../lib/fx";
import { Page, Btn, Kbd } from "../ui/kit";
import { Toon, Speech } from "../ui/Cast";
import { useEpisodes, fmtTime, typing, modKey, Tick } from "./support";

const RATES = [0.75, 1, 1.25, 1.5, 2];

function EpisodeList({ current, list, watched }) {
  return (
    <ol className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {EPS.map((e, i) => {
        const info = list?.find((x) => x.ep === e.ep); const on = current === e.ep;
        return (
          <li key={e.ep} className="rise" style={{ "--i": i }}>
            <a href={`#/episodes/${e.ep}`} aria-current={on ? "page" : undefined} className={`press lift card p-4 flex items-center gap-3.5 h-full min-h-[88px] ${on ? "!border-mo" : ""}`}>
              <span className="grid place-items-center w-12 h-12 rounded-2xl text-2xl shrink-0" style={{ background: e.accent + "33" }} aria-hidden>{e.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block num text-[12px] font-bold text-dim">EP{e.ep} · {e.topic}</span>
                <span className="block font-display font-extrabold text-[17px] leading-tight">{e.title}</span>
                {list && !info?.file ? <span className="block text-[13px] text-dim mt-0.5">Coming soon</span> : null}
              </span>
              {watched[e.ep] ? <Tick label="Watched" /> : <Play size={20} weight="fill" className="text-dim shrink-0" aria-hidden />}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

function Player({ ep, info, startAt, fromLevel }) {
  const meta = EPS[ep - 1]; const vid = useRef(null); const played = useRef(0); const lastT = useRef(null); const markBtn = useRef(null);
  const watched = useStore((s) => s.watched[ep]); const watch = useStore((s) => s.watch); const toast = useStore((s) => s.toast);
  const [cur, setCur] = useState(0); const [dur, setDur] = useState(0); const [rate, setRate] = useState(1); const [status, setStatus] = useState("");
  const chapters = info?.chapters || []; const file = info?.file;
  const active = chapters.reduce((a, c, i) => (c.t <= cur + 0.25 ? i : a), -1);

  const markWatched = useCallback((auto) => {
    if (watch(ep)) { sfx.star(1); setStatus("Marked as watched. +40 XP"); toast({ text: `EP${ep} watched. +40 XP`, icon: "🍿" }); if (!auto) burst(markBtn.current); }
  }, [ep, watch, toast]);
  const seek = useCallback((t, play) => { const v = vid.current; if (!v) return; v.currentTime = Math.max(0, Math.min(v.duration || 1e9, t)); lastT.current = null; setCur(v.currentTime); if (play) v.play?.().catch(() => {}); }, []);
  const speed = useCallback((r) => { setRate(r); if (vid.current) vid.current.playbackRate = r; }, []);
  const step = useCallback((d) => { const i = Math.max(0, Math.min(RATES.length - 1, RATES.indexOf(rate) + d)); speed(RATES[i]); setStatus(`Speed ${RATES[i]}×`); }, [rate, speed]);

  // Seek to ?t= on load, and again if the link changes while the page is open.
  useEffect(() => { const v = vid.current; if (!v || !startAt) return; if (v.readyState >= 1) seek(startAt); }, [startAt, seek, file]);
  useEffect(() => { if (vid.current) vid.current.playbackRate = rate; }, [file]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const h = (e) => {
      if (typing(e) || modKey(e)) return;
      const v = vid.current; const tag = e.target?.tagName;
      if (e.key === "n" || e.key === "N") { if (ep < 11) { e.preventDefault(); go(`/episodes/${ep + 1}`); } return; }
      if (!v) return;
      if (e.key === " ") { if (tag === "BUTTON" || tag === "A") return; e.preventDefault(); v.paused ? v.play().catch(() => {}) : v.pause(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); seek(v.currentTime - 5); }
      else if (e.key === "ArrowRight") { e.preventDefault(); seek(v.currentTime + 5); }
      else if (e.key === "[") { e.preventDefault(); step(-1); }
      else if (e.key === "]") { e.preventDefault(); step(1); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [ep, seek, step]);

  const onTime = () => {
    const v = vid.current; if (!v) return; const t = v.currentTime;
    // Only time that actually played counts toward the 90%, so skipping to the end does not.
    if (lastT.current !== null && !v.seeking) { const d = t - lastT.current; if (d > 0 && d < 2) played.current += d; }
    lastT.current = t; setCur(t);
    if (v.duration && played.current >= v.duration * 0.9) markWatched(true);
  };

  const links = (
    <div className="flex flex-wrap gap-2">
      {fromLevel ? <Btn v="good" onClick={() => go(`/level/${ep}`)}><ArrowLeft size={18} weight="bold" /> Back to the level</Btn> : null}
      <Btn v="ghost" onClick={() => go(`/slides/${ep}`)}><PresentationChart size={18} weight="fill" /> Slides</Btn>
      <Btn v="ghost" onClick={() => go(`/notes/${ep}`)}><Notepad size={18} weight="fill" /> Notes</Btn>
      {ep <= 10 ? <Btn v="ghost" onClick={() => go(`/arena/${ep}`)}><PencilLine size={18} weight="fill" /> Arena</Btn> : null}
      {ep < 11 ? <Btn v="quiet" onClick={() => go(`/episodes/${ep + 1}`)}>Next episode <ArrowRight size={18} weight="bold" /></Btn> : null}
    </div>
  );

  if (!file) return (
    <div className="space-y-4">
      <div className="card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5">
        <Toon who="PIX" pose="think" size={170} />
        <div className="flex-1 min-w-0">
          <h2 className="text-2xl">{info === undefined ? "One moment" : "Coming soon"}</h2>
          <Speech who="PIX" className="mt-3 max-w-[46ch]">{info === undefined ? "Looking for the video." : "This episode is still rendering. It will appear here on its own, no refresh needed."}</Speech>
          <p className="text-dim mt-3">{meta.topic} · {meta.place}</p>
        </div>
      </div>
      {links}
    </div>
  );

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-5 items-start">
      <div className="min-w-0 space-y-3">
        <div className="rounded-[20px] overflow-hidden border-[3px] border-line bg-line shadow-[0_5px_0_var(--color-line)]">
          <video ref={vid} key={file} src={`${__MEDIA_BASE__}${encodeURIComponent(file)}`} controls playsInline preload="metadata" className="block w-full aspect-video bg-line"
            aria-label={`Episode ${ep}: ${meta.title}`}
            onLoadedMetadata={(e) => { setDur(e.currentTarget.duration || 0); e.currentTarget.playbackRate = rate; if (startAt) seek(startAt); }}
            onTimeUpdate={onTime} onSeeking={() => { lastT.current = null; }} onEnded={() => { if (vid.current && played.current >= vid.current.duration * 0.9) markWatched(true); }} />
          {dur && chapters.length ? (
            <div className="relative h-2.5 bg-bg3" aria-hidden>
              <div className="absolute inset-y-0 left-0 w-full origin-left bg-mo" style={{ transform: `scaleX(${Math.min(1, cur / dur)})` }} />
              {chapters.map((c) => <span key={c.t + c.label} className="absolute top-0 bottom-0 w-0.5 bg-line" style={{ left: `${(c.t / dur) * 100}%` }} />)}
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div role="radiogroup" aria-label="Playback speed" className="inline-flex gap-1 p-1 rounded-2xl bg-bg2 border-2 border-ink/8">
            {RATES.map((r) => <button key={r} role="radio" aria-checked={rate === r} onClick={() => speed(r)} className={`press num min-w-[52px] h-10 px-2 rounded-xl text-sm font-bold ${rate === r ? "bg-mo text-line" : "text-dim hov"}`}>{r}×</button>)}
          </div>
          <span ref={markBtn} className="relative inline-flex">
            {watched ? <span className="inline-flex items-center gap-2 h-11 px-4 rounded-[14px] bg-bg3 font-display font-extrabold"><Check size={18} weight="bold" color="var(--color-good)" /> Watched</span>
              : <Btn v="good" onClick={() => markWatched(false)}><Check size={18} weight="bold" /> Mark as watched</Btn>}
          </span>
          <span className="sr-only" aria-live="polite">{status}</span>
        </div>
        {links}
        <p className="hidden md:flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-dim font-semibold">
          <span><Kbd>Space</Kbd> play or pause</span><span><Kbd>←</Kbd> <Kbd>→</Kbd> 5 seconds</span><span><Kbd>[</Kbd> <Kbd>]</Kbd> speed</span><span><Kbd>N</Kbd> next episode</span>
        </p>
      </div>
      <nav aria-label="Chapters" className="card p-3 lg:max-h-[72vh] lg:overflow-y-auto">
        <h2 className="text-lg px-2 pt-1 pb-2">Chapters</h2>
        {chapters.length ? (
          <ol className="space-y-0.5">
            {chapters.map((c, i) => (
              <li key={c.t + c.label}>
                <button onClick={() => seek(c.t, true)} aria-current={i === active ? "true" : undefined} className={`press w-full min-h-10 flex items-center gap-3 px-2.5 py-1.5 rounded-xl text-left text-[14px] font-semibold ${i === active ? "bg-mo text-line" : "hov"}`}>
                  <span className={`num text-[13px] font-bold w-10 shrink-0 ${i === active ? "" : "text-dim"}`}>{fmtTime(c.t)}</span>
                  <span className="min-w-0">{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
        ) : <p className="text-dim text-[14px] px-2 pb-2">No chapter list for this episode yet.</p>}
      </nav>
    </div>
  );
}

export default function Episodes({ ep, query = {} }) {
  const list = useEpisodes(); const watched = useStore((s) => s.watched);
  const valid = ep >= 1 && ep <= 11; const n = Object.keys(watched).length;
  if (!valid) return (
    <Page wide title="Episodes" sub="Eleven episodes, about an hour in total. Each one is worth 40 XP the first time you watch it." right={<span className="chip !text-ink mt-2 shrink-0"><FilmSlate size={16} weight="fill" /><span className="num">{n}</span> / 11 watched</span>}>
      <EpisodeList list={list} watched={watched} />
    </Page>
  );
  const meta = EPS[ep - 1]; const info = list ? list.find((x) => x.ep === ep) || null : undefined;
  const t = Number(query.t); const startAt = Number.isFinite(t) && t > 0 ? t : 0;
  return (
    <Page wide back="/episodes" title={<><span aria-hidden>{meta.icon} </span>EP{ep}: {meta.title}</>} sub={`${meta.topic} · ${meta.place}`}>
      <Player key={ep} ep={ep} info={info} startAt={startAt} fromLevel={query.from === "level"} />
      <section className="mt-10">
        <h2 className="text-2xl mb-3">All episodes</h2>
        <EpisodeList current={ep} list={list} watched={watched} />
      </section>
    </Page>
  );
}
