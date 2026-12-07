import type { Episode } from "../types";
import { c, N, MO, RUSH, SAGE, VERA, PIX } from "./_h";
import { DIMS } from "../diagrams/position";

const ep: Episode = {
  ep: 6, title: "Vera's Map of Your Mind", file: "EP06_Veras_Map_of_Your_Mind", accent: "#FFD84D", pose: "think",
  beats: [
    { t: "quiz", q: "Which stage of perception comes right before adaptation?", opts: ["Interpretation", "Attention", "Exposure", "Sensory receptors"], why: "Exposure, attention, interpretation, then adaptation." },
    { t: "quiz", intro: "none", q: "What moves information from short-term to long-term memory?", opts: ["Elaborative rehearsal", "The attention gate", "Interference", "Chunking"], why: "Think about the meaning and connect it to what you know." },
    { t: "title" },
    { t: "scene", bg: "hq", label: "NEW CLIENT", cast: [c("VERA", 360, "hold"), c("MO", 1560, "think", { flip: true })],
      props: [{ k: "product", kind: "can", color: "#FFD84D", size: 320, face: true, x: 960, y: 600, at: -1 }, { k: "chip", text: "ZAP · nobody buys it", x: 960, y: 330, at: 0 }, ...[0, 1, 2, 3, 4, 5].map((i) => ({ k: "emoji", e: "🥫", size: 90, x: 620 + (i % 3) * 110 + (i > 2 ? 420 : 0), y: 770, at: 0, delay: 10 + i * 4 }))],
      lines: [N("A new client walks into the Agency: ZAP, an energy drink nobody buys."), VERA("ZAP's problem isn't the drink. It's where ZAP lives in Mo's head.")] },
    { t: "scene", bg: "brain", label: "INSIDE MO'S HEAD", cast: [c("RUSH", 420, "panic", { scale: 1.1 }), c("SAGE", 1480, "worried", { scale: 1.1, flip: true })],
      props: [{ k: "emoji", e: "🥫", size: 120, x: 760, y: 420, at: 0, rot: 30 }, { k: "emoji", e: "🥫", size: 120, x: 1100, y: 620, at: 0, delay: 6, rot: -50 }, { k: "emoji", e: "🥫", size: 120, x: 940, y: 300, at: 0, delay: 12, rot: 100 }, { k: "product", kind: "can", color: "#FFD84D", size: 150, face: true, x: 960, y: 760, at: 1 }, { k: "bubble", text: "which one is ZAP again?", x: 1100, y: 190, at: 1, w: 520 }],
      lines: [N("Inside Mo's brain, the drinks are scattered around like furniture in a messy room."), MO("Wait… which one is ZAP again?", { pose: "think" })] },
    { t: "term", term: "PERCEPTUAL POSITIONING", def: "How marketers place a brand in consumers' minds.", icons: ["🧠", "📍", "🥫"], react: "VERA", pose: "point",
      after: [SAGE("In my head, every brand has an address.")] },
    { t: "confuse", items: [{ term: "FUNCTIONAL ATTRIBUTES", def: "Features, price.", ex: "Caffeine 80 mg, €1.49.", icon: "⚙️" }, { term: "SYMBOLIC ATTRIBUTES", def: "Image, and what it says about us.", ex: "“Makes me look like a gamer.”", icon: "✨" }], hook: "A brand is perceived through both." },

    { t: "scene", bg: "shop", label: "ONE CAN, TWO SIDES", cast: [c("MO", 960, "hold")],
      props: [{ k: "card", title: "⚙️ FUNCTIONAL", items: ["Caffeine: 80 mg", "Price: €1.49"], color: "#4DD9FF", w: 520, x: 380, y: 430, at: 0 }, { k: "card", title: "✨ SYMBOLIC", items: ["“Makes me look", "like a gamer.”"], color: "#FF6CCB", w: 520, x: 1540, y: 430, at: 1 }],
      lines: [N("One side of the can: the specs. Caffeine, price."), N("The other side: the image. What drinking it says about me."), MO("So I'm buying a drink… and a personality?", { pose: "shocked" })] },
    { t: "scene", bg: "hq", cast: [c("VERA", 500, "pointUp"), c("PIX", 1400, "hold", { flip: true })], props: [{ k: "emoji", e: "🎰", size: 280, x: 960, y: 480, at: 0, wig: true }],
      lines: [VERA("To carve out a position, a brand can play on eight dimensions.")] },
    { t: "diagram", kind: "posDims", chapter: "The 8 positioning dimensions", data: { n0: 0 }, tail: 1.4, sfx: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ n: "pop", at: i })),
      lines: DIMS.map((m, i) => N(`${["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"][i]}: ${m.name.toLowerCase()}. ${m.ad} ${m.note}`, { cap: false, pause: 0.9 })) },
    { t: "scene", bg: "plain", cast: [c("PIX", 1650, "pointUp", { flip: true })], props: [{ k: "banner", text: "Lazy People Always Pick Cheap Over Useful Quality", x: 900, y: 240, at: 1, size: 54, color: "#FFD84D", ink: "#12101F" }, { k: "text", text: "Lifestyle · Price leadership · Attributes · Product class · Competitors · Occasions · Users · Quality", x: 860, y: 480, at: 0, size: 46, w: 1300 }, { k: "emoji", e: "🛋️", size: 200, x: 500, y: 760, at: 1, delay: 10 }],
      lines: [PIX("Lifestyle, price leadership, attributes, product class, competitors, occasions, users, quality. Eight levers!"), N("Memory trick: Lazy People Always Pick Cheap Over Useful Quality.")] },
    { t: "quiz", q: "“The exam-night drink” positions ZAP by…", say: "The exam-night drink positions ZAP by what?", opts: ["Occasions", "Users", "Lifestyle", "Quality"], why: "It's tied to a specific moment." },

    { t: "term", term: "PERCEPTUAL MAP", def: "“Perceptual maps measure the way products are positioned in the minds of consumers and show these perceptions on a graph whose axes are formed by product attributes.”", small: "Kardes, Cronley & Cline, 2011", say: "Perceptual maps measure the way products are positioned in the minds of consumers, and show these perceptions on a graph whose axes are formed by product attributes. Kardes, Cronley and Cline, 2011.", react: "VERA", pose: "hold" },
    { t: "term", term: "PERCEPTUAL MAP · definition 2", size: 80, def: "“A perceptual map represents customer perceptions and preferences spatially by means of a visual display.”", small: "Ferrell & Hartline, 2008", say: "A perceptual map represents customer perceptions and preferences spatially, by means of a visual display. Ferrell and Hartline, 2008.", react: "PIX", pose: "pointUp" },
    { t: "diagram", kind: "percMap", chapter: "Using a perceptual map", data: { dots: 1, alt: 2, back: 3, gap: 4, move: 5 }, tail: 1.6, cast: [c("VERA", 300, "point", { scale: 0.95, y: 900 }), c("RUSH", 300, "celebrate", { scale: 0.6, y: 380, at: 6 })], sfx: [{ n: "pop", at: 1 }, { n: "whoosh", at: 2 }, { n: "sparkle", at: 4 }, { n: "ding", at: 6 }],
      lines: [VERA("A map with an X and a Y axis. Here: price, and quality."), N("Drop in the brands. ZAP is squished in the crowded corner."), VERA("The axes can be anything: price and quality, sugar and price, sugar and taste."), VERA("Step one: find where you are in buyers' minds."), VERA("Step two: find where you want to be."), VERA("Step three: use tactics to move there."), RUSH("ZAP is MOVING!", { say: "Zap is moving!" })] },
    { t: "quiz", q: "What forms the axes of a perceptual map?", opts: ["Product attributes", "Sales figures", "Generations", "Memory types"], why: "A graph whose axes are formed by product attributes." },
    { t: "quiz", q: "“Made for gamers” positions a brand by…", say: "Made for gamers positions a brand by what?", opts: ["Users", "Occasions", "Competitors", "Product class"], why: "It's tied to a specific type of user." },
    { t: "recap", items: ["Positioning: your place in the mind.", "Functional attributes plus symbolic attributes.", "Eight dimensions: Lazy People Always Pick Cheap Over Useful Quality.", "Perceptual map: attributes on the axes. Find where you are, find where you want to be, move."] },
    { t: "homework", q: "What is a perceptual map and how would a brand use it to reposition?" },
    { t: "end", next: "Mo tries to buy a car.", narr: "Next time: Mo tries to buy a car." },
  ],
};
export default ep;
