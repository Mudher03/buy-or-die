import type { Episode } from "../types";
import { c, moCrew, N, MO, RUSH, SAGE, VERA, PIX } from "./_h";
import { STAGES, MEM } from "../diagrams/mind";

const ep: Episode = {
  ep: 5, title: "The Cinnamon-Bun Ambush", file: "EP05_The_Cinnamon_Bun_Ambush", accent: "#4DD9FF", pose: "shocked",
  beats: [
    { t: "quiz", q: "Targeting people by how often they buy and how price-sensitive they are is…", opts: ["Behavioral", "Psychographic", "Demographic", "Technographic"], why: "Behavioral = what they do: how they buy.", sayWhy: "Behavioral. It's what they do: how they buy." },
    { t: "quiz", intro: "none", q: "A pre-ticked option at checkout is…", opts: ["Default option", "Salience", "Anchoring", "FOMO"], why: "People stick with what's already chosen for them." },
    { t: "title" },
    { t: "scene", bg: "mall", label: "MISSION: BUY A CHARGER", cast: [...moCrew(420, "hold", "neutral", "proud")],
      props: [{ k: "chip", text: "🔌 CHARGER. NOTHING ELSE.", x: 520, y: 240, at: 0, color: "#4DD9FF" }, { k: "chip", text: "BUNZY BAKERY", x: 1420, y: 225, at: 1, color: "#FFB547" }, { k: "emoji", e: "🥐", size: 170, x: 1420, y: 520, at: 1 }, { k: "emoji", e: "🌀", size: 150, x: 1060, y: 480, at: 1, delay: 20, float: true }, { k: "emoji", e: "🌀", size: 110, x: 800, y: 420, at: 1, delay: 40, float: true }],
      lines: [N("Mission: buy a phone charger. Nothing else."), N("Mo has no idea he's about to be ambushed… by his own senses."), N("This one's about internal influences on consumer behavior.")] },
    { t: "term", term: "SENSATION", def: "The immediate response of our sensory receptors (eyes, ears, nose, mouth, fingers, skin) to basic stimuli like light, color, sound, odor and texture.", say: "The immediate response of our sensory receptors, eyes, ears, nose, mouth, fingers, skin, to basic stimuli like light, color, sound, odor and texture.", icons: ["👀", "👂", "👃", "👄", "🖐️"], react: "MO", pose: "shocked" },
    { t: "term", term: "PERCEPTION", def: "The process by which people select, organize and interpret those sensations.", icons: ["1 select", "2 organize", "3 interpret"], react: "SAGE", pose: "think",
      after: [SAGE("Sensation is the raw data. Perception is what my brain decides it means.")] },
    { t: "term", term: "HEDONIC CONSUMPTION", def: "The multisensory, fantasy and emotional side of how consumers interact with products.", icons: ["🎶", "✨", "💖"], react: "RUSH", pose: "celebrate" },
    { t: "scene", bg: "shop", label: "CONTEXT EFFECTS", cast: [c("STUDENT", 430, "angry"), c("COUSIN", 1500, "celebrate", { flip: true })],
      props: [{ k: "split", x: 960, y: 480, at: -1 }, { k: "emoji", e: "☕", size: 150, x: 700, y: 600, at: 0 }, { k: "chip", text: "TILE FLOOR", x: 480, y: 280, at: 0, color: "#9FB4C9" }, { k: "emoji", e: "☕", size: 150, x: 1230, y: 600, at: 0 }, { k: "chip", text: "CARPET", x: 1460, y: 280, at: 0, color: "#FF9EC4" }, { k: "emoji", e: "🌸", size: 110, x: 1230, y: 460, at: 1, float: true }],
      lines: [N("Context effects. People judged products more harshly when standing on a tile floor than on carpet."), N("And when a product is scented, people remember its other attributes better."), VERA("Consumers increasingly buy hedonic value on top of functional value. So the design of a product is often a key driver of its success or failure.")] },

    { t: "diagram", kind: "percFlow", chapter: "The stages of perception", data: { n0: 0 }, tail: 1.2, sfx: [0, 1, 2, 3, 4, 5].map((i) => ({ n: "pop", at: i })),
      lines: STAGES.map((s, i) => N(`${["One", "Two", "Three", "Four", "Five", "Six"][i]}: ${s.name.toLowerCase()}. ${s.def}`, { cap: false, pause: 1.3 })) },
    { t: "scene", bg: "mall", cast: [...moCrew(700, "celebrate", "celebrate", "worried")], props: [{ k: "emoji", e: "🥐", size: 200, x: 1050, y: 560, at: 0, wig: true }, { k: "flow", steps: ["stimulus", "nose", "notice", "“I'm hungry”", "buy / ignore"], size: 38, x: 960, y: 200, at: 1 }],
      lines: [RUSH("WE ARE ADAPTING TO THIS SITUATION!", { say: "We are adapting to this situation!" }), N("Smell, nose, notice, I'm hungry, buy it or ignore it. That's the lecturer's cinnamon bun example.")] },
    { t: "quiz", q: "Which stage comes right after exposure?", opts: ["Attention", "Interpretation", "Adaptation", "Sensation"], why: "Exposure, then attention: focusing on what fits your needs." },

    { t: "scene", bg: "hq", cast: [c("PIX", 380, "pointUp"), c("VERA", 1560, "think", { flip: true })], props: [{ k: "big", text: "L O G O", size: 150, color: "#F5F1FF", x: 960, y: 380, at: 0 }, { k: "emoji", e: "🙂", size: 90, x: 1010, y: 470, at: 0, delay: 30, until: 1 }],
      lines: [PIX("Watch this logo. Blink and you'll miss it."), VERA("A hidden smile in a logo. One of the most common tricks.")] },
    { t: "term", term: "SUBLIMINAL PERCEPTION", def: "The ability to perceive a stimulus below the level of conscious awareness.", bullets: ["A controversial tactic with strong ethical implications.", "Most marketers think it has little effect, but some people do react to it."], icons: ["🙈", "⬇️ awareness"], react: "VERA", pose: "think" },

    { t: "diagram", kind: "memBoxes", chapter: "Memory: sensory, short-term, long-term", tail: 2.2, data: { seq: [null, 0, "gate", 1, "press", 2] }, sfx: [{ n: "slam", at: 1 }, { n: "slam", at: 3 }, { n: "slam", at: 5 }],
      lines: [N("Inside Mo's head: the memory machine.", { pause: 0.2 }),
        N(`Sensory memory. ${MEM[0].what} Capacity: high. Duration: less than one second for vision, a few seconds for hearing.`, { cap: false, pause: 0.8 }),
        SAGE("Attention is the gate. Only what passes it moves on to short-term memory."),
        N(`Short-term memory. ${MEM[1].what} Capacity: limited, five to nine chunks. Duration: less than twenty seconds.`, { cap: false, pause: 0.8 }),
        N("Elaborative rehearsal moves information from short-term to long-term memory.", { cap: false, pause: 0.4 }),
        N(`Long-term memory. ${MEM[2].what} Capacity: unlimited. Duration: long or permanent.`, { cap: false })] },
    { t: "term", term: "CHUNKING", def: "Grouping small pieces into familiar units, like a phone number.", icons: ["☎️ 555", "867", "5309"], react: "PIX", pose: "pointUp" },
    { t: "term", term: "ELABORATIVE REHEARSAL", def: "You think about the stimulus's meaning and connect it to what you already know.", bullets: ["It moves information from short-term to long-term memory."], icons: ["🥐", "🔗", "👵 Grandma's kitchen"], react: "MO", pose: "think",
      after: [MO("This tastes like Grandma's kitchen.")] },
    { t: "term", term: "WHY WE FORGET", def: "Two memory thieves, and one helper.", bullets: ["Decay: memories fade over time.", "Interference: new information displaces old.", "Pictures are remembered better than words."], icons: ["⏳", "📢📢📢", "🖼️ > 🔤"], react: "SAGE", pose: "worried" },
    { t: "quiz", q: "What moves information from short-term to long-term memory?", opts: ["Elaborative rehearsal", "Attention gate", "Decay", "Interference"], why: "Think about the meaning and connect it to what you know." },
    { t: "quiz", q: "Which memory has high capacity but lasts under a second for vision?", opts: ["Sensory memory", "Short-term memory", "Long-term memory", "Elaborative rehearsal"], why: "Sensory: high capacity, less than one second for vision." },
    { t: "scene", bg: "mall", cast: [...moCrew(700, "smug", "celebrate", "cry")], props: [{ k: "emoji", e: "🥐", size: 130, x: 1000, y: 560, at: 0 }, { k: "emoji", e: "🕯️", size: 130, x: 1180, y: 560, at: 0, delay: 8 }, { k: "emoji", e: "🧣", size: 130, x: 1360, y: 560, at: 0, delay: 16 }, { k: "chip", text: "🔌 CHARGER: 0", x: 1180, y: 330, at: 0, delay: 40, color: "#FF4D4D", dark: true }],
      lines: [N("Mo leaves the mall with a bun, a candle and a scarf. And no charger.")] },
    { t: "recap", items: ["Sensation: raw. Perception: meaning.", "Stimuli, receptors, exposure, attention, interpretation, adaptation.", "Subliminal: below awareness.", "Sensory, then the attention gate, then short-term, then elaborative rehearsal, then long-term."] },
    { t: "homework", q: "Walk through the stages of perception using a real store example." },
    { t: "end", next: "Vera draws a map of your mind.", narr: "Next time: Vera draws a map of your mind." },
  ],
};
export default ep;
