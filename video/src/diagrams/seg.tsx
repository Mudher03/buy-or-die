import React from "react";
import { C } from "../theme";
import { HEAD } from "../fonts";
import { Bg } from "../bg";
import { ease, pop } from "../anim";
import type { DP } from "./index";

const NAMES = ["GEOGRAPHIC", "DEMOGRAPHIC", "PSYCHOGRAPHIC", "BEHAVIORAL", "TECHNOGRAPHIC"];
const COLS = [C.sage, C.mo, C.pink, C.good, C.agency];
const ICON = ["📍", "🪪", "🧠", "💳", "📱"];
/** Segmentation tree: yellow root box, five branches. data.active = lens being introduced (0-4), data.grow = also animate that branch growing. */
export const SegTree: React.FC<DP> = ({ b, f }) => {
  const active: number = b.data?.active ?? -1; const all = b.data?.all;
  return (
    <>
      <Bg kind="hq" frame={f} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {NAMES.map((_, i) => {
          const on = all || i <= active; if (!on) return null;
          const g = i === active && !all ? ease(f, 6, 16) : 1; const x = 230 + i * 365;
          return <path key={i} d={`M 960 170 C 960 ${170 + 60 * g} ${960 + (x - 960) * g} ${200} ${960 + (x - 960) * g} ${170 + 100 * g}`} stroke={COLS[i]} strokeWidth={10} fill="none" strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 84, display: "flex", justifyContent: "center" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: C.line, background: C.gold, border: `6px solid ${C.line}`, borderRadius: 18, padding: "8px 36px", boxShadow: "0 10px 0 rgba(0,0,0,.45)", scale: String(active <= 0 && !all ? pop(f, 0, 12) : 1) }}>MARKET SEGMENTATION</div>
      </div>
      {NAMES.map((n, i) => {
        const on = all || i <= active; if (!on) return null;
        const cur = i === active && !all;
        return (
          <div key={i} style={{ position: "absolute", left: 230 + i * 365, top: 262, translate: "-50% 0", scale: String((cur ? pop(f, 16, 12) : 1) * (cur ? 1.1 : all ? 1 : 0.9)), opacity: cur || all ? 1 : 0.55, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 30, color: C.line, background: COLS[i], border: `6px solid ${C.line}`, borderRadius: 16, padding: "6px 18px", boxShadow: cur ? `0 0 50px ${COLS[i]}` : "0 8px 0 rgba(0,0,0,.45)", whiteSpace: "nowrap" }}>{ICON[i]} {n}</div>
          </div>
        );
      })}
    </>
  );
};
