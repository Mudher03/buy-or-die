import React from "react";
import { Trophy, Target } from "@phosphor-icons/react";
import { useStore, weakTerms } from "../lib/store";
import { G, T, blankFor, defined, MCQ } from "../lib/content";
import { go } from "../lib/router";
import { Page, Btn, Empty } from "../ui/kit";
import { Toon, Speech } from "../ui/Cast";
import { GAMES, GAME } from "../games";

export default function Arcade() {
  const bests = useStore((s) => s.bests);
  const bestOf = (id) => Math.max(0, ...Object.entries(bests).filter(([k]) => k === id || k.startsWith(id + "-")).map(([, v]) => v));
  return (
    <Page wide title="Arcade" sub="All twelve games, free play. Every answer shows a one-line why, and every miss feeds your weak topics.">
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {GAMES.map((g, i) => (
          <a key={g.id} href={`#/play/${g.id}`} className="press lift rise card p-5 flex gap-4" style={{ "--i": i }}>
            <span className="grid place-items-center w-14 h-14 rounded-2xl text-line shrink-0 border-[3px] border-line shadow-[0_4px_0_var(--color-line)]" style={{ background: g.color }}><g.Icon size={30} weight="fill" /></span>
            <span className="flex-1 min-w-0">
              <span className="block font-display font-extrabold text-xl leading-tight">{g.name}</span>
              <span className="block text-dim text-[14px] leading-snug mt-1">{g.blurb}</span>
              <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-bold text-gold num"><Trophy size={15} weight="fill" /> {bestOf(g.id).toLocaleString()}</span>
            </span>
          </a>
        ))}
      </div>
    </Page>
  );
}

// Drill my weak spots: a custom run of games restricted to the terms you have missed.
export function Drill() {
  const s = useStore(); const weak = weakTerms(s, 14); const ids = weak.map((t) => t.id);
  const chain = [];
  if (weak.filter(defined).length >= 3) chain.push("match");
  if (G.duels.some((d) => d.sides.some((x) => ids.includes(x)))) chain.push("duel");
  if (weak.filter((t) => blankFor(t)).length >= 3) chain.push("blank");
  if (MCQ.some((q) => ids.includes(q.term))) chain.push("sprint");
  if (!chain.length && weak.length) chain.push("sprint");
  const start = () => go(`/play/${chain[0]}?drill=1${chain.length > 1 ? `&chain=${chain.slice(1).join(",")}` : ""}`);
  return (
    <Page back="/" title="Drill my weak spots" sub="A custom mix of games that only uses the terms you have missed in games and tests.">
      {weak.length ? (
        <div className="grid lg:grid-cols-[1fr_300px] gap-5">
          <div className="card p-5">
            <div className="flex items-center gap-2"><Target size={22} weight="fill" color="var(--color-rush)" /><h2 className="text-xl">Your missed concepts</h2></div>
            <ul className="mt-3 space-y-2.5">{weak.map((t) => <li key={t.id} className="text-[15px] leading-snug"><span className="font-bold text-mo">{t.name}</span> <span className="chip !py-0 !text-[11px] ml-1">EP{t.ep}</span><br /><span className="text-ink/85">{t.def || t.note || "A list item to know by name."}</span></li>)}</ul>
          </div>
          <aside className="space-y-4">
            <div className="card-hi p-5">
              <h2 className="text-lg">Today's drill</h2>
              <ol className="mt-2 space-y-2">{chain.map((id, i) => { const g = GAME[id]; return <li key={id} className="flex items-center gap-3 font-bold"><span className="grid place-items-center w-9 h-9 rounded-xl text-line" style={{ background: g.color }}><g.Icon size={20} weight="fill" /></span>{i + 1}. {g.name}</li>; })}</ol>
              <Btn size="lg" v="danger" className="w-full mt-4" onClick={start}>Start the drill</Btn>
            </div>
            <div className="flex items-end gap-2"><Toon who="SAGE" pose="think" size={84} /><Speech who="SAGE" className="flex-1 mb-3">Get one right twice and it starts to leave this list.</Speech></div>
          </aside>
        </div>
      ) : <Empty title="No weak spots yet" action={<Btn onClick={() => go("/arcade")}>Play a game</Btn>}>Miss something in a game or a practice test and it shows up here, ready to drill.</Empty>}
    </Page>
  );
}
