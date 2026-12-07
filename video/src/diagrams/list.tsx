import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, pop, slam } from "../anim";
import type { DP } from "./index";

const K = C.line;
const PAL = ["#FFD84D", "#4DD9FF", "#3DF5A0", "#FF9EC4", "#FF7A3D", "#B26CFF", "#9BE564", "#FF4D4D"];
export type ListItem = { name: string; e: string; gag?: string; note?: string; sub?: string };
/** Generic "list on the left, spotlight on the right" diagram. One line per item starting at line n0. */
export const ListPanel: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { title: string; kicker?: string; items: ListItem[]; n0?: number; cols?: number; all?: boolean; accent?: string; stone?: boolean };
  const n0 = d.n0 ?? 0; const n = d.items.length; const cols = d.cols ?? 1;
  let cur = -1; for (let i = 0; i < n; i++) if (f >= at(b, n0 + i)) cur = i;
  const st = cur >= 0 ? at(b, n0 + cur) : 0; const x = cur >= 0 ? d.items[cur] : null;
  const rows = Math.ceil(n / cols);
  return (
    <>
      <Bg kind="plain" frame={0} accent={d.accent ?? "#FFD84D"} />
      <div style={{ position: "absolute", left: 60, top: 36, fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: C.ink, textShadow: `4px 4px 0 ${K}`, scale: String(pop(f, 0, 12)), transformOrigin: "left center" }}>{d.title}</div>
      <div style={{ position: "absolute", left: 60, top: 124, width: 800, height: 740, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, gap: 12, background: d.stone ? "#2A2640" : undefined, border: d.stone ? `8px solid ${K}` : undefined, borderRadius: d.stone ? 40 : 0, padding: d.stone ? 18 : 0, boxSizing: "border-box" }}>
        {d.items.map((m, i) => { const seen = d.all || i <= cur; const on = i === cur; const col = PAL[i % PAL.length]; const [sx, sy] = on ? slam(f, st) : [1, 1];
          return (<div key={i} style={{ background: seen ? `${col}2E` : "#1A1730", border: `6px solid ${on ? col : K}`, borderRadius: 22, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", scale: `${Math.min(sx, 1.12)} ${Math.min(sy, 1.12)}`, boxShadow: on ? `0 0 40px ${col}77` : undefined, minHeight: 0 }}>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 40, color: K, background: seen ? col : "#3A3560", width: 60, height: 60, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", border: `5px solid ${K}`, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: cols > 1 ? (m.name.length > 12 ? 30 : 36) : (m.name.length > 24 ? 34 : 42), lineHeight: 1.02, color: seen ? col : "#4A4470" }}>{seen ? m.name : "? ? ?"}</div>
              {m.sub && seen ? <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 26, color: C.ink, opacity: 0.85 }}>{m.sub}</div> : null}
            </div>
          </div>); })}
      </div>
      {x ? (
        <div style={{ position: "absolute", left: 920, top: 124, width: 940, height: 740, background: C.bg2, border: `8px solid ${K}`, borderTop: `22px solid ${PAL[cur % PAL.length]}`, borderRadius: 36, boxShadow: "0 14px 0 rgba(0,0,0,.5)", padding: "26px 40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14, opacity: ease(f, st, 8) }}>
          {d.kicker ? <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: C.dim }}>{d.kicker} {cur + 1} / {n}</div> : null}
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: x.name.length > 22 ? 62 : x.name.length > 13 ? 78 : 100, lineHeight: 1, color: PAL[cur % PAL.length], textShadow: `5px 5px 0 ${K}` }}>{x.name}</div>
          <div style={{ flex: 1, minHeight: 0, background: "#12101F", border: `6px solid ${K}`, borderRadius: 26, display: "flex", alignItems: "center", gap: 30, padding: "0 34px", rotate: "-1.2deg", scale: String(pop(f, st + 8, 12)) }}>
            <div style={{ fontSize: 190, lineHeight: 1, flexShrink: 0, rotate: `${Math.sin(f / 6) * 6}deg` }}>{x.e}</div>
            {x.gag ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: x.gag.length > 60 ? 42 : 50, lineHeight: 1.1, color: C.ink }}>{x.gag}</div> : null}
          </div>
          {x.note ? <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: x.note.length > 70 ? 36 : 42, lineHeight: 1.15, color: PAL[cur % PAL.length], opacity: ease(f, st + 20, 8), minHeight: 96 }}>{x.note}</div> : <div style={{ minHeight: 20 }} />}
        </div>
      ) : null}
    </>
  );
};
