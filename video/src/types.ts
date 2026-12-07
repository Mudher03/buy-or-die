export type Who = "N" | "MO" | "RUSH" | "SAGE" | "VERA" | "PIX" | "GRANDPA" | "MOM" | "COUSIN" | "BOSS" | "STRIDE" | "STUDENT";
export type Line = { who: Who; text: string; say?: string; pose?: string; pause?: number; cap?: boolean };
export type Cast = { who: string; x: number; pose?: string; scale?: number; flip?: boolean; y?: number; at?: number; until?: number };
export type Prop = { k: string; at?: number; until?: number; x?: number; y?: number; [key: string]: any };
export type Beat =
  | { t: "title" }
  | { t: "quiz"; q: string; opts: string[]; why: string; intro?: "prev" | "rush" | "none"; say?: string; sayWhy?: string }
  | { t: "term"; term: string; def: string; say?: string; small?: string; bullets?: (string | { text: string; say?: string })[]; react?: string; pose?: string; after?: Line[]; size?: number; icons?: string[] }
  | { t: "scene"; bg: string; cast?: Cast[]; props?: Prop[]; lines: Line[]; label?: string; sfx?: { n: string; at: number }[]; shake?: number; chapter?: string; tail?: number }
  | { t: "quote"; text: string; by: string; say?: string; after?: Line[] }
  | { t: "confuse"; items: { term: string; def: string; ex?: string; icon?: string }[]; hook: string; say?: string[]; sayHook?: string; after?: Line[] }
  | { t: "diagram"; kind: string; data?: any; lines: Line[]; bg?: string; cast?: Cast[]; props?: Prop[]; label?: string; sfx?: { n: string; at: number }[]; chapter?: string; tail?: number }
  | { t: "recap"; items: (string | { text: string; say: string })[] }
  | { t: "homework"; q: string; list?: string[] }
  | { t: "end"; next: string; narr?: string };
export type Episode = { ep: number; title: string; file: string; accent: string; pose?: string; beats: Beat[]; boss?: boolean };

// ---- generated timeline ----
export type GWord = { t: number; d: number };
export type GLine = { who: Who; text: string; file: string; start: number; dur: number; words: GWord[]; cap: boolean; pose?: string };
export type GBeat = Beat & { start: number; dur: number; lines: GLine[]; streak: number; qIndex?: number; reveal?: number; order?: number[]; chapter?: string };
export type GEpisode = { ep: number; title: string; file: string; accent: string; pose?: string; boss?: boolean; total: number; quizCount: number; beats: GBeat[]; sfx: { n: string; at: number; v?: number }[]; mutes: [number, number][] };

export const L = (who: Who, text: string, o: Partial<Line> = {}): Line => ({ who, text, ...o });
