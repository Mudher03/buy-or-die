import React, { useEffect, useMemo, useRef, useState } from "react";
import { Timer, Lock, Sparkle, Check, X, ArrowRight, ArrowLeft, Warning, PencilSimple, Target, ArrowCounterClockwise, LockKey } from "@phosphor-icons/react";
import { C, TERMS, T, MCQ_BY_ID, FR, shuffle, spread } from "../lib/content";
import { useStore, weakTerms, testsDone } from "../lib/store";
import { grade, rewrite, buildVocab, finalScore, similarity, vagueIn, VAGUE } from "../lib/grader";
import { ollamaModel, judge, writeScenarios, answerScenarios } from "../lib/ollama";
import { generateTest } from "../lib/testgen";
import { clean } from "../lib/text";
import { useTrap } from "../lib/trap";
import { go } from "../lib/router";
import { sfx } from "../lib/sound";
import { fireworks, party, reduced } from "../lib/fx";
import { Page, Btn, Bar, Kbd, Seg } from "../ui/kit";
import { Toon, Speech } from "../ui/Cast";
import { FINAL_TESTS } from "../lib/hour";
import { FinalCard } from "./Hour";

const vocab = buildVocab(TERMS);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, "0")}`;
const CONF = [["sure", "Sure"], ["unsure", "Unsure"], ["guessing", "Guessing"]];

function resolve(id, s) {
  if (/^\d+$/.test(id)) { const t = C.tests[+id - 1]; return t ? { key: t.n, name: `Test ${t.n}: ${t.name}`, minutes: t.minutes, mcq: t.mcq.map((i) => MCQ_BY_ID[i]), fr: t.fr.map((i) => FR[i]) } : null; }
  const last = FINAL_TESTS[id]; if (last) return { key: last.id, name: last.name, minutes: last.minutes, mcq: last.mcq.map((i) => MCQ_BY_ID[i]), fr: last.fr.map((i) => FR[i]) };
  const g = s.generated.find((x) => x.id === id); return g ? { key: g.id, name: g.name, minutes: 0, mcq: g.mcq, fr: g.fr, gen: true } : null;
}

// ───────────────────────── list ─────────────────────────
export default function Tests() {
  const s = useStore(); const done = testsDone(s); const open = done >= 7;
  const [gen, setGen] = useState(null); // { step } while generating
  const [aiOn, setAiOn] = useState(null);
  useEffect(() => { let live = true; ollamaModel().then((m) => live && setAiOn(!!m)); return () => { live = false; }; }, []);
  const make = async () => {
    setGen({ step: "Checking your missed concepts" });
    const weakIds = [...new Set([...weakTerms(s, 40).map((t) => t.id), ...Object.keys(s.missed)])];
    const model = await ollamaModel(true);
    const t = await generateTest({ weakIds, writer: model ? writeScenarios : null, checker: model ? answerScenarios : null, onStep: (step) => setGen({ step }) });
    t.name = `Generated Test ${s.generated.length + 1}`;
    useStore.getState().set({ generated: [t, ...s.generated].slice(0, 6) });
    sfx.unlock(); setGen(null); go(`/test/${t.id}`);
  };
  if (gen) return (
    <Page title="Building your test">
      <div className="card p-8 grid place-items-center text-center" aria-live="polite">
        <Toon who="PIX" pose="think" size={170} />
        <p className="font-display font-extrabold text-2xl mt-3">{gen.step}…</p>
        <p className="text-dim mt-1 max-w-[52ch]">Every term, answer and rubric comes from the course content. About 60% of the questions come from the concepts you missed.</p>
        <div className="mt-5 w-9 h-9 rounded-full border-4 border-bg4 border-t-mo" style={{ animation: "spin 700ms linear infinite" }} aria-hidden />
      </div>
    </Page>
  );
  return (
    <Page wide title="Practice Tests" sub="Seven tests, each harder than the last. About 20 multiple choice and 3 to 4 written questions. No feedback until you hand it in, then a strict marker goes through every point.">
      <div className="grid sm:grid-cols-2 gap-4 mb-4">{Object.values(FINAL_TESTS).map((t) => <FinalCard key={t.id} t={t} rec={s.tests[t.id]} />)}</div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {C.tests.map((t, i) => { const rec = s.tests[t.n]; return (
          <a key={t.n} href={`#/test/${t.n}`} className="press lift rise card p-5 flex flex-col" style={{ "--i": i }}>
            <span className="flex items-center gap-3">
              <span className="num grid place-items-center w-12 h-12 rounded-2xl bg-agency text-line font-display font-extrabold text-2xl border-[3px] border-line shadow-[0_4px_0_var(--color-line)]">{t.n}</span>
              <span className="flex-1 min-w-0"><span className="block font-display font-extrabold text-xl leading-tight">{t.name}</span><span className="block text-dim text-[14px] leading-snug">{t.blurb}</span></span>
            </span>
            <span className="flex flex-wrap gap-1.5 mt-3.5">
              <span className="chip">{t.mcq.length} multiple choice</span><span className="chip">{t.fr.length} written</span>
              {t.minutes ? <span className="chip !text-line !bg-rush"><Timer size={14} weight="bold" /> {t.minutes} min</span> : null}
            </span>
            <span className="mt-auto pt-4 flex items-end justify-between">
              {rec ? <span><span className="num font-display font-extrabold text-3xl text-gold">{rec.best.toFixed(1)}</span><span className="text-dim font-bold"> / 10 best</span><span className="block text-[12px] text-dim num">{rec.attempts.length} attempt{rec.attempts.length > 1 ? "s" : ""}</span></span> : <span className="text-dim font-bold text-[15px]">Not taken yet</span>}
              <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-mo">{rec ? "Retake" : "Start"} <ArrowRight size={18} weight="bold" /></span>
            </span>
          </a>); })}
      </div>

      <section className="mt-8">
        <h2 className="text-2xl mb-3">AI Test Generator</h2>
        {open ? (
          <div className="grid lg:grid-cols-[1fr_340px] gap-4">
            <div className="card-hi p-5">
              <div className="flex items-start gap-4">
                <Toon who="PIX" pose="proud" size={110} />
                <div className="flex-1">
                  <p className="text-[15px] leading-relaxed max-w-[58ch]">Unlimited new tests. The code picks the concepts (about 60% from your missed pool), the answers and the rubric from the course content. The local AI only writes fresh scenarios, and anything that breaks the rules is thrown out and rebuilt.</p>
                  <p className="text-[13px] text-dim mt-2">{aiOn === null ? "Looking for the local AI…" : aiOn ? "Local AI found. New scenarios will be written on this computer." : "Local AI is off, so tests are remixed from the question bank. Still new every time."}</p>
                  <Btn size="lg" className="mt-4" onClick={make}><Sparkle size={20} weight="fill" /> Generate a new test</Btn>
                </div>
              </div>
            </div>
            <div className="card p-5">
              <h3 className="text-lg">Your generated tests</h3>
              {s.generated.length ? <ul className="mt-2 space-y-1.5">{s.generated.map((g) => { const rec = s.tests[g.id]; return (
                <li key={g.id}><a href={`#/test/${g.id}`} className="press hov flex items-center gap-3 rounded-xl px-3 py-2 bg-bg3"><span className="flex-1 min-w-0"><span className="block font-bold leading-tight">{g.name}</span><span className="block text-[12px] text-dim">{new Date(g.made).toLocaleDateString()} · {g.by === "ai" ? `${g.stats.ai} AI scenarios` : "bank remix"}</span></span><span className="num font-display font-extrabold text-gold">{rec ? rec.best.toFixed(1) : "new"}</span></a></li>); })}</ul> : <p className="text-dim text-[15px] mt-2">None yet. Your first one takes under a minute.</p>}
            </div>
          </div>
        ) : (
          <div className="card p-5 flex items-center gap-4">
            <span className="grid place-items-center w-14 h-14 rounded-2xl bg-bg3 shrink-0"><Lock size={26} weight="fill" /></span>
            <div className="flex-1">
              <p className="font-display font-extrabold text-lg">Unlocks after all 7 tests</p>
              <p className="text-dim text-[15px]">Finish every practice test once (any score) and you get unlimited new ones built around your missed concepts.</p>
              <div className="flex items-center gap-3 mt-2.5"><Bar pct={done / 7} color="var(--color-agency)" className="flex-1 max-w-[320px]" label="Tests finished" /><span className="num font-bold text-[14px]">{done} / 7</span></div>
            </div>
          </div>
        )}
      </section>
    </Page>
  );
}

// ───────────────────────── run ─────────────────────────
const draftKey = (id, retry) => `bod-draft-${id}${retry ? "-retry" : ""}`;
function build(def, last, retry) {
  let mcq = def.mcq, fr = def.fr;
  if (retry && last) { const m = mcq.filter((q) => last.missedMcq?.includes(q.id)), f = fr.filter((x) => last.missedFr?.includes(x.id)); if (m.length || f.length) { mcq = m; fr = f; } }
  return { mcq: spread(shuffle(mcq)).map((q) => ({ id: q.id, options: q.options })), fr: shuffle(fr).map((f) => f.id), ans: {}, text: {}, conf: {}, start: Date.now() };
}

export function TestRun({ id, query }) {
  const s = useStore(); const def = useMemo(() => resolve(id, useStore.getState()), [id]); const retry = !!query?.retry;
  const [phase, setPhase] = useState("intro");
  const [d, setD] = useState(() => { if (!def) return null; try { const raw = JSON.parse(localStorage.getItem(draftKey(id, retry)) || "null"); if (raw && raw.mcq && Date.now() - raw.start < 6 * 3600e3) return raw; } catch {} return null; });
  const [idx, setIdx] = useState(0); const [res, setRes] = useState(null); const [step, setStep] = useState({ i: 0, n: 0, basic: false });
  const [now, setNow] = useState(Date.now()); const [confirm, setConfirm] = useState(false);
  const closeConfirm = React.useCallback(() => setConfirm(false), []); const trapRef = useTrap(confirm, closeConfirm);
  const resumed = useRef(!!d);
  useEffect(() => { if (d && phase === "run") localStorage.setItem(draftKey(id, retry), JSON.stringify(d)); }, [d, phase, id, retry]);
  const qById = useMemo(() => Object.fromEntries((def?.mcq || []).map((q) => [q.id, q])), [def]);
  const fById = useMemo(() => Object.fromEntries((def?.fr || []).map((f) => [f.id, f])), [def]);
  const items = useMemo(() => (d ? [...d.mcq.map((m) => ({ type: "mcq", q: qById[m.id], options: m.options })), ...d.fr.map((f) => ({ type: "fr", f: fById[f] }))].filter((x) => x.q || x.f) : []), [d, qById, fById]);
  const total = def ? def.minutes * 60 : 0; const left = d && total ? Math.max(0, total - Math.floor((now - d.start) / 1000)) : null;
  const submitting = useRef(false);

  const submit = async () => {
    if (submitting.current) return; submitting.current = true; setConfirm(false); setPhase("grading"); sfx.whoosh();
    const frs = items.filter((x) => x.type === "fr").map((x) => x.f); const t0 = Date.now();
    const model = await ollamaModel(); let basic = !model; const graded = [];
    for (let i = 0; i < frs.length; i++) {
      setStep({ i: i + 1, n: frs.length, basic });
      const text = d.text[frs[i].id] || ""; let ai = null;
      // the local AI is only asked about named terms whose definition or example the keyword pass did not find
      const pre = grade(frs[i], text, { vocab }); const ask = pre.elements.filter((e) => !e.awarded && pre.named.includes(e.item) && (e.kind === "definition" || e.kind === "example")).map((e) => e.id);
      if (model && ask.length && text.trim().length >= 8) { ai = await judge(frs[i], text, ask); if (!ai) basic = true; }
      graded.push(grade(frs[i], text, { vocab, ai }));
    }
    setStep({ i: frs.length, n: frs.length, basic });
    const wait = 1800 - (Date.now() - t0); if (wait > 0 && !reduced()) await new Promise((r) => setTimeout(r, wait));
    const mcqRows = items.filter((x) => x.type === "mcq").map((x) => ({ q: x.q, mine: d.ans[x.q.id] || null, ok: d.ans[x.q.id] === x.q.answer }));
    const frRows = frs.map((f, i) => ({ f, text: d.text[f.id] || "", conf: d.conf[f.id] || null, r: graded[i], rw: rewrite(f, d.text[f.id] || "", graded[i], { vocab }) }));
    const mcqRight = mcqRows.filter((r) => r.ok).length, frPoints = graded.reduce((a, r) => a + r.points, 0), frMax = graded.reduce((a, r) => a + r.max, 0);
    const fs = finalScore(mcqRight, mcqRows.length, frPoints, frMax);
    const st = useStore.getState();
    mcqRows.forEach((r) => st.mark(r.q.term, r.ok));
    frRows.forEach(({ f, r }) => { for (const c of new Set(f.elements.map((e) => e.concept).filter(Boolean))) { const mine = r.elements.filter((e) => e.concept === c); if (mine.length) st.mark(c, mine.every((e) => e.awarded)); } });
    const xp = Math.round((fs.score * 15 + frPoints * 3) * (retry ? 0.5 : 1));
    const out = { ...fs, mcqRight, mcqTotal: mcqRows.length, frPoints, frMax, mcqRows, frRows, basic, xp, date: Date.now(), took: Math.round((Date.now() - d.start) / 1000) };
    const prevBest = st.tests[def.key]?.best ?? null;
    if (!retry) st.saveTest(def.key, { score: fs.score, mcqRight, mcqTotal: mcqRows.length, frPoints, frMax, date: out.date, basic, missedMcq: mcqRows.filter((r) => !r.ok).map((r) => r.q.id), missedFr: frRows.filter((x) => x.r.points < x.r.max).map((x) => x.f.id) });
    st.addXp(xp); st.played();
    out.record = !retry && prevBest !== null && fs.score > prevBest;
    localStorage.removeItem(draftKey(id, retry));
    setRes(out); setPhase("results"); window.scrollTo(0, 0);
  };

  useEffect(() => { if (phase !== "run" || !total) return; const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, [phase, total]);
  useEffect(() => { if (phase === "run" && left === 0) submit(); }, [left, phase]); // eslint-disable-line
  useEffect(() => { if (phase === "run" && left !== null && left <= 10 && left > 0) sfx.tick(); }, [left, phase]);

  // keyboard: number keys answer, Enter / arrows move
  useEffect(() => {
    if (phase !== "run" || confirm) return; // keys are off while the hand-in dialog is open
    const on = (e) => {
      const tag = e.target.tagName; if (tag === "TEXTAREA" || tag === "INPUT" || e.metaKey || e.ctrlKey || e.altKey) return;
      const it = items[idx]; if (!it) return;
      if (it.type === "mcq" && /^[1-9]$/.test(e.key)) { const o = it.options[+e.key - 1]; if (o) { sfx.click(); setD((x) => ({ ...x, ans: { ...x.ans, [it.q.id]: o } })); } }
      else if (e.key === "Enter" || e.key === "ArrowRight") { if (tag === "BUTTON" && e.key === "Enter") return; e.preventDefault(); setIdx((i) => Math.min(items.length - 1, i + 1)); }
      else if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", on); return () => window.removeEventListener("keydown", on);
  }, [phase, items, idx, confirm]);

  if (!def) return <Page back="/tests" title="Test not found"><p className="text-dim">That test does not exist on this computer.</p></Page>;

  if (phase === "intro") {
    const last = s.tests[def.key]?.attempts?.at(-1); const nM = retry && last ? def.mcq.filter((q) => last.missedMcq?.includes(q.id)).length : def.mcq.length; const nF = retry && last ? def.fr.filter((f) => last.missedFr?.includes(f.id)).length : def.fr.length;
    const start = (fresh) => { if (fresh || !d) { setD(build(def, last, retry)); setIdx(0); } else setD((x) => (def.minutes ? x : x)); setNow(Date.now()); setPhase("run"); sfx.whoosh(); };
    return (
      <div className="min-h-[100dvh] grid place-items-center px-4 py-10">
        <div className="card p-7 sm:p-9 max-w-[640px] w-full pop">
          <div className="flex items-end gap-4">
            <Toon who="VERA" pose="hold" size={150} />
            <Speech who="VERA" className="flex-1 mb-6">{retry ? "Just the ones you missed. Same rules, same red pen." : def.minutes ? "This one is timed. Exam rules: no feedback until you hand it in." : "No feedback until you hand it in. Then I mark every single point."}</Speech>
          </div>
          <h1 className="text-3xl sm:text-4xl mt-2">{def.name}{retry ? " (retry)" : ""}</h1>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li className="flex gap-2.5"><Check size={20} weight="bold" color="var(--color-good)" className="shrink-0 mt-0.5" /><span><b className="num">{nM}</b> multiple choice and <b className="num">{nF}</b> written questions, shuffled every attempt.</span></li>
            <li className="flex gap-2.5"><Check size={20} weight="bold" color="var(--color-good)" className="shrink-0 mt-0.5" /><span>Written answers are marked point by point: the term named, its definition, an example, the marketer's action. Vague words like “things” or “etc.” earn nothing.</span></li>
            <li className="flex gap-2.5"><Check size={20} weight="bold" color="var(--color-good)" className="shrink-0 mt-0.5" /><span>Score out of 10: 40% multiple choice, 60% written. There is no pass mark here, every test stays open.</span></li>
            {def.minutes ? <li className="flex gap-2.5"><Timer size={20} weight="bold" color="var(--color-rush)" className="shrink-0 mt-0.5" /><span><b className="num">{def.minutes} minutes</b> on the clock. It hands in by itself at zero.</span></li> : null}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 items-center">
            {resumed.current && d ? <><Btn size="lg" onClick={() => start(false)}>Continue where I stopped</Btn><Btn v="ghost" onClick={() => { resumed.current = false; start(true); }}>Start over</Btn></> : <Btn size="lg" autoFocus onClick={() => start(true)}>Start the test <ArrowRight size={20} weight="bold" /></Btn>}
            <Btn v="quiet" onClick={() => go("/tests")}>Back</Btn>
          </div>
          <p className="text-[13px] text-dim mt-4 flex flex-wrap items-center gap-1.5"><Kbd>1</Kbd><Kbd>2</Kbd><Kbd>3</Kbd><Kbd>4</Kbd> pick an answer <Kbd>←</Kbd><Kbd>→</Kbd> move between questions</p>
        </div>
      </div>
    );
  }

  if (phase === "grading") return <Grading step={step} />;
  if (phase === "results" && res) return <Results def={def} res={res} id={id} retry={retry} />;

  const it = items[idx]; const answered = (x) => (x.type === "mcq" ? !!d.ans[x.q.id] : (d.text[x.f.id] || "").trim().length > 0); const nDone = items.filter(answered).length;
  const firstFr = items.findIndex((x) => x.type === "fr");
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="sticky top-0 z-10 bg-bg/95 backdrop-blur border-b-2 border-ink/8">
        <div className="max-w-[900px] mx-auto px-4 py-3 flex items-center gap-3">
          <button aria-label="Leave the test" onClick={() => go("/tests")} className="press hov grid place-items-center w-10 h-10 rounded-xl bg-bg3 shrink-0"><X size={18} weight="bold" /></button>
          <div className="flex-1 min-w-0">
            <div className="font-display font-extrabold leading-tight truncate">{def.name}</div>
            <Bar pct={nDone / items.length} h={7} className="mt-1.5" label="Questions answered" />
          </div>
          <span className="num font-bold text-[14px] text-dim">{nDone} / {items.length}</span>
          {left !== null ? <span role="timer" aria-live={left <= 60 ? "polite" : "off"} className={`num inline-flex items-center gap-1.5 font-display font-extrabold text-lg px-3 py-1 rounded-xl ${left <= 60 ? "bg-rush text-line" : left <= 300 ? "bg-bg3 text-gold" : "bg-bg3"}`}><Timer size={18} weight="bold" />{fmt(left)}</span> : null}
        </div>
      </header>

      <div className="flex-1 max-w-[900px] w-full mx-auto px-4 py-6">
        <nav aria-label="Questions" className="flex flex-wrap gap-1.5 mb-5">
          {items.map((x, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`${x.type === "mcq" ? "Question" : "Written question"} ${x.type === "mcq" ? i + 1 : i - firstFr + 1}${answered(x) ? ", answered" : ", not answered"}`} aria-current={i === idx ? "step" : undefined}
              className={`press num w-9 h-9 rounded-lg text-[13px] font-bold border-2 ${i === idx ? "border-mo" : "border-transparent"} ${answered(x) ? (x.type === "fr" ? "bg-agency text-line" : "bg-sage text-line") : "bg-bg3 text-dim hov"}`}>{x.type === "mcq" ? i + 1 : `W${i - firstFr + 1}`}</button>
          ))}
        </nav>

        {it.type === "mcq" ? (
          <section key={it.q.id} className="pop">
            <p className="text-dim font-bold text-[14px]">Question <span className="num">{idx + 1}</span> of <span className="num">{d.mcq.length}</span> · multiple choice</p>
            <h2 className="text-2xl sm:text-[28px] leading-snug mt-2 font-display font-extrabold">{it.q.prompt}</h2>
            <div role="radiogroup" aria-label="Answers" className="grid gap-2.5 mt-5">
              {it.options.map((o, k) => { const on = d.ans[it.q.id] === o; return (
                <button key={o} role="radio" aria-checked={on} onClick={() => { sfx.click(); setD((x) => ({ ...x, ans: { ...x.ans, [it.q.id]: o } })); }}
                  className={`press text-left rounded-2xl border-[3px] px-4 py-3.5 flex items-center gap-3 text-[17px] font-semibold ${on ? "border-mo bg-bg3" : "border-ink/10 bg-bg2 hov"}`}>
                  <Kbd className={on ? "!bg-mo !text-line !border-mo" : ""}>{k + 1}</Kbd><span className="flex-1">{o}</span>{on ? <Check size={20} weight="bold" color="var(--color-mo)" /> : null}
                </button>); })}
            </div>
          </section>
        ) : (
          <section key={it.f.id} className="pop">
            <p className="text-dim font-bold text-[14px]">Written question <span className="num">{idx - firstFr + 1}</span> of <span className="num">{d.fr.length}</span> · <span className="num">{it.f.maxPoints}</span> points</p>
            <h2 className="text-2xl sm:text-[26px] leading-snug mt-2 font-display font-extrabold">{it.f.prompt}</h2>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span id={`conf-${it.f.id}`} className="font-bold text-[15px]">Before you write: how sure are you?</span>
              <Seg label="How sure are you?" options={CONF} value={d.conf[it.f.id] || ""} onChange={(v) => { sfx.click(); setD((x) => ({ ...x, conf: { ...x.conf, [it.f.id]: v } })); }} />
            </div>
            <label htmlFor={`a-${it.f.id}`} className="block font-bold text-[15px] mt-4 mb-1.5">Your answer</label>
            <textarea id={`a-${it.f.id}`} rows={9} disabled={!d.conf[it.f.id]} value={d.text[it.f.id] || ""} onChange={(e) => setD((x) => ({ ...x, text: { ...x.text, [it.f.id]: e.target.value } }))} spellCheck={false}
              placeholder={d.conf[it.f.id] ? "Name each term, define it, give the example, add the marketer's action. One idea per line works well." : "Pick how sure you are first."}
              className="w-full rounded-2xl bg-bg2 border-[3px] border-ink/12 focus:border-mo outline-none px-4 py-3 text-[16px] leading-relaxed disabled:opacity-50 placeholder:text-dim/80" />
            <p className="text-[13px] text-dim mt-1.5">Each point is all or nothing. Name the term itself: a definition without its term scores nothing.</p>
          </section>
        )}
      </div>

      <footer className="sticky bottom-0 bg-bg/95 backdrop-blur border-t-2 border-ink/8">
        <div className="max-w-[900px] mx-auto px-4 py-3 flex items-center gap-3">
          <Btn v="ghost" disabled={idx === 0} onClick={() => setIdx(idx - 1)}><ArrowLeft size={18} weight="bold" /> Back</Btn>
          <span className="flex-1" />
          {idx < items.length - 1 ? <Btn onClick={() => setIdx(idx + 1)}>Next <ArrowRight size={18} weight="bold" /></Btn> : null}
          <Btn v={idx === items.length - 1 ? "good" : "ghost"} onClick={() => setConfirm(true)}>Hand in</Btn>
        </div>
      </footer>

      {confirm ? (
        <div className="fixed inset-0 z-30 grid place-items-center bg-line/75 px-4" role="dialog" aria-modal="true" aria-labelledby="hand-in">
          <div ref={trapRef} className="card-hi p-6 max-w-[440px] w-full pop">
            <h2 id="hand-in" className="text-2xl">Hand it in?</h2>
            <p className="mt-2 text-[15px]">{nDone === items.length ? "Every question has an answer." : <><b className="num">{items.length - nDone}</b> question{items.length - nDone > 1 ? "s are" : " is"} still blank and will score zero.</>} You cannot change answers after this.</p>
            <div className="mt-5 flex gap-3"><Btn v="good" size="lg" autoFocus onClick={submit}>Hand in</Btn><Btn v="ghost" size="lg" onClick={() => setConfirm(false)}>Keep working</Btn></div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

// ───────────────────────── grading screen ─────────────────────────
function Grading({ step }) {
  return (
    <div className="min-h-[100dvh] grid place-items-center px-4">
      <div className="text-center" aria-live="polite">
        <div className="flex items-end justify-center gap-5">
          <Toon who="VERA" pose="think" size={200} />
          <div className="relative w-[190px] h-[230px] rounded-xl bg-[#f5f1ff] border-[3px] border-line shadow-[0_6px_0_var(--color-line)] mb-4 overflow-hidden" aria-hidden>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <span key={i} className="absolute left-4 h-[5px] rounded bg-[#b9b2d6]" style={{ top: 26 + i * 27, width: [140, 120, 150, 96, 138, 110, 128][i] }} />)}
            <span className="absolute left-4 h-[4px] w-[90px] rounded bg-rush" style={{ top: 62 }} /><span className="absolute left-12 h-[4px] w-[70px] rounded bg-rush" style={{ top: 143 }} />
            <span className="absolute top-[88px] left-5" style={{ animation: "scribble 1.1s ease-in-out infinite" }}>
              <svg width="74" height="74" viewBox="0 0 74 74"><g transform="rotate(38 37 37)"><rect x="30" y="4" width="14" height="50" rx="4" fill="#FF4D4D" stroke="#0B0915" strokeWidth="3" /><path d="M30 54 L37 70 L44 54 Z" fill="#F5F1FF" stroke="#0B0915" strokeWidth="3" strokeLinejoin="round" /><path d="M35 64 L37 70 L39 64 Z" fill="#FF4D4D" /></g></svg>
            </span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl mt-5">Grading…</h1>
        <p className="text-dim mt-2 text-lg">{step.n ? <>Vera is marking written answer <span className="num">{Math.max(1, step.i)}</span> of <span className="num">{step.n}</span>, point by point.</> : "Vera is uncapping the red pen."}</p>
        {step.basic ? <p className="text-[12px] text-dim mt-3">basic grading</p> : null}
      </div>
    </div>
  );
}

// ───────────────────────── results ─────────────────────────
function useCountUp(to, ms = 1300) {
  const [v, setV] = useState(reduced() ? to : 0);
  useEffect(() => { if (reduced()) return; let raf; const t0 = performance.now(); const tick = (t) => { const p = Math.min(1, (t - t0) / ms); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf); }, [to, ms]);
  return v;
}
const VAGUE_SPLIT = new RegExp(`\\b(${VAGUE.filter((v) => !v.includes("(?=")).map((v) => v.replace(/ /g, "\\s+")).join("|")}|and more|and others)(?![a-z])`, "gi");
function Mine({ text }) {
  if (!text.trim()) return <span className="text-dim italic">Left blank.</span>;
  const parts = text.split(VAGUE_SPLIT);
  return <>{parts.map((p, i) => (i % 2 && vagueIn(p + ".") ? <mark key={i} className="bg-rush/25 text-ink underline decoration-rush decoration-wavy underline-offset-4 rounded px-0.5" title="too vague: name the term">{p}</mark> : <React.Fragment key={i}>{p}</React.Fragment>))}</>;
}
function Model({ f, r }) {
  const missing = r.elements.filter((e) => !e.awarded).map((e) => f.elements.find((x) => x.id === e.id));
  const hit = (line) => { const c = clean(line); return missing.some((e) => (e.item && f.elements.find((x) => x.item === e.item && x.kind === "term")?.terms.some((n) => c.includes(clean(n.replace(/\(.*?\)/g, ""))))) || (!e.item && (e.kw || []).some((k) => c.includes(clean(k))))); };
  return <>{f.modelAnswer.split("\n").map((line, i) => <p key={i} className={`rounded-lg px-2 py-1 -mx-2 ${hit(line) ? "bg-gold/15 border-l-4 border-gold" : ""}`}>{line}</p>)}</>;
}

function Rewrite({ row }) {
  const [typed, setTyped] = useState(""); const [locked, setLocked] = useState(false); const sim = similarity(typed, row.rw.text);
  useEffect(() => { if (!locked && sim >= 0.92) { setLocked(true); sfx.star(); useStore.getState().rewriteLocked(); } }, [sim, locked]);
  const id = `rw-${row.f.id}`;
  return (
    <div className="mt-4 rounded-2xl bg-bg3 p-4">
      <div className="flex items-center gap-2"><PencilSimple size={18} weight="fill" color="var(--color-good)" /><h4 className="font-display font-extrabold text-[17px]">Full-marks rewrite of your answer</h4></div>
      <p className="text-[13px] text-dim mt-0.5">{row.rw.usedModel || !row.rw.keptOwn ? "Your answer had no full-mark parts to keep, so this is the model wording." : `Kept ${row.rw.keptOwn} of your own ${row.rw.items} part${row.rw.items > 1 ? "s" : ""} that already earned every point, and fixed the rest.`}</p>
      <div className="mt-2 rounded-xl bg-bg2 px-3.5 py-3 text-[15px] leading-relaxed whitespace-pre-line select-none" aria-label="Rewrite to retype">{row.rw.text}</div>
      {locked ? <p className="mt-3 inline-flex items-center gap-2 font-display font-extrabold text-good"><LockKey size={20} weight="fill" /> Locked in. +25 XP</p> : (
        <>
          <label htmlFor={id} className="block font-bold text-[14px] mt-3 mb-1">Retype it once to lock it in</label>
          <textarea id={id} rows={4} value={typed} onChange={(e) => setTyped(e.target.value)} onPaste={(e) => e.preventDefault()} spellCheck={false} className="w-full rounded-xl bg-bg2 border-[3px] border-ink/12 focus:border-good outline-none px-3.5 py-2.5 text-[15px] leading-relaxed" placeholder="Type it out by hand. Pasting is off on purpose." />
          <div className="flex items-center gap-3 mt-1.5"><Bar pct={sim} color="var(--color-good)" h={8} className="flex-1" label="How much of the rewrite you have typed" /><span className="num text-[13px] font-bold text-dim">{Math.round(sim * 100)}%</span></div>
        </>
      )}
    </div>
  );
}

function Results({ def, res, id, retry }) {
  const shown = useCountUp(res.score); const s = useStore();
  const great = res.score >= 8.5, ok = res.score >= 5.5;
  useEffect(() => { const t = setTimeout(() => { if (great) { sfx.win(); fireworks(); } else if (ok) { sfx.star(); party(); } else sfx.lose(); if (res.record) setTimeout(() => sfx.record(), 600); }, reduced() ? 0 : 1300); return () => clearTimeout(t); }, []); // eslint-disable-line
  const sureWrong = res.frRows.filter((x) => x.conf === "sure" && x.r.points < x.r.max * 0.7);
  const missed = [...new Set(res.frRows.flatMap((x) => x.r.missedConcepts).concat(res.mcqRows.filter((r) => !r.ok).map((r) => r.q.term)))].map((c) => T[c]).filter(Boolean);
  const wrongM = res.mcqRows.filter((r) => !r.ok), rightM = res.mcqRows.filter((r) => r.ok);
  const anyMissed = wrongM.length || res.frRows.some((x) => x.r.points < x.r.max);
  const confLabel = { sure: "Sure", unsure: "Unsure", guessing: "Guessing" };
  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 pb-24">
      <section className="card-hi p-6 sm:p-8 grid md:grid-cols-[1fr_auto] gap-6 items-center">
        <div>
          <p className="text-dim font-bold">{def.name}{retry ? " · retry of missed questions" : ""}</p>
          <div className="flex items-baseline gap-2 mt-1" role="img" aria-label={`Score ${res.score.toFixed(1)} out of 10`}>
            <span className={`num font-display font-extrabold text-[84px] sm:text-[104px] leading-none ${great ? "text-good" : ok ? "text-gold" : "text-rush"}`}>{shown.toFixed(1)}</span><span className="font-display font-extrabold text-3xl text-dim">/ 10</span>
          </div>
          {res.record ? <p className="pop inline-block mt-2 px-3 py-1 rounded-full bg-gold text-line font-display font-extrabold">New record!</p> : null}
          <div className="grid grid-cols-2 gap-3 mt-4 max-w-[460px]">
            <div className="rounded-2xl bg-bg2 p-3"><p className="text-[13px] font-bold text-dim">Multiple choice · 40%</p><p className="num font-display font-extrabold text-2xl">{res.mcqRight} / {res.mcqTotal}</p><Bar pct={res.mcqPct} color="var(--color-sage)" h={7} className="mt-1.5" label="Multiple choice score" /></div>
            <div className="rounded-2xl bg-bg2 p-3"><p className="text-[13px] font-bold text-dim">Written · 60%</p><p className="num font-display font-extrabold text-2xl">{res.frPoints} / {res.frMax}</p><Bar pct={res.frPct} color="var(--color-agency)" h={7} className="mt-1.5" label="Written score" /></div>
          </div>
          <p className="mt-3 inline-flex items-center gap-2 font-display font-extrabold text-mo"><Sparkle size={18} weight="fill" /> +<span className="num">{res.xp}</span> XP</p>
          {res.basic ? <p className="text-[12px] text-dim mt-1">basic grading</p> : null}
        </div>
        <div className="flex items-end gap-2 justify-self-center">
          <Toon who={great ? "RUSH" : "SAGE"} pose={great ? "celebrate" : ok ? "proud" : "think"} size={great ? 150 : 120} />
          <Speech who={great ? "RUSH" : "SAGE"} className="max-w-[230px] mb-8">{great ? "YES! Book the exam, I am READY. Do it again, do it again!" : ok ? "Solid. The gold lines below are exactly the points still on the table." : "This is what practice is for. Fix the gold lines, retype the rewrites, then retry the misses."}</Speech>
        </div>
      </section>

      <div className="flex flex-wrap gap-3 mt-5">
        {anyMissed ? <Btn v="danger" onClick={() => go(`/test/${id}?retry=${Date.now()}`)}><ArrowCounterClockwise size={18} weight="bold" /> Retry the questions I missed</Btn> : null}
        {missed.length ? <Btn v="ghost" onClick={() => go("/drill")}><Target size={18} weight="fill" /> Drill my weak spots</Btn> : null}
        {missed.length ? <Btn v="ghost" onClick={() => go("/flashcards?weak=1")}>Flashcards for these</Btn> : null}
        <Btn v="quiet" onClick={() => go("/tests")}>All tests</Btn>
      </div>

      {res.frRows.length ? (
        <section className="mt-8">
          <h2 className="text-2xl">Confidence vs result</h2>
          <div className="card mt-3 overflow-hidden">
            <table className="w-full text-left text-[15px]">
              <thead className="text-dim text-[13px]"><tr><th className="px-4 py-2.5 font-bold">Written question</th><th className="px-3 py-2.5 font-bold">You said</th><th className="px-3 py-2.5 font-bold text-right">Points</th></tr></thead>
              <tbody>{res.frRows.map((x) => { const bad = x.conf === "sure" && x.r.points < x.r.max * 0.7; return (
                <tr key={x.f.id} className={`border-t-2 border-ink/8 ${bad ? "bg-rush/15" : ""}`}>
                  <td className="px-4 py-2.5">{x.f.prompt}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap font-bold">{x.conf ? confLabel[x.conf] : "Not rated"}{bad ? <span className="ml-2 inline-flex items-center gap-1 text-rush"><Warning size={16} weight="fill" /> sure but wrong</span> : null}</td>
                  <td className="px-3 py-2.5 text-right num font-bold whitespace-nowrap">{x.r.points} / {x.r.max}</td>
                </tr>); })}</tbody>
            </table>
          </div>
          {sureWrong.length ? <p className="text-[14px] text-dim mt-2">“Sure but wrong” is the dangerous kind: you would not have revised these. They went straight to the top of your weak topics.</p> : null}
        </section>
      ) : null}

      {res.frRows.map((x, n) => (
        <section key={x.f.id} className="mt-8">
          <div className="flex items-start gap-3"><h2 className="text-xl sm:text-2xl flex-1">{n === 0 ? "Written answers" : ""}</h2></div>
          <div className="card p-5 mt-2">
            <div className="flex items-start gap-3">
              <h3 className="text-xl flex-1 leading-snug">{x.f.prompt}</h3>
              <span className={`num shrink-0 font-display font-extrabold text-xl px-3 py-1 rounded-xl ${x.r.points === x.r.max ? "bg-good text-line" : x.r.points >= x.r.max * 0.6 ? "bg-gold text-line" : "bg-rush text-line"}`}>{x.r.points} / {x.r.max}</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div><h4 className="text-[13px] font-bold text-dim mb-1">Your answer</h4><div className="rounded-xl bg-bg px-3.5 py-3 text-[15px] leading-relaxed whitespace-pre-wrap min-h-[80px]"><Mine text={x.text} /></div></div>
              <div><h4 className="text-[13px] font-bold text-dim mb-1">Model answer <span className="font-medium">(gold = what yours was missing)</span></h4><div className="rounded-xl bg-bg px-3.5 py-3 text-[15px] leading-relaxed min-h-[80px] space-y-1"><Model f={x.f} r={x.r} /></div></div>
            </div>
            {x.r.flags.length ? <ul className="mt-3 space-y-1">{x.r.flags.map((f, i) => <li key={i} className="flex gap-2 text-[14px] text-rush font-semibold"><Warning size={17} weight="fill" className="shrink-0 mt-0.5" />{f.type === "vague" ? <span>Too vague: name the term. “{f.phrase}” earns nothing.</span> : <span>Same fix repeated for {f.count} items (“{f.text}”). It earns 1 point in total.</span>}</li>)}</ul> : null}
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Points, one by one">
              {x.r.elements.map((e) => <li key={e.id} className={`inline-flex items-center gap-1.5 rounded-full pl-2 pr-3 py-1 text-[13px] font-bold ${e.awarded ? "bg-good/15 text-good" : "bg-rush/15 text-[#ff8a8a]"}`} title={e.awarded ? (e.quote ? `Found: “${e.quote}”` : "Point earned") : e.reason}>{e.awarded ? <Check size={14} weight="bold" /> : <X size={14} weight="bold" />}{e.label}{e.awarded ? "" : <span className="font-medium opacity-90">· {e.reason}</span>}</li>)}
            </ul>
            {x.r.points < x.r.max ? <Rewrite row={x} /> : <p className="mt-3 font-display font-extrabold text-good inline-flex items-center gap-2"><Check size={20} weight="bold" /> Full marks. Nothing to rewrite.</p>}
          </div>
        </section>
      ))}

      <section className="mt-8">
        <h2 className="text-2xl">Multiple choice</h2>
        {wrongM.length ? <ul className="mt-3 space-y-3">{wrongM.map((r) => (
          <li key={r.q.id} className="card p-4">
            <p className="font-bold text-[16px] leading-snug">{r.q.prompt}</p>
            <p className="mt-2 text-[15px] flex gap-2"><X size={18} weight="bold" color="var(--color-rush)" className="shrink-0 mt-0.5" /><span><span className="text-dim">You chose: </span>{r.mine || "no answer"}</span></p>
            <p className="text-[15px] flex gap-2"><Check size={18} weight="bold" color="var(--color-good)" className="shrink-0 mt-0.5" /><span><span className="text-dim">Answer: </span><b>{r.q.answer}</b></span></p>
            <p className="mt-2 text-[14px] text-ink/90 bg-bg rounded-lg px-3 py-2"><span className="font-bold text-sage">Why: </span>{r.q.why}</p>
          </li>))}</ul> : <p className="text-good font-bold mt-2">Every multiple choice question correct.</p>}
        {rightM.length ? <details className="mt-3 card p-4"><summary className="cursor-pointer font-bold">Show the {rightM.length} you got right, with the why</summary><ul className="mt-3 space-y-2.5">{rightM.map((r) => <li key={r.q.id} className="text-[14px]"><span className="font-bold">{r.q.prompt}</span> <span className="text-good font-bold">{r.q.answer}.</span> <span className="text-dim">{r.q.why}</span></li>)}</ul></details> : null}
      </section>

      {missed.length ? (
        <section className="mt-8">
          <h2 className="text-2xl">Added to your missed concepts</h2>
          <p className="text-dim text-[15px] mt-1">These now feed Weak Topics, your flashcards and the drill games.</p>
          <ul className="mt-3 flex flex-wrap gap-2">{missed.map((t) => <li key={t.id}><a href={`#/glossary?q=${encodeURIComponent(t.name)}`} className="press hov inline-flex items-center gap-2 rounded-full bg-bg3 px-3.5 py-1.5 text-[14px] font-bold">{t.name}<span className="chip !py-0 !text-[11px] !bg-bg4">EP{t.ep}</span></a></li>)}</ul>
        </section>
      ) : null}
      <p className="sr-only" aria-live="polite">Your score is {res.score.toFixed(1)} out of 10. Total XP {s.xp}.</p>
    </div>
  );
}
