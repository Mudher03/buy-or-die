import React from "react";
import { C, STROKE } from "./theme";

// All characters are original, code-drawn SVG. Origin of each character = feet center. ~430 units tall for humans.
const K = C.line;
const O = { stroke: K, strokeWidth: STROKE, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const rad = (d: number) => (d * Math.PI) / 180;
const blinkOf = (frame: number, seed: number) => { const p = (frame + seed * 37) % (96 + seed * 7); return p < 4 ? 0.12 : 1; };

type Expr = { brow?: number; browY?: number; eye?: number; mouth?: "smile" | "o" | "frown" | "flat" | "grin" | "smirk" | "wobble"; closed?: boolean; tears?: boolean; sweat?: boolean; look?: number };
type PoseDef = { la: [number, number]; ra: [number, number]; e: Expr; jump?: number; tilt?: number; wave?: "r" | "both" | "shake" };
export const POSES: Record<string, PoseDef> = {
  neutral: { la: [12, 6], ra: [12, 6], e: { mouth: "smile" } },
  talk: { la: [12, 6], ra: [30, 120], e: { mouth: "smile" } },
  shocked: { la: [115, 150], ra: [115, 150], e: { eye: 1.35, mouth: "o", browY: -14 }, jump: 10 },
  smug: { la: [55, -30], ra: [55, -30], e: { brow: -12, mouth: "smirk", eye: 0.8 }, tilt: 4 },
  panic: { la: [150, 170], ra: [150, 170], e: { eye: 1.3, mouth: "wobble", browY: -10, sweat: true }, wave: "shake" },
  think: { la: [30, -20], ra: [50, 215], e: { brow: 8, mouth: "flat", look: 6 }, tilt: -3 },
  celebrate: { la: [160, 175], ra: [160, 175], e: { mouth: "grin", browY: -6 }, jump: 26, wave: "both" },
  cry: { la: [20, 20], ra: [20, 20], e: { mouth: "frown", brow: 18, tears: true } },
  whisper: { la: [12, 6], ra: [70, 220], e: { mouth: "o", eye: 0.9, look: -8 }, tilt: -8 },
  point: { la: [12, 6], ra: [95, 95], e: { mouth: "grin" } },
  pointUp: { la: [12, 6], ra: [150, 162], e: { mouth: "grin", browY: -6 } },
  facepalm: { la: [12, 6], ra: [110, 250], e: { closed: true, mouth: "flat", brow: 10 }, tilt: 6 },
  sleep: { la: [8, 8], ra: [8, 8], e: { closed: true, mouth: "o" }, tilt: 10 },
  wave: { la: [12, 6], ra: [135, 170], e: { mouth: "grin" }, wave: "r" },
  hold: { la: [25, 105], ra: [12, 6], e: { mouth: "smile" } },
  sad: { la: [6, 6], ra: [6, 6], e: { mouth: "frown", brow: 16 }, tilt: 3 },
  angry: { la: [55, -30], ra: [55, -30], e: { mouth: "frown", brow: -18 } },
  groan: { la: [120, 240], ra: [120, 240], e: { closed: true, mouth: "wobble", brow: 14 } },
};

const Face: React.FC<{ e: Expr; talk: number; frame: number; seed: number; dx?: number; eyeR?: number; glasses?: boolean; goggles?: boolean; y?: number }> = ({ e, talk, frame, seed, dx = 34, eyeR = 19, glasses, goggles, y = 0 }) => {
  const b = e.closed ? 0.1 : blinkOf(frame, seed);
  const er = eyeR * (e.eye ?? 1);
  const look = e.look ?? 0;
  const brow = e.brow ?? 0; const by = -er - 16 + (e.browY ?? 0);
  const m = e.mouth ?? "smile";
  const open = Math.max(0, talk);
  const wob = m === "wobble" ? Math.sin(frame * 0.9) * 4 : 0;
  return (
    <g transform={`translate(0 ${y})`}>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * dx} 0)`}>
          {goggles ? <circle r={er + 13} fill="#3A2F5E" {...O} /> : null}
          <ellipse rx={er} ry={er * b} fill="#fff" {...O} strokeWidth={goggles ? 4 : 5} />
          {b > 0.5 ? <circle cx={look + s * 1.5} cy={2} r={er * 0.5} fill={K} /> : null}
          {b > 0.5 ? <circle cx={look + s * 1.5 + 4} cy={-3} r={er * 0.16} fill="#fff" /> : null}
          {glasses ? <circle r={er + 9} fill="rgba(255,255,255,.12)" stroke={K} strokeWidth={5} /> : null}
          {!goggles ? <path d={`M ${-er} ${by + s * brow * 0.5} L ${er} ${by - s * brow * 0.5}`} stroke={K} strokeWidth={8} strokeLinecap="round" /> : null}
          {e.tears ? <path d={`M ${s * 4} ${er} q ${s * 10} ${40 + ((frame * 3) % 30)} 0 ${70 + ((frame * 3) % 30)}`} stroke={C.sage} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
        </g>
      ))}
      {glasses || goggles ? <path d={`M ${-dx + er + 9} 0 L ${dx - er - 9} 0`} stroke={goggles ? "#3A2F5E" : K} strokeWidth={goggles ? 14 : 5} /> : null}
      {e.sweat ? <path d={`M ${dx + 44} ${-30 + ((frame * 2) % 24)} q 9 14 0 20 q -9 -6 0 -20`} fill={C.sage} stroke={K} strokeWidth={3} /> : null}
      <g transform={`translate(0 ${er + 26})`}>
        {open > 0.08 || m === "o" || m === "wobble" ? (
          <ellipse cx={wob} rx={m === "o" ? 13 : 17} ry={Math.max(m === "o" || m === "wobble" ? 11 : 0, 5 + open * 15)} fill="#5A1F2E" {...O} strokeWidth={5} />
        ) : m === "frown" ? (
          <path d="M -18 8 Q 0 -8 18 8" fill="none" {...O} strokeWidth={6} />
        ) : m === "flat" ? (
          <path d="M -14 2 L 14 2" fill="none" {...O} strokeWidth={6} />
        ) : m === "smirk" ? (
          <path d="M -14 2 Q 6 10 20 -6" fill="none" {...O} strokeWidth={6} />
        ) : m === "grin" ? (
          <path d="M -22 -4 Q 0 26 22 -4 Z" fill="#fff" {...O} strokeWidth={5} />
        ) : (
          <path d="M -17 -2 Q 0 14 17 -2" fill="none" {...O} strokeWidth={6} />
        )}
      </g>
    </g>
  );
};

type Look = {
  skin: string; hair: string; hairStyle: "messy" | "bob" | "tuft" | "bald" | "bun" | "cap" | "pony"; top: string; top2?: string; topStyle: "hoodie" | "blazer" | "tee" | "cardigan";
  legs: string; shoes: string; glasses?: boolean; goggles?: boolean; mustache?: boolean; lace?: boolean; seed: number; item?: "phone" | "clipboard" | "scanner" | "none";
};
export const LOOKS: Record<string, Look> = {
  MO: { skin: "#D9A070", hair: "#2B2140", hairStyle: "messy", top: C.mo, top2: "#E0942A", topStyle: "hoodie", legs: "#3B4A7A", shoes: "#F5F1FF", lace: true, seed: 1, item: "phone" },
  VERA: { skin: "#F0C6A0", hair: "#3A1F5C", hairStyle: "bob", top: C.agency, top2: "#F5F1FF", topStyle: "blazer", legs: "#2B2140", shoes: "#FF6CCB", seed: 2, item: "clipboard" },
  PIX: { skin: "#C98F62", hair: "#3DF5A0", hairStyle: "tuft", top: "#5B4FA8", top2: C.good, topStyle: "tee", legs: "#2B2140", shoes: C.good, goggles: true, seed: 3, item: "scanner" },
  GRANDPA: { skin: "#D9A070", hair: "#DDD8EE", hairStyle: "bald", top: "#7A8F5A", top2: "#5F7245", topStyle: "cardigan", legs: "#5A4A3A", shoes: "#3A2F2A", glasses: true, mustache: true, seed: 4 },
  MOM: { skin: "#D9A070", hair: "#2B2140", hairStyle: "bun", top: "#FF6CCB", top2: "#F5F1FF", topStyle: "blazer", legs: "#3B2F5A", shoes: "#F5F1FF", seed: 5 },
  COUSIN: { skin: "#D9A070", hair: "#2B2140", hairStyle: "cap", top: "#3DCFA5", top2: "#F5F1FF", topStyle: "tee", legs: "#C9B48A", shoes: "#FF4D4D", seed: 6 },
  STUDENT: { skin: "#F0C6A0", hair: "#B5542B", hairStyle: "pony", top: "#5E8BFF", top2: "#F5F1FF", topStyle: "tee", legs: "#2B2140", shoes: "#F5F1FF", seed: 7 },
  ROBOMO: { skin: "#9FB4C9", hair: "#5A6B80", hairStyle: "messy", top: "#3B4A63", top2: "#F5F1FF", topStyle: "blazer", legs: "#2B3445", shoes: "#111", seed: 8, item: "none" },
};

const Hair: React.FC<{ s: Look["hairStyle"]; c: string; back?: boolean }> = ({ s, c, back }) => {
  if (back) {
    if (s === "bob") return <path d="M -108 -20 Q -112 -118 0 -118 Q 112 -118 108 -20 L 112 78 Q 92 96 72 80 L -72 80 Q -92 96 -112 78 Z" fill={c} {...O} />;
    if (s === "pony") return <path d="M 70 -70 Q 170 -60 150 60 Q 120 30 96 -10 Z" fill={c} {...O} />;
    if (s === "bun") return <circle cx={0} cy={-122} r={40} fill={c} {...O} />;
    return null;
  }
  switch (s) {
    case "messy": return <path d="M -100 -18 Q -118 -70 -84 -92 L -98 -128 L -56 -108 L -44 -150 L -10 -112 L 22 -152 L 40 -110 L 84 -134 L 78 -92 Q 116 -66 100 -14 Q 78 -62 40 -58 Q 0 -44 -40 -62 Q -80 -60 -100 -18 Z" fill={c} {...O} />;
    case "bob": return <path d="M -98 -6 Q -106 -104 0 -106 Q 106 -104 98 -6 Q 88 -52 52 -64 Q 0 -40 -98 -6 Z" fill={c} {...O} />;
    case "tuft": return <path d="M -30 -92 Q -40 -150 0 -138 Q 6 -168 34 -140 Q 62 -146 40 -90 Z" fill={c} {...O} />;
    case "bald": return (<g><path d="M -98 -10 Q -128 -30 -104 -62 Q -92 -40 -90 -14 Z" fill={c} {...O} /><path d="M 98 -10 Q 128 -30 104 -62 Q 92 -40 90 -14 Z" fill={c} {...O} /></g>);
    case "bun": return <path d="M -98 -10 Q -104 -104 0 -104 Q 104 -104 98 -10 Q 70 -66 0 -70 Q -70 -66 -98 -10 Z" fill={c} {...O} />;
    case "cap": return (<g><path d="M -98 -30 Q -100 -108 0 -108 Q 100 -108 98 -30 Z" fill="#FF4D4D" {...O} /><path d="M -98 -34 Q -150 -30 -160 -8 Q -120 -18 -90 -14 Z" fill="#C73838" {...O} /></g>);
    case "pony": return <path d="M -98 -10 Q -104 -106 0 -106 Q 104 -106 98 -16 Q 60 -70 0 -60 Q -60 -52 -98 -10 Z" fill={c} {...O} />;
  }
};

const Arm: React.FC<{ side: 1 | -1; a: number; b: number; color: string; skin: string; children?: React.ReactNode }> = ({ side, a, b, color, skin, children }) => {
  // a = shoulder angle from hanging (deg, outward), b = elbow bend (deg, further up/inward)
  const sx = side * 78, sy = -232, U = 74, F = 68;
  const ex = sx + side * Math.sin(rad(a)) * U, ey = sy + Math.cos(rad(a)) * U;
  const hx = ex + side * Math.sin(rad(b)) * F, hy = ey + Math.cos(rad(b)) * F; // b = absolute forearm angle
  const d = `M ${sx} ${sy} L ${ex} ${ey} L ${hx} ${hy}`;
  return (
    <g>
      <path d={d} fill="none" stroke={K} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${hx} ${hy})`}>
        <circle r={21} fill={skin} {...O} strokeWidth={5} />
        {children}
      </g>
    </g>
  );
};


const Hat: React.FC<{ s: string; c: string }> = ({ s, c }) => {
  if (s === "beanie") return <g><path d="M -102 -40 Q -104 -150 0 -152 Q 104 -150 102 -40 Q 0 -66 -102 -40 Z" fill={c} {...O} /><path d="M -106 -34 Q 0 -62 106 -34 L 106 -6 Q 0 -34 -106 -6 Z" fill="#F5F1FF" {...O} /><circle cx={0} cy={-158} r={20} fill="#F5F1FF" {...O} /></g>;
  if (s === "cap") return <g><path d="M -100 -36 Q -100 -140 0 -140 Q 100 -140 100 -36 Q 0 -58 -100 -36 Z" fill={c} {...O} /><path d="M 20 -40 Q 150 -50 176 -12 Q 100 -22 20 -14 Z" fill={c} {...O} /><circle cx={0} cy={-140} r={9} fill="#F5F1FF" {...O} strokeWidth={4} /></g>;
  if (s === "headphones") return <g><path d="M -104 0 Q -110 -138 0 -138 Q 110 -138 104 0" fill="none" stroke={K} strokeWidth={26} strokeLinecap="round" /><path d="M -104 0 Q -110 -138 0 -138 Q 110 -138 104 0" fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" /><rect x={-128} y={-22} width={40} height={64} rx={16} fill={c} {...O} /><rect x={88} y={-22} width={40} height={64} rx={16} fill={c} {...O} /></g>;
  if (s === "tophat") return <g><path d="M -70 -86 L -62 -214 Q 0 -230 62 -214 L 70 -86 Z" fill={c} {...O} /><path d="M -66 -128 Q 0 -112 66 -128 L 68 -100 Q 0 -84 -68 -100 Z" fill={C.rush} {...O} strokeWidth={4} /><ellipse cx={0} cy={-84} rx={122} ry={20} fill={c} {...O} /></g>;
  if (s === "crown") return <g><path d="M -84 -78 L -96 -176 L -46 -124 L 0 -196 L 46 -124 L 96 -176 L 84 -78 Z" fill={c} {...O} /><circle cx={0} cy={-104} r={11} fill={C.rush} {...O} strokeWidth={4} /><circle cx={-48} cy={-98} r={8} fill={C.sage} {...O} strokeWidth={4} /><circle cx={48} cy={-98} r={8} fill={C.good} {...O} strokeWidth={4} /></g>;
  return null;
};

export const Person: React.FC<{ look: Look; pose?: string; talk?: number; frame: number }> = ({ look, pose = "neutral", talk = 0, frame }) => {
  const p = POSES[pose] ?? POSES.neutral;
  const bob = Math.sin((frame + look.seed * 11) / 14) * 3;
  const jump = p.jump ? Math.abs(Math.sin(frame / 5)) * p.jump : 0;
  const wv = p.wave ? Math.sin(frame / 3) * (p.wave === "shake" ? 22 : 16) : 0;
  const lw = p.wave === "both" || p.wave === "shake" ? -wv : 0, rw = p.wave ? wv : 0;
  const la: [number, number] = [p.la[0] + lw * 0.3, p.la[1] + lw];
  const ra: [number, number] = [p.ra[0] + rw * 0.3, p.ra[1] + rw];
  const talkBob = talk > 0.1 ? Math.sin(frame * 0.7) * 2.5 : 0;
  const sq = 1 + (talk > 0.1 ? Math.sin(frame * 0.7) * 0.012 : 0);
  return (
    <g transform={`translate(0 ${-jump}) rotate(${p.tilt ?? 0})`}>
      <ellipse cx={0} cy={4 + jump} rx={110 - jump} ry={16} fill="rgba(0,0,0,.35)" />
      {/* legs + shoes */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * 36} -100 L ${s * 40} -22`} stroke={K} strokeWidth={52} strokeLinecap="round" />
          <path d={`M ${s * 36} -100 L ${s * 40} -22`} stroke={look.legs} strokeWidth={40} strokeLinecap="round" />
          <path d={`M ${s * 40 - 30} -4 q 0 -30 30 -30 q ${s * 44} 0 ${s * 44 + 4} 30 Z`} fill={look.shoes} {...O} />
          {look.lace && s === 1 ? <path d="M 62 -24 q 26 -4 30 18 M 58 -22 q 34 10 22 26" stroke={K} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
        </g>
      ))}
      <g transform={`translate(0 ${bob}) scale(1 ${sq})`}>
        {/* torso */}
        <path d="M -84 -252 Q -100 -160 -92 -92 Q 0 -70 92 -92 Q 100 -160 84 -252 Q 0 -280 -84 -252 Z" fill={look.top} {...O} />
        {look.topStyle === "hoodie" ? (<g>
          <path d="M -50 -150 Q 0 -134 50 -150 L 56 -104 Q 0 -90 -56 -104 Z" fill={look.top2} {...O} strokeWidth={5} />
          <path d="M -20 -252 L -22 -200 M 20 -252 L 22 -200" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
          <path d="M -92 -246 Q -110 -272 -70 -282 Q 0 -300 70 -282 Q 110 -272 92 -246 Q 0 -226 -92 -246 Z" fill={look.top2} {...O} />
        </g>) : null}
        {look.topStyle === "blazer" ? (<g>
          <path d="M -34 -262 L 0 -170 L 34 -262 Z" fill={look.top2} {...O} strokeWidth={5} />
          <path d="M -34 -262 L -58 -230 L -8 -168 L 0 -170 Z M 34 -262 L 58 -230 L 8 -168 L 0 -170 Z" fill={look.top} {...O} strokeWidth={5} />
          <circle cx={0} cy={-140} r={6} fill={K} />
        </g>) : null}
        {look.topStyle === "tee" ? <path d="M -40 -262 Q 0 -232 40 -262" fill="none" stroke={look.top2} strokeWidth={10} strokeLinecap="round" /> : null}
        {look.topStyle === "cardigan" ? <path d="M 0 -262 L 0 -90 M -30 -262 L 0 -220 L 30 -262" fill="none" stroke={look.top2} strokeWidth={8} strokeLinecap="round" /> : null}
        <Arm side={-1} a={la[0]} b={la[1]} color={look.top} skin={look.skin}>
          {look.item === "clipboard" && pose === "hold" ? <g transform="rotate(-10)"><rect x={-40} y={-78} width={76} height={96} rx={8} fill="#F5F1FF" {...O} /><rect x={-16} y={-88} width={28} height={16} rx={4} fill={C.gold} {...O} strokeWidth={4} /><path d="M -26 -52 h48 M -26 -34 h48 M -26 -16 h30" stroke={C.agency} strokeWidth={6} strokeLinecap="round" /></g> : null}
        </Arm>
        <Arm side={1} a={ra[0]} b={ra[1]} color={look.top} skin={look.skin}>
          {look.item === "phone" && (pose === "neutral" || pose === "talk") ? <g transform="rotate(12)"><rect x={-16} y={-46} width={34} height={58} rx={7} fill="#1E1A33" {...O} strokeWidth={5} /><path d="M -8 -38 l 10 14 l -6 8 l 12 16" stroke="#8FE8FF" strokeWidth={3} fill="none" /></g> : null}
          {look.item === "scanner" ? <g transform="translate(6 -6) rotate(-8)"><path d="M -10 -22 h 80 l 26 -14 v 60 l -26 -14 h -50 v 34 h -30 Z" fill="#3A2F5E" {...O} strokeWidth={5} /><circle cx={104} cy={-6} r={12} fill={C.good} {...O} strokeWidth={4} /><rect x={8} y={-40} width={36} height={20} rx={5} fill={C.sage} {...O} strokeWidth={4} /></g> : null}
        </Arm>
        {/* head */}
        <g transform={`translate(0 ${-352 + talkBob})`}>
          <Hair s={look.hairStyle} c={look.hair} back />
          <path d="M -12 80 h 24 v 30 h -24 Z" fill={look.skin} {...O} />
          <ellipse cx={-98} cy={8} rx={14} ry={20} fill={look.skin} {...O} /><ellipse cx={98} cy={8} rx={14} ry={20} fill={look.skin} {...O} />
          <path d="M -98 -10 Q -100 -100 0 -100 Q 100 -100 98 -10 Q 100 92 0 94 Q -100 92 -98 -10 Z" fill={look.skin} {...O} />
          <Hair s={look.hairStyle} c={look.hair} />
          {(look as any).hat ? <Hat s={(look as any).hat} c={(look as any).hatColor || C.agency} /> : null}
          {pose === "sleep" ? <text x={110} y={-90 - ((frame / 2) % 30)} fontSize={54} fontWeight={800} fill={C.ink} fontFamily="Rubik" opacity={1 - ((frame / 2) % 30) / 30}>z</text> : null}
          <Face e={p.e} talk={talk} frame={frame} seed={look.seed} glasses={look.glasses} goggles={look.goggles} y={6} />
          {look.mustache ? <path d="M -34 40 Q -16 22 0 36 Q 16 22 34 40 Q 14 52 0 42 Q -14 52 -34 40 Z" fill={look.hair} {...O} strokeWidth={4} /> : null}
          {look.goggles ? <path d="M -98 0 L -70 4 M 98 0 L 70 4" stroke="#3A2F5E" strokeWidth={14} /> : null}
        </g>
      </g>
    </g>
  );
};

// RUSH: a small flame creature (System 1)
export const Rush: React.FC<{ pose?: string; talk?: number; frame: number }> = ({ pose = "neutral", talk = 0, frame }) => {
  const f = (k: number, a = 8) => Math.sin(frame / 2.3 + k) * a;
  const big = pose === "flare" || pose === "celebrate" || pose === "shocked" ? 1.35 + Math.sin(frame / 3) * 0.06 : 1;
  const e: Expr = pose === "sad" || pose === "cry" ? { mouth: "frown", brow: 16, tears: pose === "cry" } : pose === "shocked" ? { mouth: "o", eye: 1.3 } : pose === "panic" ? { mouth: "wobble", sweat: true, eye: 1.2 } : pose === "sleep" ? { closed: true, mouth: "flat" } : { mouth: "grin", brow: -14 };
  const hop = Math.abs(Math.sin(frame / 4)) * (talk > 0.1 ? 10 : 4);
  return (
    <g transform={`translate(0 ${-hop}) scale(${big})`}>
      <ellipse cx={0} cy={4 + hop} rx={60} ry={10} fill="rgba(0,0,0,.35)" />
      <path d={`M 0 ${-250 + f(0, 14)} Q ${46 + f(1)} -190 ${74 + f(2)} ${-150 + f(3)} Q ${104} -110 96 -60 Q 90 0 0 0 Q -90 0 -96 -60 Q -104 -120 ${-60 + f(4)} ${-170 + f(5)} Q ${-50} -120 ${-28 + f(2)} -150 Q ${-30} -210 0 ${-250 + f(0, 14)} Z`} fill={C.rush} {...O} />
      <path d={`M 0 ${-150 + f(2, 10)} Q 50 -100 56 -52 Q 52 -10 0 -10 Q -52 -10 -56 -52 Q -50 -90 ${-18 + f(1, 4)} -112 Q -8 -130 0 ${-150 + f(2, 10)} Z`} fill="#FFB547" />
      <path d="M -92 -70 q -34 -6 -40 -34 M 92 -70 q 34 -6 40 -34" stroke={K} strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d="M -92 -70 q -34 -6 -40 -34 M 92 -70 q 34 -6 40 -34" stroke={C.rush} strokeWidth={9} strokeLinecap="round" fill="none" transform={`rotate(${pose === "celebrate" || pose === "flare" ? f(0, 10) : 0})`} />
      <Face e={e} talk={talk} frame={frame} seed={9} dx={30} eyeR={20} y={-78} />
    </g>
  );
};

// SAGE: a small round owl with oversized glasses (System 2)
export const Sage: React.FC<{ pose?: string; talk?: number; frame: number }> = ({ pose = "neutral", talk = 0, frame }) => {
  const bob = Math.sin(frame / 20) * 3;
  const e: Expr = pose === "cry" ? { tears: true, brow: 14 } : pose === "worried" || pose === "sad" ? { brow: 14, look: 0 } : pose === "proud" ? { closed: true } : pose === "think" ? { look: 7, brow: 6 } : {};
  const b = e.closed ? 0.1 : blinkOf(frame, 5);
  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={4 - bob} rx={70} ry={10} fill="rgba(0,0,0,.35)" />
      <path d="M -40 -8 l -8 12 M -30 -6 l 0 12 M 40 -8 l 8 12 M 30 -6 l 0 12" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
      <path d="M -70 -176 L -84 -214 L -42 -192 Z M 70 -176 L 84 -214 L 42 -192 Z" fill="#2FA9CC" {...O} />
      <ellipse cx={0} cy={-104} rx={98} ry={102} fill={C.sage} {...O} />
      <ellipse cx={0} cy={-70} rx={58} ry={56} fill="#C9F4FF" />
      <path d="M -20 -80 l 8 8 l 8 -8 M 4 -60 l 8 8 l 8 -8 M -28 -44 l 8 8 l 8 -8" stroke="#7FD4EA" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M -94 -120 Q -128 -80 -104 -40 Q -86 -70 -86 -110 Z`} fill="#2FA9CC" {...O} />
      <g transform={`rotate(${talk > 0.1 ? Math.sin(frame / 4) * 8 - 10 : 0} 94 -120)`}>
        <path d={`M 94 -120 Q 128 -80 104 -40 Q 86 -70 86 -110 Z`} fill="#2FA9CC" {...O} />
        <g transform="translate(108 -46) rotate(14)"><rect x={-18} y={-26} width={40} height={52} rx={6} fill="#F5F1FF" {...O} strokeWidth={4} /><rect x={-11} y={-19} width={26} height={12} fill={C.good} /><path d="M -9 2 h4 M 0 2 h4 M 9 2 h4 M -9 12 h4 M 0 12 h4 M 9 12 h4" stroke={K} strokeWidth={4} /></g>
      </g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 40} -140)`}>
          <circle r={38} fill="#fff" {...O} />
          <ellipse rx={15} ry={15 * b} cx={(e.look ?? 0) + s * -3} cy={3} fill={K} />
          <path d={`M -22 ${-50 + s * (e.brow ?? 0) * 0.4} L 22 ${-50 - s * (e.brow ?? 0) * 0.4}`} stroke={K} strokeWidth={7} strokeLinecap="round" />
          {e.tears ? <path d={`M 0 34 q ${s * 8} ${30 + ((frame * 3) % 24)} 0 ${56 + ((frame * 3) % 24)}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
        </g>
      ))}
      <path d="M -2 -140 h 4" stroke={K} strokeWidth={7} />
      <path d={`M -12 -108 L 12 -108 L 0 ${-90 + talk * 14} Z`} fill={C.gold} {...O} strokeWidth={5} />
    </g>
  );
};

// EXAM BOSS: an origami creature of folded exam pages
export const Boss: React.FC<{ talk?: number; frame: number; hurt?: number }> = ({ talk = 0, frame, hurt = 0 }) => {
  const sway = Math.sin(frame / 18) * 6; const sh = hurt > 0 ? Math.sin(frame * 2.2) * 14 * hurt : 0;
  const P = "#EDE7D8", P2 = "#CFC6B0", P3 = "#B5AA90";
  return (
    <g transform={`translate(${sh} 0) rotate(${sway * 0.3})`}>
      <path d="M -260 0 L -180 -220 L 0 -120 L 180 -220 L 260 0 Z" fill={P2} {...O} />
      <path d="M -180 -220 L -60 -520 L 0 -120 Z" fill={P} {...O} /><path d="M 180 -220 L 60 -520 L 0 -120 Z" fill={P3} {...O} />
      <path d="M -60 -520 L 0 -640 L 60 -520 L 0 -120 Z" fill={P2} {...O} />
      <path d={`M -180 -330 L -420 ${-470 + sway * 3} L -330 -250 Z`} fill={P} {...O} /><path d={`M 180 -330 L 420 ${-470 - sway * 3} L 330 -250 Z`} fill={P3} {...O} />
      <path d="M -150 -500 L 0 -760 L 150 -500 L 0 -420 Z" fill={P} {...O} />
      <path d="M -150 -500 L -210 -640 L -60 -650 Z M 150 -500 L 210 -640 L 60 -650 Z" fill={P2} {...O} />
      {[-1, 1].map((s) => <text key={s} x={s * 56} y={-520} textAnchor="middle" fontSize={96} fontWeight={900} fontFamily="Rubik" fill={C.rush} stroke={K} strokeWidth={4} style={{ filter: "drop-shadow(0 0 14px #FF4D4D)" }}>?</text>)}
      <path d={`M -44 -468 L 0 ${-450 + talk * 40} L 44 -468 Z`} fill="#5A1F2E" {...O} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-120 + i * 80} ${-60 - i * 6} h 46`} stroke={P3} strokeWidth={6} strokeLinecap="round" />)}
    </g>
  );
};

export const Char: React.FC<{ who: string; pose?: string; talk?: number; frame: number; x: number; y?: number; scale?: number; flip?: boolean }> = ({ who, pose, talk = 0, frame, x, y = 880, scale = 1, flip }) => {
  const inner = who === "RUSH" ? <Rush pose={pose} talk={talk} frame={frame} /> : who === "SAGE" ? <Sage pose={pose} talk={talk} frame={frame} /> : who === "BOSS" ? <Boss talk={talk} frame={frame} /> : <Person look={LOOKS[who] ?? LOOKS.MO} pose={pose} talk={talk} frame={frame} />;
  return <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>{inner}</g>;
};
