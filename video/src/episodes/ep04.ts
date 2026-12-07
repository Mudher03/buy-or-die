import type { Episode } from "../types";
import { c, N, MO, RUSH, SAGE, VERA, PIX, say } from "./_h";

const ep: Episode = {
  ep: 4, title: "Five Ways to Stalk Mo", file: "EP04_Five_Ways_to_Stalk_Mo", accent: "#FF4D4D", pose: "shocked",
  beats: [
    { t: "quiz", q: "What a customer says, thinks, does and feels is shown in…", opts: ["Empathy map", "Customer journey map", "Avatar", "Value proposition canvas"], why: "An empathy map shows one moment: says, thinks, does, feels." },
    { t: "quiz", intro: "none", q: "How many micro-decisions do we make a day?", opts: ["About 57,600", "About 6,000", "About 95", "About 10,000"], why: "Roughly one choice per waking second." },
    { t: "title" },
    { t: "scene", bg: "hq", label: "MISSION: SELL SNEAKERS", cast: [c("VERA", 300, "hold"), c("PIX", 1640, "neutral", { flip: true })],
      props: [{ k: "crowd", x: 960, y: 400, until: 2, at: -1 }, { k: "crowd", x: 960, y: 400, groups: 5, at: 2 }, { k: "chip", text: "10,000 PEOPLE", x: 960, y: 150, at: -1, color: "#B26CFF" }],
      lines: [VERA("Client wants to sell sneakers. To everyone?"), PIX("Everyone is no one!", { pose: "shocked" }), VERA("Exactly. Marketers have to understand the wants and needs of different consumer segments. So we split the crowd.", { pose: "point" })] },
    { t: "term", term: "SEGMENTATION", def: "Dividing people into groups based on specific factors.", react: "PIX", pose: "pointUp", icons: ["👥", "✂️", "👥", "👥"] },

    { t: "diagram", kind: "segTree", data: { active: 0 }, cast: [c("PIX", 1730, "point", { flip: true })],
      props: [{ k: "emoji", e: "🗺️", x: 760, y: 500, size: 190, at: 0 }, { k: "flow", steps: ["COUNTRY", "CITY", "STREET", "📍 MO"], x: 760, y: 700, at: 1, size: 50, stagger: 22 }],
      lines: [PIX("Lens one. Scanning! Where is Mo?"), N("The map zooms in. A country. A city, Klaipėda. A street. One single dot.")] },
    { t: "term", term: "GEOGRAPHIC", def: "Location: local, regional, national, international.", bullets: ["Can go down to a city, or even a street."], react: "PIX", pose: "point", icons: ["🏘️ local", "🗺️ regional", "🏳️ national", "🌍 international"] },

    { t: "diagram", kind: "segTree", data: { active: 1 }, cast: [c("MO", 420, "neutral"), c("PIX", 1620, "point", { flip: true })],
      props: [{ k: "card", title: "🪪 MO · ID CARD", items: ["Age: 22", "Gender: male", "Income: broke student", "Family status: single", "Education: university"], x: 1020, y: 600, w: 600, color: "#FFB547", at: 0, stagger: 12 }],
      lines: [PIX("Lens two! ID cards, fly out of the crowd!"), MO("Did you have to write broke?", { pose: "sad" })] },
    { t: "term", term: "DEMOGRAPHIC", def: "Who they are on paper: age, gender, income, marital / family status, ethnic background, education level.", say: "Demographic. Who they are on paper: age, gender, income, marital or family status, ethnic background, education level.", react: "MO", pose: "think", icons: ["🎂", "⚧️", "💶", "💍", "🌐", "🎓"] },

    { t: "diagram", kind: "segTree", data: { active: 2 }, cast: [c("MO", 860, "shocked"), c("PIX", 1740, "point", { flip: true })],
      props: [{ k: "bubble", text: "🌱 values sustainability", x: 400, y: 470, at: 0, delay: 20, tail: "r" }, { k: "bubble", text: "🎸 loves guitar", x: 1300, y: 440, at: 0, delay: 40 }, { k: "bubble", text: "😨 fears looking cheap", x: 380, y: 690, at: 0, delay: 60, tail: "r" }, { k: "bubble", text: "🏕️ hiking weekends", x: 1320, y: 650, at: 1 }],
      lines: [PIX("Lens three goes inside Mo's head. Scanning!"), MO("Hey! Those are private!", { pose: "panic" })] },
    { t: "term", term: "PSYCHOGRAPHIC", def: "Inside the person: values, beliefs, interests, hobbies, likes, fears, lifestyle, personality, attitudes.", bullets: [{ text: "Measured by AIO: Activities, Interests, Opinions.", say: "Measured by A, I, O: Activities, Interests, Opinions." }], react: "VERA", pose: "hold", icons: ["🧠", "🌱", "🎸", "😨", "🏕️"],
      after: [VERA("Demographics tell us WHO buys. Psychographics tell us WHY.")] },

    { t: "diagram", kind: "segTree", data: { active: 3 }, cast: [c("MO", 380, "neutral"), c("PIX", 1640, "point", { flip: true })],
      props: [{ k: "card", title: "🧾 MO'S RECEIPTS", items: ["Buys sneakers twice a year", "Only when there's a sale", "Very price-sensitive", "Loyal to one store"], x: 1010, y: 600, w: 640, color: "#3DF5A0", at: 0, stagger: 14 }],
      lines: [PIX("Lens four. His receipts and his bank app."), MO("Okay, that one hurts.", { pose: "cry" })] },
    { t: "term", term: "BEHAVIORAL", def: "Their BUYING behavior: price sensitivity (the most important), how often they buy, how discounts and sales affect them, benefits sought, usage rates, patterns, loyalty.", say: "Behavioral. Their buying behavior: price sensitivity, the most important one, how often they buy, how discounts and sales affect them, benefits sought, usage rates, patterns, and loyalty.", bullets: ["Linked to relationship marketing."], react: "MO", pose: "sad", icons: ["👛", "🏷️", "🔁", "🤝"] },

    { t: "diagram", kind: "segTree", data: { active: 4 }, cast: [c("MO", 300, "neutral"), c("GRANDPA", 1620, "neutral", { flip: true })],
      props: [{ k: "phonecheck", rows: [["iPhone", true], ["TikTok + Instagram", true], ["Downloads apps easily", true]], x: 720, y: 620, at: 0 }, { k: "product", kind: "button-phone", size: 200, x: 1330, y: 520, at: 1 }, { k: "phonecheck", rows: [["Can download app", false]], x: 1240, y: 740, w: 400, at: 1, delay: 14 }],
      lines: [PIX("Lens five. Phone scan!"), say("GRANDPA")("It makes calls. What more do you want?")] },
    { t: "term", term: "TECHNOGRAPHIC", def: "Their technology use: which social media channels and software they use, iOS vs Android, internet literacy (can they download an app?), smartphone vs button phone.", say: "Technographic. Their technology use: which social media channels and software they use, i O S versus Android, internet literacy, meaning can they download an app, and smartphone versus button phone.", react: "PIX", pose: "pointUp", icons: ["📱 iOS vs Android", "💬 social channels", "⬇️ app literacy", "☎️ button phone"],
      after: [PIX("Fun fact from class: button phones still have a surprising number of users. Not everyone can download your app!")] },
    { t: "diagram", kind: "segTree", data: { all: true }, cast: [c("VERA", 330, "point")], sfx: [{ n: "buzzer", at: 0 }],
      props: [{ k: "note", text: "⚠️ In the exam, don't write “technological things”. Be specific: social media channels, iOS vs Android, smartphone vs button phone.", x: 1080, y: 640, w: 860, size: 44, at: 0 }],
      lines: [N("Lecturer's warning. In the exam, don't write technological things. Be specific: social media channels, i O S versus Android, smartphone versus button phone.", { cap: false })] },

    { t: "quiz", q: "Targeting iPhone users who are active on TikTok.", opts: ["Technographic", "Demographic", "Behavioral", "Psychographic"], why: "It's about their technology use: the phone and the social channels." },

    { t: "scene", bg: "class", label: "FLASHBACK: IN CLASS", cast: [c("STUDENT", 520, "pointUp"), c("VERA", 1420, "neutral", { flip: true })], sfx: [{ n: "scratch", at: 1 }, { n: "buzzer", at: 1 }],
      props: [{ k: "x", x: 520, y: 520, at: 1, front: true }],
      lines: [say("STUDENT")("Psychographic is religion and interests. Behavior is your habits!"), VERA("This is the mistake everyone makes. Let's fix it forever.", { pose: "facepalm" })] },
    { t: "confuse", items: [
        { term: "PSYCHOGRAPHIC", icon: "🧠", def: "Who they are INSIDE: values, interests, lifestyle.", ex: "eco-conscious hikers" },
        { term: "BEHAVIORAL", icon: "👛", def: "How they BUY: frequency, price sensitivity, reaction to discounts, loyalty.", ex: "people who only buy during sales" }],
      hook: "PSYCHO = the MIND.  BEHAVIOR = the WALLET.", sayHook: "Psycho equals the mind. Behavior equals the wallet.",
      after: [SAGE("If it's about what he believes, psychographic. If it's about what he does at the till, behavioral.")] },
    { t: "quiz", q: "Targeting people who only buy when there's a discount.", opts: ["Behavioral", "Psychographic", "Demographic", "Geographic"], why: "It's how they buy. Behavior = the wallet.", sayWhy: "Behavioral. It's how they buy. Behavior equals the wallet." },

    { t: "scene", bg: "brain", label: "INSIDE MO'S HEAD", cast: [c("SAGE", 520, "think", { scale: 1.3 }), c("RUSH", 1400, "flare", { scale: 1.2 })],
      props: [{ k: "sticker", e: "📝", text: "neat shopping list", x: 520, y: 380, at: 0 }, { k: "sticker", e: "🛒", text: "glittery impulse cart", x: 1400, y: 380, at: 0, delay: 30 }],
      lines: [N("Meanwhile, inside Mo's head, two very different shoppers are getting ready.")] },
    { t: "term", term: "UTILITARIAN MOTIVE", def: "Buying rationally: planning, taking time to decide, functional and tangible benefits.", react: "SAGE", pose: "think", icons: ["📝", "⏳", "🥾", "☔"], after: [SAGE("Winter boots. Waterproof. Under €80.", { say: "Winter boots. Waterproof. Under eighty euros." })] },
    { t: "term", term: "HEDONIC MOTIVE", def: "Buying on impulse or a trigger: spontaneous, emotional, experiential, for pleasure.", react: "RUSH", pose: "flare", icons: ["⚡", "💖", "🎉", "👟✨"], after: [RUSH("LIMITED-EDITION GLOW SNEAKERS!", { say: "Limited edition glow sneakers!" })] },

    { t: "scene", bg: "room", cast: [c("MO", 440, "sleep")],
      props: [{ k: "product", kind: "phone", color: "#8FE8FF", size: 210, x: 1000, y: 620, at: -1 }, { k: "chip", text: "🔔 SALE ENDS SOON", x: 1340, y: 300, at: 0, delay: 10, size: 38 }, { k: "chip", text: "🔔 3 new messages", x: 1420, y: 400, at: 0, delay: 28, size: 38, color: "#4DD9FF" }, { k: "chip", text: "🔔 Your cart misses you", x: 1360, y: 500, at: 0, delay: 46, size: 38, color: "#3DF5A0" }, { k: "chip", text: "🔔 New drop!", x: 1440, y: 600, at: 0, delay: 64, size: 38, color: "#FF6CCB" }],
      lines: [N("Three in the morning. Mo is asleep. His phone is not.")] },
    { t: "term", term: "ALWAYS-ON CONSUMERS", def: "Consumers who are constantly connected through their devices.", react: "MO", pose: "sleep", icons: ["📱", "⌚", "💻", "🔔"] },

    { t: "scene", bg: "hq", cast: [c("VERA", 420, "pointUp")],
      props: [{ k: "banner", text: "DIGITAL = ECO! 🌱", color: "#3DF5A0", ink: "#0B0915", x: 520, y: 250, at: 0 }, { k: "emoji", e: "🖥️", size: 240, x: 1340, y: 560, at: 1 }, { k: "emoji", e: "💨", size: 150, x: 1470, y: 400, at: 1, float: true }, { k: "emoji", e: "🔌", size: 130, x: 1100, y: 690, at: 1 }, { k: "chip", text: "AI CHIPS ⚡", x: 1360, y: 760, at: 1, delay: 20, color: "#FF4D4D" }],
      lines: [VERA("Go digital, go green! No paper, no problem."), VERA("…Wait. Why is that server smoking?", { pose: "shocked" })] },
    { t: "term", term: "GREEN MARKETING", def: "Marketing activities that do little or no damage to the environment.", react: "VERA", pose: "think", icons: ["🌍", "🌱", "♻️"],
      after: [VERA("Digital looks green, but it still burns electricity. And AI-powered ads will burn even more.")] },
    { t: "quiz", q: "Targeting people who value sustainability and love hiking.", opts: ["Psychographic", "Behavioral", "Technographic", "Geographic"], why: "Values and interests live inside the person. Psycho = the mind.", sayWhy: "Psychographic. Values and interests live inside the person. Psycho equals the mind." },

    { t: "recap", items: ["Geographic: where.", "Demographic: who on paper.", "Psychographic: the mind.", "Behavioral: the wallet.", "Technographic: the tech. Be specific.", "Utilitarian: planned. Hedonic: impulse."] },
    { t: "homework", q: "Explain the difference between psychographic and behavioral segmentation, with an example of each." },
    { t: "end", next: "The cinnamon-bun ambush.", narr: "Next time: the cinnamon-bun ambush." },
  ],
};
export default ep;
