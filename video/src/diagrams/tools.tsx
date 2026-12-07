import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, lin, pop } from "../anim";
import { Char } from "../chars";
import { Product } from "../props";
import type { DP } from "./index";

const K = C.line;
const title = (t: string, f: number) => <div style={{ position: "absolute", left: 60, top: 36, fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: C.ink, textShadow: `4px 4px 0 ${K}`, scale: String(pop(f, 0, 12)), transformOrigin: "left center" }}>{t}</div>;

/** Eye-tracking heatmap over the ZAP poster. data.heat = line where the heat blooms. */
export const Heatmap: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { heat?: number }; const h = ease(f, at(b, d.heat ?? 1), 40);
  const blob = (x: number, y: number, r: number, col: string, k = 1) => <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: `radial-gradient(circle, ${col} 0%, ${col}00 70%)`, opacity: h * k, scale: String(0.4 + 0.6 * h + 0.03 * Math.sin(f / 6)) }} />;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#B26CFF" />
      {title("MEASURING ATTENTION", f)}
      <div style={{ position: "absolute", left: 640, top: 130, width: 640, height: 740, background: "#241B4A", border: `8px solid ${K}`, borderRadius: 30, boxShadow: "0 14px 0 rgba(0,0,0,.5)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 24, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 80, color: "#FFD84D", textShadow: `5px 5px 0 ${K}` }}>FEEL THE ZAP</div>
        <div style={{ position: "absolute", left: 170, top: 170 }}><Product kind="can" color="#FFD84D" size={300} face f={f} /></div>
        <div style={{ position: "absolute", left: 40, top: 560, width: 560, fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.ink, textAlign: "center" }}>Zero sugar. Double focus. Tiny text nobody reads.</div>
        <div style={{ position: "absolute", right: 30, bottom: 26, fontFamily: HEAD, fontWeight: 900, fontSize: 30, color: K, background: "#8F86C2", borderRadius: 12, padding: "4px 16px" }}>ZAP Co.</div>
        {blob(320, 320, 230, "#FF2D2D", 0.85)}{blob(320, 320, 130, "#FFE14D", 0.7)}{blob(320, 70, 190, "#FF9A2D", 0.6)}{blob(320, 590, 150, "#3DF5A0", 0.4)}{blob(540, 690, 110, "#2D7BFF", 0.55)}
      </div>
      {[["🔴 HOT: looked at", 250, "#FF4D4D", 0], ["🟢 WARM: glanced", 430, "#3DF5A0", 14], ["🔵 COLD: ignored or missed", 610, "#4DD9FF", 28]].map(([t, y, col, dl]) => (
        <div key={t as string} style={{ position: "absolute", left: 1330, top: y as number, fontFamily: HEAD, fontWeight: 900, fontSize: 40, color: col as string, background: C.bg2, border: `6px solid ${K}`, borderRadius: 20, padding: "10px 24px", opacity: ease(f, at(b, d.heat ?? 1) + 20 + (dl as number), 10) }}>{t}</div>
      ))}
    </>
  );
};

/** Facial coding: Mo's face with tracking dots and expression labels. data.scan = line where dots appear; labels follow. */
export const FaceCode: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { scan?: number }; const st = at(b, d.scan ?? 0); const on = ease(f, st, 14);
  const pts: [number, number][] = [[-70, -420], [-36, -430], [36, -430], [70, -420], [-52, -385], [-24, -385], [24, -385], [52, -385], [0, -355], [-40, -322], [-18, -310], [18, -310], [40, -322], [-88, -360], [88, -360], [0, -290]];
  const sweep = ((f - st) % 70) / 70;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#B26CFF" />
      {title("EMOTIONAL & COGNITIVE RESPONSES", f)}
      <div style={{ position: "absolute", left: 610, top: 130, width: 700, height: 740, background: "#161230", border: `8px solid ${C.good}`, borderRadius: 30, overflow: "hidden", boxShadow: "0 14px 0 rgba(0,0,0,.5)" }}>
        <svg viewBox="0 0 700 740" width={700} height={740}>
          <g transform="translate(350 1130) scale(1.9)">
            <Char who="MO" pose={f > st + 60 ? "neutral" : "think"} frame={f} x={0} y={0} />
            <g opacity={on}>
              {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y + 24 + Math.sin(f / 14 + 11) * 3} r={4.5} fill={C.good} stroke={K} strokeWidth={1.5} opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} />)}
              <path d={pts.slice(9, 13).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y + 24}`).join(" ")} stroke={C.good} strokeWidth={1.5} fill="none" />
              <path d={pts.slice(0, 4).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y + 24}`).join(" ")} stroke={C.good} strokeWidth={1.5} fill="none" />
            </g>
          </g>
          {f >= st ? <rect x={0} y={sweep * 740} width={700} height={6} fill={C.good} opacity={0.7} /> : null}
        </svg>
        <div style={{ position: "absolute", left: 20, top: 16, fontFamily: HEAD, fontWeight: 800, fontSize: 26, color: C.good, letterSpacing: 3 }}>● REC · FACIAL CODING</div>
      </div>
      {[["😊 smile · 0.3 s", 240, 1340, 40], ["🤨 brow furrow", 420, 1340, 80], ["engaged or bored?", 300, 80, 110], ["understanding or overloaded?", 520, 80, 140]].map(([t, y, x, dl], i) => (
        <div key={i} style={{ position: "absolute", left: x as number, top: y as number, maxWidth: 500, fontFamily: HEAD, fontWeight: 900, fontSize: i < 2 ? 42 : 40, lineHeight: 1.1, color: i < 2 ? C.good : C.gold, background: C.bg2, border: `6px solid ${K}`, borderRadius: 20, padding: "10px 24px", scale: String(pop(f, st + (dl as number), 10)) }}>{t}</div>
      ))}
    </>
  );
};

const STEPS = [["📺", "Sees ad", 0.62], ["⭐", "Reads reviews", 0.72], ["🏬", "Visits store", 0.8], ["🧾", "Checkout queue", 0.12], ["📦", "Unboxing", 0.95]] as const;
/** Customer journey map: steps over time with a mood line. Steps appear from line data.n0, staggered. */
export const Journey: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number; gap?: number }; const st = at(b, d.n0 ?? 0); const gap = d.gap ?? 34;
  const X = (i: number) => 240 + i * 360; const MY = (v: number) => 820 - v * 300;
  const prog = lin(f, st, st + gap * 5, 0, 4);
  const pathD = STEPS.map((s, i) => `${i ? "L" : "M"} ${X(i)} ${MY(s[2])}`).join(" ");
  return (
    <>
      <Bg kind="plain" frame={0} accent="#B26CFF" />
      {title("CUSTOMER JOURNEY MAP · Mo buys a phone", f)}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${X(0)} 300 H ${X(4)}`} stroke="#3A3560" strokeWidth={16} strokeLinecap="round" strokeDasharray="4 34" />
        <rect x={110} y={500} width={1700} height={350} rx={26} fill="#161230" stroke={K} strokeWidth={6} />
        <text x={140} y={545} fontFamily={HEAD} fontWeight={900} fontSize={30} fill={C.dim}>HOW MO FEELS</text>
        <clipPath id="jr"><rect x={0} y={0} width={X(0) + prog * 360 + 8} height={1080} /></clipPath>
        <path d={pathD} stroke={C.gold} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" clipPath="url(#jr)" />
      </svg>
      {STEPS.map(([e, name, v], i) => { const s0 = st + i * gap; const bad = v < 0.3;
        return (<React.Fragment key={i}>
          <div style={{ position: "absolute", left: X(i) - 150, top: 150, width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, scale: String(pop(f, s0, 10)) }}>
            <div style={{ width: 150, height: 150, borderRadius: 75, background: bad ? "#4A1F2A" : C.bg2, border: `7px solid ${bad ? C.rush : C.agency}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84 }}>{e}</div>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 36, color: bad ? C.rush : C.ink, textShadow: `3px 3px 0 ${K}`, whiteSpace: "nowrap" }}>{i + 1}. {name}</div>
          </div>
          <div style={{ position: "absolute", left: X(i) - 45, top: MY(v) - 45, fontSize: 90, lineHeight: 1, scale: String(pop(f, s0 + 8, 10)) }}>{bad ? "😡" : v > 0.9 ? "🤩" : "🙂"}</div>
        </React.Fragment>); })}
      <div style={{ position: "absolute", left: X(3) - 250, top: 420, width: 500, textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 36, color: K, background: C.rush, border: `6px solid ${K}`, borderRadius: 18, padding: "6px 0", scale: String(pop(f, st + gap * 5 + 10, 10)) }}>FRUSTRATION = OPPORTUNITY</div>
    </>
  );
};

/** Value proposition canvas. data.cust / data.comp = lines where each side fills in. */
export const VPCanvas: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { cust?: number; comp?: number }; const sc = at(b, d.cust ?? 0), sp = at(b, d.comp ?? 1);
  const item = (t: string, e: string, col: string, s0: number, i: number) => <div key={t} style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: HEAD, fontWeight: 900, fontSize: 46, color: col, background: "#12101F", border: `6px solid ${K}`, borderRadius: 20, padding: "10px 24px", scale: String(pop(f, s0 + i * 22, 10)), whiteSpace: "nowrap" }}><span style={{ fontSize: 54 }}>{e}</span>{t}</div>;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#B26CFF" />
      {title("VALUE PROPOSITION CANVAS · 6 elements", f)}
      <div style={{ position: "absolute", left: 110, top: 150, width: 760, height: 720, background: C.bg2, border: `8px solid ${C.agency}`, borderRadius: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, opacity: 0.35 + 0.65 * ease(f, sp, 10) }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: C.agency }}>◼ COMPANY SIDE</div>
        {item("Products & services", "📦", C.ink, sp, 0)}{item("Gain creators", "🚀", C.good, sp, 1)}{item("Pain relievers", "💊", C.sage, sp, 2)}
      </div>
      <div style={{ position: "absolute", left: 1050, top: 130, width: 760, height: 760, background: C.bg2, border: `8px solid ${C.mo}`, borderRadius: 380, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, opacity: 0.35 + 0.65 * ease(f, sc, 10) }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: C.mo }}>● CUSTOMER SIDE</div>
        {item("Customer jobs", "🧰", C.ink, sc, 0)}{item("Gains", "😀", C.good, sc, 1)}{item("Pains", "😖", C.rush, sc, 2)}
      </div>
      <div style={{ position: "absolute", left: 880, top: 440, width: 160, textAlign: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 110, color: C.gold, textShadow: `6px 6px 0 ${K}`, opacity: ease(f, Math.max(sc, sp) + 60, 10) }}>⇄</div>
    </>
  );
};

const QUAD = [["SAYS", "“I don't care about brands.”", "💬", "#4DD9FF"], ["THINKS", "“I need those sneakers.”", "💭", "#B26CFF"], ["DOES", "Checks the price three times.", "👆", "#3DF5A0"], ["FEELS", "Excited… and a bit guilty.", "💓", "#FF6CCB"]] as const;
/** Empathy map: four quadrants around Mo's head, one per line from data.n0. */
export const Empathy: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { n0?: number }; const n0 = d.n0 ?? 0;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#B26CFF" />
      {title("EMPATHY MAP", f)}
      {QUAD.map(([name, ex, e, col], i) => { const s0 = at(b, n0 + i); const seen = f >= s0; const cx = i % 2, cy = Math.floor(i / 2);
        return (<div key={name} style={{ position: "absolute", left: 110 + cx * 860, top: 130 + cy * 376, width: 840, height: 360, boxSizing: "border-box", background: seen ? `${col}22` : "#1A1730", border: `8px solid ${seen ? col : K}`, borderRadius: 30, padding: cx ? "26px 30px 26px 190px" : "26px 190px 26px 30px", display: "flex", flexDirection: "column", gap: 10, justifyContent: "center", alignItems: cx ? "flex-end" : "flex-start", textAlign: cx ? "right" : "left" }}>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 84, lineHeight: 1, color: seen ? col : "#4A4470", textShadow: `5px 5px 0 ${K}`, scale: seen ? String(pop(f, s0, 10)) : "1" }}>{e} {name}</div>
          <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 44, lineHeight: 1.12, color: C.ink, opacity: ease(f, s0 + 10, 10) }}>{ex}</div>
        </div>); })}
      <div style={{ position: "absolute", left: 960 - 170, top: 505 - 170, width: 340, height: 340, borderRadius: 170, background: C.bg, border: `8px solid ${K}`, overflow: "hidden" }}>
        <svg viewBox="0 0 340 340" width={340} height={340}><Char who="MO" pose="think" frame={f} x={170} y={640} scale={1.15} /></svg>
      </div>
    </>
  );
};
