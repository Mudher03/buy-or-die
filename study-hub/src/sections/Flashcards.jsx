import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowsClockwise, Check, X } from "@phosphor-icons/react";
import { TERMS, T, G, defined, shuffle, dayNumber, rnd } from "../lib/content";
import { useStore, weakTerms } from "../lib/store";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";
import { Page, Btn, Kbd, Bar, Empty, Seg } from "../ui/kit";
import { Toon, Speech } from "../ui/Cast";
import { Versus } from "./diagrams";
import { EpSelect, reduced, typing, modKey } from "./support";

const MODES = [["normal", "Normal"], ["reverse", "Reverse"], ["pairs", "Confusion pairs"], ["weak", "Weak only"]];
const NEW_CAP = 15;
const modeOf = (m) => (m === "confusion" || m === "duel" ? "pairs" : MODES.some(([id]) => id === m) ? m : "normal");
const epOf = (e) => (e && +e >= 1 && +e <= 10 ? String(+e) : "all");

const CARDS = TERMS.filter(defined);
const pool = (ep) => CARDS.filter((t) => ep === "all" || t.ep === +ep);
const isDue = (srs, id, day) => !!srs[id] && srs[id].due <= day;

// Builds one session from a snapshot of the store, so the queue holds still while you rate cards.
function build(mode, ep, ahead) {
  const s = useStore.getState(); const day = dayNumber();
  if (mode === "pairs") return shuffle(G.duels.filter((d) => (ep === "all" || d.ep === +ep) && d.sides.every((id) => T[id] && defined(T[id])))).map((d) => d.id);
  if (mode === "weak") return weakTerms(s, 60).filter((t) => defined(t) && (ep === "all" || t.ep === +ep)).map((t) => t.id);
  const p = pool(ep);
  if (ahead) {
    const later = p.filter((t) => s.srs[t.id] && s.srs[t.id].due > day).sort((a, b) => s.srs[a.id].due - s.srs[b.id].due).slice(0, 20);
    const fresh = p.filter((t) => !s.srs[t.id]).slice(0, NEW_CAP);
    return [...later, ...fresh].map((t) => t.id);
  }
  const due = shuffle(p.filter((t) => isDue(s.srs, t.id, day)));
  const fresh = p.filter((t) => !s.srs[t.id]).slice(0, NEW_CAP);
  return [...due, ...fresh].map((t) => t.id);
}

function Face({ back, show, children }) {
  return <span aria-hidden={!show} className="fc-face rounded-[20px] border-[3px] border-line p-5 sm:p-7 flex flex-col justify-center min-h-[280px] shadow-[0_6px_0_var(--color-line)]" style={{ gridArea: "1 / 1", background: back ? "var(--color-bg3)" : "var(--color-bg2)", transform: back ? "rotateY(180deg)" : undefined }}>{children}</span>;
}

function Card({ t, reverse, flipped, onFlip, cardRef }) {
  const flat = reduced();
  const term = (
    <>
      <span className="chip self-start mb-3 num">EP{t.ep}</span>
      <span className="block font-display font-extrabold text-3xl sm:text-4xl leading-tight">{t.name}</span>
      {reverse && t.aka?.length ? <span className="block text-dim mt-2 text-[15px]">Also: {t.aka.join(", ")}</span> : null}
    </>
  );
  const def = (
    <>
      {reverse ? <span className="chip self-start mb-3 num">EP{t.ep}</span> : <span className="block font-display font-extrabold text-lg text-mo mb-2">{t.name}</span>}
      <span className="block text-[18px] sm:text-xl leading-snug font-semibold">{t.def}</span>
      {!reverse && (t.exFull || t.ex) ? <span className="block text-dim mt-3 text-[15px]"><span className="font-bold">Example:</span> {t.exFull || t.ex}</span> : null}
      {!reverse && t.note ? <span className="block text-dim mt-2 text-[15px]">{t.note}</span> : null}
    </>
  );
  const front = reverse ? def : term, back = reverse ? term : def;
  return (
    <button ref={cardRef} onClick={onFlip} className="block w-full text-left rounded-[20px]" style={{ perspective: 1400 }}>
      <span className="sr-only">{flipped ? "Answer side. " : "Question side. Press to flip. "}</span>
      {flat ? (
        <span className="grid"><Face back={flipped} show>{flipped ? back : front}</Face></span>
      ) : (
        <span className="grid" style={{ transformStyle: "preserve-3d", transition: "transform 300ms var(--ease-out)", transform: flipped ? "rotateY(180deg)" : "none" }}>
          <Face show={!flipped}>{front}</Face>
          <Face back show={flipped}>{back}</Face>
        </span>
      )}
    </button>
  );
}

// Confusion pairs: study the look-alikes side by side, then name the one being described.
function PairRound({ duel, onDone }) {
  const [stage, setStage] = useState("study"); const [pick, setPick] = useState(null);
  const target = useMemo(() => duel.sides[rnd(duel.sides.length)], [duel]);
  const options = useMemo(() => shuffle(duel.sides), [duel]);
  const answer = useCallback((id) => {
    if (pick) return; const ok = id === target; setPick(id); ok ? sfx.correct(0) : sfx.wrong();
    const s = useStore.getState(); s.review(target, ok ? "good" : "again"); s.mark(target, ok); s.addXp(2);
  }, [pick, target]);
  useEffect(() => {
    const h = (e) => {
      if (typing(e) || modKey(e)) return;
      if (e.key === " " && e.target?.tagName !== "BUTTON") { e.preventDefault(); if (stage === "study") { sfx.flip(); setStage("quiz"); } else if (pick) onDone(); }
      else if (stage === "quiz" && !pick && /^[1-9]$/.test(e.key) && options[+e.key - 1]) { e.preventDefault(); answer(options[+e.key - 1]); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [stage, pick, options, answer, onDone]);
  if (stage === "study") return (
    <div className="card p-4 sm:p-6">
      <h2 className="text-xl mb-3">Don't confuse these</h2>
      <Versus ids={duel.sides} hook={duel.hook} />
      <div className="mt-5 flex items-center gap-3"><Btn size="lg" onClick={() => { sfx.flip(); setStage("quiz"); }}>Quiz me</Btn><span className="hidden sm:inline text-dim text-sm font-semibold"><Kbd>Space</Kbd></span></div>
    </div>
  );
  const ok = pick === target;
  return (
    <div className="card p-4 sm:p-6 pop">
      <h2 className="text-xl">Which one is this?</h2>
      <p className="mt-3 rounded-2xl bg-bg3 p-4 sm:p-5 text-[18px] sm:text-xl font-semibold leading-snug">{T[target].def}</p>
      <div className={`mt-4 grid gap-2.5 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((id, i) => {
          const right = pick && id === target, wrong = pick === id && id !== target;
          return (
            <button key={id} disabled={!!pick} onClick={() => answer(id)} className={`press min-h-12 rounded-2xl border-[3px] px-4 py-3 text-left font-display font-extrabold text-[17px] flex items-center gap-2.5 ${right ? "border-good bg-good/15" : wrong ? "border-rush bg-rush/15" : "border-ink/15 bg-bg2 hov"}`}>
              <Kbd className="hidden sm:inline-flex">{i + 1}</Kbd><span className="flex-1">{T[id].name}</span>
              {right ? <Check size={20} weight="bold" color="var(--color-good)" /> : wrong ? <X size={20} weight="bold" color="var(--color-rush)" /> : null}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-4 min-h-12">
        {pick ? (
          <div className="flex flex-wrap items-center gap-3 rise">
            <p className="font-bold flex-1 min-w-[200px]">{ok ? "Right." : `Not quite. It was ${T[target].name}.`} <span className="text-dim">{duel.hook}</span></p>
            <Btn onClick={onDone} autoFocus>Next</Btn>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function Flashcards({ query = {} }) {
  const [mode, setMode] = useState(() => modeOf(query.mode)); const [ep, setEp] = useState(() => epOf(query.ep));
  const [ahead, setAhead] = useState(false);
  const [queue, setQueue] = useState(() => build(modeOf(query.mode), epOf(query.ep), false));
  const [total, setTotal] = useState(() => queue.length); const [done, setDone] = useState(0); const [flipped, setFlipped] = useState(false);
  const srs = useStore((s) => s.srs); const cardRef = useRef(null); const first = useRef(true); const rated = useRef(false);

  const start = useCallback((m, e, a = false) => { const q = build(m, e, a); setMode(m); setEp(e); setAhead(a); setQueue(q); setTotal(q.length); setDone(0); setFlipped(false); }, []);
  useEffect(() => { if (first.current) { first.current = false; return; } start(modeOf(query.mode), epOf(query.ep)); }, [query.mode, query.ep, start]);

  const day = dayNumber(); const p = pool(ep);
  const dueToday = p.filter((t) => isDue(srs, t.id, day)).length; const fresh = p.filter((t) => !srs[t.id]).length;
  const id = queue[0]; const pairs = mode === "pairs"; const t = !pairs && id ? T[id] : null; const duel = pairs && id ? G.duels.find((d) => d.id === id) : null;

  const flip = useCallback(() => { sfx.flip(); setFlipped((f) => !f); }, []);
  const rate = useCallback((grade) => {
    if (!t || !flipped) return;
    const s = useStore.getState(); s.review(t.id, grade); s.mark(t.id, grade !== "again"); s.addXp(2);
    grade === "again" ? sfx.wrong() : sfx.correct(grade === "easy" ? 2 : 0);
    setFlipped(false);
    // "Again" comes back at the end of this session.
    setQueue((q) => (grade === "again" && q.length > 1 ? [...q.slice(1), q[0]] : q.slice(1)));
    if (grade !== "again" || queue.length === 1) setDone((d) => d + 1);
    rated.current = true;
  }, [t, flipped, queue.length]);
  useEffect(() => { if (rated.current) { rated.current = false; cardRef.current?.focus({ preventScroll: true }); } }, [id, done, queue.length]);
  const nextPair = useCallback(() => { setQueue((q) => q.slice(1)); setDone((d) => d + 1); }, []);

  useEffect(() => {
    if (pairs) return;
    const h = (e) => {
      if (typing(e) || modKey(e) || !t) return;
      if (e.key === " ") { if (e.target?.tagName === "BUTTON" || e.target?.tagName === "A") return; e.preventDefault(); flip(); }
      else if (flipped && e.key === "1") { e.preventDefault(); rate("again"); }
      else if (flipped && e.key === "2") { e.preventDefault(); rate("good"); }
      else if (flipped && e.key === "3") { e.preventDefault(); rate("easy"); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [pairs, t, flipped, flip, rate]);

  const left = queue.length;
  return (
    <Page title="Flashcards" sub="Flip, be honest, rate. Cards you find hard come back sooner.">
      <style>{`.fc-face{backface-visibility:hidden;-webkit-backface-visibility:hidden}`}</style>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Seg label="Mode" options={MODES} value={mode} onChange={(m) => start(m, ep)} />
        <EpSelect value={ep} onChange={(e) => start(mode, e)} />
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2" aria-live="polite">
        <span className="chip !text-ink"><span className="num">{left}</span> {pairs ? (left === 1 ? "pair left" : "pairs left") : left === 1 ? "card left" : "cards left"}</span>
        {pairs ? null : <span className="chip !text-ink"><span className="num">{dueToday}</span> due today</span>}
        {pairs || mode === "weak" ? null : <span className="chip"><span className="num">{fresh}</span> new</span>}
        {ahead ? <span className="chip !text-ink border-2 border-sage/60">Studying ahead</span> : null}
      </div>
      <Bar pct={total ? done / total : 0} className="mb-5" label="Session progress" />

      {duel ? <PairRound key={duel.id + done} duel={duel} onDone={nextPair} /> : null}

      {t ? (
        <div className="max-w-[720px] mx-auto">
          <Card key={t.id + ":" + done + ":" + left} t={t} reverse={mode === "reverse"} flipped={flipped} onFlip={flip} cardRef={cardRef} />
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            <Btn v="danger" disabled={!flipped} onClick={() => rate("again")} silent>Again <Kbd className="hidden sm:inline-flex">1</Kbd></Btn>
            <Btn v="primary" disabled={!flipped} onClick={() => rate("good")} silent>Good <Kbd className="hidden sm:inline-flex">2</Kbd></Btn>
            <Btn v="good" disabled={!flipped} onClick={() => rate("easy")} silent>Easy <Kbd className="hidden sm:inline-flex">3</Kbd></Btn>
          </div>
          <p className="text-center text-dim text-[14px] font-semibold mt-3">{flipped ? "How well did you know it?" : <>Say the answer out loud, then flip. <span className="hidden sm:inline"><Kbd>Space</Kbd> flips.</span></>}</p>
        </div>
      ) : null}

      {!id ? (
        total > 0 ? (
          <div className="card p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 pop">
            <Toon who="SAGE" pose="proud" size={130} />
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl">Session done</h2>
              <Speech who="SAGE" className="mt-3 max-w-[44ch]">{done} {pairs ? "pairs" : "cards"} reviewed. The hard ones will come back first.</Speech>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {pairs || mode === "weak" ? <Btn onClick={() => start(mode, ep)}><ArrowsClockwise size={18} weight="bold" /> Go again</Btn> : <Btn onClick={() => start(mode, ep, true)}>Study ahead</Btn>}
                <Btn v="ghost" onClick={() => go("/")}>Home</Btn>
              </div>
            </div>
          </div>
        ) : mode === "weak" ? (
          <Empty title="No weak terms here" action={<Btn onClick={() => start("normal", ep)}>Switch to Normal</Btn>}>Terms you miss in games, tests and flashcards collect here. Nothing has been missed for this filter yet.</Empty>
        ) : pairs ? (
          <Empty title="No pairs for this episode" action={<Btn onClick={() => start("pairs", "all")}>Show all pairs</Btn>}>This episode has no look-alike terms to drill.</Empty>
        ) : (
          <Empty title="Nothing is due" action={<Btn onClick={() => start(mode, ep, true)}>Study ahead</Btn>}>You are all caught up for today. Come back tomorrow, or study ahead now.</Empty>
        )
      ) : null}
    </Page>
  );
}
