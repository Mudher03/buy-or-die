import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Char, POSES } from "./chars";
import { C } from "./theme";
import { HEAD } from "./fonts";
export const CastSheet: React.FC<{ page: number }> = ({ page }) => {
  const frame = useCurrentFrame();
  const poses = Object.keys(POSES);
  const whos = ["MO", "VERA", "PIX", "GRANDPA", "MOM", "COUSIN", "STUDENT", "ROBOMO"];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg viewBox="0 0 1920 1080">
        {page === 0 ? whos.map((w, i) => <Char key={w} who={w} frame={frame} x={150 + i * 232} y={520} scale={0.9} pose={i % 2 ? "talk" : "neutral"} talk={i % 2} />) : null}
        {page === 0 ? <><Char who="RUSH" frame={frame} x={250} y={1020} /><Char who="RUSH" pose="flare" frame={frame} x={560} y={1020} talk={1} /><Char who="SAGE" frame={frame} x={900} y={1020} /><Char who="SAGE" pose="cry" frame={frame} x={1160} y={1020} talk={1} /><Char who="BOSS" frame={frame} x={1600} y={1040} scale={0.55} /></> : null}
        {page === 1 ? poses.map((p, i) => <g key={p}><Char who="MO" pose={p} frame={frame + 3} x={130 + (i % 9) * 208} y={500 + Math.floor(i / 9) * 520} scale={0.82} /><text x={130 + (i % 9) * 208} y={540 + Math.floor(i / 9) * 520} fill="#fff" fontSize={30} textAnchor="middle" fontFamily={HEAD}>{p}</text></g>) : null}
      </svg>
    </AbsoluteFill>
  );
};
