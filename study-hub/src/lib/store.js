import { create } from "zustand";
import { persist } from "zustand/middleware";
import { T, TERMS, today, dayNumber } from "./content.js";

// ── levels: level n starts at 60·(n−1)² XP
export const levelOf = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
export const levelStart = (l) => 60 * (l - 1) * (l - 1);
export const levelProgress = (xp) => { const l = levelOf(xp); const a = levelStart(l), b = levelStart(l + 1); return { level: l, into: xp - a, span: b - a, pct: (xp - a) / (b - a) }; };
export const RANKS = ["Window Shopper", "Bargain Hunter", "Nudge Spotter", "Segment Scout", "Map Reader", "Risk Tamer", "Conflict Solver", "Brand Whisperer", "Price Wizard", "Agency Legend"];
export const rankOf = (level) => RANKS[Math.min(RANKS.length - 1, Math.floor((level - 1) / 2))];

// ── unlockables for Mo (earned with total XP)
export const OUTFITS = {
  hat: [
    { id: "none", name: "No hat", xp: 0 },
    { id: "beanie", name: "Study Beanie", xp: 150, color: "#B26CFF" },
    { id: "cap", name: "Mall Cap", xp: 500, color: "#FF4D4D" },
    { id: "headphones", name: "Focus Headphones", xp: 1000, color: "#4DD9FF" },
    { id: "tophat", name: "Prestige Top Hat", xp: 2000, color: "#2B2140" },
    { id: "crown", name: "Exam Crown", xp: 3500, color: "#FFD84D" },
  ],
  hoodie: [
    { id: "amber", name: "Classic Amber", xp: 0, top: "#FFB547", top2: "#E0942A" },
    { id: "mint", name: "Fresh Mint", xp: 100, top: "#3DF5A0", top2: "#21B877" },
    { id: "sky", name: "System 2 Blue", xp: 400, top: "#4DD9FF", top2: "#2FA9CC" },
    { id: "violet", name: "Agency Violet", xp: 800, top: "#B26CFF", top2: "#8747CF" },
    { id: "flame", name: "System 1 Red", xp: 1500, top: "#FF4D4D", top2: "#C93232" },
    { id: "midnight", name: "Midnight Cram", xp: 2600, top: "#3A3360", top2: "#FFD84D" },
  ],
  shoes: [
    { id: "white", name: "Fresh Whites", xp: 0, color: "#F5F1FF" },
    { id: "red", name: "Red Runners", xp: 250, color: "#FF4D4D" },
    { id: "green", name: "Green Kicks", xp: 700, color: "#3DF5A0" },
    { id: "pink", name: "Pink Hi-Tops", xp: 1200, color: "#FF6CCB" },
    { id: "gold", name: "Gold Charm 99s", xp: 3000, color: "#FFD84D" },
  ],
};
export const BADGES = [
  { id: "first", name: "First Purchase", how: "Finish your first game", icon: "🛍️" },
  { id: "risk", name: "Risk Slayer", how: "Master all 5 perceived risks", icon: "🛡️" },
  { id: "mind", name: "Mind Reader", how: "A perfect psychographic vs behavioral duel", icon: "🧠" },
  { id: "price", name: "Price Wizard", how: "A perfect Spot the Tactic run on price psychology", icon: "🧙" },
  { id: "combo", name: "Combo King", how: "Reach a 10 combo", icon: "🔥" },
  { id: "mapper", name: "Gap Finder", how: "Solve every Map It puzzle without a miss", icon: "🗺️" },
  { id: "sprint", name: "Speed Demon", how: "20 correct in one 60-Second Sprint", icon: "⚡" },
  { id: "survivor", name: "Last One Standing", how: "Survive 30 questions in Survival", icon: "💀" },
  { id: "week", name: "Seven-Day Streak", how: "Play 7 days in a row", icon: "📅" },
  { id: "binge", name: "Binge Watcher", how: "Watch all 11 episodes", icon: "🍿" },
  { id: "stars", name: "Three-Star General", how: "Earn 3 stars on all 10 levels", icon: "⭐" },
  { id: "boss", name: "Boss Slayer", how: "Beat the Exam Boss", icon: "👹" },
  { id: "top", name: "Top Marks", how: "Score 9.0 or more on a practice test", icon: "🎓" },
  { id: "seven", name: "All Seven", how: "Finish all 7 practice tests", icon: "📝" },
  { id: "rewrite", name: "Locked In", how: "Retype 5 full-marks rewrites", icon: "🔒" },
  { id: "daily5", name: "Daily Regular", how: "Finish 5 Daily Challenges", icon: "☀️" },
];
export const mastered = (s) => !!s && s.r >= 3 && s.r / (s.r + s.w) >= 0.75;

const init = {
  xp: 0, streak: { n: 0, last: null }, daily: {}, dailyDone: 0, bests: {}, stars: {}, steps: {}, boss: false,
  watched: {}, term: {}, missed: {}, srs: {}, tests: {}, generated: [], badges: {}, outfit: { hat: "none", hoodie: "amber", shoes: "white" },
  mute: false, examDate: "", arena: {}, rewrites: 0, plays: 0, hour: { start: null, done: {} }, ollamaModel: "",
};

export const useStore = create(persist((set, get) => ({
  ...init,
  toasts: [], banner: null, // transient
  toast: (t) => { const id = Math.random().toString(36).slice(2); set((s) => ({ toasts: [...s.toasts, { id, ...t }] })); setTimeout(() => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })), t.ms || 3200); },
  clearBanner: () => set({ banner: null }),
  touchDay: () => { const s = get(), d = today(); if (s.streak.last === d) return; const gap = s.streak.last ? dayNumber(d) - dayNumber(s.streak.last) : 99; const n = gap === 1 ? s.streak.n + 1 : 1; set({ streak: { n, last: d } }); if (n >= 7) get().badge("week"); },
  addXp: (n) => { if (!n) return; const s = get(); const before = levelOf(s.xp), xp = s.xp + Math.round(n), after = levelOf(xp); const unlocked = Object.values(OUTFITS).flat().filter((o) => o.xp > s.xp && o.xp <= xp); set({ xp }); get().touchDay(); if (after > before) set({ banner: { level: after, rank: rankOf(after), unlocked } }); else unlocked.forEach((o) => get().toast({ kind: "unlock", text: `Unlocked for Mo: ${o.name}` })); },
  badge: (id) => { if (get().badges[id]) return false; const b = BADGES.find((x) => x.id === id); set((s) => ({ badges: { ...s.badges, [id]: today() } })); get().toast({ kind: "badge", text: `Badge earned: ${b.name}`, icon: b.icon, ms: 4200 }); return true; },
  // Every answer anywhere lands here, so Weak Topics, flashcards and drills share one picture.
  mark: (id, ok) => { if (!id || !T[id]) return; set((s) => { const cur = s.term[id] || { r: 0, w: 0 }; const term = { ...s.term, [id]: { r: cur.r + (ok ? 1 : 0), w: cur.w + (ok ? 0 : 1), t: Date.now() } }; const missed = { ...s.missed }; if (!ok) missed[id] = (missed[id] || 0) + 1; else if (missed[id]) { missed[id] -= 0.5; if (missed[id] <= 0) delete missed[id]; } return { term, missed }; }); const s = get(); if (["r-monetary", "r-functional", "r-physical", "r-social", "r-psychological"].every((r) => mastered(s.term[r]))) s.badge("risk"); },
  miss: (id, weight = 1) => { if (!id || !T[id]) return; set((s) => ({ missed: { ...s.missed, [id]: (s.missed[id] || 0) + weight } })); },
  best: (game, score) => { const cur = get().bests[game] || 0; if (score > cur) { set((s) => ({ bests: { ...s.bests, [game]: score } })); return cur > 0 || score > 0; } return false; },
  played: () => { set((s) => ({ plays: s.plays + 1 })); get().badge("first"); },
  setStep: (ep, key, val = true) => set((s) => ({ steps: { ...s.steps, [ep]: { ...(s.steps[ep] || {}), [key]: val } } })),
  setStars: (ep, n) => { set((s) => ({ stars: { ...s.stars, [ep]: Math.max(s.stars[ep] || 0, n) } })); const st = get().stars; if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((e) => st[e] === 3)) get().badge("stars"); },
  watch: (ep) => { if (get().watched[ep]) return false; set((s) => ({ watched: { ...s.watched, [ep]: today() } })); get().addXp(40); get().setStep(ep, "watched"); if (Object.keys(get().watched).length >= 11) get().badge("binge"); return true; },
  set: (patch) => set(patch),
  setOutfit: (slot, id) => set((s) => ({ outfit: { ...s.outfit, [slot]: id } })),
  // spaced repetition: Again / Good / Easy
  review: (id, grade) => set((s) => { const c = s.srs[id] || { int: 0, ease: 2.3 }; let int, ease = c.ease; if (grade === "again") { int = 0; ease = Math.max(1.3, ease - 0.2); } else if (grade === "good") int = c.int < 1 ? 1 : Math.round(c.int * ease); else { int = c.int < 1 ? 3 : Math.round(c.int * ease * 1.5); ease += 0.1; } return { srs: { ...s.srs, [id]: { int, ease, due: dayNumber() + int, n: (c.n || 0) + 1 } } }; }),
  saveTest: (key, result) => { set((s) => { const cur = s.tests[key] || { best: 0, attempts: [] }; return { tests: { ...s.tests, [key]: { best: Math.max(cur.best, result.score), attempts: [...cur.attempts, result].slice(-8) } } }; }); const s = get(); if (result.score >= 9) s.badge("top"); if ([1, 2, 3, 4, 5, 6, 7].every((n) => s.tests[n])) s.badge("seven"); },
  rewriteLocked: () => { set((s) => ({ rewrites: s.rewrites + 1 })); if (get().rewrites >= 5) get().badge("rewrite"); get().addXp(25); },
  finishDaily: (score) => { const d = today(); if (get().daily[d]) return; set((s) => ({ daily: { ...s.daily, [d]: score }, dailyDone: s.dailyDone + 1 })); if (get().dailyDone >= 5) get().badge("daily5"); },
  reset: () => set({ ...init }),
}), { name: "buy-or-die-game-v1", partialize: ({ toasts, banner, ...keep }) => keep }));

// Weak topics: missed-concept pool first, then terms answered wrong more than right.
export function weakTerms(s, limit = 12) {
  const score = (id) => (s.missed[id] || 0) * 2 + Math.max(0, (s.term[id]?.w || 0) - (s.term[id]?.r || 0) * 0.5);
  return TERMS.map((t) => ({ t, v: score(t.id) })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, limit).map((x) => x.t);
}
export const totalStars = (s) => Object.values(s.stars).reduce((a, b) => a + b, 0);
export const testsDone = (s) => [1, 2, 3, 4, 5, 6, 7].filter((n) => s.tests[n]).length;
