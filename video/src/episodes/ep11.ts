import type { Episode, Beat } from "../types";
import { c, moCrew, N, MO, RUSH, SAGE, VERA, say } from "./_h";

const BOSS = say("BOSS");
const R = "#FF4D4D";
const q = (qq: string, opts: string[], why: string, o: Partial<Extract<Beat, { t: "quiz" }>> = {}): Beat => ({ t: "quiz", intro: "none", q: qq, opts, why, ...o });
const arena = (label: string, lines: any[], props: any[] = [], extra: any = {}): Beat => ({ t: "scene", bg: "exam", label, shake: 2, cast: [...moCrew(420, "think", "flare", "neutral"), c("BOSS", 1500, "neutral", { scale: 0.9 })], props, lines, sfx: [{ n: "slam", at: 0 }], ...extra });

const ep: Episode = {
  ep: 11, title: "Mo vs The Exam", file: "EP11_Mo_vs_The_Exam", accent: R, pose: "panic", boss: true,
  beats: [
    { t: "scene", bg: "exam", label: "EXAM HALL · NIGHT", cast: [c("MO", 700, "panic")],
      props: [{ k: "emoji", e: "📄", size: 180, x: 1000, y: 700, at: 0, wig: true }, { k: "emoji", e: "✏️", size: 100, x: 860, y: 640, at: 0, wig: true }],
      sfx: [{ n: "tick", at: 0 }, { n: "tick", at: 1 }],
      lines: [N("A quiet exam hall, at night. The clock ticks. Mo's pencil shakes."), N("The exam paper on his desk starts to rattle…")] },
    { t: "scene", bg: "exam", label: "FINAL BOSS", shake: 4, cast: [...moCrew(420, "shocked", "flare", "worried"), c("BOSS", 1450, "neutral", { scale: 1.05 })],
      props: [{ k: "big", text: "ANSWER… OR FAIL", size: 90, color: R, x: 700, y: 170, at: 1, rot: -3 }],
      sfx: [{ n: "slam", at: 0 }, { n: "whoosh", at: 2 }],
      lines: [N("…and folds itself into a towering Exam Boss. Ten episodes. One final boss. No new tricks. Everything it throws at you, you've already seen."), BOSS("Answer… or fail."), RUSH("Let's GOOO!", { say: "Let's go!" }), SAGE("Hmm. Read every question twice. Then answer.")] },
    { t: "title" },

    arena("ROUND 1 · WARM-UP", [N("Round one. Warm-up. Pause if you need more time.")], [{ k: "big", text: "ROUND 1", size: 170, x: 960, y: 230, at: 0, color: "#FFD84D" }]),
    q("Every waking second is a choice. How many micro-decisions do we make a day?", ["About 57,600", "About 6,000", "About 95", "About 10,000"], "About 57,600 a day: roughly one per waking second.", { sayWhy: "About fifty-seven thousand six hundred a day. Roughly one per waking second." }),
    q("The old economics model of a fully rational, all-knowing buyer is…", ["Homo economicus", "Homer economicus", "System 1", "Always-on consumer"], "Homo = the rational model, which is wrong. Homer = the real, irrational us.", { say: "The old economics model of a fully rational, all-knowing buyer is what?", sayWhy: "Homo is the rational model, which is wrong. Homer is the real, irrational us." }),
    q("Mo grabs the shiny jacket instantly, without thinking. Which system is driving?", ["System 1", "System 2", "Law of least effort", "Elaborative rehearsal"], "System 1: fast, instinctive, emotional, automatic."),
    q("Mo picks the bank app that opens an account in 24 clicks over the one that takes 120.", ["Law of least effort", "Anchoring", "Default option", "Approach-approach conflict"], "We choose the option that seems to need the least effort or energy.", { say: "Mo picks the bank app that opens an account in twenty-four clicks, over the one that takes a hundred and twenty. Which law is that?" }),

    arena("ROUND 2 · THE AGENCY'S TRICKS", [N("Round two. The Agency's tricks. The questions arrive as fake checkout screens.")], [{ k: "big", text: "ROUND 2", size: 170, x: 960, y: 230, at: 0, color: "#3DF5A0" }, { k: "tag", old: "€149", price: "€99", size: 80, x: 960, y: 520, at: 0, delay: 14 }]),
    q("The checkout shows “was €149, now €99”. Which nudge is this?", ["Anchoring", "Default option", "Salience", "BOGOF"], "The first, higher price sets a mental anchor.", { say: "The checkout shows: was one forty-nine, now ninety-nine. Which nudge is this?" }),
    q("The middle plan glows with a gold “BEST VALUE” badge.", ["Salience", "Anchoring", "Default option", "Prestige pricing"], "Salience: one option made visually louder.", { say: "The middle plan glows with a gold Best Value badge. Which nudge?" }),
    q("Targeting people who only buy when there's a discount.", ["Behavioral", "Psychographic", "Technographic", "Demographic"], "Behavioral is about how they buy.", { say: "Targeting people who only buy when there's a discount. Which segmentation?" }),
    q("Targeting Android users who are active on TikTok and can easily download apps.", ["Technographic", "Behavioral", "Psychographic", "Geographic"], "Technographic: specific tech use.", { say: "Targeting Android users who are active on TikTok and can easily download apps. Which segmentation?" }),
    arena("NEAR MISS!", [N("Near miss! The boss hurls a giant page: religion and hobbies?"), RUSH("Behav—", { say: "Behave…" }), SAGE("Values, interests, lifestyle… that's the mind. Psychographic.")], [{ k: "note", text: "RELIGION & HOBBIES?", x: 960, y: 330, at: 0, size: 60, w: 620, rot: -6 }, { k: "chip", text: "PSYCHOGRAPHIC = the mind", x: 960, y: 620, at: 2, size: 52, color: "#3DF5A0" }]),

    { t: "scene", bg: "brain", label: "ROUND 3 · INSIDE MO'S HEAD", shake: 2, cast: [c("RUSH", 480, "panic", { scale: 1.1 }), c("SAGE", 960, "think", { scale: 1.1 }), c("BOSS", 1560, "neutral", { scale: 0.7 })], props: [{ k: "big", text: "ROUND 3", size: 170, x: 800, y: 220, at: 0, color: "#4DD9FF" }], sfx: [{ n: "whoosh", at: 0 }],
      lines: [N("Round three. The arena flips into Mo's brain. Motives, conflicts, and memory.")] },
    q("Mo plans a waterproof boot purchase under €80 after comparing reviews. That's a…", ["Utilitarian motive", "Hedonic motive", "Approach-avoidance conflict", "Message involvement"], "Utilitarian: rational, planned, functional.", { say: "Mo plans a waterproof boot purchase under eighty euros, after comparing reviews. That's a what?" }),
    q("Mo wants the luxury watch but feels guilty about the price.", ["Approach-avoidance", "Approach-approach", "Avoidance-avoidance", "Social risk"], "One goal with both positive and negative sides: guilt of desire.", { say: "Mo wants the luxury watch, but feels guilty about the price. Which conflict?" }),
    q("Expensive winter tires you swap twice a year, or cheaper all-season tires that are less safe?", ["Avoidance-avoidance", "Approach-approach", "Approach-avoidance", "Functional risk"], "A choice between two undesirable options."),
    q("Which memory has limited capacity (5–9 chunks) and lasts less than 20 seconds?", ["Short-term memory", "Sensory memory", "Long-term memory", "Elaborative rehearsal"], "Short-term memory: limited, less than 20 seconds.", { say: "Which memory has limited capacity, five to nine chunks, and lasts less than twenty seconds?" }),

    arena("ROUND 4 · THE FIVE MONSTERS RETURN", [N("Round four. The boss tears off five pages. The risk monsters are back.")], [{ k: "big", text: "ROUND 4", size: 170, x: 960, y: 230, at: 0, color: "#B26CFF" }, ...["💸", "🔧", "🩹", "👥", "😰"].map((e, i) => ({ k: "emoji", e, size: 120, x: 640 + i * 160, y: 520, at: 0, delay: 10 + i * 5, float: true }))]),
    q("Mo is scared the new laptop will break down. Which fix reduces this risk?", ["Guarantee / warranty", "Installments", "Insurance", "Social proof"], "That's functional risk. The fix: a guarantee or warranty.", { opts: ["Guarantee or warranty", "Installments or leasing", "Insurance", "Social proof"] }),
    q("Mo has exactly €30,000 for a car and fears other expenses tomorrow. This risk is…", ["Monetary risk", "Psychological risk", "Physical risk", "Functional risk"], "Money and property at stake. The fix: installments or leasing.", { say: "Mo has exactly thirty thousand euros for a car, and fears other expenses tomorrow. Which risk is this?" }),
    q("Engagement with the store or website where you shop is…", ["Situational involvement", "Product involvement", "Message involvement", "Perceived value"], "Situational involvement: engagement with the place or setting.", { say: "Engagement with the store or website where you shop is which kind of involvement?" }),

    arena("ROUND 4.5 · THE AGENCY'S FILES", [N("The boss throws the Agency's files: a family video call, a brand map, a whiteboard.")], [{ k: "emoji", e: "🗂️", size: 240, x: 960, y: 400, at: 0, wig: true }]),
    q("Whose consumption is “status, brands & cars, luxury articles”?", ["Gen X", "Gen Y (millennials)", "Gen Z", "Baby Boomers"], "Gen X: status, brands and cars, luxury articles.", { say: "Whose consumption is status, brands and cars, luxury articles?" }),
    q("“The exam-night drink” positions a brand by…", ["Occasions", "Users", "Lifestyle", "Quality"], "It ties the brand to a specific moment.", { say: "The exam-night drink positions a brand by what?" }),
    q("A map of every step Mo takes buying a phone, and how he feels at each one, is…", ["Customer journey map", "Empathy map", "Avatar", "Value proposition canvas"], "Journey map: the steps over time.", { say: "A map of every step Mo takes buying a phone, and how he feels at each one, is what?" }),

    arena("FINAL PHASE", [N("Final phase. Three notches left. The boss glows red."), BOSS("You… cannot… pass!")], [{ k: "big", text: "FINAL PHASE", size: 150, x: 900, y: 230, at: 0, color: R }], { shake: 5 }),
    q("Asking at what price a product is too cheap, cheap, expensive and too expensive.", ["Van Westendorp", "Gabor-Granger", "Comparative pricing", "Observational approach"], "Van Westendorp finds an acceptable price range.", { say: "Asking at what price a product is too cheap, cheap, expensive, and too expensive. Which method?" }),
    q("A luxury brand prices at €500 instead of €499.", ["Prestige pricing", "Charm pricing", "BOGOF", "Anchoring"], "Prestige pricing: rounded figures feel premium. Charm pricing ends in 9 or 99.", { say: "A luxury brand prices at five hundred euros, instead of four ninety-nine. That's what?", sayWhy: "Prestige pricing: rounded figures feel premium. Charm pricing ends in nine, or ninety-nine." }),
    q("Harley-Davidson's tough, outdoorsy image fits which of Aaker's five dimensions?", ["Ruggedness", "Sophistication", "Excitement", "The Rebel archetype"], "Ruggedness is an Aaker dimension. The Rebel is an archetype: a separate framework."),

    { t: "scene", bg: "exam", label: "BOSS DEFEATED", cast: [...moCrew(520, "celebrate", "celebrate", "proud"), c("VERA", 1620, "smug", { flip: true, at: 2 })],
      props: [{ k: "emoji", e: "📄", size: 220, x: 1080, y: 640, at: 0 }, { k: "big", text: "PASSED", size: 210, color: "#3DF5A0", x: 1080, y: 330, at: 1, rot: -8 }, ...["🎉", "🎊", "✨", "🎆"].map((e, i) => ({ k: "emoji", e, size: 130, x: 300 + i * 440, y: 180 + (i % 2) * 90, at: 1, delay: i * 5, float: true }))],
      sfx: [{ n: "slam", at: 1 }, { n: "sparkle", at: 1 }, { n: "ding", at: 2 }],
      lines: [N("The health bar hits zero. The Exam Boss unfolds, back into a single flat exam paper."), N("Passed!"), VERA("Not bad, Mo. Not bad at all."), MO("I knew all of it. I actually knew all of it!")] },
    { t: "homework", q: "OPEN-ENDED PRACTICE", list: ["Explain the difference between psychographic and behavioral segmentation, with an example of each.", "Name the five perceived risks and explain how a marketer could reduce each one.", "Explain the three types of motivational conflict with one consumer example each."] },
    { t: "end", next: "Good luck on the exam.", narr: "Good luck on the exam, Mo." },
  ],
};
export default ep;
