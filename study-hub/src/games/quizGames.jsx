import React, { useMemo, useRef } from "react";
import { Quiz } from "./Quiz";
import { questions, shuffle, sample, T, TERMS, G, dailyQuestions, termsIn, pick, closeness } from "../lib/content";
import { useStore } from "../lib/store";
import { Toon, Speech } from "../ui/Cast";
import { LOOKS } from "../ui/chars";

const cycle = (pool, opts) => { let bag = []; return () => { if (!bag.length) bag = shuffle(questions(pool, opts)); return bag.pop(); }; };

// 10 · 60-Second Sprint: rapid mixed questions, the multiplier grows with the streak.
export function Sprint({ pool, ...p }) {
  const nextQ = useMemo(() => cycle(pool), [pool]);
  const done = (r) => { if (r.right >= 20) useStore.getState().badge("sprint"); p.onDone?.(r); };
  return <Quiz {...p} onDone={done} id={pool ? "sprint-drill" : "sprint"} title="60-Second Sprint" sub="Streaks raise the multiplier" time={60} autoNext={520} next={() => nextQ()} help="Answer fast. Every 3 in a row raises the multiplier." />;
}

// 12 · Survival: endless mixed questions until 3 hearts are gone. They get harder as you go.
export function Survival({ pool, ...p }) {
  const bags = useMemo(() => [cycle(pool, { maxDiff: 1 }), cycle(pool, { minDiff: 2, maxDiff: 2 }), cycle(pool, { minDiff: 3 })], [pool]);
  const any = useMemo(() => cycle(pool), [pool]);
  const done = (r) => { if (r.right >= 30) useStore.getState().badge("survivor"); p.onDone?.(r); };
  return <Quiz {...p} onDone={done} id={pool ? "survival-drill" : "survival"} title="Survival" sub="3 hearts. No finish line." lives={3} next={(i) => bags[i < 6 ? 0 : i < 14 ? 1 : 2]() || any()} help="It gets harder every few questions." />;
}

// 7 · Who Am I?: a brand character describes itself. Guess the archetype or the Aaker dimension.
const FACES = ["VERA", "PIX", "GRANDPA", "MOM", "COUSIN", "STUDENT"];
export function WhoAmI({ pool, opts = {}, ...p }) {
  const qs = useMemo(() => {
    const arch = TERMS.filter((t) => t.group === "archetypes"); const aaker = TERMS.filter((t) => t.group === "aaker");
    const a = sample(arch, opts.short ? 5 : 8).map((t) => ({ term: t.id, ep: 9, kind: "Archetype", say: `I promise ${t.promises.toLowerCase()}. My core desire: ${t.desire.toLowerCase()}. My fear: ${t.fear}.`, options: [t.short, ...sample(arch.filter((x) => x.id !== t.id), 3).map((x) => x.short)], answer: t.short, why: `The ${t.name}: promises ${t.promises.toLowerCase()}; core desire: ${t.desire.toLowerCase()}; fears ${t.fear}.${t.brand ? ` Example: ${t.brand}.` : ""}` }));
    const b = sample(aaker, opts.short ? 3 : 4).map((t) => ({ term: t.id, ep: 9, kind: "Aaker dimension", say: `People describe my personality as ${t.d[0].toLowerCase()}.`, options: [t.short, ...sample(aaker.filter((x) => x.id !== t.id), 3).map((x) => x.short)], answer: t.short, why: `${t.name} (Aaker): ${t.d[0].toLowerCase()}.${t.brand ? ` Example: ${t.brand}.` : ""}` }));
    return shuffle([...a, ...b]).map((q, i) => ({ ...q, face: FACES[i % FACES.length], hint: q.kind === "Archetype" ? "Match the promise and the fear. Archetypes are characters with a core desire." : "Aaker's dimensions are personality traits with facets." }));
  }, []); // eslint-disable-line
  return (
    <Quiz {...p} id="who" title="Who Am I?" sub="Archetype or Aaker dimension" qs={qs} lives={3} help="Aaker = 5 personality traits. Archetypes = 12 characters."
      renderPrompt={(q) => (
        <div className="flex items-center gap-4">
          <Toon who={q.face} look={{ ...LOOKS[q.face], item: "none" }} pose="talk" talk={1} size={150} label="A brand character" />
          <div className="flex-1">
            <span className="chip mb-2" style={{ color: q.kind === "Archetype" ? "var(--color-pink)" : "var(--color-sage)" }}>Guess the {q.kind.toLowerCase()}</span>
            <p className="font-display font-bold text-[21px] sm:text-2xl leading-snug">“{q.say}”</p>
          </div>
        </div>
      )} />
  );
}

// 8 · Generation Guess: who is talking? Boomer, Gen X, Gen Y or Gen Z.
const GEN_FACE = { boomer: "GRANDPA", genx: "MOM", geny: "COUSIN", genz: "STUDENT" };
export function GenGuess({ opts = {}, ...p }) {
  const qs = useMemo(() => sample(G.genPersonas, opts.short ? 8 : 10).map(([g, say]) => { const t = T[g]; return { term: g, ep: 2, say, options: ["Boomer", "Gen X", "Gen Y", "Gen Z"], answer: t.short, why: `${t.name} (${t.years}). Behavior: ${t.d[1]}. Consumption: ${t.d[2]}.`, hint: "Boomer: ideology. Gen X: status. Gen Y: experience. Gen Z: uniqueness." }; }), []); // eslint-disable-line
  return (
    <Quiz {...p} id="gen" title="Generation Guess" sub="Boomer, X, Y or Z?" qs={qs} perQ={14} fixedOptions help="Listen for the context, the behavior and what they spend on."
      renderPrompt={(q) => (
        <div className="flex items-center gap-4">
          <Toon who={GEN_FACE[q.term]} look={{ ...LOOKS[["GRANDPA", "MOM", "COUSIN", "STUDENT"][(q.say.length + q.say.charCodeAt(3)) % 4]], item: "none" }} pose="talk" talk={1} size={150} label="A shopper" />
          <p className="flex-1 font-display font-bold text-[21px] sm:text-2xl leading-snug">“{q.say}”</p>
        </div>
      )} />
  );
}

// Daily Challenge: 5 mixed questions, the same five all day, new ones tomorrow.
export function Daily(p) {
  const qs = useMemo(() => dailyQuestions(), []);
  const done = (r) => { const st = useStore.getState(); st.finishDaily(r.right); st.addXp(30 + r.right * 6); p.onDone?.(r); };
  return <Quiz {...p} onDone={done} id="daily" title="Daily Challenge" sub="5 questions, new every day" qs={qs} endExtra={() => <p className="text-center text-dim mt-4">Come back tomorrow for five new ones. Your daily streak is safe.</p>} />;
}

// Mini-boss: 8 questions on one episode. Accuracy sets the stars: 60% / 80% / 100%.
export function MiniBoss({ ep, ...p }) {
  const qs = useMemo(() => { const all = questions({ eps: [ep] }); const hard = shuffle(all.filter((q) => q.diff >= 2)); const easy = shuffle(all.filter((q) => q.diff === 1)); const seen = new Set(); return shuffle([...hard.slice(0, 6), ...easy.slice(0, 4)]).filter((q) => (seen.has(q.term + q.answer) ? false : seen.add(q.term + q.answer))).slice(0, 8); }, [ep]);
  return <Quiz {...p} id={`boss-ep${ep}`} title={`EP${ep} Mini-Boss`} sub="60% = 1 star · 80% = 2 · 100% = 3" qs={qs} starsAt={[0.6, 0.8, 1]} perQ={20} />;
}

// Final Boss: mixed gauntlet. 22 HP, 5 hearts, combo hits twice.
export function FinalBoss(p) {
  const nextQ = useMemo(() => cycle(null, { minDiff: 2 }), []);
  const bonusHits = useRef(0);
  const done = (r) => { if (r.kind === "win") { const st = useStore.getState(); st.set({ boss: true }); st.badge("boss"); } p.onDone?.(r); };
  return <Quiz {...p} onDone={done} id="finalboss" title="FINAL BOSS: Mo vs The Exam" sub="Don't confuse these" lives={5} perQ={15} next={() => nextQ()} boss={{ hp: 22, bonusHits }} accent="var(--color-rush)" />;
}

// Missed-questions round: one question for each term you got wrong, no clock, no hearts.
// PlayRoute keeps starting another round with whatever is still wrong until nothing is.
const fixQ = (id) => {
  const t = T[id]; if (!t) return null;
  const bank = questions({ terms: [id] }); if (bank.length) return pick(bank);
  if (!t.def) return null;
  const others = shuffle(TERMS.filter((x) => x.id !== id && x.short !== t.short && !x.fact && !x.quote && closeness(t, x) > 0)).sort((a, b) => closeness(t, b) - closeness(t, a)).slice(0, 3);
  if (others.length < 2) return null;
  return { id: `fix-${id}`, ep: t.ep, term: id, prompt: `Which term is this? ${t.def}`, options: [t.short, ...others.map((x) => x.short)], answer: t.short, why: `${t.name}: ${t.def}` };
};
export function FixRound({ terms, round, ...p }) {
  const qs = useMemo(() => shuffle(terms.map(fixQ).filter(Boolean)), []); // eslint-disable-line
  return <Quiz {...p} id="fix" title={`Round ${round}: the ones you missed`} sub="No clock. Keep going until every one is right." qs={qs} autoNext={900} help="Only the questions you got wrong. Miss one and it comes back next round." />;
}
