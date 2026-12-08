// The last hour before the exam: plan, guide, the user's own notebook pages, and two short tests.
// The hosted copy is for friends, so it leaves out the page numbers of one person's notebook.
export const HOSTED = __MEDIA_BASE__ !== "/media/";
export const VIDEO = "EP12_The_Final_Hour.mp4";
export const CHAPTERS = [[11, "Irrational buyer"], [55, "Nudges"], [86, "Generations"], [107, "5 tools"], [142, "Segmentation"], [186, "Perception"], [209, "Memory"], [242, "Perceptual map"], [256, "5 risks"], [303, "Involvement"], [317, "Conflicts"], [341, "Maslow"], [377, "Aaker"], [397, "Archetypes"], [468, "Price research"], [507, "Price tricks"]];

export const FINAL_TESTS = {
  "final-a": { id: "final-a", name: "Final Test A", minutes: 12, blurb: "18 multiple choice, then risks and segmentation in writing.", mcq: ["b0", "b17", "b30", "b32", "b34", "b54", "b49", "b63", "b64", "b94", "b104", "b101", "b115", "b118", "b132", "b148", "b154", "b157"], fr: ["V7", "V4"] },
  "final-b": { id: "final-b", name: "Final Test B", minutes: 12, blurb: "18 new questions, then conflicts and price research in writing.", mcq: ["b4", "b18", "b27", "b33", "b42", "b48", "b53", "b75", "b66", "b87", "b100", "b98", "b116", "b119", "b135", "b134", "b155", "b158"], fr: ["V8", "V10"] },
};

const KEY = ["homo", "homer", "sys1", "sys2", "leasteffort", "default", "anchoring", "salience", "genx", "geny", "genz", "boomer", "avatar", "journey", "vpc", "empathy", "m-attention", "m-emotion", "psychographic", "behavioral", "technographic", "utilitarian", "hedonic", "st-exposure", "st-attention", "st-interpretation", "st-adaptation", "elab", "stm", "percmap", "inv-product", "inv-message", "inv-situational", "r-monetary", "r-functional", "r-physical", "r-social", "r-psychological", "c-appapp", "c-appavo", "c-avoavo", "drive", "expectancy", "brandequity", "vanw", "gabor", "wtp", "pricesens", "charm", "prestige", "comparative"];
export const GAMES_PLAN = [
  { href: "/play/duel?hour=1&duels=psy-beh,conflicts,vw-gg,aaker-arch", name: "Confusion Duel", why: "The pairs the exam mixes up", min: 3 },
  { href: "/play/risk?hour=1", name: "Fix the Risk", why: "The 5 risks and their fixes", min: 3 },
  { href: "/play/sort?hour=1&sets=segbases,gens", name: "Sort It", why: "Segmentation and generations", min: 3 },
  { href: "/play/order?hour=1&sets=perception,maslow", name: "Put It in Order", why: "6 perception stages and Maslow", min: 2 },
  { href: "/play/notebook?hour=1", name: "Notebook Race", why: "New: which page is it on? Trains your 5 minutes", min: 2 },
  { href: `/play/sprint?hour=1&terms=${KEY.join(",")}`, name: "60-Second Sprint", why: "Rapid fire on the key terms only", min: 2 },
].filter((g) => !HOSTED || g.name !== "Notebook Race");

export const FLAGS = [
  { c: "#4DA3FF", name: "Blue 1", page: "8", label: "BASICS", covers: "Nudges, System 1 and 2, Homo vs Homer" },
  { c: "#4DA3FF", name: "Blue 2", page: "20", label: "SEGMENT", covers: "5 segmentation bases, utilitarian vs hedonic, journey map" },
  { c: "#3DF5A0", name: "Green 1", page: "22", label: "RISK + MASLOW", covers: "Risks, involvement, Maslow. Flip back to 21 for perception and memory" },
  { c: "#3DF5A0", name: "Green 2", page: "23", label: "BRAND + PRICE", covers: "Conflicts, Aaker, archetypes. Flip on to 24 and 25 for pricing" },
];
export const COPY_IN = [
  "Risks and fixes: money = installments or leasing · function = guarantee or warranty · physical = insurance, instructions, tutorials · social = social proof · psychological = “you deserve it”, money back",
  "Generations buy: Boomer = ideology · Gen X = status · Gen Y = experience · Gen Z = uniqueness",
  "Perception: stimuli, receptors, exposure, attention, interpretation, adaptation",
  "Value canvas: customer jobs, pains, gains / products, pain relievers, gain creators",
];
export const FIXES = [
  ["p2", "Idealism belongs to Boomers. Gen X is materialistic, competitive, individualistic."],
  ["p7", "Brand equity is not recognition. It is strong, favorable and unique associations in memory."],
  ["p10", "Use all 6 perception stages."],
  ["p15", "The bottom of Maslow is physiological, not psychological."],
  ["p22", "Drive pushes, expectancy pulls. Social risk = self-esteem and confidence. Psychological risk = guilt, affiliations and status."],
  ["p23", "Brand personality = the traits people give a product, as if it were a person."],
];

// [topic, notebook page]
export const NOTEBOOK = [
  ["The 3 nudges: default, anchoring, salience", 8], ["System 1 vs System 2", 8], ["Homo vs Homer economicus", 8],
  ["The 5 segmentation bases", 20], ["Utilitarian vs hedonic motives", 20], ["57,600 micro-decisions", 20],
  ["The 6 stages of perception", 21], ["Sensory, short-term and long-term memory", 21], ["The 8 positioning dimensions", 21],
  ["The 5 perceived risks", 22], ["Product, message and situational involvement", 22], ["Drive vs expectancy theory", 22], ["Maslow's hierarchy", 22],
  ["The 3 motivational conflicts", 23], ["Aaker's 5 dimensions", 23], ["The 12 archetypes", 23],
  ["Van Westendorp vs Gabor-Granger", 24], ["Willingness to pay", 24],
  ["Charm vs prestige pricing", 25], ["BOGOF and comparative pricing", 25],
];
export const FLAG_FOR = { 8: "Blue 1", 20: "Blue 2", 21: "Green 1, then flip back", 22: "Green 1", 23: "Green 2", 24: "Green 2, then flip on", 25: "Green 2, then flip on twice" };

// t = title, hot = likely open-ended, rows = [term, what to know], trap = the mix-up
export const GUIDE = [
  { t: "Segmentation", hot: true, rows: [["Geographic", "Where: country, city, even street"], ["Demographic", "On paper: age, gender, income, education"], ["Psychographic", "The mind: values, interests, lifestyle (AIO = activities, interests, opinions). Why they buy. E.g. eco-conscious hikers"], ["Behavioral", "The wallet: price sensitivity, frequency, discounts, loyalty. How they buy. E.g. only buys in sales"], ["Technographic", "Tech, and be specific: iOS or Android, which apps"]], trap: "The lecturer said this one is “for sure”. Discount = behavioral. Values = psychographic." },
  { t: "5 perceived risks", hot: true, rows: [["Monetary", "Losing money. Fix: installments, leasing"], ["Functional", "It won't work. Fix: guarantee, warranty"], ["Physical", "Getting hurt. Fix: insurance, instructions, tutorials"], ["Social", "What others think. Possible fix: social proof"], ["Psychological", "Guilt. Possible fix: “you deserve it”, money back"]], trap: "Friends judging you = social. You feeling guilty = psychological." },
  { t: "3 motivational conflicts", hot: true, rows: [["Approach-approach", "Two good options: burger or kebab. Marketer shows why theirs has more value"], ["Approach-avoidance", "Want it and don't: ice cream on a diet. Guilt of desire"], ["Avoidance-avoidance", "Two bad options: costly winter tires or less safe all-season ones"]], trap: "Two yeses. A yes-but. Two nos." },
  { t: "Price research", hot: true, rows: [["Van Westendorp", "4 questions: too cheap, cheap, expensive, too expensive. Gives a price range"], ["Gabor-Granger", "“Would you buy at this price?” Gives the one revenue-maximizing price"], ["Price perception", "How you interpret and evaluate a price"], ["Willingness to pay", "The maximum you'd spend"], ["Price sensitivity", "How much price changes affect your buying"], ["Perceived value", "Benefits vs money and non-money costs"]], trap: "Van = range. Gabor = gold price." },
  { t: "6 stages of perception", hot: true, rows: [["1 Stimuli", "Smell of cinnamon buns"], ["2 Receptors", "Your nose"], ["3 Exposure", "It reaches your senses"], ["4 Attention", "You focus, because you're hungry"], ["5 Interpretation", "“Fresh buns, I want one”"], ["6 Adaptation", "Buy, store or ignore"]], trap: "Sensation = your senses respond. Perception = you select, organize and interpret." },
  { t: "Nudges", hot: true, rows: [["Nudge", "A change in choice architecture that predictably shifts behavior. Bans nothing, barely changes incentives, easy and cheap to avoid"], ["Default", "Pre-selected eco shipping"], ["Anchoring", "Was €149, now €99"], ["Salience", "“Best Value” badge"]], trap: "Pre-ticked = default. Old price = anchoring. Badge = salience." },
  { t: "Brand", hot: true, rows: [["Personality", "Traits people give a product, as if it were a person"], ["Equity", "Strong, favorable, unique associations in memory"], ["Aaker's 5", "Sincerity (honest), Excitement (daring, Pepsi), Competence (reliable, Intel), Sophistication (upper-class, Audi), Ruggedness (tough, Harley)"], ["Archetype: what", "12 Jungian characters a brand can mirror"], ["Archetype: why", "Clearer, faster communication. It mirrors customers' hopes"], ["Archetype: how", "Look at desire, fear, promise, tone. Carrefour = Nurturer"]], trap: "Adjective = Aaker. Promise or fear = archetype." },
  { t: "The 12 archetypes", rows: [["Innocent", "Simplicity · fears doing wrong"], ["Hero", "Triumph · fears weakness · Duracell"], ["Regular Guy", "Belonging · fears standing out · IKEA"], ["Nurturer", "Protection · fears selfishness · Volvo"], ["Creator", "Authenticity · fears mediocrity · Apple"], ["Explorer", "Freedom · fears emptiness · North Face"], ["Rebel", "Revolution · fears powerlessness · Harley"], ["Lover", "Passion · fears being unloved · Victoria's Secret"], ["Magician", "Transformation · fears unintended consequences · Polaroid"], ["Ruler", "Power · fears chaos · Rolex"], ["Jester", "Entertainment · fears boredom · Skittles"], ["Sage", "Wisdom · fears ignorance · National Geographic"]] },
  { t: "Irrational buyer", rows: [["Homo economicus", "Rational, all-knowing. The old model, wrong"], ["Homer economicus", "Not rational, little thought for the future. Real"], ["System 1", "Fast, automatic, emotional: 2+2. Most choices"], ["System 2", "Slow, logical: 17×24"], ["Least effort", "Pick what's easiest"], ["95%", "Of purchase decisions are subconscious (Zaltman)"], ["6,000–10,000", "Ads a day"], ["57,600", "Micro-decisions a day"]] },
  { t: "Generations", rows: [["Boomer 1940–59", "Idealist, collectivist. Buys ideology"], ["Gen X 1960–79", "Competitive, individualistic. Buys status"], ["Gen Y 1980–94", "Globalist, oriented to self. Buys experience"], ["Gen Z 1995–2010", "“Communaholic”, realistic, “True Gen”. Buys uniqueness"]] },
  { t: "5 tools", rows: [["Avatar", "Who: a fictional customer profile"], ["Journey map", "Every step, and how they feel"], ["Value canvas", "Customer: jobs, pains, gains. Company: products, pain relievers, gain creators"], ["Empathy map", "Says, thinks, does, feels"], ["Neuromarketing", "Attention (eye-tracking), emotion (facial coding), memory"]] },
  { t: "Memory", rows: [["Sensory", "Under 1 second (vision), a few (hearing). High capacity"], ["Short-term", "Under 20 seconds, 5–9 chunks"], ["Long-term", "Unlimited, long or permanent"], ["Attention", "Moves sensory to short-term"], ["Elaborative rehearsal", "Moves short-term to long-term, through meaning"]] },
  { t: "Positioning map", rows: [["Perceptual map", "Shows how buyers see brands. Axes = product attributes, like price vs quality"], ["To reposition", "Find where you are, find the gap, change price, quality cues or communication"], ["8 dimensions", "Lifestyle, price leadership, attributes, product class, competitors, occasions, users, quality"]] },
  { t: "Motivation", rows: [["Maslow, bottom up", "Physiological, safety, belonging, esteem, self-actualization"], ["Drive", "Discomfort pushes: grumbling stomach"], ["Expectancy", "Expected reward pulls"], ["Need vs want", "Hunger vs fast food"], ["Utilitarian", "Planned, functional"], ["Hedonic", "Impulse, pleasure"]] },
  { t: "Involvement", rows: [["Product", "Interest in the product. Raise: customization, DIY (IKEA effect)"], ["Message", "Engagement with the ad. Raise: novelty, celebrities"], ["Situational", "Engagement with the place. Raise: personalization, high-tech"]] },
  { t: "Price tricks", rows: [["Charm", "€9.99, not €10"], ["Prestige", "$100, not $99.99"], ["BOGOF", "Buy one, get one free"], ["Comparative", "Two similar products, one price far better"], ["Highlight", "Old price next to new"]] },
];
