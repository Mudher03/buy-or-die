import fs from "fs";
const out: any = {};
(async () => {
  for (const n of [1,2,3,4,5,6,7,8,9,10,11]) {
    const ep = (await import(`../src/episodes/ep${String(n).padStart(2,"0")}.ts`)).default;
    out[n] = { title: ep.title, terms: ep.beats.filter((b: any) => b.t === "term").map((b: any) => ({ term: b.term, def: b.def, small: b.small, bullets: (b.bullets ?? []).map((x: any) => typeof x === "string" ? x : x.text) })),
      confuse: ep.beats.filter((b: any) => b.t === "confuse").map((b: any) => ({ items: b.items.map((i: any) => [i.term, i.def, i.ex]), hook: b.hook })),
      recap: ep.beats.filter((b: any) => b.t === "recap").flatMap((b: any) => b.items.map((x: any) => typeof x === "string" ? x : x.text)),
      homework: ep.beats.filter((b: any) => b.t === "homework").map((b: any) => b.list ?? [b.q]).flat(),
      diagrams: ep.beats.filter((b: any) => b.t === "diagram").map((b: any) => b.kind) };
  }
  const d: any = {};
  for (const [f, names] of Object.entries({ risk: ["RISKS"], maslow: ["LEVELS"], brand: ["AAKER", "ARCH"], mind: ["STAGES", "MEM"], position: ["DIMS"], gens: ["GENS"] })) { const m = await import(`../src/diagrams/${f}.tsx`); for (const k of names as string[]) d[k] = m[k]; }
  out.data = d;
  fs.writeFileSync("/private/tmp/claude-501/s/252757035104/scratchpad/dump.json", JSON.stringify(out, null, 1));
})();
