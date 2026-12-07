import React, { useEffect, useMemo, useRef, useState } from "react";
import { useGame, GameFrame } from "./GameShell";
import { termsIn, blankFor, sample, shuffle, TERMS, T, EPS } from "../lib/content";
import { Lightbulb } from "@phosphor-icons/react";
import { fuzzyEq } from "../lib/text";
import { Btn, Kbd, Bar } from "../ui/kit";

// 11 · Fill the Blank: type the missing term. Spelling is forgiving, speed earns a bonus.
const PER = 25000;

// ── hints. Built only from the answer itself and the course content (its example, its sibling terms).
// show(ans, n): the answer with letters hidden. n = 0 keeps the first letter of each word, higher n reveals more.
const skeleton = (ans, n) => ans.split(" ").map((w) => { let k = 0; return [...w].map((ch) => { if (!/[A-Za-z0-9]/.test(ch)) return ch; const i = k++; return i === 0 || (n >= 1 && i % 2 === 0) ? ch : "_"; }).join(" "); }).join("   ");
const digitsOnly = (ans, n) => [...ans].map((ch, i, a) => (/\d/.test(ch) ? (n >= 1 && (i === 0 || !/\d/.test(a[i - 1] || "") && a[i - 1] !== ",") ? ch : "_") : ch)).join(" ");
const mask = (text, names) => names.reduce((x, n) => x.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "_____"), text);
const PEOPLE = ["Kahneman", "Zaltman", "Maslow", "Aaker", "Jung", "Thaler", "Sunstein"]; // other names from the course, used only as wrong choices
function hintsFor(t, b) {
  const ans = b.answers[0]; const words = ans.split(" ").length; const letters = ans.replace(/[^A-Za-z0-9]/g, "").length;
  if (b.numeric) return [
    { label: "Shape of the number", mono: digitsOnly(ans, 0) },
    { label: "First digits", mono: digitsOnly(ans, 1) },
  ];
  if (t.quote) { // a person's name: rarely asked, so the hints give a lot
    const last = ans.split(" ").pop();
    return [
      { label: "Half the letters", mono: skeleton(ans, 1) },
      { label: "It is one of these people", bank: shuffle([last, ...sample(PEOPLE.filter((n) => n !== last), 3)]) },
    ];
  }
  const sibs = shuffle(TERMS.filter((x) => x.group === t.group && x.id !== t.id && x.short !== t.short && !x.fact && !x.quote)).slice(0, 3).map((x) => x.short.replace(/\s*\(.+?\)/g, ""));
  const out = [{ label: `${words === 1 ? "One word" : words + " words"}, ${letters} letters`, mono: skeleton(ans, 0) }];
  if (t.ex && !b.text.includes(t.ex)) out.push({ label: "Example from the course", text: mask(t.ex, b.answers) });
  else out.push({ label: "More letters", mono: skeleton(ans, 1) });
  if (sibs.length >= 2) out.push({ label: "It is one of these", bank: shuffle([ans, ...sibs]) });
  return out;
}
export default function Blank({ pool, opts = {}, onDone, onQuit, restart }) {
  const g = useGame({ id: pool ? "blank-drill" : "blank", lives: 3, onDone, restart, autoNext: 1500 });
  const items = useMemo(() => { let src = termsIn(pool).map((t) => ({ t, b: blankFor(t) })).filter((x) => x.b); if (src.length < 5) src = termsIn(null).map((t) => ({ t, b: blankFor(t) })).filter((x) => x.b); return sample(src, Math.min(src.length, opts.short ? 8 : 10)); }, []); // eslint-disable-line
  const it = items[g.step]; const [val, setVal] = useState(""); const [left, setLeft] = useState(PER); const input = useRef(null); const box = useRef(null);
  const [used, setUsed] = useState(0); const [retry, setRetry] = useState(false);
  const hints = useMemo(() => (it ? hintsFor(it.t, it.b) : []), [g.step]); // eslint-disable-line
  const more = () => { if (!it || g.fb || g.over || used >= hints.length) return; g.start(); setUsed((n) => n + 1); setLeft(PER); input.current?.focus(); }; // a hint also refills the clock
  useEffect(() => { setVal(""); setLeft(PER); setUsed(0); setRetry(false); setTimeout(() => input.current?.focus(), 30); }, [g.step]);
  useEffect(() => { if (!g.over && g.step >= items.length) g.finish("win"); }); // eslint-disable-line
  const why = it ? `${it.t.name}: ${it.t.def || it.b.text}` : "";
  useEffect(() => {
    if (!it || g.fb || g.over || !g.started) return;
    const iv = setInterval(() => setLeft((t) => { const n = t - 100; if (n <= 0) { clearInterval(iv); g.wrong({ term: it.t.id, answer: it.b.answers[0], why }); return 0; } return n; }), 100);
    return () => clearInterval(iv);
  }, [g.step, g.fb, g.over, g.started]); // eslint-disable-line
  const submit = (e) => {
    e?.preventDefault(); if (!it || g.fb || g.over || !val.trim()) return; g.start();
    if (fuzzyEq(val, it.b.answers)) g.correct({ term: it.t.id, why, el: box.current, points: Math.max(30, 120 - used * 30), bonus: used ? 0 : Math.round(left / 250) });
    else if (!retry) { setRetry(true); setUsed((n) => Math.min(hints.length, n + 1)); setLeft(PER); setVal(""); input.current?.focus(); } // first miss (often a synonym): free hint, one more try
    else g.wrong({ term: it.t.id, answer: it.b.answers[0], why });
  };
  const ans = it?.b.answers[0] || "";
  return (
    <GameFrame g={g} title="Fill the Blank" sub="Type the missing term" onQuit={onQuit} help="One typo is forgiven, two on long terms. Stuck? Take a hint. A first miss gives a free hint and one more try." keys={[["type", "your answer"], ["?", "hint"], ["Enter", "submit / next"]]}>
      {it && !g.over ? (
        <div key={g.step} className="max-w-[760px] mx-auto">
          <div className="flex items-center justify-between text-[13px] text-dim font-bold mb-2"><span>Blank {g.step + 1} of {items.length}</span><span className="chip" style={{ color: EPS[it.t.ep - 1].accent }}>EP{it.t.ep} · {EPS[it.t.ep - 1].topic}</span></div>
          <Bar pct={left / PER} color={left < 6000 ? "var(--color-rush)" : "var(--color-sage)"} h={8} label="Speed bonus" />
          <div className="card-hi p-5 sm:p-6 mt-3 rise">
            {it.b.ask ? <div className="text-sm font-bold text-mo mb-1">{it.b.ask}</div> : null}
            <p className="font-display font-bold text-xl sm:text-[22px] leading-snug">{it.b.text.split("_____").map((part, i, a) => <React.Fragment key={i}>{part}{i < a.length - 1 ? <span className="inline-block align-baseline mx-1 px-3 min-w-24 border-b-4 border-mo text-mo">{g.fb ? ans : " "}</span> : null}</React.Fragment>)}</p>
          </div>
          <form onSubmit={submit} className="mt-4 flex gap-3" ref={box}>
            <label className="sr-only" htmlFor="blank-in">Your answer</label>
            <input id="blank-in" ref={input} value={val} onKeyDown={(e) => { if (e.key === "?") { e.preventDefault(); more(); } }} onChange={(e) => { setVal(e.target.value); g.start(); }} disabled={!!g.fb} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Type the term"
              className="flex-1 min-w-0 rounded-2xl bg-bg2 border-[3px] border-ink/20 focus:border-mo outline-none px-4 py-3.5 text-xl font-display font-bold placeholder:text-dim/60" />
            <Btn size="lg" disabled={!!g.fb || !val.trim()}>Submit <Kbd className="!bg-line/20 !border-line/30 !text-line">Enter</Kbd></Btn>
          </form>
          <div className="mt-3" aria-live="polite">
            {retry && !g.fb ? <p className="text-[15px] font-bold text-mo mb-2">Not the course's word. Here is a hint, try once more.</p> : null}
            {it.t.quote && !used ? <p className="text-[15px] text-dim mb-2">Names are rarely asked. The last name is enough: <span className="num font-bold text-ink tracking-[0.12em] whitespace-pre">{skeleton(ans, 0)}</span></p> : null}
            {hints.slice(0, used).map((h, i) => (
              <div key={i} className="card px-4 py-3 mb-2 rise">
                <div className="text-[12px] font-bold uppercase tracking-wide text-sage">Hint {i + 1} · {h.label}</div>
                {h.mono ? <div className="num font-bold text-xl tracking-[0.12em] whitespace-pre-wrap mt-1">{h.mono}</div> : null}
                {h.text ? <p className="text-[16px] leading-snug mt-1">{h.text}</p> : null}
                {h.bank ? <div className="flex flex-wrap gap-2 mt-2">{h.bank.map((w) => <button type="button" key={w} disabled={!!g.fb} onClick={() => { setVal(w); input.current?.focus(); }} className="press hov rounded-xl bg-bg3 border-2 border-ink/15 px-3 py-2 text-[15px] font-bold">{w}</button>)}</div> : null}
              </div>
            ))}
            {!g.fb && used < hints.length ? (
              <Btn type="button" v="ghost" onClick={more}><Lightbulb size={18} weight="fill" /> {used ? "Another hint" : "Give me a hint"} <Kbd>?</Kbd><span className="text-dim text-[13px] font-semibold">{used + 1} of {hints.length} · fewer points</span></Btn>
            ) : null}
          </div>
        </div>
      ) : null}
    </GameFrame>
  );
}
