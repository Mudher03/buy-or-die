import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, slam } from "../anim";
import { Char } from "../chars";
import type { DP } from "./index";

const K = C.line;
export const LEVELS = [
  { name: "PHYSIOLOGICAL", needs: "food, water, warmth, rest", prods: "food, medicines", col: "#FF6C5C", e: "🍔", garden: "I eat what I grow." },
  { name: "SAFETY", needs: "security, safety", prods: "insurance, alarm systems, retirement investments", col: "#FFB547", e: "🔒", garden: "I feel safe in the garden." },
  { name: "BELONGINGNESS & LOVE", needs: "intimate relationships, friends", prods: "clothing, clubs, drinks, social media", col: "#3DF5A0", e: "🫂", garden: "I share my produce." },
  { name: "ESTEEM", needs: "prestige, a feeling of accomplishment", prods: "cars, furniture, credit cards, country clubs", col: "#4DD9FF", e: "🏆", garden: "I create something beautiful." },
  { name: "SELF-ACTUALIZATION", needs: "achieving your full potential, including creative activities", prods: "hobbies, travel, education", col: "#B26CFF", e: "🎨", garden: "It gives me peace." },
];
const CX = 560, BASE = 990, TOP = 150, HW = 500; const LH = (BASE - TOP) / 5;
const half = (y: number) => 150 + (HW - 150) * (y - TOP) / (BASE - TOP);
/** Maslow pyramid. mode build: level i slams in at line n0+i with a detail panel. groups: three brackets. garden: one line per level. */
export const Maslow: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { mode: "build" | "groups" | "garden"; n0?: number };
  const n0 = d.n0 ?? 0; const build = d.mode === "build";
  let cur = -1; for (let i = 0; i < 5; i++) if (f >= at(b, n0 + i)) cur = i;
  const groups = [["BASIC NEEDS", 0, 1, "#FF9E6C"], ["PSYCHOLOGICAL NEEDS", 2, 3, "#6CF0D0"], ["SELF-FULFILLMENT", 4, 4, "#B26CFF"]] as const;
  return (
    <>
      <Bg kind="plain" frame={0} accent={C.agency} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {LEVELS.map((l, i) => {
          const y1 = BASE - i * LH, y0 = y1 - LH + 8; const a = build ? at(b, n0 + i) : -100; if (f < a) return null;
          const [sx, sy] = slam(f, a); const on = build ? cur === i : d.mode === "garden" ? cur === i : true;
          return (
            <g key={i} transform={`translate(${CX} ${(y0 + y1) / 2}) scale(${Math.min(sx, 1.25)} ${Math.min(sy, 1.25)}) translate(${-CX} ${-(y0 + y1) / 2})`} opacity={on || !build ? 1 : 0.7}>
              <path d={`M ${CX - half(y1)} ${y1} L ${CX - half(y0)} ${y0} L ${CX + half(y0)} ${y0} L ${CX + half(y1)} ${y1} Z`} fill={l.col} stroke={K} strokeWidth={8} strokeLinejoin="round" />
              {i === 4 ? <><text x={CX} y={(y0 + y1) / 2 - 8} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={34} fill={K}>SELF-</text><text x={CX} y={(y0 + y1) / 2 + 30} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={34} fill={K}>ACTUALIZATION</text></> : <text x={CX} y={(y0 + y1) / 2 + 14} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={i === 2 ? 40 : 46} fill={K}>{l.name}</text>}
              <text x={CX - half((y0 + y1) / 2) - 48} y={(y0 + y1) / 2 + 20} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={56} fill={l.col} stroke={K} strokeWidth={2}>{i + 1}</text>
            </g>
          );
        })}
        {d.mode === "groups" ? groups.map(([name, a0, a1, col], g) => {
          const a = at(b, n0 + g); if (f < a) return null; const yb = BASE - a0 * LH - 6, yt = BASE - (a1 + 1) * LH + 14; const x = 1130; const e = ease(f, a, 12);
          return (<g key={g} opacity={e} transform={`translate(${(1 - e) * 120} 0)`}>
            <path d={`M ${x} ${yt} h 40 V ${yb} h -40`} fill="none" stroke={col} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            <text x={x + 70} y={(yb + yt) / 2 - 6} fontFamily={HEAD} fontWeight={900} fontSize={50} fill={col} stroke={K} strokeWidth={2}>{name}</text>
            <text x={x + 70} y={(yb + yt) / 2 + 48} fontFamily={BODY} fontWeight={700} fontSize={40} fill={C.ink}>{a0 === a1 ? "level 5" : `levels ${a0 + 1}–${a1 + 1}`}</text>
          </g>);
        }) : null}
        {build && cur >= 0 ? <g transform={`translate(${CX + half(BASE - cur * LH - LH / 2) + 70} ${BASE - cur * LH - 10})`}><Char who="MO" pose={cur === 4 ? "celebrate" : cur === 3 ? "smug" : "wave"} frame={f} x={0} y={0} scale={0.42} talk={0} /></g> : null}
      </svg>
      {d.mode !== "groups" && cur >= 0 ? (() => {
        const l = LEVELS[cur]; const a = at(b, n0 + cur); const e = ease(f, a, 10);
        return (
          <div style={{ position: "absolute", left: 1150, top: d.mode === "garden" ? 300 : 170, width: 700, background: C.bg2, border: `8px solid ${K}`, borderTop: `22px solid ${l.col}`, borderRadius: 34, padding: "26px 36px 34px", boxShadow: "0 14px 0 rgba(0,0,0,.5)", opacity: e, translate: `${(1 - e) * 80}px 0`, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}><span style={{ fontSize: 90, lineHeight: 1 }}>{d.mode === "garden" ? "🌱" : l.e}</span><span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: l.name.length > 14 ? 46 : 58, lineHeight: 1.05, color: l.col, textShadow: `4px 4px 0 ${K}` }}>{cur + 1}. {l.name}</span></div>
            {d.mode === "garden" ? <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 60, lineHeight: 1.2, color: C.ink }}>“{l.garden}”</div> : (<>
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 46, lineHeight: 1.22, color: C.ink }}>{l.needs[0].toUpperCase() + l.needs.slice(1)}.</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: l.col }}>PRODUCTS</div>
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 42, lineHeight: 1.22, color: "#E4DDF8", marginTop: -10 }}>{l.prods[0].toUpperCase() + l.prods.slice(1)}.</div>
            </>)}
          </div>);
      })() : null}
    </>
  );
};
