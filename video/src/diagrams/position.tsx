import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, lin, pop, slam } from "../anim";
import { Product } from "../props";
import type { DP } from "./index";

const K = C.line;
export const DIMS = [
  { name: "LIFESTYLE", ad: "ZAP: for night-shift creatives.", e: "🌙", note: "Tied to how a group of people lives." },
  { name: "PRICE LEADERSHIP", ad: "ZAP: sold in upscale shops at a premium price.", e: "💎", note: "Positioned as the high end." },
  { name: "ATTRIBUTES", ad: "Zero sugar. Double focus.", e: "🧪", note: "A product feature takes center stage." },
  { name: "PRODUCT CLASS", ad: "Not a soda. It's a focus tool.", e: "🧰", note: "Positioned against a different category." },
  { name: "COMPETITORS", ad: "The quiet energy drink.", e: "🤫", note: "Defined by contrast with rivals." },
  { name: "OCCASIONS", ad: "The exam-night drink.", e: "📚", note: "Tied to a specific moment." },
  { name: "USERS", ad: "Made for gamers.", e: "🎮", note: "Tied to a specific type of user." },
  { name: "QUALITY", ad: "Cold-brewed. Award-winning.", e: "🏅", note: "Excellence is the message." },
];
const DC = ["#FFD84D", "#4DD9FF", "#3DF5A0", "#FF9EC4", "#FF7A3D", "#B26CFF", "#9BE564", "#FF4D4D"];
/** 8 positioning dimensions: slot grid on the left, mock ad for the current one on the right. */
export const PosDims: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number; all?: boolean }; const n0 = d.n0 ?? 0;
  let cur = -1; for (let i = 0; i < 8; i++) if (f >= at(b, n0 + i)) cur = i;
  const st = cur >= 0 ? at(b, n0 + cur) : 0; const x = cur >= 0 ? DIMS[cur] : null;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#FFD84D" />
      <div style={{ position: "absolute", left: 60, top: 40, fontFamily: HEAD, fontWeight: 900, fontSize: 46, color: C.ink, textShadow: `4px 4px 0 ${K}` }}>THE 8 POSITIONING DIMENSIONS</div>
      <div style={{ position: "absolute", left: 60, top: 120, width: 800, height: 740, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "repeat(4, 1fr)", gap: 14 }}>
        {DIMS.map((m, i) => { const seen = d.all || i <= cur; const on = i === cur; const [sx, sy] = on ? slam(f, st) : [1, 1];
          return (<div key={i} style={{ background: seen ? `${DC[i]}2E` : "#1A1730", border: `7px solid ${on ? DC[i] : K}`, borderRadius: 24, display: "flex", alignItems: "center", gap: 14, padding: "0 18px", scale: `${Math.min(sx, 1.15)} ${Math.min(sy, 1.15)}`, boxShadow: on ? `0 0 40px ${DC[i]}77` : undefined }}>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 44, color: K, background: seen ? DC[i] : "#3A3560", width: 66, height: 66, borderRadius: 33, display: "flex", alignItems: "center", justifyContent: "center", border: `5px solid ${K}`, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: m.name.length > 12 ? 31 : 38, lineHeight: 1.02, color: seen ? DC[i] : "#4A4470" }}>{seen ? m.name : "? ? ?"}</div>
          </div>); })}
      </div>
      {x ? (
        <div style={{ position: "absolute", left: 920, top: 120, width: 940, height: 740, background: C.bg2, border: `8px solid ${K}`, borderTop: `22px solid ${DC[cur]}`, borderRadius: 36, boxShadow: "0 14px 0 rgba(0,0,0,.5)", padding: "26px 40px", display: "flex", flexDirection: "column", gap: 10, opacity: ease(f, st, 8) }}>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: C.dim }}>POSITION ZAP BY…</div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: x.name.length > 12 ? 78 : 104, lineHeight: 1, color: DC[cur], textShadow: `5px 5px 0 ${K}` }}>{x.name}</div>
          <div style={{ flex: 1, marginTop: 10, background: "#12101F", border: `6px solid ${K}`, borderRadius: 26, display: "flex", alignItems: "center", gap: 20, padding: "0 30px", rotate: "-1.2deg", scale: String(pop(f, st + 10, 12)) }}>
            <div style={{ flexShrink: 0 }}><Product kind="can" color="#FFD84D" size={300} face f={f} /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontSize: 110, lineHeight: 1 }}>{x.e}</div>
              <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 54, lineHeight: 1.08, color: C.ink }}>“{x.ad}”</div>
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: DC[cur], opacity: ease(f, st + 70, 8) }}>{x.note}</div>
            </div>
          </div>
        </div>) : null}
    </>
  );
};

/** Perceptual map with brand dots; axes morph, the gap glows, ZAP moves. data: {dots, alt, back, gap, move} are line indexes. */
export const PercMap: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { dots: number; alt: number; back: number; gap: number; move: number };
  const X0 = 620, X1 = 1780, Y0 = 110, Y1 = 810; const px = (v: number) => X0 + v * (X1 - X0), py = (v: number) => Y1 - v * (Y1 - Y0);
  const m = Math.max(0, Math.min(1, lin(f, at(b, d.alt) + 20, at(b, d.alt) + 44, 0, 1) - lin(f, at(b, d.back), at(b, d.back) + 24, 0, 1)));
  const mv = ease(f, at(b, d.move) + 10, 40); const ga = at(b, d.gap);
  const brands = [
    { n: "VOLT", a: [0.78, 0.72], s: [0.8, 0.35], col: "#4DD9FF" }, { n: "BUZZ", a: [0.3, 0.22], s: [0.3, 0.7], col: "#FF9EC4" }, { n: "ROAR", a: [0.18, 0.34], s: [0.65, 0.8], col: "#FF7A3D" }, { n: "FIZZO", a: [0.36, 0.38], s: [0.5, 0.25], col: "#9BE564" },
    { n: "ZAP", a: [0.24 + (0.52 - 0.24) * mv, 0.28 + (0.86 - 0.28) * mv], s: [0.55, 0.5], col: "#FFD84D" },
  ];
  return (
    <>
      <Bg kind="hq" frame={f} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(18,16,31,.6)" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <rect x={X0 - 40} y={Y0 - 40} width={X1 - X0 + 80} height={Y1 - Y0 + 80} rx={30} fill={C.bg2} stroke={K} strokeWidth={8} />
        <path d={`M ${px(0.5)} ${Y0} V ${Y1} M ${X0} ${py(0.5)} H ${X1}`} stroke="#5A547F" strokeWidth={5} strokeDasharray="16 12" />
        <path d={`M ${X0} ${Y0} V ${Y1} H ${X1}`} stroke={C.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
        {[[`${px(0.5)}`, `${Y1 + 30}`, "PRICE →", "SUGAR →", 0], [`${X0 - 16}`, `${py(0.5)}`, "QUALITY →", "TASTE →", -90]].map(([x, y, t1, t2, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><text textAnchor="middle" y={i ? -16 : 34} fontFamily={HEAD} fontWeight={900} fontSize={46} fill={C.gold} opacity={1 - m}>{t1 as string}</text><text textAnchor="middle" y={i ? -16 : 34} fontFamily={HEAD} fontWeight={900} fontSize={46} fill={C.sage} opacity={m}>{t2 as string}</text></g>))}
        <text x={X0 + 14} y={Y1 - 14} fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.dim}>low</text><text x={X1 - 14} y={Y1 - 14} textAnchor="end" fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.dim}>high</text><text x={X0 + 14} y={Y0 + 30} fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.dim}>high</text>
        {f >= ga ? <g opacity={ease(f, ga, 12) * (1 - m)}><rect x={px(0.36)} y={py(0.98)} width={px(0.68) - px(0.36)} height={py(0.72) - py(0.98)} rx={24} fill={C.good} opacity={0.2 + 0.08 * Math.sin(f / 5)} stroke={C.good} strokeWidth={6} strokeDasharray="18 12" /><text x={px(0.52)} y={py(0.98) + 46} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={38} fill={C.good}>GAP IN THE MARKET</text></g> : null}
        {mv > 0 ? <path d={`M ${px(0.24)} ${py(0.28)} L ${px(brands[4].a[0])} ${py(brands[4].a[1])}`} stroke="#FFD84D" strokeWidth={8} strokeDasharray="6 14" strokeLinecap="round" /> : null}
        {brands.map((br, i) => { const a = at(b, d.dots) + i * 9; if (f < a) return null; const x = px(br.a[0] + (br.s[0] - br.a[0]) * m), y = py(br.a[1] + (br.s[1] - br.a[1]) * m); const drop = (1 - ease(f, a, 14)) * -500; const zap = br.n === "ZAP";
          return (<g key={i} transform={`translate(${x} ${y + drop})`}><circle r={zap ? 44 : 34} fill={br.col} stroke={K} strokeWidth={7} />{zap ? <text textAnchor="middle" y={16} fontSize={44}>⚡</text> : null}<rect x={-62} y={zap ? 50 : 40} width={124} height={44} rx={10} fill={K} /><text textAnchor="middle" y={(zap ? 50 : 40) + 33} fontFamily={HEAD} fontWeight={900} fontSize={30} fill={br.col}>{br.n}</text></g>); })}
      </svg>
    </>
  );
};
