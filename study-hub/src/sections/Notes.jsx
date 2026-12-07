import React from "react";
import { Printer, ArrowLeft, ArrowRight, PresentationChart, PencilLine } from "@phosphor-icons/react";
import { EPS, T, G, termsIn } from "../lib/content";
import { go } from "../lib/router";
import { Page, Btn } from "../ui/kit";
import { GroupDiagram, PerceptualMap } from "./diagrams";
import { groupsOf, trapOf, EpGrid, GROUP_TITLE } from "./support";

// The one diagram that goes on each sheet. Episodes without an entry get the term list only.
const KEY = { 1: "systems", 2: "nudges", 4: "segbases", 5: "stages", 6: "poscore", 7: "risks", 8: "maslow", 9: "aaker", 10: "survey" };
const pad = (n) => String(n).padStart(2, "0");

const CSS = `
.paper{--color-ink:#16131f;--color-dim:#4b4660;--color-bg:#ffffff;--color-bg2:#ffffff;--color-bg3:#f1eef8;--color-bg4:#cfc9e0;--color-line:#16131f;
  --color-mo:#a35f00;--color-rush:#c22525;--color-sage:#0b6f8a;--color-agency:#6a35b5;--color-good:#0c7a48;--color-gold:#8a6a00;--color-pink:#b0307f;
  background:#fff;color:#16131f}
.paper .rise,.paper .pop{animation:none}
.paper .ruled{height:30px;border-bottom:1.5px solid #9b96ad}
.paper .terms{columns:2;column-gap:28px}
.paper .terms>li{break-inside:avoid}
@media (max-width:560px){.paper .terms{columns:1}}
@media print{
  main{padding:0!important}
  .sheet-wrap{padding:0!important;max-width:none!important;margin:0!important}
  .paper{font-size:8.4pt;line-height:1.28;border-radius:0!important;max-width:none!important}
  .paper h1{font-size:15pt!important}
  .paper h2{font-size:10pt!important;margin:0 0 3pt!important}
  .paper .terms{columns:2!important;column-gap:16pt}
  .paper .terms li{font-size:8.4pt!important;margin-bottom:3.2pt!important}
  .paper .terms li *{font-size:inherit!important}
  .paper .sheet-part{margin-top:7pt!important}
  .paper .diagram{zoom:.72}
  .paper .ruled{height:19pt;border-bottom:1px solid #777!important}
  .paper .sheet-part,.paper .diagram{break-inside:avoid}
}`;

function TermLine({ t }) {
  return (
    <li className="mb-2 text-[14px] leading-snug">
      <span className="font-bold">{t.name}{t.years ? <span className="num"> ({t.years})</span> : null}</span>
      {t.nodef ? <span className="text-dim"> · {t.note || "know it by name"}{t.def ? `. ${t.def}` : ""}</span> : <span>: {t.def}</span>}
      {t.def2 ? <span className="block">{t.def2}</span> : null}
      {t.note && !t.nodef ? <span className="text-dim"> {t.note}</span> : null}
      {t.exFull || t.ex ? <span className="block text-dim">Example: {t.exFull || t.ex}</span> : null}
      {t.raise ? <span className="block text-dim">Ways to raise it: {t.raise}</span> : null}
      {t.brand ? <span className="text-dim"> Brand: {t.brand}.</span> : null}
    </li>
  );
}

function Sheet({ ep }) {
  const meta = EPS[ep - 1]; const trap = trapOf(ep); const groups = ep <= 10 ? groupsOf(ep) : [];
  const key = groups.find((g) => g.key === KEY[ep]);
  return (
    <article className="paper print-sheet rounded-[14px] p-5 sm:p-8 shadow-[0_6px_0_var(--color-line)]" aria-label={`Notes sheet for episode ${ep}`}>
      <header className="flex items-end justify-between gap-4 border-b-2 border-ink/30 pb-2">
        <div><h1 className="text-2xl sm:text-3xl">EP{ep}: {meta.title}</h1><p className="font-bold text-dim">{meta.topic}</p></div>
        <p className="text-[13px] font-bold text-dim shrink-0">BUY OR DIE · notes</p>
      </header>

      {ep <= 10 ? (
        <section className="sheet-part mt-4">
          <h2 className="text-lg mb-2">Terms, word for word</h2>
          <ul className="terms">{termsIn({ eps: [ep] }).map((t) => <TermLine key={t.id} t={t} />)}</ul>
        </section>
      ) : (
        <section className="sheet-part mt-4">
          <h2 className="text-lg mb-2">Don't confuse these</h2>
          <ul className="terms">
            {G.duels.map((d) => (
              <li key={d.id} className="mb-2 text-[14px] leading-snug"><span className="font-bold">{d.sides.map((id) => T[id].short || T[id].name).join(" vs ")}</span><span className="num text-dim"> (EP{d.ep})</span><span className="block">{d.hook}</span></li>
            ))}
          </ul>
        </section>
      )}

      {key ? (
        <section className="sheet-part mt-5">
          <h2 className="text-lg mb-2">{GROUP_TITLE[key.terms[0].group] || key.title}</h2>
          <div className="diagram">{key.key === "poscore" ? <PerceptualMap compact /> : <GroupDiagram g={key} compact />}</div>
        </section>
      ) : null}

      {trap ? <p className="sheet-part mt-5 rounded-xl border-2 border-ink/40 px-3 py-2 text-[14px] leading-snug"><span className="font-bold">Exam trap: </span>{trap}</p> : null}
      {meta.homework ? <p className="sheet-part mt-3 text-[14px] leading-snug"><span className="font-bold">Homework: </span>{meta.homework}</p> : null}

      <section className="sheet-part mt-5">
        <h2 className="text-lg">Rewrite it by hand</h2>
        <div aria-hidden>{Array.from({ length: 7 }, (_, i) => <div key={i} className="ruled" />)}</div>
      </section>
    </article>
  );
}

export default function Notes({ ep }) {
  if (!(ep >= 1 && ep <= 11)) return (
    <Page title="Notes" sub="One printable sheet per episode. Print it, then rewrite the terms by hand. Writing is what makes them stick.">
      <EpGrid max={11} href={(n) => `/notes/${n}`} sub={(e) => (e.ep === 11 ? `${G.duels.length} pairs` : `${termsIn({ eps: [e.ep] }).length} terms`)} />
    </Page>
  );
  return (
    <div className="sheet-wrap mx-auto w-full max-w-[900px] px-4 sm:px-6 py-6 pb-28 lg:pb-10">
      <style>{CSS}</style>
      <div className="no-print">
        <header className="flex items-start gap-3 mb-4">
          <button aria-label="Back" onClick={() => go("/notes")} className="press hov mt-1 grid place-items-center w-10 h-10 rounded-xl bg-bg3 shrink-0"><ArrowLeft size={20} weight="bold" /></button>
          <div className="min-w-0 flex-1"><h1 className="text-3xl sm:text-4xl">Notes</h1><p className="text-dim mt-1.5">This is what prints: black on white, one A4 page where it fits.</p></div>
        </header>
        <div className="flex flex-wrap items-center gap-2.5 mb-2">
          <Btn onClick={() => window.print()}><Printer size={18} weight="fill" /> Print this sheet</Btn>
          <Btn v="ghost" onClick={() => go(`/slides/${ep}`)}><PresentationChart size={18} weight="fill" /> Slides</Btn>
          {ep <= 10 ? <Btn v="ghost" onClick={() => go(`/arena/${ep}`)}><PencilLine size={18} weight="fill" /> Arena</Btn> : null}
          <span className="flex-1" />
          <Btn v="quiet" size="sm" disabled={ep === 1} onClick={() => go(`/notes/${ep - 1}`)} aria-label="Previous sheet"><ArrowLeft size={16} weight="bold" /> EP{Math.max(1, ep - 1)}</Btn>
          <Btn v="quiet" size="sm" disabled={ep === 11} onClick={() => go(`/notes/${ep + 1}`)} aria-label="Next sheet">EP{Math.min(11, ep + 1)} <ArrowRight size={16} weight="bold" /></Btn>
        </div>
        <p className="text-dim text-[14px] mb-5">A PDF version is in the project's sheets folder: sheets/EP{pad(ep)}.pdf</p>
      </div>
      <Sheet ep={ep} />
    </div>
  );
}
