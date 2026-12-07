import type { Episode } from "../types";
import { c, N, MO, RUSH, SAGE, VERA, PIX } from "./_h";

const ep: Episode = {
  ep: 10, title: "The Price of Sneakers", file: "EP10_The_Price_of_Sneakers", accent: "#3DF5A0", pose: "hold",
  beats: [
    { t: "quiz", q: "Harley-Davidson's tough, outdoorsy image fits which Aaker dimension?", opts: ["Ruggedness", "Sophistication", "Excitement", "Competence"], why: "Ruggedness: outdoorsy and tough." },
    { t: "quiz", intro: "none", q: "“Was €149, now €99” is which nudge?", say: "Was 149 euros, now 99 euros, is which nudge?", opts: ["Anchoring", "Default option", "Salience", "FOMO"], why: "The first number you see becomes the reference point." },
    { t: "title" },
    { t: "scene", bg: "hq", label: "THE MISSION", cast: [c("VERA", 330, "hold"), c("PIX", 1560, "pointUp", { flip: true }), c("MO", 1160, "shocked", { flip: true })],
      props: [{ k: "product", kind: "sneaker", color: "#3DF5A0", size: 380, x: 760, y: 560, at: -1 }, { k: "chip", text: "SKYDASH", x: 760, y: 330, at: -1, color: "#3DF5A0" }, { k: "big", text: "€ ?", size: 190, x: 760, y: 170, at: 0, delay: 30 }],
      lines: [VERA("Perfect product. One problem. What do we charge?"), PIX("Too high, Mo runs. Too low, Mo thinks they're fake!"), N("The lecturer was clear: you have to know these terms.")] },
    { t: "term", term: "PRICE PERCEPTION", def: "How consumers interpret and evaluate the price of a product or service.", icons: ["🏷️ €120", "🤔 “Is that a lot?”"], react: "MO", pose: "think" },
    { t: "term", term: "WILLINGNESS TO PAY (WTP)", def: "The maximum amount a consumer is willing to spend on a product or service.", say: "The maximum amount a consumer is willing to spend on a product or service.", icons: ["👛 max €110", "🚫 €120"], react: "MO", pose: "hold" },
    { t: "term", term: "PRICE SENSITIVITY", def: "How much changes in price influence a consumer's purchasing decisions.", icons: ["🏷️ +€5", "✋ “Nope!”"], react: "MO", pose: "shocked" },
    { t: "term", term: "PERCEIVED VALUE", def: "The consumer's subjective assessment of a product's benefits relative to its monetary and non-monetary costs.", icons: ["✨ benefits", "⚖️", "💶 €120", "🚌 40 min", "🧍 queue"], react: "SAGE", pose: "think",
      after: [SAGE("Not just the money. The time, the effort, the hassle… all on the scale.")] },
    { t: "quiz", q: "The maximum a consumer will spend on a product is…", opts: ["Willingness to pay", "Price sensitivity", "Perceived value", "Price perception"], why: "WTP: the maximum amount a consumer is willing to spend.", sayWhy: "Willingness to pay: the maximum amount a consumer is willing to spend." },

    { t: "scene", bg: "hq", label: "FOUR DOORS", cast: [c("VERA", 300, "point"), c("PIX", 1650, "pointUp", { flip: true })],
      props: [0, 1, 2, 3].map((i) => ({ k: "emoji", e: "🚪", size: 200, x: 660 + i * 220, y: 560, at: 0, delay: i * 6 })).concat([0, 1, 2, 3].map((i) => ({ k: "chip", text: String(i + 1), x: 660 + i * 220, y: 380, at: 0, delay: i * 6 + 4, color: "#3DF5A0" })) as any),
      lines: [VERA("So how do we find out what Mo will pay? Four traditional, non-brain approaches.")] },
    { t: "term", term: "TRADITIONAL & NON-BRAIN APPROACHES", size: 64, def: "Four ways to research price (Cerf & Garcia-Garcia, 2017).", say: "Four ways to research price. Source: Cerf and Garcia-Garcia, 2017.",
      bullets: [{ text: "1. Observational approach: sales and transaction data. 🧾", say: "One. Observational approach: sales and transaction data." }, { text: "2. Survey approach: direct price evaluation. 📋", say: "Two. Survey approach: direct price evaluation." }, { text: "3. Behavioural experiments & choice-based methods. 🛒", say: "Three. Behavioural experiments and choice-based methods." }, { text: "4. Implicit & physiological methods. 🫀", say: "Four. Implicit and physiological methods." }], react: "PIX", pose: "hold",
      after: [PIX("Door number two. Surveys. Two famous ones.")] },

    { t: "diagram", kind: "vanW", chapter: "Van Westendorp", data: { show: [1, 3, 5, 7], range: 8 }, tail: 2.2, cast: [c("PIX", 150, "point", { scale: 0.62, y: 1040 }), c("MO", 1790, "think", { scale: 0.62, y: 1040, flip: true })], sfx: [1, 3, 5, 7].map((i) => ({ n: "pop", at: i })).concat([{ n: "ding", at: 8 }]),
      lines: [PIX("At what price are Skydash too cheap, so you'd doubt the quality?"), MO("Forty euros!"), PIX("At what price are they cheap? A bargain?"), MO("Seventy!"), PIX("At what price are they getting expensive?"), MO("A hundred and ten…"), PIX("And at what price are they too expensive, so you'd never buy?"), MO("A hundred and fifty!"), N("Ask many people, and the curves cross. In between: the acceptable price range.")] },
    { t: "term", term: "VAN WESTENDORP PRICE SENSITIVITY METER", size: 64, def: "A survey method that asks 4 questions: at what price is the product too cheap, cheap (inexpensive), expensive, too expensive?", say: "A survey method that asks four questions: at what price is the product too cheap, cheap, or inexpensive, expensive, and too expensive?", bullets: ["Result: an acceptable price range."], icons: ["1 too cheap", "2 cheap", "3 expensive", "4 too expensive"], react: "PIX", pose: "pointUp" },
    { t: "diagram", kind: "gabor", chapter: "Gabor-Granger", data: { show: [0, 1, 2, 3], rev: 5 }, tail: 2.2, cast: [c("VERA", 150, "hold", { scale: 0.62, y: 1040 })], sfx: [{ n: "sparkle", at: 5 }],
      lines: [VERA("Would you buy at €80?", { say: "Would you buy at eighty euros?" }), VERA("At €100?", { say: "At a hundred?" }), VERA("€120?", { say: "A hundred and twenty?" }), VERA("€140?", { say: "A hundred and forty?" }), N("Fewer hands go up as the price rises. That's demand."), N("Multiply price by buyers: revenue rises, peaks, then falls."), VERA("The highest price most people still agree to pay. That's where the money is.")] },
    { t: "term", term: "GABOR-GRANGER", def: "A survey method that asks whether people would buy at different price points.", bullets: ["Result: estimated demand and the revenue-maximizing price.", "That's the highest price most people still agree to pay."], icons: ["€80 ✅", "€100 ✅", "€120 ✅", "€140 ❌"], react: "VERA", pose: "point" },
    { t: "confuse", items: [{ term: "VAN WESTENDORP", def: "4 questions: too cheap, cheap, expensive, too expensive.", ex: "Result: an acceptable RANGE.", icon: "↔️" }, { term: "GABOR-GRANGER", def: "“Would you buy at this price?” at several prices.", ex: "Result: the ONE revenue-maximizing price.", icon: "⭐" }], hook: "VAN = a RANGE. GABOR = the one GOLD price.", sayHook: "Van equals a range. Gabor equals the one gold price." },
    { t: "quiz", q: "Asking at what price a product is too cheap, cheap, expensive and too expensive is…", opts: ["Van Westendorp", "Gabor-Granger", "Observational approach", "Comparative pricing"], why: "Four questions give an acceptable price range." },

    { t: "scene", bg: "shop", label: "LAUNCH DAY", cast: [c("VERA", 420, "pointUp"), c("RUSH", 1450, "celebrate", { scale: 1.1 })], props: [{ k: "banner", text: "THE PSYCHOLOGY OF PRICING", x: 960, y: 250, at: 0, size: 60 }],
      lines: [VERA("Launch day. Five price tricks."), RUSH("I love tricks!")] },
    { t: "term", term: "CHARM PRICING", def: "Reduce the left digit by one: prices ending in 9 or 99.", bullets: ["€9.99 feels much less than €10.", "It works on irrational buying."], icons: ["€100 →", "€99.99"], react: "RUSH", pose: "celebrate",
      after: [RUSH("It's basically NINETY!", { say: "It's basically ninety!" })] },
    { t: "term", term: "PRESTIGE PRICING", def: "The opposite of charm pricing: round the figures so it feels premium.", bullets: ["$99.99 becomes $100."], icons: ["👑", "€200"], react: "VERA", pose: "smug" },
    { t: "term", term: "BOGOF", def: "Buy one, get one free.", icons: ["👟", "+", "👟", "= FREE"], react: "MO", pose: "celebrate" },
    { t: "term", term: "COMPARATIVE PRICING", def: "Offer two similar products at the same time and make one price much more attractive.", icons: ["SKYDASH €120", "SKYDASH PRO €118 ⭐"], react: "MO", pose: "point",
      after: [MO("Obviously Pro.")] },
    { t: "term", term: "VISUALLY HIGHLIGHT THE DIFFERENT PRICES", size: 70, def: "Show the old price next to the new one, with labels or bold type.", bullets: ["Customers feel they're getting a bargain and don't question the price drop."], icons: ["was €149", "NOW €119 🔥"], react: "RUSH", pose: "flare" },
    { t: "quiz", q: "A luxury brand prices at €500 instead of €499. That's…", say: "A luxury brand prices at 500 euros instead of 499. That's what?", opts: ["Prestige pricing", "Charm pricing", "BOGOF", "Comparative pricing"], why: "Rounded figures feel premium. The opposite of charm pricing." },
    { t: "recap", items: ["Price perception, WTP, price sensitivity, perceived value.", "Observational, survey, behavioural experiments, implicit and physiological.", { text: "Van Westendorp = range. Gabor-Granger = best price.", say: "Van Westendorp equals range. Gabor-Granger equals best price." }, { text: "Charm .99. Prestige rounded. BOGOF. Comparative. Highlight old vs new.", say: "Charm, ninety-nine. Prestige, rounded. Bogoff. Comparative. Highlight old versus new." }] },
    { t: "homework", q: "Compare Van Westendorp and Gabor-Granger: what does each ask and what does each tell the marketer?" },
    { t: "end", next: "The Final Boss.", narr: "Next time: the Final Boss." },
  ],
};
export default ep;
