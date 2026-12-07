import type { Episode, Beat, Line } from "../types";
import { c, moCrew, N, MO, RUSH, SAGE, VERA, PIX } from "./_h";

const risk = (i: number, name: string, rows: string[], story: Beat, fixLine: Line, sayRows: string[], maybe = false): Beat[] => [
  story,
  { t: "diagram", kind: "riskCard", chapter: name, tail: 2.6, data: { i, rows, maybe }, cast: [],
    lines: [N(name + ".", { cap: false, pause: 0.3 }), N("At stake: " + sayRows[0], { cap: false, pause: 0.3 }), N("Most sensitive: " + sayRows[1], { cap: false, pause: 0.3 }), N("Riskiest purchases: " + sayRows[2], { cap: false, pause: 0.35 }), N((maybe ? "One possible fix: " : "The marketer's fix: ") + sayRows[3], { cap: false, pause: 0.3 }), fixLine] },
];

const ep: Episode = {
  ep: 7, title: "Mo Buys a Car (and Panics)", file: "EP07_Mo_Buys_a_Car_and_Panics", accent: "#FF7A3D", pose: "panic",
  beats: [
    { t: "quiz", q: "“The exam-night drink” is positioning by…", say: "The exam-night drink is positioning by what?", opts: ["Occasions", "Users", "Quality", "Lifestyle"], why: "It ties the brand to a specific moment." },
    { t: "quiz", intro: "none", q: "Psychographic segmentation looks at…", opts: ["Values, interests and lifestyle", "How often people buy", "Location", "Which phone people use"], why: "Psycho = the mind: who they are inside.", sayWhy: "Values, interests and lifestyle. Psycho equals the mind: who they are inside." },
    { t: "title" },
    { t: "scene", bg: "shop", label: "TWO PURCHASES", cast: [c("MO", 420, "sleep"), c("MO", 1480, "panic", { at: 1 })],
      props: [{ k: "split", x: 960, y: 480, at: -1 }, { k: "emoji", e: "🍬", size: 150, x: 660, y: 560, at: 0 }, { k: "chip", text: "GUM · 1 SECOND", x: 480, y: 280, at: 0, color: "#3DF5A0" },
        { k: "emoji", e: "🚗", size: 190, x: 1180, y: 600, at: 1 }, { k: "chip", text: "CAR · 14 BROWSER TABS", x: 1440, y: 280, at: 1, color: "#FF4D4D" }, { k: "emoji", e: "💻", size: 110, x: 1760, y: 520, at: 1, delay: 12 }],
      lines: [N("Mo buys gum. One second. Eyes half closed."), N("Mo buys a car. Fourteen browser tabs. Sweating."), MO("Why is this one so HARD?!", { pose: "panic" })] },
    { t: "term", term: "INVOLVEMENT", def: "A person's perceived relevance of an object, based on their needs, values and interests.", react: "VERA", pose: "hold", icons: ["🎯 needs", "💎 values", "⭐ interests"],
      after: [VERA("Gum? Zero involvement. A car? Mo is very involved. There are three types.")] },
    { t: "term", term: "PRODUCT INVOLVEMENT", def: "The consumer's level of interest in a particular product.", bullets: ["It's higher when perceived risk is high.", "Raise it with: mass customization, DIY (the “IKEA effect”), co-creation, gamification."], icons: ["🎨", "🔧", "🤝", "🎮"], react: "MO", pose: "think" },
    { t: "term", term: "MESSAGE INVOLVEMENT", def: "Engagement with a marketing message, like a story or narrative.", bullets: ["Raise it with: novel stimuli (sudden silence), prominent stimuli (loud music, fast action), celebrity endorsers, valuable content.", "Also: new media (P&G printed trivia on Pringles chips), getting people to imagine using the product, and spectacles."], icons: ["🤫", "🔊", "🌟", "📺", "💭", "🎪"], react: "VERA", pose: "point" },
    { t: "term", term: "SITUATIONAL INVOLVEMENT", def: "Engagement with the place or setting where people buy and consume, like a store or website.", bullets: ["Raise it with: personalization, high-tech, subscription boxes."], icons: ["🏬", "🌐", "🤖", "📦"], react: "PIX", pose: "pointUp" },
    { t: "quiz", q: "Interest in a story-driven ad is…", opts: ["Message involvement", "Product involvement", "Situational involvement", "Price sensitivity"], why: "It's engagement with the marketing message itself: the story." },

    { t: "diagram", kind: "riskIntro", label: "THE FIVE FEARS", chapter: "The 5 perceived risks", cast: [...moCrew(240, "shocked", "flare", "worried")], sfx: [{ n: "scratch", at: 1 }],
      lines: [RUSH("A CAR! SHINY! BUY IT!", { say: "A car! Shiny! Buy it!" }), N("Every big purchase comes with five fears. Students got this wrong on the midterm, so lock it in.")] },

    ...risk(0, "Monetary, or financial, risk", ["Money and property.", "People with relatively little income and wealth.", "High-ticket items (a car, a university degree).", "Installments, leasing."],
      { t: "scene", bg: "street", cast: [...moCrew(500, "think", "neutral", "worried")], props: [{ k: "emoji", e: "🏦", size: 170, x: 1250, y: 420, at: 0 }, { k: "tag", price: "€30,000", x: 1300, y: 640, at: 0, size: 100 }, { k: "bubble", text: "rent? phone? noodles?", x: 900, y: 260, at: 0, delay: 40 }],
        lines: [MO("I have exactly thirty thousand euros. What if something else comes up tomorrow?", { pose: "panic" })] },
      VERA("Pay monthly, Mo. Tiny pieces.", { cap: true }), ["money and property.", "people with relatively little income and wealth.", "high-ticket items, like a car or a university degree.", "installments and leasing."]),
    ...risk(1, "Functional, or performance, risk", ["Other ways of doing the job or meeting the need.", "Practical consumers.", "Products whose purchase and use need the buyer's exclusive commitment.", "Guarantee, warranty."],
      { t: "scene", bg: "street", cast: [...moCrew(500, "sad", "sad", "worried")], props: [{ k: "product", kind: "car", color: "#8A84A8", size: 420, x: 1320, y: 640, at: 0 }, { k: "emoji", e: "💥", size: 150, x: 1180, y: 480, at: 0, delay: 16 }, { k: "emoji", e: "💨", size: 130, x: 1500, y: 460, at: 0, delay: 26, float: true }],
        lines: [MO("What if it breaks down on day two? Then I have no car AND no money.", { pose: "panic" })] },
      PIX("Stamped! Three-year warranty.", { cap: true }), ["other ways of doing the job or meeting the need.", "practical consumers.", "products whose purchase and use need the buyer's exclusive commitment.", "a guarantee or a warranty."]),
    ...risk(2, "Physical, or safety, risk", ["Physical vigor, health and vitality.", "The elderly, frail or ill.", "Mechanical or electrical goods (vehicles, flammables), drugs and medical treatment, food and drink.", "Insurance, clear safety instructions, video tutorials, courses."],
      { t: "scene", bg: "street", cast: [...moCrew(500, "shocked", "flare", "worried")], props: [{ k: "emoji", e: "🏍️", size: 220, x: 1180, y: 600, at: 0 }, { k: "emoji", e: "🪚", size: 170, x: 1560, y: 620, at: 0, delay: 20 }, { k: "bubble", text: "🚲 fell off. Standing still.", x: 960, y: 250, at: 0, delay: 50 }],
        lines: [MO("A motorbike? A chainsaw? I once fell off a bicycle. While it was parked.", { pose: "panic" })] },
      SAGE("Read the instructions. Twice.", { cap: true }), ["physical vigor, health and vitality.", "the elderly, frail or ill.", "mechanical or electrical goods like vehicles and flammables, drugs and medical treatment, food and drink.", "insurance, clear safety instructions, video tutorials and courses."]),
    ...risk(3, "Social risk", ["Self-esteem and self-confidence.", "The insecure and uncertain.", "Socially visible or symbolic goods: clothes, jewelry, cars, homes, sports equipment.", "Social proof and reassuring messaging."],
      { t: "scene", bg: "shop", cast: [c("MO", 520, "sad"), c("STUDENT", 1300, "angry", { flip: true }), c("COUSIN", 1600, "angry", { flip: true })], props: [{ k: "emoji", e: "🧥", size: 200, x: 520, y: 300, at: 0 }, { k: "chip", text: "FUR COAT?!", x: 1450, y: 300, at: 0, delay: 20, color: "#B26CFF" }, { k: "emoji", e: "👉", size: 120, x: 1050, y: 560, at: 0, delay: 30, rot: 180 }],
        lines: [MO("I walk in wearing this… and half the room glares at me.", { pose: "sad" })] },
      VERA("Thousands of happy buyers. See? You're fine.", { cap: true }), ["self-esteem and self-confidence.", "the insecure and uncertain.", "socially visible or symbolic goods: clothes, jewelry, cars, homes, sports equipment.", "social proof and reassuring messaging."], true),
    ...risk(4, "Psychological risk", ["Affiliations and status.", "Those lacking self-respect or attractiveness to peers.", "Expensive personal luxuries that may cause guilt, durables, and services that demand self-discipline or sacrifice.", "Justify the purchase (“you deserve it”), money-back offers."],
      { t: "scene", bg: "shop", cast: [...moCrew(560, "think", "flare", "cry")], props: [{ k: "emoji", e: "⌚", size: 200, x: 1300, y: 520, at: 0 }, { k: "tag", price: "€2,400", x: 1320, y: 720, at: 0, size: 80 }],
        lines: [RUSH("LUXURY WATCH! We NEED it!", { say: "Luxury watch! We need it!" }), SAGE("We will feel guilty for a month.")] },
      RUSH("We DESERVE it!", { say: "We deserve it!", cap: true }), ["affiliations and status.", "those lacking self-respect or attractiveness to peers.", "expensive personal luxuries that may cause guilt, durables, and services that demand self-discipline or sacrifice.", "justify the purchase, you deserve it, and money-back offers."], true),

    { t: "scene", bg: "street", cast: [c("RUSH", 1500, "sad", { scale: 0.7 }), c("SAGE", 1700, "proud", { scale: 0.7 })], props: [{ k: "product", kind: "car", color: "#FF4D4D", size: 520, x: 620, y: 640, at: -1 }, { k: "chip", text: "20 km/h", x: 620, y: 380, at: 0, color: "#3DF5A0" }],
      lines: [N("Five fears, five fixes. Mo drives off… at twenty kilometers an hour. Very carefully.")] },
    { t: "quiz", q: "Worrying that a new laptop will break down is…", opts: ["Functional risk", "Monetary risk", "Social risk", "Physical risk"], why: "Will it do the job? The fix is a guarantee or warranty." },
    { t: "quiz", q: "A brand offering to let you pay in installments is reducing…", opts: ["Monetary risk", "Functional risk", "Psychological risk", "Physical risk"], why: "Money and property are at stake. Installments or leasing shrink the fear." },
    { t: "quiz", q: "Worrying what friends will think of your outfit is…", opts: ["Social risk", "Psychological risk", "Functional risk", "Monetary risk"], why: "Self-esteem and self-confidence are at stake, with socially visible goods." },
    { t: "recap", items: ["Involvement: product, message, situational.", "Monetary → installments.", "Functional → warranty.", "Physical → insurance and instructions.", "Social → social proof.", "Psychological → justify it."] },
    { t: "homework", q: "Name the five perceived risks and explain how a marketer could reduce each one." },
    { t: "end", next: "Burger or kebab?", narr: "Next time: burger, or kebab?" },
  ],
};
export default ep;
