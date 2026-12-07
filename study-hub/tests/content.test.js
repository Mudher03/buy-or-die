// Content checks: everything comes from EXAM_CONTENT.md, every term is playable, no lettered options.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { C, TERMS, MCQ, MCQ_BY_ID, FR, T, gamesForTerm } from "../src/lib/content.js";

const norm = (s) => s.toLowerCase().replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\*\*|[`*_|>#]/g, " ").replace(/\s+/g, " ");
const source = norm(fs.readFileSync(path.resolve(__dirname, "../../EXAM_CONTENT.md"), "utf8"));

describe("content", () => {
  it("every definition part is word for word from EXAM_CONTENT.md", () => {
    const bad = [];
    for (const t of TERMS) for (const d of t.d || []) if (!source.includes(norm(d).trim())) bad.push(`${t.id}: ${d}`);
    expect(bad).toEqual([]);
  });
  it("every term appears in at least 2 games", () => {
    const thin = TERMS.map((t) => [t.id, gamesForTerm(t.id)]).filter(([, gs]) => gs.length < 2).map(([id, gs]) => `${id} (${gs.join(",") || "none"})`);
    expect(thin).toEqual([]);
  });
  it("no question uses lettered options, and every question has its answer and a why", () => {
    for (const q of MCQ) {
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.why && q.why.length > 8).toBe(true);
      for (const o of q.options) expect(/^\(?[A-Da-d][).:]\s/.test(o) || /^[A-D]$/.test(o)).toBe(false);
      expect(T[q.term]).toBeTruthy();
    }
  });
  it("7 tests, about 20 multiple choice and 3 to 4 free response each, getting harder, 6 and 7 timed", () => {
    expect(C.tests.length).toBe(7);
    const avg = (t) => t.mcq.reduce((s, id) => s + MCQ_BY_ID[id].diff, 0) / t.mcq.length;
    for (const t of C.tests) {
      expect(t.mcq.length).toBe(20); expect(new Set(t.mcq).size).toBe(20);
      expect(t.fr.length).toBeGreaterThanOrEqual(3); expect(t.fr.length).toBeLessThanOrEqual(4);
      for (const id of t.mcq) expect(MCQ_BY_ID[id]).toBeTruthy();
      for (const id of t.fr) expect(FR[id]).toBeTruthy();
    }
    for (let i = 1; i < 7; i++) expect(avg(C.tests[i])).toBeGreaterThanOrEqual(avg(C.tests[i - 1]));
    expect(C.tests[5].minutes).toBeGreaterThan(0); expect(C.tests[6].minutes).toBeGreaterThan(0);
    expect(C.tests.slice(0, 5).every((t) => !t.minutes)).toBe(true);
  });
  it("all 10 homework prompts are in the free-response bank with their model answers", () => {
    for (let i = 1; i <= 10; i++) { expect(FR["V" + i]).toBeTruthy(); expect(FR["V" + i].modelAnswer.length).toBeGreaterThan(40); }
  });
});

import { generateTest, validScenario } from "../src/lib/testgen.js";
import { grade, buildVocab } from "../src/lib/grader.js";
describe("AI test generator", () => {
  const vocab = buildVocab(TERMS);
  it("the code remix builds a full, valid test with no AI", async () => {
    const weak = ["r-social", "charm", "psychographic", "sys1", "decay", "a-sincerity", "mas-esteem", "utilitarian"];
    const t = await generateTest({ weakIds: weak });
    expect(t.by).toBe("remix");
    expect(t.mcq.length).toBe(20);
    expect(new Set(t.mcq.map((q) => q.id)).size).toBe(20);
    for (const q of t.mcq) { expect(T[q.term]).toBeTruthy(); expect(q.options).toContain(q.answer); expect(q.why.length).toBeGreaterThan(8); }
    expect(t.mcq.filter((q) => weak.includes(q.term)).length).toBeGreaterThanOrEqual(6);
    expect(t.fr.length).toBeGreaterThanOrEqual(3);
    for (const f of t.fr) { expect(f.elements.every((e) => e.points === 1)).toBe(true); expect(grade(f, f.modelAnswer, { vocab }).points).toBe(f.maxPoints); }
  });
  it("rejects model text that names the answer, another term, or new facts", () => {
    const t = T.charm;
    expect(validScenario(t, "Lena sees a jacket tagged at 49.99 instead of 50 and feels it is far cheaper. Which concept is this?")).toBeNull();
    expect(validScenario(t, "The shop uses charm pricing on a jacket so it feels cheaper to Lena. Which concept is this?")).toBe("names the answer");
    expect(validScenario(t, "Unlike prestige pricing, the tag shows a price that feels cheaper to Lena. Which concept is this?")).toBe("names another term");
    expect(validScenario(t, "Studies show 73% of shoppers fall for a tag like this one on a jacket. Which concept is this?")).toBeTruthy();
    expect(validScenario(t, "Too short")).toBe("length");
  });
  it("uses accepted AI scenarios and replaces rejected ones", async () => {
    const writer = async (items) => items.map((x, i) => ({ id: x.id, scenario: i % 2 ? `This is clearly ${x.name}, no doubt about it at all, right? Which concept is this?` : "A shopper named Lena stands in an invented store and reacts in a very particular way today. Which concept is this?" }));
    let asked = 0;
    const checker = async (qs) => qs.map((q, i) => { asked++; return { id: q.id, choice: i === 0 ? "unclear" : q.options.find((o) => o.definition === T[q.id.replace(/^g\d+-/, "")].def).name }; });
    const t = await generateTest({ weakIds: [], writer, checker });
    expect(asked).toBeGreaterThan(0);
    expect(t.mcq.length).toBe(20);
    expect(t.stats.ai).toBeGreaterThan(0); expect(t.stats.rejected).toBeGreaterThan(0);
    for (const q of t.mcq.filter((q) => q.src === "ai")) expect(q.prompt.toLowerCase()).not.toContain(T[q.term].name.toLowerCase());
  });
});
