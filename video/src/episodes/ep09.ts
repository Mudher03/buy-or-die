import type { Episode, Line } from "../types";
import { c, N, MO, SAGE, VERA, PIX, say } from "./_h";
import { AAKER, ARCH } from "../diagrams/brand";

const STRIDE = say("STRIDE");
const archLine = (a: string[], extra: Partial<Line> = {}): Line => N(`The ${a[0].toLowerCase()}${a[1] ? `, also called the ${a[1].toLowerCase().replace(" / ", " or ")}` : ""}. Promises ${a[2].toLowerCase()}. Desire: ${a[3].toLowerCase()}. Fear: ${a[4].toLowerCase()}.${a[5] ? ` Example: ${a[5].replace(", ", " and ")}.` : ""}`, { cap: false, pause: 0.45, ...extra });
const ep: Episode = {
  ep: 9, title: "Brands Come Alive", file: "EP09_Brands_Come_Alive", accent: "#FF6CCB", pose: "sleep",
  beats: [
    { t: "quiz", q: "Choosing between two holidays you'd both love is…", opts: ["Approach-approach", "Approach-avoidance", "Avoidance-avoidance", "Hedonic motive"], why: "Two desirable alternatives." },
    { t: "quiz", intro: "none", q: "Offering a 3-year warranty reduces…", say: "Offering a three-year warranty reduces what?", opts: ["Functional risk", "Monetary risk", "Social risk", "Psychological risk"], why: "Will it do the job? Guarantee or warranty." },
    { t: "title" },
    { t: "scene", bg: "room", label: "MIDNIGHT", cast: [c("MO", 420, "sleep", { y: 800 }), c("VERA", 1720, "hold", { at: 2, flip: true })], sfx: [{ n: "pop", at: 0 }, { n: "sparkle", at: 1 }],
      props: [{ k: "product", kind: "sneaker", color: "#FFD84D", size: 260, face: true, x: 860, y: 760, at: 0 }, { k: "product", kind: "hoodie", color: "#8B5A2B", size: 230, face: true, x: 1120, y: 560, at: 0, delay: 12 }, { k: "product", kind: "can", color: "#FF4D4D", size: 200, face: true, x: 1340, y: 760, at: 0, delay: 24 }, { k: "product", kind: "box", color: "#FFD84D", size: 220, face: true, x: 1540, y: 540, at: 0, delay: 36 },
        { k: "chip", text: "STRIDE", x: 860, y: 600, at: 1, size: 32 }, { k: "chip", text: "NORTHLINE", x: 1120, y: 400, at: 1, size: 32, color: "#C9A27A" }, { k: "chip", text: "ZAP", x: 1340, y: 610, at: 1, size: 32, color: "#FF4D4D", dark: true }, { k: "chip", text: "SUNNY OATS", x: 1540, y: 380, at: 1, size: 32 }],
      lines: [N("Midnight. Mo is asleep. And his stuff… wakes up."), STRIDE("Finally. I've been a shoe all day."), VERA("This is what great brands do. People talk about them like they're people.")] },
    { t: "term", term: "BRAND PERSONALITY", def: "The set of traits people attribute to a product as if it were a person.", icons: ["👟 = 😎", "🥣 = 😊"], react: "VERA", pose: "point",
      after: [VERA("A distinctive personality makes a product stand out, and builds years of loyalty."), MO("Sunny Oats is… wholesome… zzz.", { pose: "sleep" })] },
    { t: "term", term: "BRAND EQUITY", def: "How far a consumer holds strong, favorable and unique associations about a brand in memory.", icons: ["💪 strong", "👍 favorable", "🦄 unique"], react: "SAGE", pose: "think",
      after: [SAGE("Strong. Favorable. Unique. Three words.", { pose: "whisper" })] },

    { t: "diagram", kind: "aaker", chapter: "Aaker's 5 dimensions", data: { n0: 1 }, tail: 1.6, sfx: [1, 2, 3, 4, 5].map((i) => ({ n: "whoosh", at: i })),
      lines: [N("Researcher Jennifer Aaker found five dimensions of brand personality.", { pause: 0.3 }), ...AAKER.map((a, i) => N(`${["One", "Two", "Three", "Four", "Five"][i]}: ${a.name.toLowerCase()}. ${a.facets.join(", ")}.${a.ex ? ` Example: ${a.ex.replace(/[“”()]/g, "").replace("Audi, BMW", "Audi and B M W").replace("Pepsi young", "Pepsi, young")}.` : ""}`, { cap: false, pause: 0.5 }))] },
    { t: "diagram", kind: "aaker", data: { all: true, paint: 1 }, tail: 1.2, cast: [],
      lines: [N("A brand is usually dominated by one dimension."), VERA("Personality comes first, then color. Brown suits rugged, purple suits sophisticated, red suits exciting.")] },
    { t: "scene", bg: "plain", cast: [c("PIX", 1650, "pointUp", { flip: true })], props: [{ k: "emoji", e: "🐘", size: 300, x: 420, y: 560, at: 0, wig: true }, { k: "emoji", e: "🥃", size: 150, x: 700, y: 640, at: 0, delay: 14 }, { k: "banner", text: "Some Elephants Can Sip Rum", x: 900, y: 200, at: 0, size: 72, color: "#FF6CCB", ink: "#12101F" }, { k: "text", text: "Sincerity · Excitement · Competence · Sophistication · Ruggedness", x: 900, y: 330, at: 1, size: 40, w: 1500 }],
      lines: [PIX("Memory trick: Some Elephants Can Sip Rum!"), N("Sincerity, excitement, competence, sophistication, ruggedness.")] },
    { t: "quiz", q: "Harley-Davidson's “tough, outdoorsy” image fits which Aaker dimension?", opts: ["Ruggedness", "Sophistication", "Excitement", "Competence"], why: "Ruggedness: outdoorsy, tough." },

    { t: "term", term: "BRAND ARCHETYPE", def: "One of 12 Jungian character types that a brand's identity can mirror.", say: "One of twelve Yoong-ian character types that a brand's identity can mirror.",
      bullets: ["Why: communication with customers gets clearer and faster, because the brand mirrors their hopes.", "How to identify one: its core desire, its fear, what it promises and how it talks."], icons: ["❤️ DESIRE", "😨 FEAR", "🤝 PROMISE", "🗣️ TONE"], react: "VERA", pose: "pointUp" },
    { t: "scene", bg: "class", cast: [c("PIX", 420, "hold"), c("MO", 1380, "celebrate", { flip: true })], props: [{ k: "phonecheck", rows: [["Desire?", true], ["Fear?", true], ["Promise?", true], ["Tone?", true]], x: 900, y: 420, at: 0 }, { k: "banner", text: "CARREFOUR → THE NURTURER", x: 960, y: 170, at: 0, delay: 70, size: 54, color: "#FF9EC4", ink: "#12101F" }],
      lines: [PIX("Mo did exactly this in class. He ran an archetype quiz on Carrefour and got… the Nurturer!")] },
    { t: "diagram", kind: "arch", chapter: "The 12 archetypes", data: { from: 0, count: 6 }, tail: 0.8, sfx: [0, 1, 2, 3, 4, 5].map((i) => ({ n: "pop", at: i })), lines: ARCH.slice(0, 6).map((a) => archLine(a)) },
    { t: "diagram", kind: "arch", data: { from: 6, count: 6, glow: 3, glowAt: 6 }, tail: 2.2, sfx: [0, 1, 2, 3, 4, 5].map((i) => ({ n: "pop", at: i })).concat([{ n: "ding", at: 6 }]), lines: [...ARCH.slice(6).map((a) => archLine(a)), N("Twelve characters. And Mo's Carrefour result: the Nurturer.", { cap: false })] },
    { t: "scene", bg: "class", label: "TRUE STORY FROM CLASS", cast: [c("VERA", 380, "point"), c("STUDENT", 1500, "think", { flip: true, at: 1 }), c("COUSIN", 1730, "sad", { flip: true, at: 1 })],
      props: [{ k: "emoji", e: "🦉", size: 240, x: 960, y: 400, at: 0, until: 1 }, { k: "chip", text: "SAGE · 20 YEARS", x: 960, y: 220, at: 0, until: 1, color: "#4DD9FF" }, { k: "emoji", e: "🃏", size: 240, x: 960, y: 400, at: 1, wig: true }, { k: "chip", text: "NOW: JESTER?!", x: 960, y: 220, at: 1, color: "#9BE564" }, { k: "emoji", e: "❓", size: 110, x: 1610, y: 380, at: 2 }],
      lines: [VERA("True story from class: a brand was a wise guy, a Sage, for twenty years."), VERA("Now it's switching to a Joker. A Jester."), VERA("The lecturer doubts it will work. Loyal customers came for the Sage.")] },
    { t: "confuse", items: [{ term: "AAKER DIMENSION", def: "A personality TRAIT. There are 5.", ex: "Sincere, exciting, competent, sophisticated, rugged.", icon: "🖐️" }, { term: "ARCHETYPE", def: "A CHARACTER with a story. There are 12.", ex: "Hero, Sage, Rebel… each with a desire, a fear and a promise.", icon: "🎭" }], hook: "Traits vs characters. 5 vs 12.", sayHook: "Traits versus characters. Five versus twelve." },
    { t: "quiz", q: "Which archetype promises belonging and fears standing out?", opts: ["Regular Guy", "Rebel", "Hero", "Sage"], why: "The Everyman: desire to belong. Example: IKEA." },
    { t: "quiz", q: "Strong, favorable and unique associations about a brand in memory are…", opts: ["Brand equity", "Brand personality", "Brand archetype", "Perceived value"], why: "Strong. Favorable. Unique." },
    { t: "scene", bg: "sunset", cast: [c("MO", 520, "think")], props: [{ k: "product", kind: "box", color: "#FFD84D", size: 300, x: 1250, y: 620, at: -1 }],
      lines: [N("Sunrise. The products freeze back into objects."), MO("…I'm watching you, cereal.", { pose: "whisper" })] },
    { t: "recap", items: ["Brand personality: traits, as if it were a person.", "Brand equity: strong, favorable, unique associations.", "Aaker: Sincerity, Excitement, Competence, Sophistication, Ruggedness.", "Archetypes: 12 characters. Desire, fear, promise, tone."] },
    { t: "homework", q: "What is a brand archetype, why do marketers use it, and how would you identify one for a brand?" },
    { t: "end", next: "The Agency prices Mo's dream sneakers.", narr: "Next time: the Agency prices Mo's dream sneakers." },
  ],
};
export default ep;
