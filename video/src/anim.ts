import { Easing, interpolate } from "remotion";
import type { GBeat, GLine } from "./types";

const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0→1 overshoot pop starting at frame `at` */
export const pop = (f: number, at = 0, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...CL, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
/** 0→1 smooth ease-out */
export const ease = (f: number, at = 0, d = 12) => interpolate(f, [at, at + d], [0, 1], { ...CL, easing: Easing.bezier(0.16, 1, 0.3, 1) });
export const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], CL);
/** squash & stretch slam: returns [scaleX, scaleY] */
export const slam = (f: number, at = 0): [number, number] => {
  const t = f - at;
  if (t < 0) return [0, 0];
  const s = interpolate(t, [0, 5, 9, 14], [2.2, 0.9, 1.06, 1], CL);
  const sq = interpolate(t, [4, 7, 12], [1, 1.18, 1], CL);
  return [s * sq, s / sq];
};

export type Speak = { li: number; line?: GLine; who?: string; talk: number; wi: number; prog: number; since: number };
/** who is speaking at local beat frame f, and mouth openness */
export const speak = (b: GBeat, f: number): Speak => {
  let li = -1;
  for (let i = 0; i < b.lines.length; i++) if (f >= b.lines[i].start) li = i;
  if (li < 0) return { li, talk: 0, wi: -1, prog: 0, since: 0 };
  const line = b.lines[li];
  const lf = f - line.start;
  let wi = -1; let inWord = false;
  for (let i = 0; i < line.words.length; i++) { const w = line.words[i]; if (lf >= w.t) { wi = i; inWord = lf < w.t + w.d + 1; } }
  const active = lf <= line.dur;
  const talk = active && inWord ? 0.35 + 0.65 * Math.abs(Math.sin(lf * 0.95)) : 0;
  return { li, line, who: active ? line.who : undefined, talk, wi, prog: Math.min(1, lf / Math.max(1, line.dur)), since: lf };
};
/** frame (beat-local) at which line i starts; large number if missing */
export const at = (b: GBeat, i: number) => b.lines[i]?.start ?? 1e9;
