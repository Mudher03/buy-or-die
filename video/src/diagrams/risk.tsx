import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, pop, slam } from "../anim";
import { Product } from "../props";
import type { DP } from "./index";

const K = C.line;
export const RISKS = [
  { name: "MONETARY", alt: "(financial) risk", col: C.gold, deco: "🪙", body: "#C99A1E" },
  { name: "FUNCTIONAL", alt: "(performance) risk", col: "#9FB4C9", deco: "⚙️", body: "#6F8296" },
  { name: "PHYSICAL", alt: "(safety) risk", col: "#FF9E9E", deco: "🩹", body: "#D9D4EC" },
  { name: "SOCIAL", alt: "risk", col: C.agency, deco: "👉", body: "#8A4FD6" },
  { name: "PSYCHOLOGICAL", alt: "risk", col: C.sage, deco: "🌧️", body: "#4A5578" },
];
/** A risk monster: one blob body, themed colour and decorations. */
export const Monster: React.FC<{ i: number; f: number; scale?: number; scared?: boolean }> = ({ i, f, scale = 1, scared }) => {
  const r = RISKS[i]; const w = Math.sin(f / 7 + i) * 8;
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="rgba(0,0,0,.4)" />
      <path d={`M -160 0 Q -190 -160 -120 ${-260 + w} Q -90 -340 -30 ${-300 - w} Q 0 -380 40 ${-310 + w} Q 110 -350 130 ${-250 - w} Q 200 -150 160 0 Q 110 -24 80 0 Q 40 -24 0 0 Q -40 -24 -80 0 Q -120 -24 -160 0 Z`} fill={r.body} stroke={K} strokeWidth={8} strokeLinejoin="round" />
      {[[-96, -70, 54], [84, -84, 60], [-20, -250, 50], [100, -210, 44], [-110, -190, 46]].map(([x, y, s], k) => <text key={k} x={x} y={y} fontSize={s} textAnchor="middle" transform={`rotate(${Math.sin(f / 9 + k) * 12} ${x} ${y})`}>{r.deco}</text>)}
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 46} -170)`}><ellipse rx={30} ry={scared ? 34 : 26} fill="#fff" stroke={K} strokeWidth={6} /><circle cx={s * -6} cy={4} r={scared ? 8 : 12} fill={K} />{scared ? null : <path d={`M ${-34} ${-34 + s * -10} L 34 ${-34 + s * 10}`} stroke={K} strokeWidth={10} strokeLinecap="round" />}</g>)}
      {scared ? <ellipse cx={0} cy={-100} rx={22} ry={26} fill="#5A1F2E" stroke={K} strokeWidth={6} /> : <path d="M -60 -110 l 20 22 l 20 -22 l 20 22 l 20 -22 l 20 22 l 20 -22 v 30 h -120 Z" fill="#fff" stroke={K} strokeWidth={6} strokeLinejoin="round" />}
    </g>
  );
};

/** Five monsters rise behind the car. */
export const RiskIntro: React.FC<DP> = ({ f }) => (
  <>
    <Bg kind="street" frame={f} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {RISKS.map((_, i) => <g key={i} transform={`translate(${440 + i * 330} ${650 + (1 - ease(f, 40 + i * 14, 20)) * 500})`}><Monster i={i} f={f} scale={0.85} /></g>)}
    </svg>
    <div style={{ position: "absolute", left: 960, top: 690, translate: "-50% -50%" }}><Product kind="car" color={C.rush} size={620} /></div>
    <div style={{ position: "absolute", left: 1010, top: 520, fontFamily: HEAD, fontWeight: 900, fontSize: 80, color: C.rush, background: "#fff", border: `6px solid ${K}`, borderRadius: 18, padding: "4px 28px", rotate: "-5deg", scale: String(pop(f, 6, 10)) }}>€30,000</div>
  </>
);

/** Risk card: monster on the left, four rows flip in as the narrator reads them; the fix shrinks the monster. */
export const RiskCard: React.FC<DP> = ({ b, f, ep }) => {
  const d = b.data as { i: number; rows: string[]; maybe?: boolean; n0?: number };
  const r = RISKS[d.i]; const n0 = d.n0 ?? 0; // index of the first narrator row line
  const labels = ["AT STAKE", "MOST SENSITIVE", "RISKIEST PURCHASES", d.maybe ? "ONE POSSIBLE FIX" : "THE MARKETER'S FIX"];
  const fixAt = at(b, n0 + 4); const shrink = 1 - 0.62 * ease(f, fixAt + 10, 24);
  const [sx, sy] = slam(f, at(b, n0) - 2);
  return (
    <>
      <Bg kind="plain" frame={0} accent={r.col} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(330 860)`}><Monster i={d.i} f={f} scale={1.5 * shrink} scared={f > fixAt + 10} /></g>
      </svg>
      <div style={{ position: "absolute", left: 640, right: 60, top: 50, bottom: 230, background: C.bg2, border: `8px solid ${K}`, borderTop: `22px solid ${r.col}`, borderRadius: 36, padding: "22px 40px", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden", boxShadow: "0 14px 0 rgba(0,0,0,.5)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, transformOrigin: "left center", scale: `${sx} ${sy}` }}>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 30, color: K, background: r.col, borderRadius: 30, width: 64, height: 64, display: "flex", alignItems: "center", justifyContent: "center", border: `5px solid ${K}`, alignSelf: "center", flexShrink: 0 }}>{d.i + 1}</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: r.name.length > 11 ? 76 : 92, lineHeight: 1, color: r.col, textShadow: `5px 5px 0 ${K}` }}>{r.name}</div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 40, color: C.ink }}>{r.alt}</div>
        </div>
        {d.rows.map((row, k) => {
          const a = at(b, n0 + 1 + k); const fix = k === 3;
          return (
            <div key={k} style={{ display: "flex", flexDirection: "column", gap: 2, background: fix ? "rgba(61,245,160,.14)" : "rgba(255,255,255,.05)", border: fix ? `5px solid ${C.good}` : "5px solid transparent", borderRadius: 20, padding: "10px 22px", flex: 1, justifyContent: "center", opacity: f >= a ? 1 : 0.0, rotate: `${(1 - ease(f, a, 10)) * -4}deg`, translate: `${(1 - ease(f, a, 10)) * 80}px 0` }}>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: fix ? C.good : r.col }}>{labels[k]}</div>
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: row.length > 95 ? 34 : row.length > 60 ? 40 : 46, lineHeight: 1.2, color: C.ink }}>{row}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 50, fontFamily: HEAD, fontWeight: 900, fontSize: 34, color: K, background: ep.accent, border: `6px solid ${K}`, borderRadius: 14, padding: "4px 20px", rotate: "-3deg" }}>FEAR {d.i + 1} OF 5</div>
    </>
  );
};
