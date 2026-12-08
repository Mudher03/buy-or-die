import type { Episode, Beat } from "../types";
import { c, moCrew, N, MO, RUSH, VERA } from "./_h";
import { STAGES } from "../diagrams/mind";
import { LEVELS } from "../diagrams/maslow";
import { ARCH, AAKER } from "../diagrams/brand";

const q = (qq: string, opts: string[], why: string): Beat => ({ t: "quiz", intro: "none", q: qq, opts, why });
const n = (s: string, pause = 0.3) => N(s, { cap: false, pause });
type It = { name: string; e: string; gag?: string; note?: string; sub?: string; say: string };
const list = (title: string, chapter: string, intro: string, items: It[], accent = "#FFD84D"): Beat => ({
  t: "diagram", kind: "list", chapter, tail: 1.2, data: { title, items, n0: 1, accent }, sfx: items.map((_, i) => ({ n: "pop", at: i + 1 })),
  lines: [N(intro), ...items.map((x) => n(x.say, 0.4))],
});

const ep: Episode = {
  ep: 12, title: "The Final Hour", file: "EP12_The_Final_Hour", accent: "#3DF5A0", pose: "panic",
  beats: [
    { t: "scene", bg: "class", label: "ONE HOUR LEFT", cast: [...moCrew(620, "panic", "flare", "worried"), c("VERA", 1480, "point", { flip: true })],
      props: [{ k: "emoji", e: "⏰", size: 200, x: 1020, y: 380, at: 0, wig: true }],
      lines: [MO("One hour! I remember nothing!"), VERA("You remember more than you think. The whole course, fast. Go.")] },
    { t: "title" },

    list("1 · THE IRRATIONAL BUYER", "The irrational buyer", "Part one. People don't buy like calculators.", [
      { name: "Homo economicus", e: "🧮", gag: "Rational. Knows everything.", note: "The old model. Wrong.", say: "Homo economicus: the old model. Fully rational, all-knowing. Wrong." },
      { name: "Homer economicus", e: "🛋️", gag: "Emotional. Guesses.", note: "How people really behave.", say: "Homer economicus: how people really behave. Not rational, with little thought for the future." },
      { name: "System 1", e: "⚡", gag: "Fast, automatic, emotional", note: "Guides most of our choices. 2+2", say: "System one: fast, automatic, emotional. It guides most of our choices." },
      { name: "System 2", e: "🐢", gag: "Slow, logical, effortful", note: "17×24", say: "System two: slow, logical, effortful." },
      { name: "Law of least effort", e: "😴", gag: "Pick what's easiest", say: "Law of least effort: people choose what seems to need the least effort." },
    ], "#FFB547"),
    list("3 NUMBERS TO KNOW", "Three numbers", "Three numbers. Multiple choice loves numbers.", [
      { name: "6,000–10,000", e: "📺", gag: "ads a day", say: "Six to ten thousand ads a day." },
      { name: "95%", e: "🧠", gag: "of purchase decisions are subconscious", note: "Zaltman, Harvard", say: "Ninety-five percent of purchase decisions are subconscious. That's Zaltman." },
      { name: "57,600", e: "⏱️", gag: "micro-decisions a day", say: "Fifty-seven thousand six hundred micro-decisions a day." },
    ], "#FFB547"),

    list("2 · NUDGES", "Nudges", "Part two. A nudge changes behavior without banning any option, and it's easy to avoid.", [
      { name: "Default", e: "☑️", gag: "Already ticked for you", note: "Eco-shipping pre-selected", say: "Default: the option is already selected." },
      { name: "Anchoring", e: "⚓", gag: "Was €149, now €99", note: "The first price sets the anchor", say: "Anchoring: was one forty-nine, now ninety-nine." },
      { name: "Salience", e: "🏷️", gag: "BEST VALUE badge", note: "Visual emphasis on one choice", say: "Salience: a badge or color pulls your eye." },
    ], "#3DF5A0"),
    q("A gym's checkout has the annual plan already ticked. Which nudge?", ["Default option", "Anchoring", "Salience", "BOGOF"], "It's pre-selected, and most people stick with it."),
    { t: "diagram", kind: "genTable", chapter: "Generations", data: { all: true, hi: 2, hiAt: 1 }, tail: 1.5,
      lines: [n("This table is unfinished in your notes, so look hard. Boomers are idealists. Gen X is competitive. Gen Y is oriented to self. Gen Z looks for truth."), n("The row to memorize is consumption. Boomers buy ideology. Gen X buys status. Gen Y buys experience. Gen Z buys uniqueness.")] },

    list("3 · FIVE TOOLS", "The five tools", "Part three. Five tools to understand customers.", [
      { name: "Avatar", e: "🪪", gag: "WHO they are", note: "A fictional customer profile", say: "Avatar: who they are. A fictional customer profile." },
      { name: "Customer journey map", e: "🗺️", gag: "STEPS over time", note: "And how they feel at each one", say: "Journey map: every step, and how they feel." },
      { name: "Value proposition canvas", e: "🎯", gag: "Two sides, six boxes", say: "Value proposition canvas: next slide." },
      { name: "Empathy map", e: "💗", gag: "Says, thinks, does, feels", say: "Empathy map: says, thinks, does, feels." },
      { name: "Neuromarketing", e: "👁️", gag: "Attention, emotion, memory", note: "Eye-tracking, facial coding", say: "Neuromarketing measures attention, emotion and memory. Think eye-tracking, and facial coding." },
    ], "#4DD9FF"),
    { t: "diagram", kind: "vpCanvas", chapter: "Value proposition canvas", data: { cust: 0, comp: 1 }, tail: 1.6, lines: [n("Customer side: jobs, pains, gains."), n("Company side: products and services, pain relievers, gain creators.")] },

    list("4 · SEGMENTATION", "Segmentation", "Part four. The lecturer said this is on the exam for sure. Five bases.", [
      { name: "Geographic", e: "📍", gag: "WHERE they are", say: "Geographic: where they are." },
      { name: "Demographic", e: "👤", gag: "Age, gender, income", say: "Demographic: age, gender, income, education." },
      { name: "Psychographic", e: "🧠", gag: "The MIND: values, interests, lifestyle", note: "Measured by AIO", say: "Psychographic: the mind. Values, interests, lifestyle." },
      { name: "Behavioral", e: "👛", gag: "The WALLET: how they buy", note: "Price sensitivity, discounts, loyalty", say: "Behavioral: the wallet. Price sensitivity, how often they buy, discounts, loyalty." },
      { name: "Technographic", e: "📱", gag: "iOS vs Android, apps", note: "Be specific!", say: "Technographic: their tech. Be specific. iPhone or Android, which apps." },
    ], "#B26CFF"),
    q("Targeting people who only buy when there's a discount is…", ["Behavioral", "Psychographic", "Demographic", "Technographic"], "Discounts are the wallet. Psychographic would be the mind."),

    { t: "diagram", kind: "percFlow", chapter: "Six stages of perception", data: { n0: 0 }, tail: 1.2, sfx: STAGES.map((_, i) => ({ n: "pop", at: i })),
      lines: ["Part five, perception. You smell cinnamon buns. That's the stimulus.", "It hits your nose: the receptors.", "Exposure: it reaches your senses.", "Attention: you focus, because you're hungry.", "Interpretation: fresh buns, I want one.", "Adaptation: you buy it, store it, or ignore it."].map((s) => n(s, 0.6)) },
    { t: "diagram", kind: "memBoxes", chapter: "Memory", tail: 1.5, data: { seq: [0, "gate", 1, "press", 2] },
      lines: [n("Memory. Sensory lasts about a second."), n("Attention moves it on."), n("Short-term holds five to nine chunks, for under twenty seconds."), n("Elaborative rehearsal, meaning you connect it to what you know, moves it on."), n("Long-term: unlimited.")] },
    q("What moves information from short-term to long-term memory?", ["Elaborative rehearsal", "Attention", "Decay", "Interference"], "Attention is the first gate. Elaborative rehearsal is the second."),
    { t: "diagram", kind: "percMap", chapter: "Perceptual map", data: { dots: 1, alt: 99, back: 0, gap: 2, move: 3 }, tail: 1.2,
      lines: [n("Next, a perceptual map. The axes are product attributes, like price and quality."), n("Find where you are in buyers' minds."), n("Find the gap where you want to be."), n("Then change price, quality or communication to move there.")] },

    list("5 RISKS + FIXES", "The five risks and fixes", "Five risks. Your notes are missing the fixes, so write these down.", [
      { name: "Monetary", e: "💶", sub: "Installments, leasing", gag: "Will I lose money?", note: "Fix: installments, leasing", say: "Monetary: will I lose money? Fix: installments or leasing." },
      { name: "Functional", e: "🔧", sub: "Guarantee, warranty", gag: "Will it work?", note: "Fix: guarantee, warranty", say: "Functional: will it work? Fix: a guarantee or warranty." },
      { name: "Physical", e: "🤕", sub: "Insurance, instructions", gag: "Will I get hurt?", note: "Fix: insurance, instructions, tutorials", say: "Physical: will I get hurt? Fix: insurance, instructions, tutorials." },
      { name: "Social", e: "👀", sub: "Social proof", gag: "What will people think?", note: "One possible fix: social proof", say: "Social: what will people think? One possible fix: social proof." },
      { name: "Psychological", e: "😔", sub: "You deserve it, money back", gag: "Will I feel guilty?", note: "One possible fix: “you deserve it”, money back", say: "Psychological: will I feel guilty? One possible fix: you deserve it, or money back." },
    ], "#FF7A3D"),
    q("A brand offers a two-year warranty. Which risk does it reduce?", ["Functional risk", "Physical risk", "Social risk", "Monetary risk"], "Warranty means: if it doesn't work, we fix it."),
    { t: "confuse", items: [{ term: "PRODUCT", def: "Interest in the product.", icon: "📦" }, { term: "MESSAGE", def: "Engagement with the ad.", icon: "📺" }, { term: "SITUATIONAL", def: "Engagement with the place.", icon: "🏬" }], hook: "Three types of INVOLVEMENT.", sayHook: "Those are the three types of involvement." },

    { t: "confuse", items: [{ term: "APPROACH-APPROACH", def: "Two good options.", ex: "Burger or kebab.", icon: "✅✅" }, { term: "APPROACH-AVOIDANCE", def: "You want it, and you don't.", ex: "Ice cream on a diet.", icon: "✅❌" }, { term: "AVOIDANCE-AVOIDANCE", def: "Two bad options.", ex: "Costly winter tires, or less safe all-season ones.", icon: "❌❌" }], hook: "Two yeses. A yes-but. Two nos." },
    { t: "diagram", kind: "maslow", chapter: "Maslow", data: { mode: "build" }, tail: 1.2, sfx: LEVELS.map((_, i) => ({ n: "slam", at: i })),
      lines: ["Maslow, from the bottom. Physiological, not psychological. Food and water.", "Safety: insurance, alarms.", "Belonging and love: clubs, social media.", "Esteem: cars, credit cards.", "Self-actualization: hobbies, travel, education."].map((s) => n(s, 0.5)) },
    { t: "confuse", items: [{ term: "DRIVE THEORY", def: "Discomfort PUSHES you.", ex: "A grumbling stomach.", icon: "👉" }, { term: "EXPECTANCY THEORY", def: "An expected reward PULLS you.", icon: "🧲" }], hook: "Drive pushes. Expectancy pulls." },

    { t: "diagram", kind: "aaker", chapter: "Aaker's five dimensions", data: { n0: 1 }, tail: 1.2, sfx: AAKER.map((_, i) => ({ n: "whoosh", at: i + 1 })),
      lines: [N("Now brands. Aaker's five: Some Elephants Can Sip Rum."), n("Sincerity: honest."), n("Excitement: daring. Pepsi."), n("Competence: reliable. Intel."), n("Sophistication: upper-class. Audi."), n("Ruggedness: tough. Harley-Davidson.")] },
    { t: "diagram", kind: "arch", chapter: "The 12 archetypes", data: { from: 0, count: 12 }, tail: 1, sfx: ARCH.map((_, i) => ({ n: "pop", at: i })),
      lines: ARCH.map((a, i) => n(`${i === 0 ? "Twelve archetypes. " : ""}${a[0].toLowerCase()}: ${a[2].toLowerCase()}.`, 0.5)) },
    { t: "confuse", items: [{ term: "AAKER", def: "5 adjectives. What the brand is LIKE.", icon: "🎭" }, { term: "ARCHETYPE", def: "12 characters. A promise, a desire, a fear.", icon: "🦸" }], hook: "Adjective = Aaker. Promise or fear = archetype.", sayHook: "Adjective means Aaker. Promise or fear means archetype." },
    q("“Promises belonging, fears standing out.” Which archetype?", ["Regular Guy", "Rebel", "Hero", "Sage"], "The Regular Guy wants to belong. Think IKEA."),
    { t: "term", term: "BRAND EQUITY", def: "How far a consumer holds strong, favorable and unique associations about a brand in memory.", bullets: ["Not just recognition!"], react: "VERA", pose: "point" },

    { t: "confuse", items: [{ term: "VAN WESTENDORP", def: "Too cheap, cheap, expensive, too expensive?", ex: "Gives a RANGE.", icon: "↔️" }, { term: "GABOR-GRANGER", def: "Would you buy at this price?", ex: "Gives the ONE best price.", icon: "⭐" }], hook: "VAN = range. GABOR = gold price.", sayHook: "Van gives a range. Gabor gives the gold price." },
    list("PRICE TERMS", "Price terms", "Last part: price.", [
      { name: "Price perception", e: "🤔", gag: "How you judge the price", say: "Price perception: how you interpret and evaluate a price." },
      { name: "Willingness to pay", e: "🖐️", gag: "The MAXIMUM you'd spend", say: "Willingness to pay: the maximum you'd spend." },
      { name: "Price sensitivity", e: "📉", gag: "How much price CHANGES affect you", say: "Price sensitivity: how much price changes affect your buying." },
      { name: "Perceived value", e: "⚖️", gag: "Benefits vs costs", note: "Money and non-money costs", say: "Perceived value: benefits compared to costs, including time and effort." },
    ], "#FFD84D"),
    list("PRICE TRICKS", "Price tricks", "And the tricks.", [
      { name: "Charm pricing", e: "✨", gag: "€9.99, not €10", say: "Charm: nine ninety-nine instead of ten. Feels cheaper." },
      { name: "Prestige pricing", e: "👑", gag: "$100, not $99.99", say: "Prestige: a round hundred. Feels premium." },
      { name: "BOGOF", e: "🎁", gag: "Buy one, get one free", say: "BOGOF: buy one, get one free." },
      { name: "Comparative pricing", e: "⚖️", gag: "Two similar products, one looks far better", say: "Comparative: two similar products, and one price looks much better." },
      { name: "Highlight the prices", e: "🏷️", gag: "Old price next to new", say: "And show the old price next to the new one." },
    ], "#FFD84D"),
    q("A luxury brand charges €500 instead of €499. That's…", ["Prestige pricing", "Charm pricing", "BOGOF", "Anchoring"], "Round numbers feel premium."),
    { t: "recap", items: ["Multiple choice first. Skip what you don't know.", "Use your five minutes of notes only on the ones you skipped.", "Open-ended: define it, give an example, say what the marketer does.", "Be specific. Name the term."] },
    { t: "scene", bg: "class", cast: [...moCrew(700, "celebrate", "celebrate", "proud"), c("VERA", 1450, "pointUp", { flip: true })], lines: [RUSH("We're ready!"), N("Now close this, and go play.")] },
    { t: "end", next: "Go pass that exam.", narr: "Go pass that exam." },
  ],
};
export default ep;
