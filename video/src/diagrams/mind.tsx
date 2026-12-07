import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, pop, slam } from "../anim";
import type { DP } from "./index";

const K = C.line;
export const STAGES = [
  { name: "SENSORY STIMULI", def: "Music, image, smell…", story: "The smell swirl leaves the bakery.", e: "🌀" },
  { name: "SENSORY RECEPTORS", def: "Eyes, ears, nose, mouth, fingers, skin.", story: "It reaches Mo's nose. Sniff.", e: "👃" },
  { name: "EXPOSURE", def: "The stimulus reaches the consumer's senses.", story: "Mo notices it.", e: "📡" },
  { name: "ATTENTION", def: "The consumer focuses on messages that fit their attitudes, beliefs and needs.", story: "His stomach growls.", e: "🎯" },
  { name: "INTERPRETATION", def: "They give it meaning, using memory, expectations and familiarity.", story: "“Fresh cinnamon buns… I'm hungry.”", e: "💭" },
  { name: "ADAPTATION", def: "They act on it, store it or ignore it.", story: "Buy a bun… or ignore it because he already ate.", e: "🛍️" },
];
/** Six circles: 2 cyan + 4 dark that light up. Stage i activates at line n0+i. */
export const PercFlow: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number; all?: boolean }; const n0 = d.n0 ?? 0;
  let cur = -1; for (let i = 0; i < 6; i++) if (f >= at(b, n0 + i)) cur = i; if (d.all) cur = 6;
  const R = 138, GAP = (1920 - 120 - 2 * R) / 5; const cx = (i: number) => 60 + R + i * GAP; const st = cur >= 0 && cur < 6 ? at(b, n0 + cur) : 0; const s = cur >= 0 && cur < 6 ? STAGES[cur] : null;
  return (
    <>
      <Bg kind="plain" frame={0} accent={C.sage} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {STAGES.map((x, i) => {
          const lit = i <= cur || d.all; const on = i === cur; const cyan = i < 2; const [sx, sy] = on ? slam(f, st) : [1, 1]; const words = x.name.split(" ");
          return (<g key={i}>
            {i < 5 ? <path d={`M ${cx(i) + R + 8} 230 H ${cx(i + 1) - R - 22} m 0 -14 l 18 14 l -18 14 z`} stroke={i < cur || d.all ? C.sage : "#3F3766"} fill={i < cur || d.all ? C.sage : "#3F3766"} strokeWidth={10} strokeLinejoin="round" /> : null}
            <g transform={`translate(${cx(i)} 230) scale(${Math.min(sx, 1.25)} ${Math.min(sy, 1.25)})`}>
              <circle r={R} fill={lit ? (cyan ? C.sage : "#2E6E8F") : "#1E1A33"} stroke={on ? "#fff" : K} strokeWidth={on ? 10 : 8} />
              <text y={-74} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={36} fill={lit ? (cyan ? K : "#fff") : "#5A547F"}>{i + 1}</text>
              {words.map((w, k) => <text key={k} y={(k - (words.length - 1) / 2) * 34 + 14} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={w.length > 12 ? 26 : 31} fill={lit ? (cyan ? K : "#fff") : "#5A547F"}>{w}</text>)}
            </g>
          </g>);
        })}
      </svg>
      {s ? (
        <div style={{ position: "absolute", left: 120, right: 120, top: 430, height: 430, background: C.bg2, border: `8px solid ${K}`, borderLeft: `26px solid ${C.sage}`, borderRadius: 36, padding: "30px 46px", display: "flex", gap: 40, alignItems: "center", boxShadow: "0 14px 0 rgba(0,0,0,.5)", opacity: ease(f, st, 8) }}>
          <div style={{ fontSize: 210, lineHeight: 1, scale: String(pop(f, st + 2, 12)), rotate: `${Math.sin(f / 8) * 5}deg` }}>{s.e}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 76, lineHeight: 1, color: C.sage, textShadow: `5px 5px 0 ${K}` }}>{cur + 1}. {s.name}</div>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: C.ink }}>{s.def}</div>
            <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: C.gold, opacity: ease(f, st + 40, 8) }}>🥐 {s.story}</div>
          </div>
        </div>) : null}
    </>
  );
};

export const MEM = [
  { name: "SENSORY MEMORY", what: "Temporary storage of sensory information.", cap: "High", dur: "Less than 1 sec (vision), a few sec (hearing)", col: "#3DF5A0", e: "👁️" },
  { name: "SHORT-TERM MEMORY", what: "Brief storage of information currently in use.", cap: "Limited: 5–9 “chunks”", dur: "Less than 20 sec", col: "#4DD9FF", e: "🤹" },
  { name: "LONG-TERM MEMORY", what: "Relatively permanent storage.", cap: "Unlimited", dur: "Long or permanent", col: "#FF6CCB", e: "🔐" },
];
/** Sensory → [attention] → short-term → [elaborative rehearsal] → long-term. data.seq[k] = which part (0,1,2 box; "gate"; "press") activates at line k. */
export const MemBoxes: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { seq: (number | string | null)[]; all?: boolean };
  const first = (key: number | string) => { const k = d.seq.indexOf(key); return k < 0 ? (d.all ? -100 : 1e9) : at(b, k); };
  let hl: number | string | null = null; d.seq.forEach((k, i) => { if (f >= at(b, i) && k !== null) hl = k; });
  const W = 540, X = [50, 690, 1330];
  const link = (i: number, key: string, label: string, e: string) => {
    const a = first(key); const on = hl === key; const x0 = X[i] + W / 2, x1 = X[i + 1] + W / 2; const g = ease(f, a, 16);
    return f < a ? null : (<g opacity={g}>
      <path d={`M ${x0} 196 V 150 Q ${x0} 110 ${x0 + 40} 110 H ${x1 - 40} Q ${x1} 110 ${x1} 150 V 180 m -22 -6 l 22 26 l 22 -26 z`} fill="none" stroke={on ? C.gold : "#8F86C2"} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(${(x0 + x1) / 2} 104) scale(${on ? 1.08 + 0.03 * Math.sin(f / 4) : 1})`}><rect x={-250} y={-44} width={500} height={84} rx={22} fill={on ? C.gold : C.bg3} stroke={K} strokeWidth={7} /><text y={14} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={label.length > 16 ? 32 : 40} fill={on ? K : C.ink}>{e} {label}</text></g>
    </g>);
  };
  return (
    <>
      <Bg kind="brain" frame={f} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(18,16,31,.72)" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>{link(0, "gate", "ATTENTION", "🚪")}{link(1, "press", "ELABORATIVE REHEARSAL", "🗜️")}</svg>
      {MEM.map((m, i) => {
        const a = first(i); if (f < a) return null; const on = hl === i; const e = ease(f, a, 12); const [sx, sy] = slam(f, a + 2);
        const row = (lab: string, v: string, k: number) => <div style={{ opacity: ease(f, a + 30 + k * 34, 8) }}><div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: m.col }}>{lab}</div><div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 44, lineHeight: 1.15, color: C.ink }}>{v}</div></div>;
        return (
          <div key={i} style={{ position: "absolute", left: X[i], top: 210 + (1 - e) * 200, width: W, height: 650, background: C.bg2, border: `8px solid ${on ? m.col : K}`, borderTop: `22px solid ${m.col}`, borderRadius: 32, padding: "18px 28px", display: "flex", flexDirection: "column", gap: 14, opacity: e * (on || hl === null || d.all ? 1 : 0.85), boxShadow: on ? `0 0 50px ${m.col}66` : "0 12px 0 rgba(0,0,0,.5)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ fontSize: 80, lineHeight: 1 }}>{m.e}</span><span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 46, lineHeight: 1, color: m.col, textShadow: `4px 4px 0 ${K}`, scale: `${Math.min(sx, 1.2)} ${Math.min(sy, 1.2)}`, transformOrigin: "left center" }}>{m.name}</span></div>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 44, lineHeight: 1.18, color: C.ink, opacity: ease(f, a + 10, 8) }}>{m.what}</div>
            {row("CAPACITY", m.cap, 1)}{row("DURATION", m.dur, 2)}
          </div>);
      })}
    </>
  );
};
