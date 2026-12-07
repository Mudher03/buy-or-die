import React, { useSyncExternalStore, useMemo } from "react";
import { Person, Rush, Sage, Boss, LOOKS } from "./chars";
import { useStore, OUTFITS } from "../lib/store";

// One shared 30fps clock drives every character on screen.
let frame = 0; const subs = new Set(); let raf = 0, last = 0;
const still = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function loop(t) { if (t - last > 33) { last = t; frame++; subs.forEach((f) => f()); } raf = requestAnimationFrame(loop); }
const subscribe = (f) => { subs.add(f); if (subs.size === 1 && !still()) raf = requestAnimationFrame(loop); return () => { subs.delete(f); if (!subs.size) cancelAnimationFrame(raf); }; };
export const useFrame = () => useSyncExternalStore(subscribe, () => frame);

const BOX = { RUSH: [-200, -370, 400, 392], SAGE: [-150, -232, 310, 252], BOSS: [-440, -780, 880, 800], person: [-215, -560, 430, 584] };

export function useMoLook() {
  const outfit = useStore((s) => s.outfit);
  return useMemo(() => {
    const h = OUTFITS.hoodie.find((x) => x.id === outfit.hoodie) || OUTFITS.hoodie[0];
    const sh = OUTFITS.shoes.find((x) => x.id === outfit.shoes) || OUTFITS.shoes[0];
    const hat = OUTFITS.hat.find((x) => x.id === outfit.hat) || OUTFITS.hat[0];
    return { ...LOOKS.MO, top: h.top, top2: h.top2, shoes: sh.color, hat: hat.id === "none" ? null : hat.id, hatColor: hat.color };
  }, [outfit]);
}

// who: MO | VERA | PIX | RUSH | SAGE | BOSS (or any LOOKS key). `look` overrides (used by the outfit preview).
export function Toon({ who = "MO", pose = "neutral", talk = 0, size = 140, flip = false, hurt = 0, look, className = "", label }) {
  const f = useFrame();
  const moLook = useMoLook();
  const box = BOX[who] || BOX.person;
  const inner = who === "RUSH" ? <Rush pose={pose} talk={talk} frame={f} /> : who === "SAGE" ? <Sage pose={pose} talk={talk} frame={f} /> : who === "BOSS" ? <Boss talk={talk} frame={f} hurt={hurt} /> : <Person look={look || (who === "MO" ? moLook : LOOKS[who] || LOOKS.MO)} pose={pose} talk={talk} frame={f} />;
  return (
    <svg className={className} viewBox={box.join(" ")} height={size} width={(size * box[2]) / box[3]} role="img" aria-label={label || `${who[0]}${who.slice(1).toLowerCase()}, ${pose}`} style={{ overflow: "visible", flexShrink: 0 }}>
      <g transform={flip ? "scale(-1 1)" : undefined}>{inner}</g>
    </svg>
  );
}

const TINT = { RUSH: "var(--color-rush)", SAGE: "var(--color-sage)", MO: "var(--color-mo)", VERA: "var(--color-agency)", PIX: "var(--color-good)" };
const LABEL = { RUSH: "#ff8080", VERA: "#c99aff" }; // lighter tints: small name labels need 4.5:1 on the bubble
export function Speech({ who = "SAGE", children, side = "left", className = "" }) {
  return (
    <div className={`relative rounded-2xl px-4 py-2.5 text-[15px] font-semibold leading-snug bg-bg3 pop ${className}`} style={{ border: `2px solid ${TINT[who]}` }}>
      <span className="block text-[11px] font-bold tracking-wide uppercase mb-0.5" style={{ color: LABEL[who] || TINT[who] }}>{who[0] + who.slice(1).toLowerCase()}</span>
      {children}
      <span aria-hidden className="absolute top-5 w-3 h-3 rotate-45 bg-bg3" style={{ [side]: -8, borderLeft: side === "left" ? `2px solid ${TINT[who]}` : undefined, borderBottom: side === "left" ? `2px solid ${TINT[who]}` : undefined, borderRight: side === "right" ? `2px solid ${TINT[who]}` : undefined, borderTop: side === "right" ? `2px solid ${TINT[who]}` : undefined }} />
    </div>
  );
}
