import React from "react";
import { C } from "../theme";
import { HEAD, BODY } from "../fonts";
import { Bg } from "../bg";
import { at, ease, lin, pop } from "../anim";
import type { DP } from "./index";

const K = C.line;
const X0 = 250, X1 = 1700, Y0 = 150, Y1 = 640;
const Frame: React.FC<{ children: React.ReactNode; title: string; ylab: string; ticks: number[]; px: (p: number) => number }> = ({ children, title, ylab, ticks, px }) => (
  <>
    <rect x={X0 - 130} y={Y0 - 110} width={X1 - X0 + 230} height={Y1 - Y0 + 220} rx={36} fill={C.bg2} stroke={K} strokeWidth={8} />
    <text x={X0 - 90} y={Y0 - 50} fontFamily={HEAD} fontWeight={900} fontSize={44} fill={C.ink}>{title}</text>
    {[0, 0.5, 1].map((g) => <path key={g} d={`M ${X0} ${Y1 - g * (Y1 - Y0)} H ${X1}`} stroke="#3F3766" strokeWidth={3} />)}
    <text x={X0 - 24} y={Y0 + 12} textAnchor="end" fontFamily={BODY} fontWeight={700} fontSize={26} fill={C.dim}>{ylab}</text>
    {ticks.map((p) => <text key={p} x={px(p)} y={Y1 + 50} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={36} fill={C.ink}>€{p}</text>)}
    {children}
  </>
);

/** Van Westendorp: four curves drawn as Mo answers, then the acceptable range shades in. */
export const VanW: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { show: number[]; range: number };
  const px = (p: number) => X0 + (p - 20) / 160 * (X1 - X0); const py = (v: number) => Y1 - v * (Y1 - Y0);
  const sig = (p: number, c: number, dir: number) => 1 / (1 + Math.exp(-dir * (p - c) / 14));
  const curves = [
    { name: "TOO CHEAP", c: 40, dir: -1, col: "#FF8A5C", lx: 21, ly: 0.2, ans: 40 }, { name: "CHEAP", c: 70, dir: -1, col: C.gold, lx: 46, ly: 0.98, ans: 70 },
    { name: "EXPENSIVE", c: 110, dir: 1, col: C.sage, lx: 128, ly: 0.55, ans: 110 }, { name: "TOO EXPENSIVE", c: 150, dir: 1, col: C.agency, lx: 159, ly: 0.40, ans: 150 },
  ];
  const ra = at(b, d.range); const re = ease(f, ra, 18);
  return (
    <>
      <Bg kind="plain" frame={0} accent={C.good} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <Frame title="VAN WESTENDORP · share of people who say…" ylab="" ticks={[40, 70, 110, 150]} px={px}>
          {f >= ra ? <g opacity={re}><rect x={px(75)} y={Y0} width={px(110) - px(75)} height={Y1 - Y0} fill={C.good} opacity={0.28} /><path d={`M ${px(75)} ${Y0} V ${Y1} M ${px(110)} ${Y0} V ${Y1}`} stroke={C.good} strokeWidth={6} strokeDasharray="14 10" />
            <g transform={`translate(${(px(75) + px(110)) / 2} ${Y0 + 84}) scale(${pop(f, ra + 6, 12)})`}><rect x={-200} y={-66} width={400} height={132} rx={22} fill={C.good} stroke={K} strokeWidth={7} /><text y={-10} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={42} fill={K}>ACCEPTABLE</text><text y={38} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={42} fill={K}>PRICE RANGE</text></g></g> : null}
          {curves.map((cv, i) => {
            const a = at(b, d.show[i]); if (f < a) return null; const g = lin(f, a, a + 24, 0, 1);
            const pts: string[] = []; for (let p = 20; p <= 20 + 160 * g; p += 2) pts.push(`${px(p)},${py(sig(p, cv.c, cv.dir))}`);
            return (<g key={i}>
              <polyline points={pts.join(" ")} fill="none" stroke={K} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /><polyline points={pts.join(" ")} fill="none" stroke={cv.col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <g opacity={ease(f, a + 16, 8)}><rect x={px(cv.lx) - 14} y={py(cv.ly) - 40} width={cv.name.length * 23 + 28} height={52} rx={12} fill={K} /><text x={px(cv.lx)} y={py(cv.ly)} fontFamily={HEAD} fontWeight={900} fontSize={36} fill={cv.col}>{cv.name}</text></g>
              <circle cx={px(cv.ans)} cy={Y1} r={14 * pop(f, a, 10)} fill={cv.col} stroke={K} strokeWidth={5} />
            </g>);
          })}
        </Frame>
      </svg>
    </>
  );
};

/** Gabor-Granger: would-you-buy bars per price, then revenue per price with a star on the peak. Two panels, one shared price axis. */
export const Gabor: React.FC<DP> = ({ b, f }) => {
  const d = (b.data ?? {}) as { show: number[]; rev: number };
  const P = [80, 100, 120, 140], BUY = [90, 75, 55, 25]; const REV = P.map((p, i) => p * BUY[i]); const mx = Math.max(...REV);
  const px = (p: number) => X0 + 200 + (p - 80) / 60 * (X1 - X0 - 400); const ra = at(b, d.rev);
  const mid = 400; const H1 = mid - Y0 - 40, H2 = Y1 - mid - 50;
  return (
    <>
      <Bg kind="plain" frame={0} accent={C.good} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <rect x={X0 - 130} y={Y0 - 110} width={X1 - X0 + 230} height={Y1 - Y0 + 262} rx={36} fill={C.bg2} stroke={K} strokeWidth={8} />
        <text x={X0 - 90} y={Y0 - 50} fontFamily={HEAD} fontWeight={900} fontSize={44} fill={C.ink}>GABOR-GRANGER · “Would you buy at this price?”</text>
        <text x={X0 - 90} y={Y0 + 60} fontFamily={HEAD} fontWeight={800} fontSize={30} fill={C.sage}>SAY YES</text>
        <text x={X0 - 90} y={Y0 + 96} fontFamily={BODY} fontWeight={700} fontSize={24} fill={C.dim}>(demand)</text>
        <path d={`M ${X0 - 90} ${mid} H ${X1 + 60}`} stroke="#3F3766" strokeWidth={4} /><path d={`M ${X0 + 60} ${Y1} H ${X1 - 60}`} stroke="#3F3766" strokeWidth={4} />
        <g opacity={ease(f, ra, 8)}><text x={X0 - 90} y={mid + 70} fontFamily={HEAD} fontWeight={800} fontSize={30} fill={C.gold}>REVENUE</text><text x={X0 - 90} y={mid + 106} fontFamily={BODY} fontWeight={700} fontSize={24} fill={C.dim}>(price × buyers)</text></g>
        {P.map((p, i) => {
          const a = at(b, d.show[i]); const g = ease(f, a, 16); const h = H1 * BUY[i] / 100 * g; const x = px(p);
          const rg = ease(f, ra + i * 8, 16); const rh = H2 * REV[i] / mx * rg; const peak = REV[i] === mx;
          return (<g key={p}>
            <text x={x} y={Y1 + 52} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={40} fill={f >= a ? C.ink : C.dim}>€{p}</text>
            {f >= a ? <><path d={`M ${x - 70} ${mid} V ${mid - h + 8} q 0 -8 8 -8 h 124 q 8 0 8 8 V ${mid} Z`} fill={C.sage} stroke={K} strokeWidth={6} /><text x={x} y={mid - h - 16} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={38} fill={C.ink} opacity={ease(f, a + 10, 6)}>{BUY[i]}% 🙋</text></> : null}
            {f >= ra + i * 8 ? <><path d={`M ${x - 70} ${Y1} V ${Y1 - rh + 8} q 0 -8 8 -8 h 124 q 8 0 8 8 V ${Y1} Z`} fill={peak ? C.gold : "#8C7A3A"} stroke={K} strokeWidth={6} />
              {peak ? <g transform={`translate(${x + 120} ${Y1 - rh + 10}) scale(${pop(f, ra + 44, 12)}) rotate(${Math.sin(f / 8) * 8})`}><text textAnchor="middle" fontSize={90} y={30}>⭐</text></g> : null}
              {peak ? <g opacity={ease(f, ra + 50, 8)}><rect x={x - 290} y={Y1 + 72} width={580} height={62} rx={14} fill={C.gold} stroke={K} strokeWidth={6} /><text x={x} y={Y1 + 116} textAnchor="middle" fontFamily={HEAD} fontWeight={900} fontSize={34} fill={K}>REVENUE-MAXIMIZING PRICE</text></g> : null}</> : null}
          </g>);
        })}
      </svg>
    </>
  );
};
