import React, { useEffect } from "react";
import { House, Hourglass, MapTrifold, GameController, Exam, FilmSlate, Cards, BookOpenText, PresentationChart, Notepad, PencilLine, TShirt, Lightning, Fire, SpeakerHigh, SpeakerSlash, Star } from "@phosphor-icons/react";
import { useRoute, go } from "./lib/router";
import { useStore, levelProgress, rankOf, totalStars } from "./lib/store";
import { sfx } from "./lib/sound";
import { fireworks } from "./lib/fx";
import { useTrap } from "./lib/trap";
import { Toon } from "./ui/Cast";
import { Btn, Bar } from "./ui/kit";
import { PlayRoute } from "./games";
import Home from "./sections/Home";
import Campaign, { Level } from "./sections/Campaign";
import Arcade, { Drill } from "./sections/Arcade";
import Locker from "./sections/Locker";
import Tests, { TestRun } from "./sections/Tests";
import Episodes from "./sections/Episodes";
import Flashcards from "./sections/Flashcards";
import Glossary from "./sections/Glossary";
import Slides from "./sections/Slides";
import Notes from "./sections/Notes";
import Arena from "./sections/Arena";
import Hour from "./sections/Hour";

const NAV = [
  ["/", "Home", House], ["/hour", "Final Hour", Hourglass], ["/campaign", "Campaign", MapTrifold], ["/arcade", "Arcade", GameController], ["/tests", "Practice Tests", Exam],
  ["/episodes", "Episodes", FilmSlate], ["/flashcards", "Flashcards", Cards], ["/glossary", "Glossary", BookOpenText], ["/slides", "Slides", PresentationChart],
  ["/notes", "Notes", Notepad], ["/arena", "Open-Ended Arena", PencilLine], ["/locker", "Mo's Locker", TShirt],
];

function Sidebar({ path }) {
  const xp = useStore((s) => s.xp); const streak = useStore((s) => s.streak.n); const stars = useStore(totalStars);
  const mute = useStore((s) => s.mute); const set = useStore((s) => s.set); const p = levelProgress(xp);
  const active = (href) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <>
      <aside className="no-print hidden lg:flex fixed inset-y-0 left-0 w-[248px] flex-col bg-bg2/80 border-r-2 border-ink/8 backdrop-blur z-30">
        <a href="#/" className="block px-5 pt-5 pb-3">
          <div className="font-display font-black text-[26px] leading-none tracking-tight">BUY <span className="text-rush">OR</span> DIE</div>
          <div className="text-[12px] font-bold text-dim mt-1">The Game · Consumer Behavior</div>
        </a>
        <div className="mx-4 mb-3 rounded-2xl bg-bg3 p-3">
          <div className="flex items-center justify-between text-[13px] font-bold"><span className="inline-flex items-center gap-1 text-mo"><Lightning size={16} weight="fill" /> Level {p.level}</span><span className="num text-dim">{p.into} / {p.span} XP</span></div>
          <Bar pct={p.pct} h={8} className="mt-1.5" label="XP to next level" />
          <div className="flex items-center justify-between mt-2 text-[12px] font-bold text-dim"><span>{rankOf(p.level)}</span><span className="inline-flex items-center gap-2.5"><span className="inline-flex items-center gap-0.5"><Fire size={14} weight="fill" color="var(--color-rush)" /><span className="num">{streak}</span></span><span className="inline-flex items-center gap-0.5"><Star size={14} weight="fill" color="var(--color-gold)" /><span className="num">{stars}</span></span></span></div>
        </div>
        <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {NAV.map(([href, label, Icon]) => (
            <a key={href} href={`#${href}`} aria-current={active(href) ? "page" : undefined} className={`press flex items-center gap-3 px-3 h-10 rounded-xl text-[15px] font-bold ${active(href) ? "bg-mo text-line" : "text-ink/85 hov"}`}>
              <Icon size={20} weight={active(href) ? "fill" : "bold"} /> {label}
            </a>
          ))}
        </nav>
        <button onClick={() => set({ mute: !mute })} aria-pressed={mute} className="press hov m-3 flex items-center gap-3 px-3 h-10 rounded-xl text-[14px] font-bold text-dim">{mute ? <SpeakerSlash size={20} weight="bold" /> : <SpeakerHigh size={20} weight="bold" />}{mute ? "Sound off" : "Sound on"}</button>
      </aside>
      <nav aria-label="Main" className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-bg2/95 backdrop-blur border-t-2 border-ink/8 flex overflow-x-auto px-1 pb-[env(safe-area-inset-bottom)]">
        {NAV.map(([href, label, Icon]) => (
          <a key={href} href={`#${href}`} aria-current={active(href) ? "page" : undefined} className={`press shrink-0 w-[76px] py-2 flex flex-col items-center gap-0.5 text-[11px] font-bold ${active(href) ? "text-mo" : "text-dim"}`}>
            <Icon size={22} weight={active(href) ? "fill" : "bold"} /><span className="truncate max-w-full px-1">{label.replace("Practice ", "").replace("Open-Ended ", "").replace("Mo's ", "")}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

function LevelUp() {
  const b = useStore((s) => s.banner); const clear = useStore((s) => s.clearBanner);
  useEffect(() => { if (!b) return; sfx.levelUp(); fireworks(); const h = (e) => { if (e.key === "Enter" || e.key === " " || e.key === "Escape") { e.preventDefault(); e.stopPropagation(); clear(); } }; window.addEventListener("keydown", h, true); return () => window.removeEventListener("keydown", h, true); }, [b, clear]);
  const trapRef = useTrap(!!b, null);
  if (!b) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={`Level up. Level ${b.level}`} className="fixed inset-0 z-50 grid place-items-center bg-line/80 backdrop-blur-sm p-4" onClick={clear}>
      <div ref={trapRef} className="pop text-center max-w-[520px]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-end justify-center gap-3"><Toon who="RUSH" pose="celebrate" size={110} talk={1} /><Toon who="MO" pose="celebrate" size={200} /><Toon who="SAGE" pose="proud" size={100} flip /></div>
        <div className="font-display font-black text-gold text-6xl sm:text-7xl mt-2" style={{ textShadow: "0 5px 0 var(--color-line)" }}>LEVEL UP!</div>
        <div className="font-display font-extrabold text-3xl mt-1">Level {b.level} · {b.rank}</div>
        {b.unlocked?.length ? <div className="mt-3 text-good font-bold">New for Mo: {b.unlocked.map((o) => o.name).join(", ")}</div> : null}
        <div className="mt-5 flex justify-center gap-3"><Btn size="lg" onClick={clear} autoFocus>Keep going</Btn>{b.unlocked?.length ? <Btn size="lg" v="ghost" onClick={() => { clear(); go("/locker"); }}>Open the locker</Btn> : null}</div>
      </div>
    </div>
  );
}
function Toasts() {
  const toasts = useStore((s) => s.toasts);
  useEffect(() => { if (toasts.length) sfx.unlock(); }, [toasts.length]);
  return (
    <div className="no-print fixed top-[72px] right-3 z-50 space-y-2 w-[min(92vw,340px)]" aria-live="polite">
      {toasts.map((t) => <div key={t.id} className="rise rounded-2xl bg-bg3 border-[3px] border-gold px-4 py-3 font-bold text-[15px] flex items-center gap-3 shadow-[0_5px_0_var(--color-line)]"><span className="text-2xl" aria-hidden>{t.icon || "👕"}</span>{t.text}</div>)}
    </div>
  );
}

export default function App() {
  const { path, parts, query } = useRoute();
  useEffect(() => { useStore.getState().touchDay(); }, []);
  const full = parts[0] === "play" || (parts[0] === "test" && parts[1]);
  let page;
  switch (parts[0]) {
    case undefined: page = <Home />; break;
    case "hour": page = <Hour />; break;
    case "campaign": page = <Campaign />; break;
    case "level": page = <Level ep={+parts[1]} />; break;
    case "arcade": page = <Arcade />; break;
    case "drill": page = <Drill />; break;
    case "play": page = <PlayRoute key={parts[1] + JSON.stringify(query)} id={parts[1]} query={query} />; break;
    case "tests": page = <Tests />; break;
    case "test": page = <TestRun key={parts[1] + (query.retry || "")} id={parts[1]} query={query} />; break;
    case "episodes": page = <Episodes ep={parts[1] ? +parts[1] : null} query={query} />; break;
    case "flashcards": page = <Flashcards query={query} />; break;
    case "glossary": page = <Glossary query={query} />; break;
    case "slides": page = <Slides ep={parts[1] ? +parts[1] : null} />; break;
    case "notes": page = <Notes ep={parts[1] ? +parts[1] : null} />; break;
    case "arena": page = <Arena ep={parts[1] ? +parts[1] : null} />; break;
    case "locker": page = <Locker />; break;
    default: page = <Home />;
  }
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-mo focus:text-line focus:px-3 focus:py-2 focus:rounded-lg font-bold">Skip to content</a>
      {full ? null : <Sidebar path={path} />}
      <main id="main" className={full ? "" : "lg:pl-[248px]"}>{page}</main>
      <LevelUp /><Toasts />
    </>
  );
}
