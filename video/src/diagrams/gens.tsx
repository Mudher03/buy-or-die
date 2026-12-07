import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, pop } from "../anim";
import { Char } from "../chars";
import type { DP } from "./index";

const K = C.line;
export const GENS = [
  { who: "GRANDPA", name: "BABY BOOMERS", years: "1940–59", col: "#9BE564", rows: ["Postwar; dictatorship & repression (Brazil)", "Idealism; revolutionary; collectivist", "Ideology; vinyl & movies"] },
  { who: "MOM", name: "GEN X", years: "1960–79", col: "#FF6CCB", rows: ["Political transition; capitalism & meritocracy dominate", "Materialistic; competitive; individualistic", "Status; brands & cars; luxury articles"] },
  { who: "COUSIN", name: "GEN Y · millennials", years: "1980–94", col: "#4DD9FF", rows: ["Globalization; economic stability; emergence of the internet", "Globalist; questioning; oriented to self", "Experience; festivals & travel; flagships"] },
  { who: "MO", name: "GEN Z", years: "1995–2010", col: "#FFB547", rows: ["Mobility & multiple realities; social networks; digital natives", "Undefined ID; “communaholic”; “dialoguer”; realistic", "Uniqueness; unlimited; ethical"] },
];
const ROWS = ["CONTEXT", "BEHAVIOR", "CONSUMPTION"];
/** McKinsey generations table. Lines: n0 + 2i = narrator reads column i, n0 + 2i + 1 = family member quip. data.all shows everything; data.hi highlights a row. */
export const GenTable: React.FC<DP> = ({ b, f, s }) => {
  const d = (b.data ?? {}) as { n0?: number; all?: boolean; hi?: number; hiAt?: number }; const n0 = d.n0 ?? 1;
  let cur = -1; for (let i = 0; i < 4; i++) if (f >= at(b, n0 + 2 * i)) cur = i;
  if (d.all) cur = 4;
  const X0 = 250, CW = 408, Y0 = 318, RH = 186;
  const hi = d.hi !== undefined && f >= at(b, d.hiAt ?? 0) ? d.hi : -1;
  return (
    <>
      <Bg kind="plain" frame={0} accent="#3DF5A0" />
      <div style={{ position: "absolute", left: 30, top: 40, width: 210, fontFamily: HEAD, fontWeight: 900, fontSize: 30, lineHeight: 1.05, color: C.ink, textShadow: `3px 3px 0 ${K}` }}>4 GENS, 3 ROWS<div style={{ fontFamily: BODY, fontSize: 22, fontWeight: 700, color: C.dim, textShadow: "none", marginTop: 8 }}>McKinsey</div></div>
      {ROWS.map((r, i) => (
        <div key={r} style={{ position: "absolute", left: 30, top: Y0 + i * RH, width: 206, height: RH - 12, background: hi === i ? C.gold : C.bg3, border: `6px solid ${K}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: 23, color: hi === i ? K : C.ink, letterSpacing: 0, boxSizing: "border-box" }}>{r}</div>
      ))}
      {GENS.map((g, i) => { const seen = i <= cur; const on = i === cur && !d.all; const st = d.all ? 0 : at(b, n0 + 2 * i); const x = X0 + i * CW;
        return (
          <React.Fragment key={g.who}>
            <div style={{ position: "absolute", left: x, top: 20, width: CW - 14, height: 190, overflow: "hidden", borderRadius: 24, background: seen ? `${g.col}33` : "#1A1730", border: `6px solid ${on ? g.col : K}`, boxSizing: "border-box", boxShadow: on ? `0 0 40px ${g.col}88` : undefined }}>
              <svg viewBox={`0 0 ${CW - 26} 178`} width={CW - 26} height={178} style={{ opacity: seen ? 1 : 0.25, filter: seen ? undefined : "grayscale(1)" }}>
                <Char who={g.who} pose={s.who === g.who ? "talk" : "neutral"} talk={s.who === g.who ? s.talk : 0} frame={f} x={(CW - 26) / 2} y={366} scale={0.8} />
              </svg>
                        </div>
            <div style={{ position: "absolute", left: x, top: 218, width: CW - 14, height: 88, background: seen ? g.col : "#2A2647", border: `6px solid ${K}`, borderRadius: 20, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: seen ? String(d.all ? 1 : pop(f, st, 10)) : "1" }}>
              <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: g.name.length > 12 ? 30 : 38, lineHeight: 1, color: K }}>{seen ? g.name : "? ? ?"}</div>
              {seen ? <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 24, color: K }}>{g.years}</div> : null}
            </div>
            {g.rows.map((r, j) => (
              <div key={j} style={{ position: "absolute", left: x, top: Y0 + j * RH, width: CW - 14, height: RH - 12, background: hi === j ? `${g.col}44` : C.bg2, border: `6px solid ${hi === j ? g.col : K}`, borderRadius: 20, boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", fontFamily: BODY, fontWeight: 700, fontSize: 32, lineHeight: 1.12, color: C.ink }}>
                <span style={{ opacity: seen ? (d.all ? 1 : ease(f, st + 10 + j * 45, 10)) : 0 }}>{r}</span>
              </div>
            ))}
          </React.Fragment>
        ); })}
    </>
  );
};
