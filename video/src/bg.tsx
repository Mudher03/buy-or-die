import React from "react";
import { C } from "./theme";

const rnd = (i: number) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
const K = C.line;

const Skyline: React.FC<{ y: number; frame: number; op?: number }> = ({ y, frame, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: 16 }).map((_, i) => {
      const w = 90 + rnd(i) * 90, h = 160 + rnd(i + 40) * 380, x = i * 124 - 20;
      return (
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} fill={i % 2 ? "#241F40" : "#1B1733"} stroke={K} strokeWidth={5} />
          {Array.from({ length: Math.floor(h / 60) }).map((_, r) =>
            [0, 1, 2].map((c) => rnd(i * 31 + r * 7 + c) > 0.45 ? (
              <rect key={r + "-" + c} x={x + 14 + c * (w - 28) / 3} y={y - h + 20 + r * 56} width={(w - 50) / 3} height={26} rx={3}
                fill={rnd(i + r + c + Math.floor(frame / 50)) > 0.8 ? C.gold : ["#B26CFF", "#4DD9FF", "#FFB547"][(i + r + c) % 3]} opacity={0.5 + rnd(i * r + c) * 0.4} />
            ) : null))}
        </g>
      );
    })}
  </g>
);

/** Night-world backgrounds. All code-drawn. */
export const Bg: React.FC<{ kind: string; frame: number; accent?: string }> = ({ kind, frame, accent = C.agency }) => {
  const floorY = 880;
  const stars = Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 99) * 420} r={1.5 + rnd(i + 5) * 2.5} fill="#fff" opacity={0.25 + 0.5 * Math.abs(Math.sin(frame / 30 + i))} />);
  let body: React.ReactNode;
  switch (kind) {
    case "hq":
      body = (<g>
        <rect width={1920} height={1080} fill="#1A1238" />
        {stars}<Skyline y={760} frame={frame} op={0.45} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 384} y={0} width={384} height={floorY} fill="rgba(178,108,255,.10)" stroke="#6B3FB8" strokeWidth={8} />)}
        <rect x={0} y={0} width={1920} height={70} fill="#2B1D5C" stroke={K} strokeWidth={6} />
        {[130, 1570].map((x, i) => <g key={i}><rect x={x} y={120} width={230} height={140} rx={14} fill="#120C28" stroke={C.agency} strokeWidth={6} /><path d={`M ${x + 20} ${230} l 40 -${40 + 20 * Math.sin(frame / 20 + i)} l 40 20 l 50 -50 l 50 30`} stroke={i ? C.good : C.sage} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
        <rect x={0} y={floorY} width={1920} height={200} fill="#2B1D5C" /><rect x={0} y={floorY} width={1920} height={10} fill="#6B3FB8" />
      </g>);
      break;
    case "brain":
      body = (<g>
        <rect width={1920} height={1080} fill="#3A1D45" />
        <path d="M 0 0 H 1920 V 880 H 0 Z" fill="#4A2456" />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 240 - 60} 0 q 120 ${200 + 30 * Math.sin(frame / 40 + i)} 0 420 q -120 220 0 460`} stroke="#5E2F6B" strokeWidth={40} fill="none" strokeLinecap="round" />)}
        <rect x={120} y={150} width={260} height={200} rx={20} fill="#2A1232" stroke={K} strokeWidth={6} /><circle cx={250} cy={250} r={60} fill={C.gold} opacity={0.5 + 0.2 * Math.sin(frame / 12)} />
        <rect x={1500} y={480} width={300} height={400} rx={20} fill="#6B3A2A" stroke={K} strokeWidth={6} />{[0, 1, 2].map((r) => <g key={r}><rect x={1520} y={510 + r * 120} width={260} height={10} fill={K} />{[0, 1, 2, 3, 4].map((c) => <rect key={c} x={1530 + c * 48} y={540 + r * 120} width={34} height={80} fill={[C.rush, C.sage, C.gold, C.good, C.agency][(c + r) % 5]} stroke={K} strokeWidth={4} />)}</g>)}
        <rect x={0} y={floorY} width={1920} height={200} fill="#2A1232" /><ellipse cx={960} cy={940} rx={700} ry={70} fill="#7A3B6B" stroke={K} strokeWidth={6} />
      </g>);
      break;
    case "room":
      body = (<g>
        <rect width={1920} height={1080} fill="#1B1A38" />
        <rect x={1280} y={120} width={420} height={320} rx={16} fill="#0E0C22" stroke={K} strokeWidth={8} /><circle cx={1600} cy={210} r={44} fill="#F5F1FF" opacity={0.9} />{stars.slice(0, 8).map((s, i) => <g key={i} transform="translate(1290 130) scale(.2 .7)">{s}</g>)}
        <path d="M 1490 120 V 440 M 1280 280 H 1700" stroke={K} strokeWidth={8} />
        <rect x={120} y={560} width={620} height={320} rx={30} fill="#3B4A7A" stroke={K} strokeWidth={6} /><rect x={120} y={640} width={620} height={240} rx={20} fill="#5565A8" stroke={K} strokeWidth={6} /><rect x={150} y={590} width={180} height={90} rx={30} fill="#F5F1FF" stroke={K} strokeWidth={6} />
        <rect x={860} y={180} width={200} height={260} fill="#2B2850" stroke={K} strokeWidth={6} /><path d="M 880 400 l 50 -90 l 40 50 l 30 -40 l 40 80 Z" fill={C.agency} stroke={K} strokeWidth={4} />
        <rect x={0} y={floorY} width={1920} height={200} fill="#2B2445" /><rect x={0} y={floorY} width={1920} height={10} fill="#3F3766" />
      </g>);
      break;
    case "mall": case "shop":
      body = (<g>
        <rect width={1920} height={1080} fill="#1E1A33" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={80 + i * 620} y={170} width={520} height={710} fill={["#2D2752", "#33284A", "#263055"][i]} stroke={K} strokeWidth={6} /><rect x={80 + i * 620} y={170} width={520} height={110} fill={[C.agency, C.mo, C.sage][i]} stroke={K} strokeWidth={6} /><rect x={130 + i * 620} y={340} width={420} height={420} rx={10} fill="rgba(255,255,255,.07)" stroke={K} strokeWidth={6} /></g>)}
        <rect x={0} y={0} width={1920} height={100} fill="#15122A" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={160 + i * 320} cy={100} r={26} fill={C.gold} opacity={0.75} />)}
        <rect x={0} y={floorY} width={1920} height={200} fill="#34305A" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 240} 880 L ${i * 300 - 240} 1080`} stroke="#27234A" strokeWidth={6} />)}
      </g>);
      break;
    case "street":
      body = (<g>
        <rect width={1920} height={1080} fill="#14122B" />{stars}<Skyline y={floorY} frame={frame} op={0.8} />
        {[300, 1100, 1750].map((x, i) => <g key={i}><rect x={x - 6} y={420} width={12} height={460} fill={K} /><circle cx={x} cy={410} r={30} fill={C.gold} opacity={0.9} /><circle cx={x} cy={410} r={80} fill={C.gold} opacity={0.12} /></g>)}
        <rect x={0} y={floorY} width={1920} height={200} fill="#232042" /><path d="M 0 980 H 1920" stroke="#3B3766" strokeWidth={8} strokeDasharray="80 60" />
      </g>);
      break;
    case "class": case "exam":
      body = (<g>
        <rect width={1920} height={1080} fill={kind === "exam" ? "#0F0D1C" : "#1D2540"} />
        <rect x={360} y={120} width={1200} height={420} rx={12} fill={kind === "exam" ? "#14221C" : "#1F3B30"} stroke="#6B4A2A" strokeWidth={16} />
        <circle cx={1730} cy={200} r={70} fill="#F5F1FF" stroke={K} strokeWidth={8} /><path d={`M 1730 200 L ${1730 + 44 * Math.sin(frame / 15)} ${200 - 44 * Math.cos(frame / 15)} M 1730 200 L 1730 160`} stroke={K} strokeWidth={8} strokeLinecap="round" />
        <rect x={0} y={floorY} width={1920} height={200} fill={kind === "exam" ? "#1A1730" : "#2B3558"} />
        {kind === "exam" ? <path d="M 960 0 L 520 880 H 1400 Z" fill="rgba(255,240,200,.07)" /> : null}
      </g>);
      break;
    case "sunset":
      body = (<g><defs><linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A1D6B" /><stop offset=".6" stopColor="#FF6C5C" /><stop offset="1" stopColor="#FFB547" /></linearGradient></defs>
        <rect width={1920} height={1080} fill="url(#ss)" /><circle cx={960} cy={760} r={220} fill="#FFE08A" /><path d="M 0 880 Q 500 700 960 860 T 1920 800 V 1080 H 0 Z" fill="#2B1D4A" stroke={K} strokeWidth={6} /></g>);
      break;
    case "plain":
      body = (<g><rect width={1920} height={1080} fill={C.bg} />{Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i + 3) * 1080} r={120 + rnd(i + 8) * 200} fill={accent} opacity={0.035} />)}</g>);
      break;
    default: // city
      body = (<g>
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C0A18" /><stop offset="1" stopColor="#2A1F55" /></linearGradient></defs>
        <rect width={1920} height={1080} fill="url(#sky)" />{stars}
        <circle cx={1620} cy={170} r={70} fill="#F5F1FF" opacity={0.92} /><circle cx={1596} cy={150} r={60} fill="#17132E" opacity={0.25} />
        <Skyline y={floorY} frame={frame} />
        <rect x={0} y={floorY} width={1920} height={200} fill="#1B1733" /><rect x={0} y={floorY} width={1920} height={10} fill="#3A3266" />
      </g>);
  }
  return <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>{body}</svg>;
};
