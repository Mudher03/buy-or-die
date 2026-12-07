import React, { useEffect, useMemo, useState } from "react";
import { MagnifyingGlass, Play, GameController, CheckCircle, WarningCircle, X } from "@phosphor-icons/react";
import { TERMS, EPS, gamesForTerm } from "../lib/content";
import { useStore, mastered } from "../lib/store";
import { GAME } from "../games";
import { Page, Empty, Btn } from "../ui/kit";
import { useEpisodes, chapterFor, fmtTime, EpSelect, GROUP_TITLE } from "./support";

const norm = (s) => String(s || "").toLowerCase();
const HAY = Object.fromEntries(TERMS.map((t) => [t.id, norm([t.name, t.short, t.long, ...(t.aka || []), t.def, t.def2, t.note, t.exFull || t.ex].filter(Boolean).join(" · "))]));
const LINK = "press hov inline-flex items-center gap-2 min-h-10 px-3 rounded-xl bg-bg3 text-[14px] font-bold";

function Row({ label, children }) {
  return <p className="text-[14.5px] leading-snug mt-2"><span className="font-bold text-dim">{label}: </span>{children}</p>;
}

function Entry({ t, chapters, stat, missed, game }) {
  const ch = chapterFor(t, chapters); const ok = mastered(stat); const weak = !ok && (missed > 0 || (stat && stat.w > stat.r));
  const list = GROUP_TITLE[t.group];
  return (
    <li className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-start gap-x-3 gap-y-1">
        <h3 className="text-xl flex-1 min-w-[180px]">{t.name}</h3>
        {ok ? <span className="chip !text-ink border-2 border-good/60"><CheckCircle size={16} weight="fill" color="var(--color-good)" /> Mastered</span> : null}
        {weak ? <span className="chip !text-ink border-2 border-rush/60"><WarningCircle size={16} weight="fill" color="var(--color-rush)" /> Weak</span> : null}
        {stat ? <span className="chip num" aria-label={`${stat.r} right, ${stat.w} wrong`}>{stat.r} right · {stat.w} wrong</span> : null}
      </div>
      {t.aka?.length ? <p className="text-dim text-[14px] mt-0.5">Also called: {t.aka.join(", ")}</p> : null}
      {t.years ? <p className="num text-dim text-[14px] font-bold mt-0.5">{t.years}</p> : null}
      {t.nodef ? (
        <p className="mt-2 text-[16px] leading-snug">{t.note || "A list item to know by name."}{list ? <span className="text-dim"> Part of: {list}.</span> : null}{t.def ? <span className="block mt-1">{t.def}</span> : null}</p>
      ) : t.quote ? (
        <blockquote className="mt-2 text-[17px] leading-snug font-semibold border-l-4 border-mo pl-3">{t.def}</blockquote>
      ) : (
        <p className="mt-2 text-[16.5px] leading-snug">{t.def}</p>
      )}
      {t.def2 ? <p className="mt-2 text-[16.5px] leading-snug">{t.def2}</p> : null}
      {t.src ? <p className="text-dim text-[13px] mt-1">Sources: {[t.src, t.src2].filter(Boolean).join("; ")}</p> : null}
      {t.note && !t.nodef ? <Row label="Note">{t.note}</Row> : null}
      {t.exFull || t.ex ? <Row label="Example">{t.exFull || t.ex}</Row> : null}
      {t.sensitive ? <Row label="Who is sensitive">{t.sensitive}</Row> : null}
      {t.purchases ? <Row label="Typical purchases">{t.purchases}</Row> : null}
      {t.fixText ? <Row label="Fix">{t.fixText}</Row> : null}
      {t.raise ? <Row label="Ways to raise it">{t.raise}</Row> : null}
      {t.tier ? <Row label="Level">{t.tier}</Row> : null}
      {t.products ? <Row label="Products">{t.products}</Row> : null}
      {t.brand ? <Row label="Brand">{t.brand}</Row> : null}
      <div className="mt-3.5 flex flex-wrap gap-2">
        <a href={`#/episodes/${t.ep}${ch ? `?t=${ch.t}` : ""}`} className={LINK}><Play size={16} weight="fill" color="var(--color-mo)" /> {ch ? <>Watch this part <span className="num text-dim">{fmtTime(ch.t)}</span></> : "Watch the episode"}</a>
        {game ? <a href={`#/play/${game.id}?ep=${t.ep}`} className={LINK}><GameController size={16} weight="fill" color="var(--color-good)" /> Play {game.name} on this</a> : null}
      </div>
    </li>
  );
}

export default function Glossary({ query = {} }) {
  const [q, setQ] = useState(query.q || ""); const [ep, setEp] = useState("all");
  useEffect(() => { if (query.q !== undefined) { setQ(query.q); setEp("all"); } }, [query.q]);
  const list = useEpisodes(); const stats = useStore((s) => s.term); const missed = useStore((s) => s.missed);
  const games = useMemo(() => Object.fromEntries(TERMS.map((t) => [t.id, GAME[gamesForTerm(t.id)[0]] || null])), []);
  const words = norm(q).split(/\s+/).filter(Boolean);
  const hits = TERMS.filter((t) => (ep === "all" || t.ep === +ep) && words.every((w) => HAY[t.id].includes(w)));
  const eps = EPS.filter((e) => hits.some((t) => t.ep === e.ep));
  return (
    <Page title="Glossary" sub="Every term, word for word. Search a name, another name for it, or a phrase from its definition.">
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <div className="relative flex-1 min-w-[240px]">
          <label htmlFor="gloss-q" className="sr-only">Search the glossary</label>
          <MagnifyingGlass size={20} weight="bold" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dim pointer-events-none" aria-hidden />
          <input id="gloss-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms and definitions" autoComplete="off" className="w-full h-12 rounded-2xl bg-bg2 border-2 border-ink/12 pl-11 pr-11 text-ink font-semibold placeholder:text-dim" />
          {q ? <button aria-label="Clear search" onClick={() => setQ("")} className="press hov absolute right-1 top-1 grid place-items-center w-10 h-10 rounded-xl"><X size={18} weight="bold" /></button> : null}
        </div>
        <EpSelect value={ep} onChange={setEp} id="gloss-ep" />
      </div>
      <p className="num text-dim text-[14px] font-bold mb-5" aria-live="polite">{hits.length} of {TERMS.length} terms</p>
      {hits.length ? eps.map((e) => (
        <section key={e.ep} className="mb-8" aria-labelledby={`gl-ep${e.ep}`}>
          <h2 id={`gl-ep${e.ep}`} className="text-2xl mb-3 flex items-center gap-2.5"><span aria-hidden>{e.icon}</span><span><span className="num">EP{e.ep}</span> · {e.topic}</span></h2>
          <ul className="grid gap-3">
            {hits.filter((t) => t.ep === e.ep).map((t) => <Entry key={t.id} t={t} chapters={list?.find((x) => x.ep === t.ep)?.chapters} stat={stats[t.id]} missed={missed[t.id] || 0} game={games[t.id]} />)}
          </ul>
        </section>
      )) : (
        <Empty title="No term matches that" action={<Btn onClick={() => { setQ(""); setEp("all"); }}>Clear the search</Btn>}>Try a shorter word, or switch back to all episodes.</Empty>
      )}
    </Page>
  );
}
