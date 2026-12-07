import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, pop, slam } from "../anim";
import { Product } from "../props";
import type { DP } from "./index";

const K = C.line;
export const AAKER = [
  { name: "SINCERITY", facets: ["down-to-earth", "honest", "wholesome", "cheerful"], col: "#7CC4FF", prod: "box", pc: "#FFD84D", ex: "" },
  { name: "EXCITEMENT", facets: ["daring", "spirited", "imaginative", "up-to-date"], col: "#FF4D4D", prod: "can", pc: "#FF4D4D", ex: "Pepsi (“young”)" },
  { name: "COMPETENCE", facets: ["reliable", "intelligent", "successful"], col: "#3DF5A0", prod: "calc", pc: "#3DF5A0", ex: "Intel" },
  { name: "SOPHISTICATION", facets: ["upper-class", "charming"], col: "#B26CFF", prod: "perfume", pc: "#B26CFF", ex: "Audi, BMW" },
  { name: "RUGGEDNESS", facets: ["outdoorsy", "tough"], col: "#A9A04A", prod: "hoodie", pc: "#8B5A2B", ex: "Harley-Davidson" },
];
/** Five stage-light columns; column i rises at line n0+i. data.colors adds paint chips on ruggedness/sophistication/excitement. */
export const AakerCols: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number; all?: boolean; paint?: number }; const n0 = d.n0 ?? 0;
  let cur = -1; for (let i = 0; i < 5; i++) if (f >= at(b, n0 + i)) cur = i;
  const W = 352, G = 16, X = (1920 - 5 * W - 4 * G) / 2; const pa = d.paint !== undefined ? at(b, d.paint) : 1e9;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#FF6CCB" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 34, textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: C.ink, textShadow: `4px 4px 0 ${K}` }}>AAKER'S 5 DIMENSIONS OF BRAND PERSONALITY</div>
      {AAKER.map((a, i) => {
        const st = d.all ? i * 5 : at(b, n0 + i); if (f < st) return null; const e = ease(f, st, 14); const on = d.all || cur === i; const [sx, sy] = slam(f, st + 4);
        const paint = { 4: ["BROWN", "#8B5A2B"], 3: ["PURPLE", "#B26CFF"], 1: ["RED", "#FF4D4D"] }[i] as [string, string] | undefined;
        return (
          <div key={i} style={{ position: "absolute", left: X + i * (W + G), top: 120 + (1 - e) * 700, width: W, height: 730, background: `linear-gradient(${a.col}55, ${a.col}18)`, border: `7px solid ${K}`, borderTop: `20px solid ${a.col}`, borderRadius: 28, opacity: on ? 1 : 0.6, display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 10px", gap: 6 }}>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: a.name.length > 11 ? 36 : 46, color: a.col, textShadow: `3px 3px 0 ${K}`, scale: `${Math.min(sx, 1.3)} ${Math.min(sy, 1.3)}` }}>{a.name}</div>
            <div style={{ height: 270, display: "flex", alignItems: "center", translate: `0 ${on ? Math.sin(f / 6 + i) * 8 : 0}px` }}><Product kind={a.prod} color={a.pc} size={290} face f={f} /></div>
            {a.facets.map((x, k) => <div key={k} style={{ fontFamily: BODY, fontWeight: 700, fontSize: 38, lineHeight: 1.18, color: C.ink, opacity: d.all ? 1 : ease(f, st + 14 + k * 9, 6) }}>{x}</div>)}
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              {paint && f >= pa ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 30, color: "#fff", background: paint[1], border: `5px solid ${K}`, borderRadius: 30, padding: "4px 20px", scale: String(pop(f, pa + (4 - i) * 12, 10)) }}>🎨 {paint[0]}</div> : null}
              {a.ex ? <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 31, color: "#F5F1FF", background: "rgba(0,0,0,.35)", borderRadius: 12, padding: "4px 14px", textAlign: "center" }}>e.g. {a.ex}</div> : null}
            </div>
          </div>
        );
      })}
    </>
  );
};

export const ARCH = [
  ["INNOCENT", "", "Simplicity, purity", "To be free and happy", "Doing wrong", "", "😇"],
  ["HERO", "", "Triumph", "Prove their worth", "Weakness", "Duracell", "🦸"],
  ["REGULAR GUY", "Everyman", "Belonging", "To belong", "Standing out", "IKEA", "🧢"],
  ["NURTURER", "Parent / Caregiver", "Recognition, protection", "Care for others", "Selfishness", "Volvo, Carrefour", "🫶"],
  ["CREATOR", "", "Authenticity", "Make exceptional work", "Mediocrity", "Apple", "🎨"],
  ["EXPLORER", "", "Freedom", "Adventure", "Inner emptiness", "The North Face", "🧭"],
  ["REBEL", "", "Revolution", "Disruption", "Powerlessness", "Harley-Davidson, Diesel", "🤘"],
  ["LOVER", "", "Passion", "Pleasure and intimacy", "Being unloved", "Victoria's Secret", "💘"],
  ["MAGICIAN", "", "Knowledge, transformation", "Make dreams real", "Unintended consequences", "Polaroid", "🪄"],
  ["RULER", "", "Power", "Control", "Chaos", "Microsoft, Rolex", "👑"],
  ["JESTER", "Joker", "Entertainment", "Have fun", "Boredom", "Skittles", "🃏"],
  ["SAGE", "Wise guy / Teacher", "Wisdom", "Truth", "Ignorance", "National Geographic", "🦉"],
];
const COLS = ["#7CC4FF", "#FF4D4D", "#FFB547", "#FF9EC4", "#3DF5A0", "#4DD9FF", "#FF7A3D", "#FF6CCB", "#B26CFF", "#FFD23F", "#9BE564", "#4DD9FF"];
/** Spotlight card on the left for the current archetype, 3×4 progress grid on the right. data.from = first archetype index for line n0. */
export const ArchGrid: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number; from?: number; count?: number; glow?: number; glowAt?: number }; const n0 = d.n0 ?? 0, from = d.from ?? 0, count = d.count ?? 12;
  let cur = -1; for (let i = 0; i < count; i++) if (f >= at(b, n0 + i)) cur = from + i;
  const a = cur >= 0 ? ARCH[cur] : null; const st = cur >= 0 ? at(b, n0 + cur - from) : 0; const e = ease(f, st, 10);
  const row = (lab: string, val: string, col: string, k: number, big = false) => (
    <div style={{ display: "flex", flexDirection: "column", opacity: ease(f, st + 8 + k * 14, 6), translate: `${(1 - ease(f, st + 8 + k * 14, 8)) * 40}px 0` }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: col }}>{lab}</div>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: big ? 62 : 46, lineHeight: 1.12, color: C.ink }}>{val}</div>
    </div>);
  const ga = d.glowAt !== undefined ? at(b, d.glowAt) : 1e9;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#FF6CCB" />
      {a ? (
        <div style={{ position: "absolute", left: 60, top: 60, width: 900, height: 800, background: C.bg2, border: `8px solid ${K}`, borderTop: `22px solid ${COLS[cur]}`, borderRadius: 36, padding: "26px 44px", display: "flex", flexDirection: "column", gap: 18, boxShadow: "0 14px 0 rgba(0,0,0,.5)", opacity: e, scale: String(0.94 + 0.06 * e) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ fontSize: 150, lineHeight: 1, rotate: `${Math.sin(f / 7) * 6}deg`, scale: String(pop(f, st, 12)) }}>{a[6]}</div>
            <div><div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: C.dim }}>ARCHETYPE {cur + 1} / 12</div><div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: a[0].length > 9 ? 70 : 92, lineHeight: 1, color: COLS[cur], textShadow: `5px 5px 0 ${K}` }}>{a[0]}</div>{a[1] ? <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 34, color: C.ink }}>({a[1]})</div> : null}</div>
          </div>
          {row("PROMISES", a[2], COLS[cur], 0, true)}{row("❤️ DESIRE", a[3], C.good, 1)}{row("😨 FEAR", a[4], C.rush, 2)}
          {a[5] ? <div style={{ marginTop: "auto", fontFamily: BODY, fontWeight: 700, fontSize: 36, color: "#D6CFF0", background: "rgba(255,255,255,.07)", borderRadius: 14, padding: "8px 20px", opacity: ease(f, st + 50, 6) }}><span style={{ color: COLS[cur] }}>Course example: </span>{a[5]}</div> : null}
        </div>) : null}
      <div style={{ position: "absolute", left: 1010, top: 60, width: 850, height: 800, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(4, 1fr)", gap: 14 }}>
        {ARCH.map((x, i) => {
          const seen = i <= cur; const on = i === cur; const glow = d.glow === i && f >= ga;
          return (<div key={i} style={{ background: seen ? `${COLS[i]}33` : "#1A1730", border: `6px solid ${on || glow ? COLS[i] : K}`, borderRadius: 22, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, scale: String(on ? 1.05 : glow ? 1.05 + 0.03 * Math.sin(f / 4) : 1), boxShadow: glow ? `0 0 40px ${COLS[i]}` : undefined, position: "relative" }}>
            <div style={{ fontSize: 70, lineHeight: 1, filter: seen ? undefined : "grayscale(1) brightness(.25)" }}>{x[6]}</div>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 30, color: seen ? COLS[i] : "#4A4470" }}>{seen ? x[0] : "?"}</div>
            {seen ? <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 22, color: C.ink, textAlign: "center", lineHeight: 1.1 }}>{x[2]}</div> : null}
            {glow ? <div style={{ position: "absolute", top: -22, right: -16, fontFamily: HEAD, fontWeight: 900, fontSize: 24, color: K, background: C.gold, border: `4px solid ${K}`, borderRadius: 10, padding: "2px 10px", rotate: "6deg" }}>Mo's Carrefour result</div> : null}
          </div>);
        })}
      </div>
    </>
  );
};
