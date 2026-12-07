import React from "react";
import { Lock, Check } from "@phosphor-icons/react";
import { useStore, OUTFITS, BADGES, levelProgress, rankOf } from "../lib/store";
import { Page, Btn } from "../ui/kit";
import { Toon } from "../ui/Cast";
import { sfx } from "../lib/sound";

const SLOTS = [["hat", "Hats"], ["hoodie", "Hoodies"], ["shoes", "Sneakers"]];
const swatch = (o) => o.top || o.color || "#2A2547";
export default function Locker() {
  const s = useStore(); const p = levelProgress(s.xp); const earned = Object.keys(s.badges).length;
  return (
    <Page wide title="Mo's Locker" sub="Outfits unlock with total XP. Badges come from what you pull off in the games and tests.">
      <div className="grid lg:grid-cols-[300px_1fr] gap-5">
        <div className="card p-5 text-center self-start lg:sticky lg:top-5">
          <div className="grid place-items-center h-[290px]"><Toon who="MO" pose="smug" size={270} /></div>
          <div className="font-display font-extrabold text-xl mt-1">Level {p.level} · {rankOf(p.level)}</div>
          <div className="num text-dim font-bold text-[14px]">{s.xp.toLocaleString()} XP total</div>
        </div>
        <div className="space-y-6">
          {SLOTS.map(([slot, label]) => (
            <section key={slot}>
              <h2 className="text-xl mb-2.5">{label}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {OUTFITS[slot].map((o) => {
                  const open = s.xp >= o.xp; const on = s.outfit[slot] === o.id;
                  return (
                    <button key={o.id} disabled={!open} aria-pressed={on} onClick={() => { s.setOutfit(slot, o.id); sfx.unlock(); }} className={`press text-left rounded-2xl border-[3px] p-3 flex items-center gap-3 ${on ? "border-mo bg-bg3" : open ? "border-ink/12 bg-bg2 hov" : "border-ink/8 bg-bg2/50"}`}>
                      <span className="grid place-items-center w-11 h-11 rounded-xl border-[3px] border-line shrink-0" style={{ background: open ? swatch(o) : "#2A2547" }}>{on ? <Check size={20} weight="bold" color="#0B0915" /> : !open ? <Lock size={18} weight="fill" /> : null}</span>
                      <span className="min-w-0"><span className={`block font-display font-extrabold text-[15px] leading-tight ${open ? "" : "text-dim"}`}>{o.name}</span><span className="block num text-[12px] font-bold text-dim">{open ? (on ? "Wearing" : "Unlocked") : `${o.xp.toLocaleString()} XP`}</span></span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
          <section>
            <h2 className="text-xl mb-2.5">Badges <span className="num text-dim text-base font-bold">{earned} / {BADGES.length}</span></h2>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {BADGES.map((b) => { const got = s.badges[b.id]; return (
                <div key={b.id} className={`rounded-2xl border-2 p-3.5 flex items-center gap-3 ${got ? "border-gold/60 bg-bg2" : "border-ink/8 bg-bg2/50"}`}>
                  <span className={`grid place-items-center w-12 h-12 rounded-full text-2xl shrink-0 ${got ? "bg-gold" : "bg-bg3 grayscale opacity-50"}`} aria-hidden>{b.icon}</span>
                  <span className="min-w-0"><span className={`block font-display font-extrabold leading-tight ${got ? "" : "text-dim"}`}>{b.name}</span><span className="block text-[13px] text-dim leading-snug">{got ? `Earned ${got}` : b.how}</span></span>
                </div>); })}
            </div>
          </section>
          <section className="pt-2">
            <Btn v="quiet" size="sm" onClick={() => { if (window.confirm("Reset all progress on this computer? XP, stars, bests, tests and badges will be cleared.")) s.reset(); }}>Reset all progress</Btn>
          </section>
        </div>
      </div>
    </Page>
  );
}
