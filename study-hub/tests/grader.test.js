// Grader validation. The grader must be strict: deliberately bad answers score 0 on the elements they
// break, and a perfect model answer scores full marks.
import { describe, it, expect } from "vitest";
import { TERMS, FR } from "../src/lib/content.js";
import { grade, rewrite, buildVocab, finalScore, vagueIn, similarity } from "../src/lib/grader.js";

const vocab = buildVocab(TERMS);
const g = (id, answer, ai) => grade(FR[id], answer, { vocab, ai });
const got = (r, id) => r.elements.find((e) => e.id === id).awarded;

describe("perfect answers", () => {
  for (const fr of Object.values(FR)) {
    it(`${fr.id}: the model answer scores full marks (${fr.maxPoints})`, () => {
      const r = g(fr.id, fr.modelAnswer);
      expect(r.elements.filter((e) => !e.awarded).map((e) => e.id)).toEqual([]);
      expect(r.points).toBe(fr.maxPoints);
      expect(r.flags).toEqual([]);
    });
  }
  it("every element is worth exactly 1 point and the maximum adds up", () => {
    for (const fr of Object.values(FR)) { expect(fr.elements.every((e) => e.points === 1)).toBe(true); if (!fr.pick) expect(fr.maxPoints).toBe(fr.elements.length); }
    expect(FR.V7.maxPoints).toBe(15); // 5 risks × (term, definition, marketer action)
  });
});

describe("vague answers", () => {
  it("a vague definition scores 0 and is flagged 'too vague: name the term'", () => {
    const r = g("V7", "Monetary: it is about money and stuff, fixed with installments.\nFunctional: various factors about it not working, etc.");
    expect(got(r, "V7.r-monetary.term")).toBe(true);
    expect(got(r, "V7.r-monetary.def")).toBe(false);
    expect(got(r, "V7.r-functional.def")).toBe(false);
    expect(r.elements.find((e) => e.id === "V7.r-monetary.def").reason).toBe("too vague: name the term");
    expect(r.flags.some((f) => f.type === "vague" && f.phrase === "stuff")).toBe(true);
    expect(r.flags.some((f) => f.type === "vague" && f.phrase === "various factors")).toBe(true);
  });
  it("an answer made only of vague phrases scores 0", () => {
    const r = g("X3", "There are various factors like technological things, demographic stuff and so on, etc.");
    expect(r.elements.filter((e) => e.kind !== "term" && e.awarded)).toEqual([]);
    expect(r.flags.length).toBeGreaterThan(0);
  });
  it("knows every banned phrase and does not misfire on normal words", () => {
    for (const p of ["things", "stuff", "etc.", "various factors", "technological things"]) expect(vagueIn(`It uses ${p}`)).toBeTruthy();
    expect(vagueIn("It makes communication faster and more emotional.")).toBeNull();
    expect(vagueIn("Nothing is free, and something clicks.")).toBeNull();
  });
});

describe("wrong term", () => {
  it("the right definition under the wrong name earns nothing for that item", () => {
    const r = g("X4", "Hedonic: buying rationally, you plan the purchase and focus on functional, tangible, objective attributes.");
    expect(got(r, "X4.utilitarian.term")).toBe(false);
    expect(got(r, "X4.utilitarian.def")).toBe(false); // definition only counts if the term is named
    expect(got(r, "X4.hedonic.def")).toBe(false); // and it is not the definition of hedonic
  });
  it("a definition with no term named scores 0", () => {
    const r = g("X13", "It is the set of traits people attribute to a product as if it were a person.");
    expect(r.points).toBe(0);
  });
});

describe("missing example", () => {
  it("definitions without examples lose every example point", () => {
    const r = g("X9", "Charm pricing: reduce the left digit by one, it works on irrational buying.\nPrestige pricing: round the figures so it feels premium.");
    expect(got(r, "X9.charm.def")).toBe(true);
    expect(got(r, "X9.prestige.def")).toBe(true);
    expect(got(r, "X9.charm.ex")).toBe(false);
    expect(got(r, "X9.prestige.ex")).toBe(false);
    expect(r.points).toBe(4);
  });
  it("psychographic vs behavioral with no examples", () => {
    const r = g("V4", "Psychographic groups people by values, beliefs and lifestyle. Behavioral groups people by loyalty and usage rate.");
    expect(got(r, "V4.psychographic.ex")).toBe(false);
    expect(got(r, "V4.behavioral.ex")).toBe(false);
  });
});

describe("same fix for every risk", () => {
  const same = ["Monetary", "Functional", "Physical", "Social", "Psychological"].map((x) => `${x} risk: the marketer should offer a guarantee`).join("\n");
  it("the repeated generic fix earns 1 point in total", () => {
    const r = g("V7", same);
    const acts = r.elements.filter((e) => e.kind === "action");
    expect(acts.filter((e) => e.awarded).length).toBeLessThanOrEqual(1);
    expect(r.flags.some((f) => f.type === "repeat" && f.count === 5)).toBe(true);
    expect(r.points).toBeLessThanOrEqual(6); // 5 names + at most 1 fix, no definitions
  });
  it("a fix that belongs to another risk does not count", () => {
    const r = g("V7", "Social risk: fear of how others judge you. Marketer: installments.");
    expect(got(r, "V7.r-social.act")).toBe(false);
  });
});

describe("typos", () => {
  it("one typo is forgiven, two on a long term", () => {
    expect(got(g("X4", "Utilitarien: buying rationally. Hedonik: buying on impulse."), "X4.utilitarian.term")).toBe(true);
    expect(got(g("X4", "Utilitarien: buying rationally. Hedonik: buying on impulse."), "X4.hedonic.term")).toBe(true);
    expect(got(g("V7", "Phsycological: guilt."), "V7.r-psychological.term")).toBe(true);
  });
  it("a typo that lands on a neighbouring term is never forgiven", () => {
    const r = g("X2", "Homer economicus: the old economics model, fully rational and all-knowing.");
    expect(got(r, "X2.homo.term")).toBe(false);
    expect(got(r, "X2.homo.def")).toBe(false);
    expect(got(r, "X2.homer.def")).toBe(false);
  });
  it("System 1 never counts as System 2", () => {
    const fr = Object.values(FR).find((f) => f.elements.some((e) => e.id.endsWith(".sys2.term")));
    const r = grade(fr, "System 1: slow, deliberate, logical and effortful.", { vocab });
    expect(r.elements.find((e) => e.id.endsWith(".sys2.term")).awarded).toBe(false);
    expect(r.elements.find((e) => e.id.endsWith(".sys2.def"))?.awarded ?? false).toBe(false);
  });
  it("too many typos is not the term", () => {
    expect(got(g("X4", "Utilaterrion: buying rationally."), "X4.utilitarian.term")).toBe(false);
  });
});

describe("the local AI judge", () => {
  const E = "X13.brandpers.def";
  it("is only believed when it quotes the answer word for word", () => {
    const a = "Brand personality: human characteristics we give a product.";
    expect(got(g("X13", a), E)).toBe(false);
    expect(got(g("X13", a, [{ element: E, awarded: true, quote: "human characteristics we give a product" }]), E)).toBe(true);
    expect(got(g("X13", a, [{ element: E, awarded: true, quote: "the set of human traits of a brand" }]), E)).toBe(false);
  });
  it("can never award a term point or rescue an unnamed term", () => {
    const a = "It is the human characteristics we give a product.";
    const r = g("X13", a, [{ element: "X13.brandpers.term", awarded: true, quote: "human characteristics" }, { element: E, awarded: true, quote: "human characteristics we give a product" }]);
    expect(got(r, "X13.brandpers.term")).toBe(false);
    expect(got(r, E)).toBe(false);
  });
  it("cannot award a vague quote", () => {
    const a = "Brand personality: traits and stuff of a brand etc.";
    expect(got(g("X13", a, [{ element: E, awarded: true, quote: "traits and stuff of a brand" }]), E)).toBe(false);
  });
});

describe("rewrite and score", () => {
  it("the full-marks rewrite of any answer really scores full marks", () => {
    for (const fr of Object.values(FR)) {
      for (const a of ["", "no idea", fr.modelAnswer.split("\n")[0]]) {
        const r = g(fr.id, a); const w = rewrite(fr, a, r, { vocab });
        expect(grade(fr, w.text, { vocab }).points).toBe(fr.maxPoints);
      }
    }
  });
  it("keeps the parts of my own answer that already earned full marks", () => {
    const mine = "Utilitarian means buying rationally and planning the purchase.";
    const w = rewrite(FR.X4, mine, g("X4", mine), { vocab });
    expect(w.text).toContain("planning the purchase");
    expect(w.keptOwn).toBe(1);
  });
  it("final score = 10 × (0.4 × MCQ% + 0.6 × FR%), one decimal", () => {
    expect(finalScore(20, 20, 30, 30).score).toBe(10);
    expect(finalScore(10, 20, 15, 30).score).toBe(5);
    expect(finalScore(16, 20, 21, 30).score).toBe(7.4);
    expect(finalScore(0, 20, 0, 30).score).toBe(0);
  });
  it("retype check is forgiving on case and punctuation only", () => {
    expect(similarity("Charm pricing: reduce the left digit.", "charm pricing reduce the left digit")).toBe(1);
    expect(similarity("Charm pricing: reduce the left digit.", "something else entirely")).toBeLessThan(0.5);
  });
});
