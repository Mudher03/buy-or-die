import React from "react";
import { C } from "./theme";
import { HEAD, BODY } from "./fonts";
import { ease, lin, pop } from "./anim";
import type { GBeat, Prop } from "./types";
import { outline, shadow } from "./ui";

const K = C.line;
type PP = { p: Prop; f: number; t: number; dur: number }; // t = frames since the prop appeared, dur = its line's duration

/** Invented products (never real brands). */
export const Product: React.FC<{ kind: string; label?: string; color?: string; size?: number; face?: boolean; f?: number; talk?: number }> = ({ kind, label, color = C.good, size = 260, face, f = 0, talk = 0 }) => {
  const O = { stroke: K, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const blink = (f + 13) % 90 < 4 ? 0.1 : 1;
  const Face = face ? (
    <g>
      {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 26} cy={0} rx={15} ry={15 * blink} fill="#fff" stroke={K} strokeWidth={5} /><circle cx={s * 26 + 3} cy={2} r={6 * blink} fill={K} /></g>)}
      {talk > 0.1 ? <ellipse cx={0} cy={32} rx={14} ry={5 + talk * 12} fill="#5A1F2E" stroke={K} strokeWidth={5} /> : <path d="M -16 28 Q 0 42 16 28" fill="none" stroke={K} strokeWidth={6} strokeLinecap="round" />}
    </g>
  ) : null;
  let body: React.ReactNode; let fy = 0;
  switch (kind) {
    case "can":
      body = (<g><rect x={-62} y={-150} width={124} height={290} rx={22} fill={color} {...O} /><rect x={-62} y={-150} width={124} height={34} rx={14} fill="#D9D4EC" {...O} /><rect x={-62} y={108} width={124} height={32} rx={14} fill="#D9D4EC" {...O} /><path d="M 14 -96 L -22 -8 L 6 -8 L -14 70 L 30 -30 L 2 -30 Z" fill={C.gold} {...O} strokeWidth={5} /></g>); fy = -60; break;
    case "sneaker":
      body = (<g><path d="M -150 40 Q -150 -60 -100 -70 L -40 -70 Q -10 -20 60 0 Q 150 10 150 60 L 150 80 L -150 80 Z" fill={color} {...O} /><path d="M -150 80 H 150 V 104 Q 150 118 136 118 H -136 Q -150 118 -150 104 Z" fill="#fff" {...O} /><path d="M -40 -40 l 30 -16 M -16 -22 l 30 -16 M 10 -8 l 30 -14" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><path d="M -130 20 Q -60 40 20 30" stroke={K} strokeWidth={6} fill="none" /></g>); fy = 20; break;
    case "box":
      body = (<g><rect x={-100} y={-150} width={200} height={300} rx={12} fill={color} {...O} /><path d="M -100 -150 l 30 -26 h 200 l -30 26" fill="#fff" opacity={0.6} {...O} /><circle cx={0} cy={-80} r={46} fill={C.gold} {...O} /><path d="M -60 60 Q 0 20 60 60 Q 0 110 -60 60 Z" fill="#fff" {...O} strokeWidth={5} /></g>); fy = -10; break;
    case "phone":
      body = (<g><rect x={-80} y={-150} width={160} height={300} rx={26} fill="#221E3D" {...O} /><rect x={-64} y={-126} width={128} height={240} rx={10} fill={color} /><circle cx={0} cy={132} r={8} fill="#544E7A" /></g>); fy = -30; break;
    case "button-phone":
      body = (<g><rect x={-66} y={-150} width={132} height={300} rx={22} fill="#5A6578" {...O} /><rect x={-48} y={-128} width={96} height={90} rx={6} fill="#B7D9A8" {...O} strokeWidth={5} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={r + "" + c} x={-46 + c * 34} y={-18 + r * 38} width={24} height={24} rx={6} fill="#D9D4EC" stroke={K} strokeWidth={4} />))}</g>); fy = -84; break;
    case "hoodie":
      body = (<g><path d="M -110 -90 Q 0 -150 110 -90 L 160 40 L 110 60 L 96 0 L 96 140 H -96 L -96 0 L -110 60 L -160 40 Z" fill={color} {...O} /><path d="M -46 -108 Q 0 -60 46 -108" fill="none" {...O} /><path d="M -44 60 h 88 v 50 h -88 Z" fill="rgba(0,0,0,.15)" {...O} strokeWidth={5} /></g>); fy = -20; break;
    case "car":
      body = (<g><path d="M -200 40 Q -196 -20 -130 -30 L -80 -100 Q -70 -112 -50 -112 H 70 Q 92 -112 106 -96 L 150 -34 Q 204 -24 204 40 V 70 H -200 Z" fill={color} {...O} /><path d="M -66 -92 H 60 L 104 -36 H -106 Z" fill="#BFEFFF" {...O} strokeWidth={5} /><circle cx={-110} cy={72} r={42} fill="#221E3D" {...O} /><circle cx={110} cy={72} r={42} fill="#221E3D" {...O} /><circle cx={-110} cy={72} r={16} fill="#D9D4EC" /><circle cx={110} cy={72} r={16} fill="#D9D4EC" /><rect x={170} y={-6} width={34} height={20} rx={6} fill={C.gold} stroke={K} strokeWidth={4} /></g>); fy = 10; break;
    case "calc":
      body = (<g><rect x={-90} y={-140} width={180} height={280} rx={18} fill={color} {...O} /><rect x={-66} y={-116} width={132} height={56} rx={8} fill="#D5F5E3" {...O} strokeWidth={5} />{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r + "" + c} x={-64 + c * 46} y={70 + r * 0 - 24 + r * 44 - 44} width={36} height={32} rx={6} fill="#fff" stroke={K} strokeWidth={4} />))}</g>); fy = -88; break;
    case "perfume":
      body = (<g><rect x={-26} y={-150} width={52} height={50} rx={6} fill={C.gold} {...O} /><path d="M -80 -100 H 80 L 96 130 Q 96 150 76 150 H -76 Q -96 150 -96 130 Z" fill={color} {...O} /><path d="M -60 -70 v 170" stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" /></g>); fy = 10; break;
    default:
      body = <rect x={-100} y={-100} width={200} height={200} rx={20} fill={color} {...O} />;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={size} height={size * 0.85} viewBox="-220 -180 440 374" style={{ overflow: "visible" }}>{body}<g transform={`translate(0 ${fy})`}>{Face}</g></svg>
      {label ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: Math.max(30, size * 0.14), color: C.ink, background: K, border: `4px solid ${color}`, borderRadius: 12, padding: "2px 16px", letterSpacing: 2 }}>{label}</div> : null}
    </div>
  );
};

const kinds: Record<string, React.FC<PP>> = {
  chip: ({ p }) => <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: p.size ?? 44, color: p.dark ? C.ink : K, background: p.color ?? C.gold, border: outline(K, 6), borderRadius: 22, padding: "8px 26px", boxShadow: shadow, whiteSpace: "nowrap", rotate: `${p.rot ?? 0}deg` }}>{p.text}</div>,
  big: ({ p, t }) => <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 200, lineHeight: 1, color: p.color ?? C.gold, textShadow: `8px 8px 0 ${K}`, whiteSpace: "nowrap", rotate: `${p.rot ?? 0}deg`, translate: p.fall ? `0 ${(1 - ease(t, 0, 10)) * -600}px` : undefined }}>{p.text}</div>,
  text: ({ p }) => <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: p.size ?? 44, lineHeight: 1.2, color: p.color ?? C.ink, width: p.w, textAlign: "center", textShadow: `3px 3px 0 ${K}` }}>{p.text}</div>,
  note: ({ p }) => <div style={{ width: p.w ?? 520, background: "#FFE873", border: outline(K, 6), padding: "24px 28px", fontFamily: BODY, fontWeight: 700, fontSize: p.size ?? 38, lineHeight: 1.22, color: "#2B2140", rotate: `${p.rot ?? -3}deg`, boxShadow: "10px 12px 0 rgba(0,0,0,.4)" }}>{p.text}</div>,
  bubble: ({ p }) => (
    <div style={{ position: "relative" }}>
      <div style={{ maxWidth: p.w ?? 420, background: "#fff", border: outline(K, 6), borderRadius: 50, padding: "16px 30px", fontFamily: BODY, fontWeight: 700, fontSize: p.size ?? 40, lineHeight: 1.15, color: "#2B2140", textAlign: "center", boxShadow: shadow }}>{p.text}</div>
      <div style={{ position: "absolute", left: p.tail === "r" ? "70%" : "22%", bottom: -34, width: 30, height: 30, borderRadius: 20, background: "#fff", border: outline(K, 5) }} />
      <div style={{ position: "absolute", left: p.tail === "r" ? "76%" : "16%", bottom: -62, width: 16, height: 16, borderRadius: 10, background: "#fff", border: outline(K, 4) }} />
    </div>
  ),
  emoji: ({ p, f }) => <div style={{ fontSize: p.size ?? 130, lineHeight: 1, filter: "drop-shadow(0 8px 0 rgba(0,0,0,.4))", rotate: `${(p.wig ? Math.sin(f / 5) * 8 : 0) + (p.rot ?? 0)}deg`, translate: p.float ? `0 ${Math.sin(f / 9) * 10}px` : undefined }}>{p.e}</div>,
  sticker: ({ p }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14, background: C.bg2, border: outline(K, 6), borderRadius: 30, padding: "10px 26px 10px 14px", boxShadow: shadow }}>
      <span style={{ fontSize: p.size ?? 64, lineHeight: 1 }}>{p.e}</span><span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: (p.size ?? 64) * 0.62, color: p.color ?? C.ink, whiteSpace: "nowrap" }}>{p.text}</span>
    </div>
  ),
  tag: ({ p }) => (
    <div style={{ background: p.color ?? "#fff", border: outline(K, 6), borderRadius: 18, padding: "10px 30px", display: "flex", alignItems: "baseline", gap: 18, boxShadow: shadow, rotate: `${p.rot ?? -4}deg` }}>
      {p.old ? <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: (p.size ?? 90) * 0.55, color: "#8A84A8", textDecoration: "line-through", textDecorationThickness: 6, textDecorationColor: C.rush }}>{p.old}</span> : null}
      <span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 90, color: p.ink ?? C.rush }}>{p.price}</span>
    </div>
  ),
  counter: ({ p, t, dur }) => {
    const v = Math.round(lin(t, 0, (p.frames ?? dur) * (p.speed ?? 0.8), p.from ?? 0, p.to));
    return <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 150, color: p.color ?? C.gold, textShadow: `8px 8px 0 ${K}`, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{p.pre ?? ""}{v.toLocaleString("en-US")}{p.suf ?? ""}</div>;
  },
  meter: ({ p, t }) => (
    <div style={{ width: p.w ?? 520, display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 38, color: C.ink, letterSpacing: 3 }}>{p.label}</div>
      <div style={{ height: 54, background: C.bg2, border: outline(K, 6), borderRadius: 30, overflow: "hidden" }}><div style={{ width: `${lin(t, 0, p.frames ?? 50, (p.from ?? 0) * 100, p.v * 100)}%`, height: "100%", background: p.color ?? C.rush }} /></div>
    </div>
  ),
  banner: ({ p, f }) => <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 70, color: p.ink ?? "#fff", background: p.color ?? C.rush, border: outline(K, 7), padding: "10px 44px", boxShadow: shadow, rotate: `${p.rot ?? -2}deg`, whiteSpace: "nowrap", scale: p.pulse ? String(1 + 0.04 * Math.sin(f / 3)) : undefined }}>{p.text}</div>,
  card: ({ p, t }) => (
    <div style={{ width: p.w ?? 560, background: C.bg2, border: outline(K, 6), borderTop: `16px solid ${p.color ?? C.agency}`, borderRadius: 26, padding: "18px 28px 24px", boxShadow: shadow, display: "flex", flexDirection: "column", gap: 12 }}>
      {p.title ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.tsize ?? 44, color: p.color ?? C.agency, lineHeight: 1.05 }}>{p.title}</div> : null}
      {(p.items ?? []).map((it: string, i: number) => <div key={i} style={{ fontFamily: BODY, fontWeight: 700, fontSize: p.size ?? 36, lineHeight: 1.18, color: C.ink, opacity: ease(t, 6 + i * (p.stagger ?? 10), 6) }}>{it}</div>)}
    </div>
  ),
  flow: ({ p, t }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {(p.steps as string[]).map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 70, color: C.ink, opacity: ease(t, i * (p.stagger ?? 18), 6) }}>→</div> : null}
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 56, color: K, background: (p.colors ?? [C.gold, C.rush, C.good, C.sage, C.agency])[i % 5], border: outline(K, 6), borderRadius: 22, padding: "12px 30px", boxShadow: shadow, scale: String(pop(t, i * (p.stagger ?? 18), 10)) }}>{s}</div>
        </React.Fragment>
      ))}
    </div>
  ),
  product: ({ p, f }) => <Product kind={p.kind} label={p.label} color={p.color} size={p.size} face={p.face} f={f} />,
  crowd: ({ p, f }) => (
    <svg width={p.w ?? 1100} height={p.h ?? 420} viewBox="0 0 1100 420">
      <rect width={1100} height={420} rx={24} fill="#120C28" stroke={C.agency} strokeWidth={8} />
      {Array.from({ length: 260 }).map((_, i) => { const x = 30 + ((i * 97) % 1040), y = 30 + ((i * 61) % 360); const g = p.groups ? Math.floor((x / 1100) * p.groups) : -1; const col = g < 0 ? "#8F86C2" : [C.rush, C.sage, C.gold, C.good, C.pink][g % 5]; return <g key={i} transform={`translate(${x} ${y + Math.sin(f / 9 + i) * 2})`}><circle r={7} cy={-9} fill={col} /><rect x={-7} y={-2} width={14} height={16} rx={6} fill={col} /></g>; })}
      <g transform={`translate(${p.mx ?? 620} ${p.my ?? 230})`}><circle r={30} fill="none" stroke={C.mo} strokeWidth={6} opacity={0.6 + 0.4 * Math.sin(f / 4)} /><circle r={9} cy={-10} fill={C.mo} /><rect x={-9} y={-2} width={18} height={20} rx={7} fill={C.mo} /><path d={`M 9 2 l 14 ${-14 + Math.sin(f / 2) * 6}`} stroke={C.mo} strokeWidth={5} strokeLinecap="round" /></g>
    </svg>
  ),
  phonecheck: ({ p, t }) => (
    <div style={{ width: p.w ?? 420, background: "#221E3D", border: outline(K, 8), borderRadius: 40, padding: "30px 22px", display: "flex", flexDirection: "column", gap: 14, boxShadow: shadow }}>
      {(p.rows as [string, boolean][]).map(([txt, ok], i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: C.bg3, borderRadius: 16, padding: "10px 16px", opacity: ease(t, 8 + i * 14, 6) }}>
          <div style={{ width: 46, height: 46, borderRadius: 23, background: ok ? C.good : C.rush, color: K, fontFamily: HEAD, fontWeight: 900, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ok ? "✓" : "✗"}</div>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: p.size ?? 32, color: C.ink, lineHeight: 1.1 }}>{txt}</div>
        </div>
      ))}
    </div>
  ),
  stairs: ({ p, t }) => {
    const n = p.n as number; const shown = Math.round(lin(t, 0, p.frames ?? 40, 0, n)); const w = p.w ?? 500, h = p.h ?? 300; const sw = w / n, shh = h / n;
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
          {Array.from({ length: shown }).map((_, i) => <rect key={i} x={i * sw} y={h - (i + 1) * shh} width={sw + 1} height={(i + 1) * shh} fill={p.color ?? C.good} stroke={K} strokeWidth={n > 40 ? 1 : 4} />)}
        </svg>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 50, color: p.color ?? C.good, textShadow: `4px 4px 0 ${K}` }}>{p.label}</div>
      </div>
    );
  },
  arrow: ({ p, t, f }) => { const L = p.len ?? 360; const g = lin(t, 0, 14, 0, 1); const col = p.color ?? C.good; const w = Math.sin(f / 5) * 10;
    return (<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, rotate: `${p.rot ?? 0}deg` }}>
      <svg width={L} height={110} viewBox={`0 0 ${L} 110`} style={{ overflow: "visible", scale: `${p.dir === -1 ? -1 : 1} 1`, translate: `${(p.dir === -1 ? -1 : 1) * w}px 0` }}><path d={`M 10 55 H ${10 + (L - 80) * g}`} stroke={K} strokeWidth={46} strokeLinecap="round" /><path d={`M 10 55 H ${10 + (L - 80) * g}`} stroke={col} strokeWidth={30} strokeLinecap="round" /><path d={`M ${(L - 90) * g} 5 L ${(L - 90) * g + 85} 55 L ${(L - 90) * g} 105 Z`} fill={col} stroke={K} strokeWidth={8} strokeLinejoin="round" /></svg>
      {p.label ? <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: p.size ?? 40, color: col, textShadow: `4px 4px 0 ${K}`, whiteSpace: "nowrap" }}>{p.label}</div> : null}
    </div>); },
  x: () => (<svg width={300} height={300} viewBox="-150 -150 300 300"><path d="M -100 -100 L 100 100 M 100 -100 L -100 100" stroke={K} strokeWidth={70} strokeLinecap="round" /><path d="M -100 -100 L 100 100 M 100 -100 L -100 100" stroke={C.rush} strokeWidth={46} strokeLinecap="round" /></svg>),
  split: ({ p }) => <div style={{ width: 10, height: p.h ?? 700, background: C.ink, opacity: 0.5, borderRadius: 5 }} />,
};

/** Renders the scene's props; each pops in when its line (`at`) starts and leaves at `until`. */
export const Props: React.FC<{ b: GBeat; f: number; props?: Prop[] }> = ({ b, f, props }) => (
  <>
    {(props ?? []).map((p, i) => {
      const a = p.at === undefined || p.at < 0 ? 0 : (b.lines[p.at]?.start ?? 1e9) + (p.delay ?? 0);
      const u = p.until === undefined ? 1e9 : b.lines[p.until]?.start ?? 1e9;
      if (f < a || f >= u) return null;
      const Kd = kinds[p.k]; if (!Kd) return null;
      const t = f - a; const dur = b.lines[p.at ?? 0]?.dur ?? 60;
      const still = p.at === undefined || p.at < 0;
      return (
        <div key={i} style={{ position: "absolute", left: p.x ?? 960, top: p.y ?? 300, translate: "-50% -50%", zIndex: p.z }}>
          <div style={{ scale: String(still ? 1 : pop(t, 0, 11)), opacity: still ? 1 : ease(t, 0, 4) }}><Kd p={p} f={f} t={t} dur={dur} /></div>
        </div>
      );
    })}
  </>
);
