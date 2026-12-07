// Expands an episode into voice lines, runs edge-tts (cached), and writes the frame-accurate timeline.
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { execFileSync } from "child_process";
import type { Episode, Beat, Line, GBeat, GLine, GEpisode } from "../src/types";

const FPS = 30;
const root = path.resolve(__dirname, "..");
const voices = JSON.parse(fs.readFileSync(path.join(root, "..", "voices.json"), "utf8"));
const RESPELL: [RegExp, string][] = [
  [/Van Westendorp/gi, "Van WEST-en-dorp"], [/Gabor-Granger/gi, "GAH-bor GRAIN-jer"], [/Affectiva/gi, "Af-fek-TEE-va"],
  [/Aaker('s)?/g, "AH-ker$1"], [/Maslow('s)?/g, "MAZ-low$1"], [/Damasio/g, "dah-MAH-see-oh"], [/Kahneman/g, "KAHN-eh-man"],
  [/\bAIO\b/g, "A, I, O"], [/\bBOGOF\b/g, "BOG-off"], [/\bWTP\b/g, "W T P"], [/\bH2H\b/g, "H to H"], [/\bFOMO\b/g, "foe-moe"],
  [/Klaipėda/g, "Kly-peh-da"], [/\bvs\.?\b/g, "versus"], [/→/g, ", then "], [/&/g, " and "], [/[“”"]/g, ""], [/\//g, ", "],
  [/=/g, " equals "], [/[🔥🌱🎸😨🏕️✓✗⚠️]/gu, ""],
];
const sayOf = (l: { text: string; say?: string }) => {
  let s = l.say ?? l.text;
  for (const [a, b] of RESPELL) s = s.replace(a, b);
  return s.replace(/\s+/g, " ").trim();
};
const hash = (s: string) => crypto.createHash("md5").update(s).digest("hex").slice(0, 12);
const seeded = (s: string) => { let h = parseInt(hash(s).slice(0, 8), 16); return () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296); };
const N = (text: string, say?: string, o: Partial<Line> = {}): Line => ({ who: "N", text, say, ...o });
const txt = (b: string | { text: string }) => (typeof b === "string" ? b : b.text);
const sayx = (b: string | { text: string; say?: string }) => (typeof b === "string" ? undefined : b.say);

function expand(b: Beat, ep: Episode, state: { quiz: number }): { lines: Line[]; tail: number; extra: Partial<GBeat> } {
  switch (b.t) {
    case "title": return { lines: [N(`Episode ${ep.ep}. ${ep.title}.`, undefined, { cap: false })], tail: 0.9, extra: {} };
    case "quiz": {
      const intro = b.intro ?? (state.quiz === 0 ? "prev" : "rush");
      const ls: Line[] = [];
      if (intro === "prev") ls.push(N("Previously, on Buy or Die…", undefined, { cap: false, pause: 0.2 }));
      if (intro === "rush") ls.push({ who: "RUSH", text: "PAUSE THE MISSION!", say: "Pause the mission!", cap: false, pause: 0.15 });
      ls.push(N(b.q, b.say, { cap: false, pause: 5.4 }));
      ls.push(N(`${b.opts[0]}. ${b.why}`, b.sayWhy, { cap: false }));
      // The right answer (option 0) rotates evenly through the four slots; the wrong ones are shuffled around it.
      const r = seeded(b.q); const wrong = [1, 2, 3]; for (let i = 2; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [wrong[i], wrong[j]] = [wrong[j], wrong[i]]; }
      const slot = [2, 0, 3, 1, 0, 2, 1, 3][(state.quiz + ep.ep) % 8]; const order = [...wrong]; order.splice(slot, 0, 0);
      state.quiz++;
      return { lines: ls, tail: ep.boss ? 0.7 : 1.3, extra: { order, qIndex: state.quiz } };
    }
    case "term": {
      const ls: Line[] = [N(`${b.term}. ${b.def}`, b.say, { cap: false, pause: 0.35 })];
      for (const x of b.bullets ?? []) ls.push(N(txt(x), sayx(x), { cap: false, pause: 0.3 }));
      for (const a of b.after ?? []) ls.push(a);
      const more = (b.bullets?.length ?? 0) + (b.after?.length ?? 0);
      return { lines: ls, tail: more ? 2.0 : 3.6, extra: { chapter: b.term } };
    }
    case "scene": case "diagram": return { lines: b.lines, tail: b.tail ?? 0.5, extra: b.chapter ? { chapter: b.chapter } : {} };
    case "quote": return { lines: [N(`${b.text} ${b.by}.`, b.say, { cap: false, pause: 0.4 }), ...(b.after ?? [])], tail: 2.2, extra: { chapter: "Quote: " + b.by } };
    case "confuse": {
      const ls: Line[] = [N("Don't confuse these.", undefined, { cap: false, pause: 0.2 })];
      b.items.forEach((it, i) => ls.push(N(`${it.term}: ${it.def}${it.ex ? " Example: " + it.ex : ""}`, b.say?.[i], { cap: false, pause: 0.3 })));
      ls.push(N(b.hook, b.sayHook, { cap: false, pause: 0.5 }));
      for (const a of b.after ?? []) ls.push(a);
      return { lines: ls, tail: 2.2, extra: { chapter: "Don't confuse: " + b.items.map((i) => i.term).join(" vs ") } };
    }
    case "recap": return { lines: [N("Recap!", undefined, { cap: false, pause: 0.1 }), ...b.items.map((x) => N(txt(x), sayx(x), { cap: false, pause: 0.25 }))], tail: 0.6, extra: { chapter: "Recap" } };
    case "homework": return { lines: [N("Homework.", undefined, { cap: false, pause: 0.2 }), ...(b.list ? b.list.map((q, i) => N(q, `${i + 1}. ${q}`, { cap: false, pause: 0.4 })) : [N(b.q, undefined, { cap: false, pause: 0.4 })]), N("Pause. Write your answer by hand. Then check it against the model answer.", undefined, { cap: false })], tail: 6.5, extra: { chapter: "Homework" } };
    case "end": return { lines: [N(b.narr ?? b.next, undefined, { cap: false })], tail: 2.2, extra: {} };
  }
}

async function main() {
  const n = String(process.argv[2]).padStart(2, "0");
  const ep: Episode = (await import(`../src/episodes/ep${n}.ts`)).default;
  const adir = path.join(root, "public", "audio", `ep${n}`); fs.mkdirSync(adir, { recursive: true });
  const state = { quiz: 0 };
  const expanded = ep.beats.map((b) => ({ b, ...expand(b, ep, state) }));
  const jobs: any[] = [];
  for (const e of expanded) for (const l of e.lines) {
    const v = voices[l.who]; if (!v) throw new Error("no voice " + l.who);
    const say = sayOf(l); const id = hash(v.voice + v.rate + v.pitch + say);
    (l as any)._id = id; jobs.push({ text: say, voice: v.voice, rate: v.rate, pitch: v.pitch, out: path.join(adir, id + ".mp3") });
  }
  const jf = path.join(adir, "_jobs.json"); fs.writeFileSync(jf, JSON.stringify(jobs));
  execFileSync(path.join(root, "..", ".venv", "bin", "python"), [path.join(root, "scripts", "tts.py"), jf], { stdio: "inherit" });

  let cursor = 0; const beats: GBeat[] = []; const sfx: GEpisode["sfx"] = []; const mutes: [number, number][] = [];
  const chapters: string[] = []; let streak = 0;
  const f = (s: number) => Math.round(s * FPS);
  for (const e of expanded) {
    let t = e.b.t === "term" ? 0.45 : e.b.t === "title" ? 0.5 : e.b.t === "quiz" ? 0.35 : 0.3;
    const lines: GLine[] = []; let reveal: number | undefined;
    e.lines.forEach((l, i) => {
      const id = (l as any)._id; const words = JSON.parse(fs.readFileSync(path.join(adir, id + ".json"), "utf8"));
      const end = words.length ? words[words.length - 1].t + words[words.length - 1].d : 0.5;
      const dur = end + 0.12;
      lines.push({ who: l.who, text: l.text, file: `audio/ep${n}/${id}.mp3`, start: f(t), dur: f(dur), words: words.map((w: any) => ({ t: f(w.t), d: Math.max(1, f(w.d)) })), cap: l.cap !== false, pose: l.pose });
      if (e.b.t === "quiz" && i === e.lines.length - 2) { // countdown after the question
        const c0 = t + dur + 0.25; for (let k = 0; k < 5; k++) sfx.push({ n: "tick", at: cursor + f(c0 + k), v: 0.7 });
        mutes.push([cursor + f(c0 - 0.3), cursor + f(c0 + 5.1)]); reveal = f(c0 + 5.05);
        sfx.push({ n: "ding", at: cursor + reveal, v: 0.6 }); sfx.push({ n: "sparkle", at: cursor + reveal + 14, v: 0.35 });
        t = c0 + 5.15;
      } else t += dur + (l.pause ?? (l.who === "SAGE" ? 0.4 : 0.22));
    });
    const dur = f(t + e.tail);
    if (e.b.t === "quiz") streak++;
    if (e.b.t === "term" || e.b.t === "quote") sfx.push({ n: "pop", at: cursor + 4, v: 0.6 });
    else if (e.b.t === "title") sfx.push({ n: "slam", at: cursor + 8, v: 0.8 });
    else if (e.b.t === "confuse") sfx.push({ n: "slam", at: cursor + 4, v: 0.6 });
    else sfx.push({ n: "whoosh", at: cursor, v: 0.35 });
    if (e.b.t === "recap") lines.slice(1).forEach((l) => sfx.push({ n: "pop", at: cursor + l.start, v: 0.45 }));
    if (e.b.t === "scene" || e.b.t === "diagram") for (const s of e.b.sfx ?? []) sfx.push({ n: s.n, at: cursor + (lines[s.at]?.start ?? 0), v: 0.6 });
    const ch = (e.extra as any).chapter ?? (e.b.t === "quiz" ? `Quiz ${e.extra.qIndex}` : e.b.t === "title" ? "Title" : null);
    if (ch) { const s = Math.floor(cursor / FPS); chapters.push(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} ${ch}`); }
    beats.push({ ...(e.b as any), ...e.extra, start: cursor, dur, lines, streak, reveal });
    cursor += dur;
  }
  const out: GEpisode = { ep: ep.ep, title: ep.title, file: ep.file, accent: ep.accent, pose: ep.pose, boss: ep.boss, total: cursor, quizCount: state.quiz, beats, sfx, mutes };
  fs.writeFileSync(path.join(root, "src", "gen", `ep${n}.json`), JSON.stringify(out));
  const have = fs.readdirSync(path.join(root, "src", "gen")).filter((x) => /^ep\d\d\.json$/.test(x)).sort();
  fs.writeFileSync(path.join(root, "src", "gen", "index.ts"), have.map((x) => `import ${x.slice(0, 4)} from "./${x}";`).join("\n") + `\nexport const EPISODES: any[] = [${have.map((x) => x.slice(0, 4)).join(", ")}];\n`);
  fs.mkdirSync(path.join(root, "..", "renders"), { recursive: true });
  fs.writeFileSync(path.join(root, "..", "renders", `EP${n}_chapters.txt`), chapters.join("\n") + "\n");
  const narr = beats.flatMap((b) => b.lines).reduce((a, l) => { a[l.who] = (a[l.who] ?? 0) + l.dur; return a; }, {} as Record<string, number>);
  console.log(`EP${n}: ${(cursor / FPS / 60).toFixed(2)} min, ${beats.length} beats, ${jobs.length} lines. Voice seconds:`, Object.fromEntries(Object.entries(narr).map(([k, v]) => [k, Math.round(v / FPS)])));
}
main();
