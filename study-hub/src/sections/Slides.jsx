import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowsOut, ArrowsIn, Warning, GameController, Notepad, PencilLine, FilmSlate } from "@phosphor-icons/react";
import { EPS, G } from "../lib/content";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";
import { Page, Btn, Kbd } from "../ui/kit";
import { Toon } from "../ui/Cast";
import { GroupDiagram, Versus } from "./diagrams";
import { groupsOf, trapOf, typing, modKey, EpGrid } from "./support";

function deckFor(ep) {
  const meta = EPS[ep - 1];
  const body = ep === 11
    ? G.duels.map((d) => ({ id: d.id, title: "Don't confuse these", sub: `From EP${d.ep}`, node: <Versus ids={d.sides} hook={d.hook} /> }))
    : groupsOf(ep).map((g) => ({ id: g.key, title: g.title, node: <GroupDiagram g={g} /> }));
  return [{ id: "title", kind: "title" }, ...body, { id: "end", kind: "end" }].map((s) => ({ ...s, meta }));
}

function TitleSlide({ meta, count }) {
  return (
    <div className="grid sm:grid-cols-[1fr_auto] gap-6 items-center min-h-[340px]">
      <div>
        <div className="rise grid place-items-center w-16 h-16 rounded-2xl text-4xl mb-4" style={{ background: meta.accent + "33", "--i": 0 }} aria-hidden>{meta.icon}</div>
        <h2 className="rise text-4xl sm:text-5xl" style={{ "--i": 1 }}>{meta.title}</h2>
        <p className="rise text-xl text-dim font-semibold mt-3" style={{ "--i": 2 }}>EP{meta.ep} · {meta.topic}</p>
        <p className="rise text-dim mt-1" style={{ "--i": 3 }}>{meta.place} · {count} slides</p>
      </div>
      <div className="rise justify-self-center" style={{ "--i": 2 }}><Toon who={meta.ep % 2 ? "MO" : "VERA"} pose="talk" size={220} /></div>
    </div>
  );
}

function EndSlide({ meta }) {
  const ep = meta.ep; const trap = trapOf(ep);
  return (
    <div className="min-h-[340px] flex flex-col justify-center">
      <h2 className="rise text-3xl sm:text-4xl" style={{ "--i": 0 }}>That's the deck</h2>
      {trap ? (
        <div className="rise mt-5 rounded-2xl border-2 border-rush/70 bg-rush/10 p-4 flex gap-3" style={{ "--i": 1 }}>
          <Warning size={26} weight="fill" color="var(--color-rush)" className="shrink-0 mt-0.5" aria-hidden />
          <div><h3 className="text-lg">Exam trap</h3><p className="text-[17px] leading-snug mt-1">{trap}</p></div>
        </div>
      ) : null}
      <p className="rise text-dim mt-5 font-semibold" style={{ "--i": 2 }}>Now make it stick.</p>
      <div className="rise mt-3 flex flex-wrap gap-2.5" style={{ "--i": 3 }}>
        <Btn v="good" size="lg" onClick={() => go(ep === 11 ? "/campaign" : `/level/${ep}`)}><GameController size={20} weight="fill" /> {ep === 11 ? "Go to the campaign" : "Play the level"}</Btn>
        <Btn v="ghost" onClick={() => go(`/notes/${ep}`)}><Notepad size={18} weight="fill" /> Notes</Btn>
        {ep <= 10 ? <Btn v="ghost" onClick={() => go(`/arena/${ep}`)}><PencilLine size={18} weight="fill" /> Arena</Btn> : null}
        <Btn v="ghost" onClick={() => go(`/episodes/${ep}`)}><FilmSlate size={18} weight="fill" /> Episode</Btn>
      </div>
    </div>
  );
}

function Deck({ ep }) {
  const deck = useMemo(() => deckFor(ep), [ep]); const [i, setI] = useState(0); const [wide, setWide] = useState(false);
  const n = deck.length; const s = deck[i]; const meta = s.meta;
  const move = useCallback((d) => setI((x) => { const y = Math.max(0, Math.min(n - 1, x + d)); if (y !== x) sfx.whoosh(); return y; }), [n]);
  useEffect(() => {
    const h = (e) => {
      if (typing(e) || modKey(e)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); move(-1); }
      else if (e.key === "f" || e.key === "F") { e.preventDefault(); setWide((w) => !w); }
      else if (e.key === "Escape") setWide(false);
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [move]);
  useEffect(() => { if (!wide) return; const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, [wide]);

  const stage = (
    <div className={wide ? "fixed inset-0 z-40 bg-bg overflow-y-auto p-4 sm:p-8" : ""}>
      <div className={wide ? "max-w-[1400px] mx-auto" : ""}>
        <section aria-roledescription="slide" aria-label={`Slide ${i + 1} of ${n}`} className="card p-5 sm:p-8 min-h-[420px] overflow-hidden" style={{ borderTop: `5px solid ${meta.accent}` }}>
          {/* The key replays the entrance on each slide. Once shown, nothing moves. */}
          <div key={s.id + i}>
            {s.kind === "title" ? <TitleSlide meta={meta} count={n} /> : s.kind === "end" ? <EndSlide meta={meta} /> : (
              <>
                <header className="mb-5 flex flex-wrap items-baseline gap-x-3"><h2 className="text-2xl sm:text-3xl">{s.title}</h2>{s.sub ? <span className="text-dim font-bold">{s.sub}</span> : null}</header>
                {s.node}
              </>
            )}
          </div>
        </section>
        <div className="mt-4 flex items-center gap-2 sm:gap-3">
          <Btn v="ghost" onClick={() => move(-1)} disabled={i === 0} aria-label="Previous slide" silent><ArrowLeft size={20} weight="bold" /></Btn>
          <div className="flex-1 flex flex-wrap justify-center" role="group" aria-label="Slides">
            {deck.map((d, k) => (
              <button key={d.id + k} aria-current={k === i ? "true" : undefined} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className="press grid place-items-center w-6 sm:w-7 h-10">
                <span className={`block h-2.5 rounded-full ${k === i ? "w-5 bg-mo" : k < i ? "w-2.5 bg-ink/60" : "w-2.5 bg-bg4"}`} style={{ transition: "width 200ms var(--ease-out), background-color 200ms ease" }} />
              </button>
            ))}
          </div>
          <span className="num text-dim font-bold text-sm shrink-0" aria-live="polite">{i + 1} / {n}</span>
          <Btn v="ghost" onClick={() => setWide((w) => !w)} aria-label={wide ? "Leave wide mode" : "Wide mode"} aria-pressed={wide} className="hidden sm:inline-flex">{wide ? <ArrowsIn size={20} weight="bold" /> : <ArrowsOut size={20} weight="bold" />}</Btn>
          <Btn onClick={() => move(1)} disabled={i === n - 1} aria-label="Next slide" silent><ArrowRight size={20} weight="bold" /></Btn>
        </div>
        <p className="hidden md:block text-center text-dim text-[13px] font-semibold mt-2"><Kbd>←</Kbd> <Kbd>→</Kbd> change slide · <Kbd>F</Kbd> wide mode</p>
      </div>
    </div>
  );
  return stage;
}

export default function Slides({ ep }) {
  if (!(ep >= 1 && ep <= 11)) return (
    <Page title="Slides" sub="One deck per episode, with the diagrams drawn out. Flip through before you play the level.">
      <EpGrid max={11} href={(n) => `/slides/${n}`} sub={(e) => (e.ep === 11 ? `${G.duels.length} pairs not to confuse` : `${groupsOf(e.ep).length + 2} slides`)} />
    </Page>
  );
  const meta = EPS[ep - 1];
  return (
    <Page wide back="/slides" title={`EP${ep}: ${meta.title}`} sub={meta.topic}>
      <Deck key={ep} ep={ep} />
    </Page>
  );
}
