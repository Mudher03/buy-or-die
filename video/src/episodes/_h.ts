import type { Cast, Line, Who } from "../types";
export { L } from "../types";
export const c = (who: string, x: number, pose?: string, o: Partial<Cast> = {}): Cast => ({ who, x, pose, ...o });
/** Mo with Rush popping out of his hood and Sage on his shoulder */
export const moCrew = (x: number, pose?: string, rush?: string, sage?: string): Cast[] => [
  c("MO", x, pose),
  c("RUSH", x - 150, rush, { y: 520, scale: 0.5 }),
  c("SAGE", x + 150, sage, { y: 560, scale: 0.45 }),
];
export const say = (who: Who) => (text: string, o: Partial<Line> = {}): Line => ({ who, text, ...o });
export const N = say("N"), MO = say("MO"), RUSH = say("RUSH"), SAGE = say("SAGE"), VERA = say("VERA"), PIX = say("PIX");
