// Scenario questions, free-response prompts and game data.
// Stories and invented brands are free; every term, definition, list and fix follows EXAM_CONTENT.md.
// q(ep, difficulty 2|3, termId, prompt, [3 wrong options], why, answerText?)
const q = (ep, diff, term, prompt, wrong, why, a) => ({ ep, diff, term, prompt, wrong, why, a });

export const MCQ = [
  // ── EP1
  q(1, 2, "sys1", "Mo grabs the shiny jacket instantly, without thinking. Which system is driving?", ["System 2", "Law of least effort", "Homo economicus"], "System 1 is fast, instinctive, emotional and automatic."),
  q(1, 2, "sys2", "Mo works out 17×24 in his head to check a discount. Which system is working?", ["System 1", "Homer economicus", "FOMO"], "System 2 is slow, logical, deliberate and effortful. 17×24 is the source's own example."),
  q(1, 2, "leasteffort", "Mo picks the bank app that opens an account in 24 clicks over the one that takes 120.", ["Anchoring", "Default option", "Conformity"], "Law of least effort: people choose the option that seems to need the least effort or energy."),
  q(1, 2, "fomo", "A banner says “Only 2 left — ends tonight!” Which human tendency is it using?", ["Narcissism", "Generational myopia", "Law of least effort"], "FOMO, fear of missing out: a form of short-sightedness that marketers use."),
  q(1, 2, "homer", "A shopper who is not rational, doesn't know everything and gives little thought to the future is…", ["Homo economicus", "System 2 thinker", "Always-on consumer"], "Homer economicus is how people really behave."),
  q(1, 2, "conformity", "Mo buys the same sneakers as everyone in his class so he fits in. Which law of human nature?", ["Narcissism", "Short-sightedness", "Irrationality"], "Conformity: we're social animals and want to fit in."),
  q(1, 2, "narcissism", "A loyalty app keeps telling Mo he is a “Gold VIP” because we want to be appreciated and recognized. Which law?", ["Conformity", "Generational myopia", "Happiness"], "Narcissism: we want to be appreciated and recognized."),
  q(1, 3, "zaltman", "According to Gerald Zaltman (Harvard), what share of purchasing decisions are subconscious?", ["57,600", "50%", "6,000–10,000"], "Zaltman: 95% of purchasing decisions are subconscious.", "95%"),
  q(1, 3, "damasio", "Who said: “We are not thinking machines. We are feeling machines that think”?", ["David Ogilvy", "Gerald Zaltman", "Jennifer Aaker"], "That quote is Antonio Damasio's."),
  q(1, 3, "ogilvy", "“They don't say what they think and they don't do what they say.” Whose line is this?", ["Antonio Damasio", "Gerald Zaltman", "Thaler & Sunstein"], "David Ogilvy: consumers don't think how they feel, don't say what they think and don't do what they say."),
  q(1, 3, "homo", "Neuroscience showed one of these models is WRONG. Which one?", ["Homer economicus", "System 1", "Law of least effort"], "Homo economicus, the fully rational all-knowing buyer, is the model that turned out wrong. Emotions and heuristics drive decisions."),
  q(1, 3, "shortsight", "“We prefer instant gratification over waiting.” Which law of human nature is that?", ["Conformity", "Narcissism", "Generational myopia"], "Short-sightedness (it comes paired with FOMO)."),
  q(1, 3, "ads", "How many ads is the average person exposed to every day?", ["500–1,600", "Up to 5,000", "57,600"], "6,000–10,000 a day. 500–1,600 was the 1970s; up to 5,000 was 2007.", "6,000–10,000"),
  q(1, 3, "genderrigid", "Which of these is one of the laws of human nature (Brand Genetics, 2021)?", ["Salience", "Ruggedness", "Interference"], "The seven laws: irrationality, narcissism, short-sightedness + FOMO, generational myopia, gender rigidity, conformity, happiness."),
  q(1, 3, "irrationality", "Which of these belongs to the laws of human nature (Brand Genetics, 2021)?", ["Decay", "Sincerity", "Exposure"], "Irrationality is the first of the seven laws."),
  q(1, 3, "happiness", "Brand Genetics lists seven laws of human nature. Which one is on the list?", ["Sophistication", "Adaptation", "Anchoring"], "Happiness is the seventh law."),
  q(1, 3, "genmyopia", "“The generation we're born into shapes us.” Which law of human nature?", ["Conformity", "Gender rigidity", "Narcissism"], "Generational myopia."),

  // ── EP2
  q(2, 2, "default", "A checkout has eco-friendly shipping already selected.", ["Anchoring", "Salience", "Charm pricing"], "Default option: it's pre-selected, and most people stick with the default."),
  q(2, 2, "anchoring", "The tag reads “was €149, now €99.” Which nudge is this?", ["Default option", "Salience", "BOGOF"], "Anchoring: the first, higher price sets a mental anchor, so the discount looks more attractive."),
  q(2, 2, "salience", "The middle plan glows with a gold “BEST VALUE” badge.", ["Anchoring", "Default option", "Prestige pricing"], "Salience: a color or badge draws attention to one specific choice."),
  q(2, 2, "genx", "Whose consumption is “Status; brands & cars; luxury articles”?", ["Gen Y", "Gen Z", "Boomer"], "Gen X (1960–79): materialistic, competitive, individualistic."),
  q(2, 2, "genz", "Digital natives who want “Uniqueness; unlimited; ethical” consumption are…", ["Gen Y", "Gen X", "Boomer"], "Gen Z (1995–2010)."),
  q(2, 2, "boomer", "“Ideology; vinyl & movies” is the consumption of which generation?", ["Gen X", "Gen Y", "Gen Z"], "Boomers (1940–59): idealism, revolutionary, collectivist."),
  q(2, 2, "nudge", "A small change in context that changes behavior in a predictable way, without forbidding any option, is a…", ["Segmentation", "Perceptual map", "Motivational conflict"], "A nudge is any part of the choice architecture that changes behavior in a predictable way."),
  q(2, 3, "nudge", "Which is NOT true of a nudge (Thaler & Sunstein)?", ["It changes behavior in a predictable way", "It must be easy and cheap to avoid", "It is part of the choice architecture"], "A nudge does NOT forbid any option or significantly change economic incentives.", "It forbids the other options"),
  q(2, 3, "truegen", "McKinsey calls Gen Z the…", ["Me generation", "Always-on consumers", "Communaholics"], "“True Gen”: they search for truth, value self-expression, believe in dialogue and are pragmatic.", "True Gen"),
  q(2, 3, "megen", "Which generation is the “me generation”?", ["Gen Z", "Gen X", "Boomers"], "Millennials (Gen Y) are the “me generation”.", "Gen Y (millennials)"),
  q(2, 3, "geny", "“Globalization; economic stability; emergence of the internet” is the context of…", ["Gen Z", "Gen X", "Boomer"], "Gen Y (1980–94). Gen Z's context is mobility, social networks and digital natives."),
  q(2, 3, "anchoring", "A salesman says “normally this is €300…” before showing a €180 tag. The trap here is a reference price, so it is…", ["Salience", "Default option", "Comparative pricing"], "Anchoring = a reference price. Salience = visual emphasis. Default = pre-selected."),
  q(2, 3, "default", "People who must UNTICK a box to opt out mostly stay in. Why?", ["The first price sets an anchor", "A badge draws the eye", "They want to fit in"], "Default option: most people stick with the default.", "Most people stick with the default"),
  q(2, 3, "genx", "Which generation's behavior is “materialistic; competitive; individualistic”?", ["Boomer", "Gen Y", "Gen Z"], "Gen X. Boomers are idealist, revolutionary, collectivist."),
  q(2, 3, "genz", "“Undefined ID; communaholic; dialoguer; realistic” describes the behavior of…", ["Gen Y", "Gen X", "Boomer"], "Gen Z."),

  // ── EP3
  q(3, 2, "m-attention", "Pix runs an AI heatmap over a poster to see what shoppers look at and what they miss.", ["Understanding memory", "Emotional & cognitive responses", "Empathy map"], "Measuring attention: eye-tracking and AI attention heatmaps."),
  q(3, 2, "m-emotion", "Software reads micro facial expressions to see if viewers are engaged or bored.", ["Measuring attention", "Understanding memory", "Customer journey map"], "Emotional & cognitive responses: facial coding software reads micro facial expressions."),
  q(3, 2, "journey", "A table of every step Mo takes buying a phone, and how he feels at each one.", ["Empathy map", "Avatar (buyer persona)", "Value proposition canvas"], "Customer journey map: every step the customer takes and how they feel at each one."),
  q(3, 2, "empathy", "A team's board with four boxes: says, thinks, does, feels.", ["Customer journey map", "Avatar (buyer persona)", "Value proposition canvas"], "Empathy map: what the customer says, thinks, does and feels."),
  q(3, 2, "avatar", "“Lena, 23, design student” — a fictional, composite customer profile built from research.", ["Empathy map", "Customer journey map", "Neuromarketing tools"], "That's an avatar (buyer persona)."),
  q(3, 2, "vpc", "Gain creators and pain relievers sit on the company side of the…", ["Customer journey map", "Empathy map", "Perceptual map"], "Value proposition canvas: customer jobs, gains, pains; products & services, gain creators, pain relievers."),
  q(3, 3, "micro", "About how many micro-decisions do we make a day (Neurons Inc, 2021)?", ["6,000–10,000", "95%", "5,000"], "57,600 — roughly one per waking second.", "57,600"),
  q(3, 3, "empathy", "Which tool is most useful at the START of a project, to understand the customer's mindset?", ["Customer journey map", "Value proposition canvas", "Gabor-Granger"], "The empathy map. It's most useful at the start of a project."),
  q(3, 3, "avatar", "How many avatars do you make per project?", ["Exactly 1", "12", "At least 10"], "3–5 per project (sometimes up to 7). Avoid stereotypes; use a photo to build empathy.", "3–5 (sometimes up to 7)"),
  q(3, 3, "m-memory", "“Is the message or brand stored and remembered, or only a random fragment?” Which neuromarketing measure asks this?", ["Measuring attention", "Emotional & cognitive responses", "Avatar (buyer persona)"], "Understanding memory."),
  q(3, 3, "vpc", "How many elements does the value proposition canvas have?", ["4", "5", "8"], "6: customer jobs, gains, pains; products & services, gain creators, pain relievers.", "6"),
  q(3, 3, "journey", "Journey map, empathy map or avatar: which one shows STEPS OVER TIME?", ["Empathy map", "Avatar (buyer persona)", "Value proposition canvas"], "Journey map = steps over time. Empathy map = one moment. Avatar = who the person is."),
  q(3, 3, "h2h", "The closing idea “in the end, B2B and B2C are both about people” is called…", ["AIO", "WTP", "BOGOF"], "H2H: human to human."),
  q(3, 3, "neurotools", "The fifth tool for understanding customers bundles the attention, emotion and memory tools. It is…", ["Empathy map", "Value proposition canvas", "Avatar (buyer persona)"], "Neuromarketing tools."),
  q(3, 3, "m-emotion", "The lecturer confirmed that facial reactions count as…", ["A segmentation base", "A nudge", "A positioning dimension"], "Facial coding is a neuromarketing tool (emotional & cognitive responses).", "A neuromarketing tool"),

  // ── EP4
  q(4, 2, "behavioral", "Targeting people who only buy when there's a discount.", ["Psychographic", "Demographic", "Technographic"], "Behavioral = how they buy. Behavior = the wallet."),
  q(4, 2, "psychographic", "Targeting people who value sustainability and love hiking.", ["Behavioral", "Geographic", "Technographic"], "Psychographic = inside the person: values, interests, lifestyle. Psycho = the mind."),
  q(4, 2, "technographic", "Targeting Android users who are active on TikTok and can easily download apps.", ["Behavioral", "Psychographic", "Demographic"], "Technographic: their specific technology use."),
  q(4, 2, "demographic", "Targeting married women aged 30–40 with a university education.", ["Psychographic", "Geographic", "Behavioral"], "Demographic: who they are on paper — age, gender, income, marital/family status, education."),
  q(4, 2, "geographic", "A bakery only advertises to people on its own street.", ["Demographic", "Behavioral", "Technographic"], "Geographic: location, down to the city or even the street."),
  q(4, 2, "utilitarian", "Mo plans a waterproof boot purchase under €80 after comparing reviews.", ["Hedonic", "Approach-avoidance", "Message involvement"], "Utilitarian: buying rationally — planned, with time spent on the decision and a focus on functional attributes."),
  q(4, 2, "hedonic", "Mo sees glittery sneakers and buys them on the spot, purely for pleasure.", ["Utilitarian", "Behavioral", "Functional risk"], "Hedonic: buying on impulse or a trigger — spontaneous, emotional, for pleasure."),
  q(4, 3, "behavioral", "Which base does PRICE SENSITIVITY belong to (the lecturer calls it the most important one there)?", ["Psychographic", "Demographic", "Technographic"], "Behavioral: price sensitivity, how often they buy, reaction to discounts, loyalty, usage rates."),
  q(4, 3, "psychographic", "“Religion and personal beliefs” — which segmentation base? (The lecturer corrected a student on this.)", ["Behavioral", "Demographic", "Geographic"], "Psychographic: values and beliefs are inside the person. Behavioral is only about how they buy."),
  q(4, 3, "aio", "Psychographics are measured through AIO. What does AIO stand for?", ["Age, Income, Occupation", "Attention, Interpretation, Outcome", "Attitudes, Involvement, Opinions"], "AIO = Activities, Interests, Opinions.", "Activities, Interests, Opinions"),
  q(4, 3, "technographic", "Which base did the lecturer say is MISSING from the 4-base photo?", ["Psychographic", "Behavioral", "Demographic"], "Technographic. And don't write “technological things” in the exam: be specific."),
  q(4, 3, "behavioral", "Loyal customers who buy every week and use the product heavily are grouped by…", ["Psychographic", "Demographic", "Geographic"], "Behavioral: usage rates, patterns, loyalty. The slide links it to relationship marketing."),
  q(4, 3, "green", "Marketing activities that do little or no damage to the environment are…", ["Always-on consumers", "Hedonic consumption", "H2H"], "Green marketing. Lecturer's nuance: digital marketing still uses electricity."),
  q(4, 3, "alwayson", "Consumers who are constantly connected through their devices are called…", ["True Gen", "Digital natives", "Homer economicus"], "Always-on consumers."),
  q(4, 3, "segmentation", "Dividing people into groups based on specific factors is…", ["Perceptual positioning", "Involvement", "Motivation"], "Segmentation — the 5 bases are geographic, demographic, psychographic, behavioral, technographic."),
  q(4, 3, "demographic", "Demographics say WHO buys. What says WHY?", ["Geographic", "Technographic", "Behavioral"], "Demographics say WHO buys. Psychographics say WHY.", "Psychographic"),

  // ── EP5
  q(5, 2, "st-attention", "Which stage of perception comes right after exposure?", ["Interpretation", "Adaptation", "Sensory receptors"], "Exposure, then attention: the consumer focuses on messages that fit their attitudes, beliefs and needs.", "Attention"),
  q(5, 2, "elab", "What moves information from short-term to long-term memory?", ["Attention gate", "Chunking", "Interference"], "Elaborative rehearsal: you think about the meaning and connect it to what you already know."),
  q(5, 2, "sensorymem", "Which memory has high capacity but lasts less than 1 second for vision?", ["Short-term memory", "Long-term memory", "Elaborative rehearsal"], "Sensory memory: temporary storage of sensory information."),
  q(5, 2, "stm", "Which memory is limited to 5–9 “chunks” and lasts less than 20 seconds?", ["Sensory memory", "Long-term memory", "Attention gate"], "Short-term memory: brief storage of information currently in use."),
  q(5, 2, "chunking", "Remembering a phone number as three groups instead of ten digits is…", ["Elaborative rehearsal", "Interference", "Decay"], "Chunking: grouping small pieces into familiar units."),
  q(5, 2, "subliminal", "A hidden smile in a logo that you perceive below the level of conscious awareness is…", ["Hedonic consumption", "Salience", "Sensation"], "Subliminal perception. It's controversial, with strong ethical implications."),
  q(5, 2, "st-adaptation", "Mo smells cinnamon buns but ignores them because he already ate. Which stage of perception?", ["Exposure", "Attention", "Interpretation"], "Adaptation: they act on it, store it or ignore it."),
  q(5, 3, "sensation", "The immediate response of our sensory receptors to basic stimuli like light, color and sound is…", ["Perception", "Exposure", "Attention"], "Sensation. Perception is the process of selecting, organizing and interpreting those sensations."),
  q(5, 3, "perception", "Selecting, organizing and interpreting sensations is…", ["Sensation", "Adaptation", "Elaborative rehearsal"], "Perception."),
  q(5, 3, "interference", "New information displaces old information. Which cause of forgetting is this?", ["Decay", "Chunking", "Adaptation"], "Interference. Decay is memories fading over time."),
  q(5, 3, "decay", "Memories simply fade over time. Which cause of forgetting?", ["Interference", "Subliminal perception", "Adaptation"], "Decay."),
  q(5, 3, "attgate", "What moves information from SENSORY memory to short-term memory?", ["Elaborative rehearsal", "Chunking", "Interpretation"], "Attention is the gate from sensory memory to short-term memory.", "Attention"),
  q(5, 3, "st-interpretation", "“They give it meaning, using memory, expectations and familiarity.” Which stage of perception?", ["Attention", "Exposure", "Adaptation"], "Interpretation."),
  q(5, 3, "hedoniccons", "The multisensory, fantasy and emotional side of how consumers interact with products is…", ["Subliminal perception", "Utilitarian motive", "Sensation"], "Hedonic consumption."),
  q(5, 3, "ltm", "Which memory has unlimited capacity?", ["Sensory memory", "Short-term memory", "Chunking"], "Long-term memory: relatively permanent storage, unlimited, long or permanent."),
  q(5, 3, "st-exposure", "“The stimulus reaches the consumer's senses.” Which stage of perception is this?", ["Attention", "Sensory receptors", "Adaptation"], "Exposure — stage 3, after sensory stimuli and sensory receptors."),
  q(5, 3, "st-receptors", "Which stage of perception comes right BEFORE exposure?", ["Attention", "Interpretation", "Adaptation"], "Sensory stimuli → sensory receptors → exposure → attention → interpretation → adaptation.", "Sensory receptors"),
  q(5, 3, "st-stimuli", "What is the very first stage of perception?", ["Exposure", "Sensory receptors", "Attention"], "Sensory stimuli (music, image, smell…) come first.", "Sensory stimuli"),
  q(5, 3, "hedoniccons", "People judged products more harshly when standing on a tile floor than on carpet. That's an example of a…", ["Subliminal perception", "Nudge", "Motivational conflict"], "A context effect, listed under hedonic consumption.", "Context effect"),

  // ── EP6
  q(6, 2, "pd-occasions", "“The exam-night drink” positions a brand by…", ["Users", "Lifestyle", "Quality"], "Occasions: it ties the brand to a specific moment."),
  q(6, 2, "pd-users", "“Made for gamers” positions a brand by…", ["Occasions", "Competitors", "Product class"], "Users: it's tied to a specific type of user."),
  q(6, 2, "pd-priceleadership", "“The cheapest energy drink in town” positions a brand by…", ["Quality", "Attributes", "Lifestyle"], "Price leadership."),
  q(6, 2, "pd-competitors", "“Twice the fizz of ZAP” positions a brand against…", ["Users", "Occasions", "Product class"], "Competitors: the claim is built on a rival."),
  q(6, 2, "percmap", "What forms the axes of a perceptual map?", ["Sales figures", "Generations", "Memory types"], "A graph whose axes are formed by product attributes (Kardes, Cronley & Cline).", "Product attributes"),
  q(6, 2, "positioning", "How marketers place a brand in consumers' minds is called…", ["Segmentation", "Brand equity", "Involvement"], "Perceptual positioning."),
  q(6, 3, "symbolicattr", "A brand's image, and what it says about us, are its…", ["Functional attributes", "Positioning dimensions", "Product attributes"], "Symbolic attributes. Functional attributes are features and price."),
  q(6, 3, "functionalattr", "Features and price are a brand's…", ["Symbolic attributes", "Aaker dimensions", "Risk capital"], "Functional attributes."),
  q(6, 3, "pd-quality", "“Built to last ten years” positions a brand by…", ["Price leadership", "Occasions", "Users"], "Quality."),
  q(6, 3, "pd-productclass", "“Not a soda. A sports drink.” positions a brand by…", ["Competitors", "Lifestyle", "Attributes"], "Product class: which category it belongs to."),
  q(6, 3, "pd-attributes", "“80 mg caffeine, zero sugar” positions a brand by…", ["Quality", "Lifestyle", "Users"], "Attributes: specific features of the product."),
  q(6, 3, "pd-lifestyle", "“For people who live outdoors” positions a brand by…", ["Occasions", "Product class", "Price leadership"], "Lifestyle."),
  q(6, 3, "percmap", "A brand sees an empty quadrant on its perceptual map. What has it found?", ["A motivational conflict", "A nudge", "A perceived risk"], "A gap in the market. Once you know where you are and where you want to be, you use tactics to move.", "A gap in the market"),
  q(6, 3, "percmap", "“A perceptual map represents customer perceptions and preferences spatially by means of a visual display.” Who defined it this way?", ["Kardes, Cronley & Cline (2011)", "Thaler & Sunstein", "Cerf & Garcia-Garcia (2017)"], "Ferrell & Hartline (2008). The other definition (axes formed by product attributes) is Kardes, Cronley & Cline.", "Ferrell & Hartline (2008)"),
  q(6, 3, "positioning", "How many positioning dimensions are on the slide?", ["5", "6", "12"], "8: lifestyle, price leadership, attributes, product class, competitors, occasions, users, quality.", "8"),

  // ── EP7
  q(7, 2, "r-functional", "Mo worries the new laptop will break down.", ["Monetary risk", "Social risk", "Physical risk"], "Functional (performance) risk: will it do the job? Fix: guarantee, warranty."),
  q(7, 2, "r-social", "Mo worries what friends will think of his outfit.", ["Psychological risk", "Functional risk", "Monetary risk"], "Social risk: self-esteem and self-confidence are at stake. Socially visible goods like clothes."),
  q(7, 2, "r-monetary", "Mo has exactly €30,000 for a car and fears other expenses tomorrow.", ["Psychological risk", "Physical risk", "Functional risk"], "Monetary (financial) risk: money and property are at stake. Fix: installments, leasing."),
  q(7, 2, "r-physical", "Mo is scared of getting hurt on a motorbike.", ["Functional risk", "Social risk", "Monetary risk"], "Physical (safety) risk: physical vigor, health and vitality."),
  q(7, 2, "r-psychological", "Mo wants the luxury watch but knows he'll feel guilty for a month.", ["Social risk", "Monetary risk", "Functional risk"], "Psychological risk: expensive personal luxuries that may cause guilt."),
  q(7, 2, "inv-message", "Mo is hooked by an ad that tells a story.", ["Product involvement", "Situational involvement", "Price sensitivity"], "Message involvement: engagement with a marketing message, like a story or narrative."),
  q(7, 2, "inv-situational", "Mo loves browsing a high-tech store with personalized screens.", ["Product involvement", "Message involvement", "Perceived value"], "Situational involvement: engagement with the place or setting, like a store or website."),
  q(7, 3, "r-functional", "A brand offering a 2-year warranty is reducing…", ["Physical risk", "Social risk", "Monetary risk"], "Functional risk → guarantee, warranty."),
  q(7, 3, "r-monetary", "A brand letting you pay in installments is reducing…", ["Functional risk", "Psychological risk", "Physical risk"], "Monetary risk → installments, leasing."),
  q(7, 3, "r-physical", "Which fix reduces PHYSICAL risk?", ["Installments, leasing", "Guarantee, warranty", "Social proof"], "Physical risk → insurance, clear instructions, video tutorials, courses.", "Insurance and clear instructions"),
  q(7, 3, "r-psychological", "“You deserve it” messaging and money-back offers are one possible fix for…", ["Social risk", "Monetary risk", "Physical risk"], "Psychological risk: justify the purchase, money-back offers."),
  q(7, 3, "r-social", "Who is MOST sensitive to social risk, per the lecturer's figure?", ["Practical consumers", "The elderly, frail or ill", "People with relatively little income and wealth"], "The insecure and uncertain. What's at stake: self-esteem and self-confidence.", "The insecure and uncertain"),
  q(7, 3, "r-functional", "“Practical consumers” are most sensitive to which risk?", ["Monetary risk", "Psychological risk", "Social risk"], "Functional risk. At stake: other ways to do the job or meet the need."),
  q(7, 3, "r-psychological", "For which risk are “affiliations and status” the risk capital?", ["Social risk", "Monetary risk", "Functional risk"], "Psychological risk. (Social risk's capital is self-esteem and self-confidence.)"),
  q(7, 3, "inv-product", "Mass customization, DIY (the “IKEA effect”), co-creation and gamification raise…", ["Message involvement", "Situational involvement", "Brand equity"], "Product involvement. It's also higher when perceived risk is high."),
  q(7, 3, "inv-message", "P&G printing trivia on Pringles chips is a “new media” way to raise…", ["Product involvement", "Situational involvement", "Functional risk"], "Message involvement."),
  q(7, 3, "inv-situational", "Subscription boxes, personalization and high-tech raise…", ["Product involvement", "Message involvement", "Perceived value"], "Situational involvement."),
  q(7, 3, "involvement", "A person's perceived relevance of an object, based on their needs, values and interests, is…", ["Motivation", "Perception", "Brand equity"], "Involvement."),

  // ── EP8
  q(8, 2, "c-appapp", "Choosing between two holidays you'd both love.", ["Approach-avoidance", "Avoidance-avoidance", "Drive theory"], "Approach-approach: a choice between two desirable alternatives."),
  q(8, 2, "c-appavo", "Wanting ice cream while counting calories.", ["Approach-approach", "Avoidance-avoidance", "Social risk"], "Approach-avoidance: you want the goal and want to avoid it at the same time. A guilt of desire occurs."),
  q(8, 2, "c-avoavo", "Expensive winter tires you swap twice a year, or cheaper all-season tires that are less safe?", ["Approach-approach", "Approach-avoidance", "Functional risk"], "Avoidance-avoidance: a choice between two undesirable alternatives."),
  q(8, 2, "mas-safety", "Insurance mainly satisfies which Maslow level?", ["Esteem", "Physiological", "Belongingness & love"], "Safety: security, safety. Products: insurance, alarm systems, retirement investments."),
  q(8, 2, "mas-esteem", "A country-club membership for prestige and a feeling of accomplishment sits at which Maslow level?", ["Self-actualization", "Belongingness & love", "Safety"], "Esteem. Products: cars, furniture, credit cards, country clubs."),
  q(8, 2, "want", "Hunger is a need. “Fast food” is a…", ["Drive", "Motivation", "Conflict"], "A want: a specific way to satisfy the need, shaped by personality, culture and observation.", "Want"),
  q(8, 2, "drive", "A grumbling stomach creates unpleasant arousal and we act to reduce it. Which theory?", ["Expectancy theory", "Maslow's hierarchy", "Cognitive dissonance"], "Drive theory: biological needs create unpleasant arousal."),
  q(8, 3, "expectancy", "“We're pulled by expected positive outcomes.” Which theory?", ["Drive theory", "Law of least effort", "Cognitive dissonance"], "Expectancy theory."),
  q(8, 3, "dissonance", "Approach-approach conflict links to the tension when beliefs or behaviors conflict. That tension is…", ["Guilt of desire", "Unpleasant arousal", "Interference"], "Cognitive dissonance."),
  q(8, 3, "mas-selfact", "Hobbies, travel and education are products for which Maslow level?", ["Esteem", "Belongingness & love", "Safety"], "Self-actualization: achieving one's full potential, including creative activities."),
  q(8, 3, "mas-belonging", "Clothing, clubs, drinks and social media are products for which Maslow level?", ["Esteem", "Physiological", "Self-actualization"], "Belongingness & love: intimate relationships, friends."),
  q(8, 3, "mas-physiological", "Which Maslow level is at the very bottom?", ["Safety", "Esteem", "Self-actualization"], "Physiological: food, water, warmth, rest."),
  q(8, 3, "c-appavo", "In which conflict does a “guilt of desire” occur?", ["Approach-approach", "Avoidance-avoidance", "Cognitive dissonance"], "Approach-avoidance: one goal with positive and negative sides."),
  q(8, 3, "c-appapp", "In an approach-approach conflict, what is the marketer's job?", ["Offer installments", "Add a guarantee", "Pre-select one option"], "Show why option 1 has more value.", "Show why one option has more value"),
  q(8, 3, "mas-esteem", "Maslow levels 3–4 (belongingness and esteem) are grouped as…", ["Basic needs", "Self-fulfillment", "Wants"], "Levels 1–2 are basic needs, 3–4 are psychological needs, 5 is self-fulfillment.", "Psychological needs"),
  q(8, 3, "motivation", "The process that leads people to behave as they do — a need is aroused and creates tension — is…", ["Involvement", "Perception", "Segmentation"], "Motivation."),
  q(8, 3, "need", "A basic goal, like hunger, is a…", ["Want", "Drive", "Motive"], "A need. A want is a specific way to satisfy it.", "Need"),

  // ── EP9
  q(9, 2, "a-ruggedness", "Harley-Davidson's “tough, outdoorsy” image fits which Aaker dimension?", ["Sophistication", "Excitement", "Competence"], "Ruggedness: outdoorsy, tough."),
  q(9, 2, "ar-regular", "Which archetype promises belonging and fears standing out?", ["Rebel", "Hero", "Sage"], "The Regular Guy (Everyman). Example: IKEA."),
  q(9, 2, "brandequity", "Strong, favorable and unique associations about a brand in memory are…", ["Brand personality", "Brand archetypes", "Perceived value"], "Brand equity."),
  q(9, 2, "a-competence", "“Reliable, intelligent, successful” — which Aaker dimension? (Intel is the example.)", ["Sincerity", "Sophistication", "Excitement"], "Competence."),
  q(9, 2, "ar-explorer", "Which archetype promises freedom and fears inner emptiness?", ["Rebel", "Hero", "Creator"], "The Explorer. Example: The North Face."),
  q(9, 2, "ar-jester", "Which archetype promises entertainment and fears boredom?", ["Magician", "Lover", "Innocent"], "The Jester (Joker). Example: Skittles."),
  q(9, 2, "brandpers", "The set of traits people attribute to a product as if it were a person is…", ["Brand equity", "Brand archetypes", "Perceptual positioning"], "Brand personality."),
  q(9, 3, "a-excitement", "“Daring, spirited, imaginative, up-to-date” — which Aaker dimension? (Pepsi, “young”.)", ["Sincerity", "Ruggedness", "Competence"], "Excitement."),
  q(9, 3, "a-sophistication", "Audi and BMW — “upper-class, charming” — sit in which Aaker dimension?", ["Competence", "Excitement", "Ruggedness"], "Sophistication."),
  q(9, 3, "a-sincerity", "“Down-to-earth, honest, wholesome, cheerful” is which Aaker dimension?", ["Competence", "Sophistication", "Excitement"], "Sincerity."),
  q(9, 3, "ar-nurturer", "In the class quiz, Carrefour came out as which archetype?", ["Regular Guy", "Ruler", "Innocent"], "The Nurturer (Parent / Caregiver): recognition, protection; fears selfishness."),
  q(9, 3, "ar-rebel", "Harley-Davidson as an ARCHETYPE (not an Aaker dimension) is the…", ["Explorer", "Hero", "Ruler"], "Rebel: revolution, disruption, fears powerlessness. Ruggedness is its Aaker dimension — a different framework."),
  q(9, 3, "ar-ruler", "Which archetype promises power, desires control and fears chaos?", ["Hero", "Magician", "Creator"], "The Ruler. Examples: Microsoft, Rolex."),
  q(9, 3, "ar-creator", "Which archetype promises authenticity and fears mediocrity?", ["Magician", "Explorer", "Sage"], "The Creator. Example: Apple."),
  q(9, 3, "ar-hero", "Which archetype promises triumph and fears weakness?", ["Ruler", "Rebel", "Explorer"], "The Hero. Example: Duracell."),
  q(9, 3, "ar-magician", "Which archetype promises knowledge and transformation and wants to make dreams real?", ["Sage", "Creator", "Innocent"], "The Magician. Example: Polaroid. (The Sage promises wisdom.)"),
  q(9, 3, "ar-sage", "National Geographic — promises wisdom, desires truth, fears ignorance — is the…", ["Magician", "Explorer", "Ruler"], "Sage (Wise guy / Teacher)."),
  q(9, 3, "ar-lover", "Which archetype promises passion and fears being unloved?", ["Innocent", "Nurturer", "Jester"], "The Lover. Example: Victoria's Secret."),
  q(9, 3, "ar-innocent", "Which archetype promises simplicity and purity and fears doing wrong?", ["Nurturer", "Regular Guy", "Sage"], "The Innocent: wants to be free and happy."),
  q(9, 3, "archetype", "How many brand archetypes are there, and how many Aaker dimensions?", ["5 archetypes, 12 dimensions", "8 archetypes, 5 dimensions", "12 archetypes, 7 dimensions"], "12 Jungian archetypes (character stories) vs Aaker's 5 dimensions (personality traits).", "12 archetypes, 5 dimensions"),
  q(9, 3, "archetype", "To identify a brand's archetype you look at its core desire, its fear, what it promises and…", ["Its sales figures", "Its price range", "Its founding year"], "…how it talks.", "How it talks"),
  q(9, 3, "a-ruggedness", "In Aaker's framework, which color suits ruggedness?", ["Purple", "Red", "Blue"], "Brown suits ruggedness, purple suits sophistication, red suits excitement.", "Brown"),

  // ── EP10
  q(10, 2, "vanw", "Asking at what price a product is too cheap, cheap, expensive and too expensive.", ["Gabor-Granger", "Observational approach", "Comparative pricing"], "Van Westendorp: four questions give an acceptable price range."),
  q(10, 2, "gabor", "Asking “would you buy at €60? at €70? at €80?”", ["Van Westendorp", "Observational approach", "Charm pricing"], "Gabor-Granger: would people buy at different price points → demand and the revenue-maximizing price."),
  q(10, 2, "wtp", "The maximum amount a consumer is willing to spend.", ["Price sensitivity", "Perceived value", "Price perception"], "Willingness to pay (WTP)."),
  q(10, 2, "prestige", "A luxury brand prices at €500 instead of €499.", ["Charm pricing", "BOGOF", "Anchoring"], "Prestige pricing: round figures feel premium. The opposite of charm."),
  q(10, 2, "charm", "A T-shirt costs €9.99 instead of €10.", ["Prestige pricing", "Comparative pricing", "Visual highlight"], "Charm pricing: reduce the left digit by one, with prices ending in 9 or 99."),
  q(10, 2, "bogof", "“Buy one, get one free.”", ["Comparative pricing", "Charm pricing", "Default option"], "BOGOF."),
  q(10, 2, "comparative", "Two similar headphones side by side; one price is made much more attractive.", ["Prestige pricing", "BOGOF", "Charm pricing"], "Comparative pricing: offer two similar products at the same time and make one price much more attractive."),
  q(10, 3, "gabor", "Which method finds the REVENUE-MAXIMIZING price?", ["Van Westendorp", "Observational approach", "Prestige pricing"], "Gabor-Granger gives the one best price. Van Westendorp gives a range."),
  q(10, 3, "vanw", "Which method's result is an acceptable price RANGE?", ["Gabor-Granger", "Comparative pricing", "Observational approach"], "Van Westendorp Price Sensitivity Meter."),
  q(10, 3, "pricesens", "How much changes in price influence a consumer's purchasing decisions is…", ["Price perception", "Willingness to pay", "Perceived value"], "Price sensitivity."),
  q(10, 3, "perceivedvalue", "The consumer's subjective assessment of benefits relative to monetary and non-monetary costs is…", ["Price perception", "Willingness to pay", "Price sensitivity"], "Perceived value."),
  q(10, 3, "priceperception", "How consumers interpret and evaluate the price of a product or service is…", ["Perceived value", "Price sensitivity", "Willingness to pay"], "Price perception."),
  q(10, 3, "ap-observational", "Studying sales and transaction data is which pricing-research approach?", ["Survey approach", "Implicit & physiological methods", "Behavioural experiments & choice-based methods"], "The observational approach."),
  q(10, 3, "ap-survey", "Van Westendorp and Gabor-Granger both belong to which approach?", ["Observational approach", "Implicit & physiological methods", "Behavioural experiments & choice-based methods"], "The survey approach: direct price evaluation."),
  q(10, 3, "visualhl", "Showing the old price next to the new one with labels and bold, so customers feel they're getting a bargain, is the pricing-psychology tactic called…", ["Comparative pricing", "Charm pricing", "Prestige pricing"], "Visually highlight the different prices.", "Visually highlight the different prices"),
  q(10, 3, "charm", "Which pricing tactic “works on irrational buying”?", ["Prestige pricing", "Comparative pricing", "Gabor-Granger"], "Charm pricing: prices ending in 9 or 99."),
  q(10, 3, "ap-experiments", "Which of these is one of the four traditional & non-brain approaches to pricing (Cerf & Garcia-Garcia)?", ["Elaborative rehearsal", "Perceptual positioning", "Mass customization"], "Observational, survey, behavioural experiments & choice-based methods, implicit & physiological methods."),
  q(10, 3, "ap-implicit", "Which approach completes the list: observational, survey, behavioural experiments & choice-based methods, and…", ["Van Westendorp", "Empathy mapping", "Segmentation"], "Implicit & physiological methods."),
];

// ───────────────────────── Free-response prompts ─────────────────────────
// Items become rubric elements in build-content.mjs. Each element is worth 1 point, all or nothing.
// term(id, {def, ex, action})  → Term (1) + Definition (1) + Example (1) + Marketer action (1)
// fact(label, kw[], need)      → a code-checked point (lists, numbers, steps)
const term = (id, o = {}) => ({ t: id, def: o.def !== false, ex: !!o.ex, action: !!o.action, ...o });
const fact = (label, kw, o = {}) => ({ fact: label, kw, ...o });

export const FR = [
  { id: "V1", ep: 1, hw: true, prompt: "Explain why marketers can't rely only on what consumers say in surveys.", model: "V1",
    items: [term("homer", { nameAlso: ["not Homo economicus"] }), fact("95% of decisions are subconscious (Zaltman)", ["95%", "95 %", "95 percent"], { also: ["subconscious"], concept: "zaltman" }), term("sys1"), fact("Ogilvy: people don't say what they think or do what they say", ["don't say what they think", "do not say what they think", "don't do what they say", "do not do what they say", "say what they think", "do what they say"], { concept: "ogilvy" }), fact("Marketer action: add observation and neuromarketing tools (eye-tracking, facial coding)", ["neuromarketing", "eye-tracking", "eye tracking", "facial coding", "observation"], { action: true, concept: "neurotools" })] },
  { id: "V2", ep: 2, hw: true, prompt: "Define a nudge and give one example of each of the three nudge types.", model: "V2",
    items: [term("nudge"), term("default", { def: false, ex: true }), term("anchoring", { def: false, ex: true }), term("salience", { def: false, ex: true })] },
  { id: "V3", ep: 3, hw: true, prompt: "Name the three things neuromarketing tools measure and give one tool for each.", model: "V3",
    items: [term("m-attention", { def: false, nameOnly: ["attention"] }), fact("Tool for attention: eye-tracking or AI heatmaps", ["eye-tracking", "eye tracking", "heatmap", "neurovision", "attention insight"], { needs: "m-attention", concept: "m-attention" }), term("m-emotion", { def: false, nameOnly: ["emotional", "emotion", "cognitive"] }), fact("Tool for emotion: facial coding", ["facial coding", "facial expression", "affectiva", "imotions"], { needs: "m-emotion", concept: "m-emotion" }), term("m-memory", { def: false, nameOnly: ["memory"] }), fact("Memory: is the brand or message stored and recalled?", ["stored", "remembered", "recalled", "random fragment"], { needs: "m-memory", concept: "m-memory" })] },
  { id: "V4", ep: 4, hw: true, prompt: "Explain the difference between psychographic and behavioral segmentation, with an example of each.", model: "V4",
    items: [term("psychographic", { ex: true }), term("behavioral", { ex: true })] },
  { id: "V5", ep: 5, hw: true, prompt: "Walk through the stages of perception using a real store example.", model: "V5", ordered: true,
    items: ["st-stimuli", "st-receptors", "st-exposure", "st-attention", "st-interpretation", "st-adaptation"].map((id) => term(id, { def: true, applied: true })) },
  { id: "V6", ep: 6, hw: true, prompt: "What is a perceptual map and how would a brand use it to reposition?", model: "V6",
    items: [term("percmap", { ex: true, exLabel: "Example axes (e.g. price vs quality)" }), fact("Marketer action: find where the brand sits and where the gaps or competitors are", ["where it sits", "where the brand sits", "where you are", "where they are", "gap", "competitors are"], { action: true, concept: "percmap" }), fact("Marketer action: pick a target position and change price, quality cues or communication to move", ["target position", "where it wants to be", "where you want to be", "change price", "quality cues", "communication", "tactics to move"], { action: true, concept: "percmap" })] },
  { id: "V7", ep: 7, hw: true, prompt: "Name the five perceived risks and explain how a marketer could reduce each one.", model: "V7",
    items: ["r-monetary", "r-functional", "r-physical", "r-social", "r-psychological"].map((id) => term(id, { action: true })) },
  { id: "V8", ep: 8, hw: true, prompt: "Explain the three types of motivational conflict with one consumer example each.", model: "V8",
    items: ["c-appapp", "c-appavo", "c-avoavo"].map((id) => term(id, { ex: true })) },
  { id: "V9", ep: 9, hw: true, prompt: "What is a brand archetype, why do marketers use it, and how would you identify one for a brand?", model: "V9",
    items: [term("archetype"), fact("Why: it mirrors customers' hopes, so communication is clearer and faster", ["mirror", "hopes", "clearer", "faster", "consistent", "human identity"], { needs: "archetype", concept: "archetype" }), fact("How: look at the brand's core desire, its fear, what it promises and how it talks", ["core desire", "desire", "fear", "promise", "how it talks", "tone", "archetype quiz"], { need: 2, needs: "archetype", action: true, concept: "archetype" }), fact("Example: a brand matched to its archetype (e.g. Carrefour is the Nurturer)", ["carrefour", "volvo", "apple", "ikea", "duracell", "north face", "harley", "diesel", "victoria", "polaroid", "microsoft", "rolex", "skittles", "national geographic"], { needs: "archetype", example: true, pair: true, concept: "archetype" })] },
  { id: "V10", ep: 10, hw: true, prompt: "Compare Van Westendorp and Gabor-Granger: what does each ask and what does each tell the marketer?", model: "V10",
    items: [term("vanw", { def: false }), fact("Van Westendorp asks 4 questions: too cheap, cheap, expensive, too expensive", ["too cheap", "too expensive", "4 questions", "four questions"], { needs: "vanw", concept: "vanw" }), fact("Van Westendorp tells: an acceptable price range", ["range"], { needs: "vanw", concept: "vanw" }), term("gabor", { def: false }), fact("Gabor-Granger asks: would people buy at different price points", ["would buy", "would you buy", "price points", "buy at", "different prices"], { needs: "gabor", concept: "gabor" }), fact("Gabor-Granger tells: demand and the revenue-maximizing price", ["revenue-maximizing", "revenue maximizing", "maximizes revenue", "demand", "highest price most people"], { needs: "gabor", concept: "gabor" })] },

  // ── extra prompts written from EXAM_CONTENT.md
  { id: "X1", ep: 1, prompt: "Describe System 1 and System 2 thinking and give an example of a task for each.", items: [term("sys1", { ex: true }), term("sys2", { ex: true })] },
  { id: "X2", ep: 1, prompt: "Compare Homo economicus and Homer economicus. Which one did neuroscience show to be wrong?", items: [term("homo"), term("homer"), fact("Homo economicus is the wrong model: emotions and heuristics drive decisions", ["wrong", "emotions", "heuristics"], { needs: "homo", concept: "homo" })] },
  { id: "X3", ep: 4, prompt: "Name the five bases of market segmentation and say what each one looks at.", items: ["geographic", "demographic", "psychographic", "behavioral", "technographic"].map((id) => term(id)) },
  { id: "X4", ep: 4, prompt: "Explain the difference between utilitarian and hedonic buying motives.", items: [term("utilitarian"), term("hedonic")] },
  { id: "X5", ep: 5, prompt: "Describe the three types of memory and name what moves information from short-term to long-term memory.", items: [term("sensorymem"), term("stm"), term("ltm"), term("elab", { def: false })] },
  { id: "X6", ep: 7, prompt: "Name the three types of involvement, define each, and give one way a marketer can raise each.", items: ["inv-product", "inv-message", "inv-situational"].map((id) => term(id, { action: true })) },
  { id: "X7", ep: 8, prompt: "List Maslow's five levels from bottom to top and name one product for each level.", ordered: true, items: ["mas-physiological", "mas-safety", "mas-belonging", "mas-esteem", "mas-selfact"].map((id) => term(id, { def: false, ex: true, exLabel: "Product" })) },
  { id: "X8", ep: 9, prompt: "Name Aaker's five dimensions of brand personality and give one facet of each.", items: ["a-sincerity", "a-excitement", "a-competence", "a-sophistication", "a-ruggedness"].map((id) => term(id, { defLabel: "Facet" })) },
  { id: "X9", ep: 10, prompt: "Explain charm pricing and prestige pricing, with a price example of each.", items: [term("charm", { ex: true }), term("prestige", { ex: true })] },
  { id: "X10", ep: 10, prompt: "Define these four pricing terms: price perception, willingness to pay, price sensitivity and perceived value.", items: ["priceperception", "wtp", "pricesens", "perceivedvalue"].map((id) => term(id)) },
  { id: "X11", ep: 3, prompt: "Explain the difference between an avatar, a customer journey map and an empathy map.", items: ["avatar", "journey", "empathy"].map((id) => term(id)) },
  { id: "X12", ep: 8, prompt: "Explain drive theory and expectancy theory, then the difference between a need and a want.", items: ["drive", "expectancy", "need", "want"].map((id) => term(id)) },
  { id: "X13", ep: 9, prompt: "Define brand personality and brand equity.", items: [term("brandpers"), term("brandequity")] },
  { id: "X14", ep: 5, prompt: "Define sensation and perception, and explain what subliminal perception is.", items: [term("sensation"), term("perception"), term("subliminal")] },
  { id: "X15", ep: 2, prompt: "Pick two generations from the McKinsey slide and describe the behavior and consumption of each.", pick: 2, pool: ["boomer", "genx", "geny", "genz"], items: ["boomer", "genx", "geny", "genz"].map((id) => term(id)) },
  { id: "X16", ep: 6, prompt: "Explain perceptual positioning and the two kinds of attributes a brand is perceived through.", items: [term("positioning"), term("functionalattr"), term("symbolicattr")] },
];

// Which free-response prompts go in which premade test (easier → harder, more points later).
export const TEST_FR = [
  ["X1", "X4", "V2"],
  ["X13", "X2", "V4"],
  ["X11", "V10", "V8"],
  ["X12", "X9", "V6", "X5"],
  ["X14", "X16", "V3", "X3"],
  ["V1", "V9", "X6", "V5"],
  ["V7", "X8", "X7", "X10"],
];
export const TEST_META = [
  { n: 1, name: "Warm-Up", blurb: "Straight definitions. Find your feet.", minutes: 0 },
  { n: 2, name: "Term Check", blurb: "Definitions plus the lecturer's own quiz items.", minutes: 0 },
  { n: 3, name: "First Scenarios", blurb: "Short situations start to appear.", minutes: 0 },
  { n: 4, name: "Scenario Run", blurb: "Mostly situations. Name the concept.", minutes: 0 },
  { n: 5, name: "Trap Room", blurb: "Look-alike terms sit side by side.", minutes: 0 },
  { n: 6, name: "Mock Exam I", blurb: "Timed, exam format.", minutes: 50 },
  { n: 7, name: "Mock Exam II", blurb: "Timed, exam format, hardest mix.", minutes: 45 },
];

// ───────────────────────── Game data ─────────────────────────
export const SORT_SETS = [
  { id: "segbases", ep: 4, title: "5 segmentation bases", buckets: ["geographic", "demographic", "psychographic", "behavioral", "technographic"], items: [
    ["Lives in the city centre", "geographic"], ["Regional campaign only", "geographic"], ["Customers on one street", "geographic"], ["National vs international", "geographic"],
    ["Age 18–24", "demographic"], ["Monthly income", "demographic"], ["Married with two kids", "demographic"], ["Education level", "demographic"], ["Ethnic background", "demographic"],
    ["Values sustainability", "psychographic"], ["Loves hiking", "psychographic"], ["Lifestyle and personality", "psychographic"], ["Beliefs and fears", "psychographic"], ["Activities, Interests, Opinions", "psychographic"],
    ["Only buys on discount", "behavioral"], ["Price sensitivity", "behavioral"], ["Buys every week", "behavioral"], ["Loyal for years", "behavioral"], ["Usage rate", "behavioral"], ["Benefits sought", "behavioral"],
    ["iOS vs Android", "technographic"], ["Active on TikTok", "technographic"], ["Can they download an app?", "technographic"], ["Smartphone vs button phone", "technographic"], ["Which software they use", "technographic"],
  ] },
  { id: "risks", ep: 7, title: "5 perceived risks", buckets: ["r-monetary", "r-functional", "r-physical", "r-social", "r-psychological"], items: [
    ["Money and property at stake", "r-monetary"], ["High-ticket items", "r-monetary"], ["Fix: installments, leasing", "r-monetary"], ["Little income and wealth", "r-monetary"],
    ["“Will it break down?”", "r-functional"], ["Fix: guarantee, warranty", "r-functional"], ["Practical consumers", "r-functional"],
    ["Health and vitality at stake", "r-physical"], ["The elderly, frail or ill", "r-physical"], ["Fix: insurance, clear instructions", "r-physical"], ["Chainsaw. Motorbike.", "r-physical"],
    ["“What will friends think?”", "r-social"], ["Self-esteem and self-confidence", "r-social"], ["Clothes, jewelry, cars", "r-social"], ["The insecure and uncertain", "r-social"],
    ["Guilt after a luxury buy", "r-psychological"], ["Affiliations and status", "r-psychological"], ["Fix: “you deserve it”", "r-psychological"], ["Fix: money-back offers", "r-psychological"],
  ] },
  { id: "conflicts", ep: 8, title: "3 motivational conflicts", buckets: ["c-appapp", "c-appavo", "c-avoavo"], items: [
    ["Hamburger or kebab?", "c-appapp"], ["Two great plans, same evening", "c-appapp"], ["Two holidays you'd love", "c-appapp"], ["Two desirable alternatives", "c-appapp"],
    ["Ice cream while counting calories", "c-appavo"], ["Luxury watch + guilt", "c-appavo"], ["A guilt of desire", "c-appavo"], ["Positive and negative sides", "c-appavo"],
    ["Pricey winter tires or less-safe tires", "c-avoavo"], ["Two undesirable alternatives", "c-avoavo"], ["Pay the fine or pay the repair", "c-avoavo"],
  ] },
  { id: "involvement", ep: 7, title: "3 types of involvement", buckets: ["inv-product", "inv-message", "inv-situational"], items: [
    ["Interest in a particular product", "inv-product"], ["Mass customization", "inv-product"], ["DIY: the “IKEA effect”", "inv-product"], ["Co-creation", "inv-product"], ["Gamification", "inv-product"],
    ["A story-driven ad", "inv-message"], ["Celebrity endorsers", "inv-message"], ["Sudden silence in an ad", "inv-message"], ["Trivia printed on chips", "inv-message"], ["Spectacles", "inv-message"],
    ["The store or website itself", "inv-situational"], ["Subscription boxes", "inv-situational"], ["Personalization", "inv-situational"], ["High-tech store", "inv-situational"],
  ] },
  { id: "memory", ep: 5, title: "3 memory types", buckets: ["sensorymem", "stm", "ltm"], items: [
    ["Less than 1 sec (vision)", "sensorymem"], ["High capacity", "sensorymem"], ["Temporary storage of sensory information", "sensorymem"], ["A few sec (hearing)", "sensorymem"],
    ["5–9 “chunks”", "stm"], ["Less than 20 sec", "stm"], ["Information currently in use", "stm"], ["Limited capacity", "stm"],
    ["Unlimited capacity", "ltm"], ["Relatively permanent storage", "ltm"], ["Long or permanent", "ltm"], ["Fed by elaborative rehearsal", "ltm"],
  ] },
  { id: "motives", ep: 4, title: "Utilitarian vs hedonic", buckets: ["utilitarian", "hedonic"], items: [
    ["Planned purchase", "utilitarian"], ["Functional, tangible attributes", "utilitarian"], ["Spends time deciding", "utilitarian"], ["Buying rationally", "utilitarian"], ["Objective attributes", "utilitarian"],
    ["On impulse", "hedonic"], ["Purely for pleasure", "hedonic"], ["Spontaneous", "hedonic"], ["Emotional and experiential", "hedonic"], ["Set off by a trigger", "hedonic"],
  ] },
  { id: "gens", ep: 2, title: "The generations", buckets: ["boomer", "genx", "geny", "genz"], items: [
    ["Postwar", "boomer"], ["Idealism", "boomer"], ["Vinyl & movies", "boomer"], ["Collectivist", "boomer"], ["1940–59", "boomer"],
    ["Materialistic", "genx"], ["Status", "genx"], ["Brands & cars", "genx"], ["Luxury articles", "genx"], ["1960–79", "genx"], ["Capitalism & meritocracy", "genx"],
    ["Festivals & travel", "geny"], ["Experience", "geny"], ["Globalist", "geny"], ["“Me generation”", "geny"], ["1980–94", "geny"], ["Emergence of the internet", "geny"],
    ["Digital natives", "genz"], ["“Communaholic”", "genz"], ["Uniqueness", "genz"], ["Ethical", "genz"], ["“True Gen”", "genz"], ["1995–2010", "genz"],
  ] },
  { id: "posdims", ep: 6, title: "8 positioning dimensions", note: "Brand lines are invented examples, as the source allows.", buckets: ["pd-lifestyle", "pd-priceleadership", "pd-attributes", "pd-productclass", "pd-competitors", "pd-occasions", "pd-users", "pd-quality"], items: [
    ["“For people who live outdoors”", "pd-lifestyle"], ["“The slow-living tea”", "pd-lifestyle"],
    ["“Cheapest in town”", "pd-priceleadership"], ["“Nobody beats our price”", "pd-priceleadership"],
    ["“80 mg caffeine, zero sugar”", "pd-attributes"], ["“The 48-hour battery”", "pd-attributes"],
    ["“Not a soda. A sports drink.”", "pd-productclass"], ["“It's a watch, not a phone”", "pd-productclass"],
    ["“Twice the fizz of ZAP”", "pd-competitors"], ["“Unlike NOVA, we never crash”", "pd-competitors"],
    ["“The exam-night drink”", "pd-occasions"], ["“Made for Sunday mornings”", "pd-occasions"],
    ["“Made for gamers”", "pd-users"], ["“The phone for students”", "pd-users"],
    ["“Built to last ten years”", "pd-quality"], ["“Hand-finished, flawless”", "pd-quality"],
  ] },
  // ── more sets. Every card is a fragment of that term's definition or example in EXAM_CONTENT.md.
  { id: "systems", ep: 1, title: "System 1 vs System 2", buckets: ["sys1", "sys2"], items: [
    ["Fast", "sys1"], ["Instinctive", "sys1"], ["Emotional", "sys1"], ["Automatic", "sys1"], ["Unconscious", "sys1"], ["Works by association", "sys1"], ["2 + 2", "sys1"], ["Guides most of our choices", "sys1"],
    ["Slow", "sys2"], ["Logical", "sys2"], ["Deliberate", "sys2"], ["Effortful", "sys2"], ["Forward-thinking", "sys2"], ["17 × 24", "sys2"],
  ] },
  { id: "econ", ep: 1, title: "Homo vs Homer economicus", buckets: ["homo", "homer"], items: [
    ["The old economics model of a buyer", "homo"], ["Fully rational", "homo"], ["All-knowing", "homo"], ["Only choices that benefit them in the long run", "homo"],
    ["How people really behave", "homer"], ["Not rational", "homer"], ["Doesn't know everything", "homer"], ["Gives little thought to the future", "homer"],
  ] },
  { id: "laws", ep: 1, title: "Laws of human nature", buckets: ["fomo", "narcissism", "shortsight", "genmyopia", "conformity"], items: [
    ["Fear of missing out", "fomo"], ["“Only 2 left”", "fomo"], ["“Ends tonight”", "fomo"],
    ["We want to be appreciated", "narcissism"], ["We want to be recognized", "narcissism"],
    ["Instant gratification over waiting", "shortsight"],
    ["The generation we're born into shapes us", "genmyopia"],
    ["We're social animals", "conformity"], ["We want to fit in", "conformity"],
  ] },
  { id: "nudges", ep: 2, title: "3 nudges", buckets: ["default", "anchoring", "salience"], items: [
    ["Pre-selected", "default"], ["Most people stick with it", "default"], ["Eco-friendly shipping already ticked at checkout", "default"],
    ["“Was €149, now €99”", "anchoring"], ["The first, higher price comes first", "anchoring"], ["Makes the discount look more attractive", "anchoring"],
    ["A “Best Value” badge on one plan", "salience"], ["Highlighted with a color", "salience"], ["Draws attention to one specific choice", "salience"],
  ] },
  { id: "neuro3", ep: 3, title: "What neuromarketing measures", buckets: ["m-attention", "m-emotion", "m-memory"], items: [
    ["Eye-tracking", "m-attention"], ["AI attention heatmaps", "m-attention"], ["What customers look at, ignore or miss", "m-attention"], ["NeuroVision, Attention Insight", "m-attention"],
    ["Engaged or bored?", "m-emotion"], ["Do they understand, or are they overloaded?", "m-emotion"], ["Facial coding software", "m-emotion"], ["Micro facial expressions", "m-emotion"],
    ["Is the brand stored and remembered?", "m-memory"], ["Or only a random fragment?", "m-memory"],
  ] },
  { id: "tools", ep: 3, title: "Customer research tools", buckets: ["avatar", "journey", "vpc", "empathy"], items: [
    ["A fictional, composite customer profile", "avatar"], ["Built from research", "avatar"], ["Buyer persona", "avatar"],
    ["Every step the customer takes", "journey"], ["A flow diagram or table", "journey"], ["How they feel at each step", "journey"], ["Finds frustrations, mismatches and opportunities", "journey"],
    ["6 elements", "vpc"], ["Customer jobs, gains, pains", "vpc"], ["Gain creators, pain relievers", "vpc"], ["Products & services", "vpc"],
    ["Says, thinks, does and feels", "empathy"], ["Most useful at the start of a project", "empathy"], ["Understand the customer's mindset", "empathy"],
  ] },
  { id: "percept", ep: 5, title: "Sensation, perception and friends", buckets: ["sensation", "perception", "hedoniccons", "subliminal"], items: [
    ["Immediate response of our sensory receptors", "sensation"], ["Light, color, sound, odor, texture", "sensation"], ["Eyes, ears, nose, mouth, fingers, skin", "sensation"],
    ["Select, organize and interpret", "perception"], ["The process that makes sense of sensations", "perception"],
    ["Multisensory", "hedoniccons"], ["The fantasy and emotional side of products", "hedoniccons"],
    ["Below the level of conscious awareness", "subliminal"], ["A hidden smile in a logo", "subliminal"], ["Controversial, strong ethical implications", "subliminal"],
  ] },
  { id: "memmove", ep: 5, title: "How memory moves and fades", buckets: ["attgate", "elab", "chunking", "decay", "interference"], items: [
    ["Sensory memory → short-term memory", "attgate"],
    ["Short-term → long-term memory", "elab"], ["Think about the stimulus's meaning", "elab"], ["Connect it to what you already know", "elab"],
    ["Grouping small pieces into familiar units", "chunking"], ["Like a phone number", "chunking"],
    ["Memories fade over time", "decay"],
    ["New information displaces old", "interference"],
  ] },
  { id: "motivation", ep: 8, title: "Drive, expectancy, need, want", buckets: ["drive", "expectancy", "need", "want"], items: [
    ["Biological needs create unpleasant arousal", "drive"], ["A grumbling stomach", "drive"], ["We act to reduce the arousal", "drive"],
    ["Pulled by expected positive outcomes", "expectancy"],
    ["A basic goal", "need"], ["Hunger", "need"],
    ["A specific way to satisfy it", "want"], ["Fast food", "want"], ["Shaped by personality, culture and observation", "want"],
  ] },
  { id: "maslow", ep: 8, title: "Maslow's 5 levels", buckets: ["mas-physiological", "mas-safety", "mas-belonging", "mas-esteem", "mas-selfact"], items: [
    ["Food, water, warmth, rest", "mas-physiological"], ["Medicines", "mas-physiological"],
    ["Security", "mas-safety"], ["Insurance", "mas-safety"], ["Alarm systems", "mas-safety"], ["Retirement investments", "mas-safety"],
    ["Intimate relationships, friends", "mas-belonging"], ["Clubs", "mas-belonging"], ["Social media", "mas-belonging"], ["Clothing, drinks", "mas-belonging"],
    ["Prestige", "mas-esteem"], ["A feeling of accomplishment", "mas-esteem"], ["Credit cards", "mas-esteem"], ["Country clubs", "mas-esteem"], ["Cars, furniture", "mas-esteem"],
    ["Achieving one's full potential", "mas-selfact"], ["Creative activities", "mas-selfact"], ["Hobbies, travel, education", "mas-selfact"],
  ] },
  { id: "aaker", ep: 9, title: "Aaker's 5 dimensions", buckets: ["a-sincerity", "a-excitement", "a-competence", "a-sophistication", "a-ruggedness"], items: [
    ["Down-to-earth", "a-sincerity"], ["Honest", "a-sincerity"], ["Wholesome", "a-sincerity"], ["Cheerful", "a-sincerity"],
    ["Daring", "a-excitement"], ["Spirited", "a-excitement"], ["Imaginative", "a-excitement"], ["Up-to-date", "a-excitement"], ["Pepsi (“young”)", "a-excitement"],
    ["Reliable", "a-competence"], ["Intelligent", "a-competence"], ["Successful", "a-competence"], ["Intel", "a-competence"],
    ["Upper-class", "a-sophistication"], ["Charming", "a-sophistication"], ["Audi, BMW", "a-sophistication"],
    ["Outdoorsy", "a-ruggedness"], ["Tough", "a-ruggedness"], ["Harley-Davidson", "a-ruggedness"],
  ] },
  { id: "arch1", ep: 9, title: "Archetypes, part 1", note: "Match the promise, the core desire or the fear.", buckets: ["ar-innocent", "ar-hero", "ar-regular", "ar-nurturer", "ar-creator", "ar-explorer"], items: [
    ["Promises simplicity, purity", "ar-innocent"], ["Wants to be free and happy", "ar-innocent"], ["Fears doing wrong", "ar-innocent"],
    ["Promises triumph", "ar-hero"], ["Wants to prove their worth", "ar-hero"], ["Fears weakness", "ar-hero"],
    ["Wants to belong", "ar-regular"], ["Fears standing out", "ar-regular"],
    ["Promises recognition, protection", "ar-nurturer"], ["Wants to care for others", "ar-nurturer"], ["Fears selfishness", "ar-nurturer"],
    ["Promises authenticity", "ar-creator"], ["Wants to make exceptional work", "ar-creator"], ["Fears mediocrity", "ar-creator"],
    ["Promises freedom", "ar-explorer"], ["Wants adventure", "ar-explorer"], ["Fears inner emptiness", "ar-explorer"],
  ] },
  { id: "arch2", ep: 9, title: "Archetypes, part 2", note: "Match the promise, the core desire or the fear.", buckets: ["ar-rebel", "ar-lover", "ar-magician", "ar-ruler", "ar-jester", "ar-sage"], items: [
    ["Promises revolution", "ar-rebel"], ["Wants disruption", "ar-rebel"], ["Fears powerlessness", "ar-rebel"],
    ["Promises passion", "ar-lover"], ["Wants pleasure and intimacy", "ar-lover"], ["Fears being unloved", "ar-lover"],
    ["Promises knowledge, transformation", "ar-magician"], ["Wants to make dreams real", "ar-magician"], ["Fears unintended consequences", "ar-magician"],
    ["Promises power", "ar-ruler"], ["Wants control", "ar-ruler"], ["Fears chaos", "ar-ruler"],
    ["Promises entertainment", "ar-jester"], ["Wants to have fun", "ar-jester"], ["Fears boredom", "ar-jester"],
    ["Promises wisdom", "ar-sage"], ["Wants truth", "ar-sage"], ["Fears ignorance", "ar-sage"],
  ] },
  { id: "priceterms", ep: 10, title: "4 pricing terms", buckets: ["priceperception", "wtp", "pricesens", "perceivedvalue"], items: [
    ["How consumers interpret the price", "priceperception"], ["How consumers evaluate the price", "priceperception"],
    ["The maximum amount a consumer is willing to spend", "wtp"],
    ["How much changes in price influence purchasing decisions", "pricesens"],
    ["Subjective assessment of benefits relative to costs", "perceivedvalue"], ["Monetary and non-monetary costs", "perceivedvalue"],
  ] },
  { id: "surveys", ep: 10, title: "Van Westendorp vs Gabor-Granger", buckets: ["vanw", "gabor"], items: [
    ["Asks 4 questions", "vanw"], ["Too cheap, cheap, expensive, too expensive", "vanw"], ["Result: an acceptable price range", "vanw"],
    ["Would you buy at different price points?", "gabor"], ["Result: estimated demand", "gabor"], ["The revenue-maximizing price", "gabor"], ["The highest price most people still agree to pay", "gabor"],
  ] },
  { id: "pricepsych", ep: 10, title: "5 pricing tactics", buckets: ["charm", "prestige", "bogof", "comparative", "visualhl"], items: [
    ["Prices ending in 9 or 99", "charm"], ["Reduce the left digit by one", "charm"], ["€9.99 feels much less than €10", "charm"], ["Works on irrational buying", "charm"],
    ["Round the figures", "prestige"], ["Feels premium", "prestige"], ["$99.99 becomes $100", "prestige"],
    ["Buy one, get one free", "bogof"],
    ["Two similar products offered at the same time", "comparative"], ["One price made much more attractive", "comparative"],
    ["The old price next to the new one", "visualhl"], ["Labels, bold", "visualhl"], ["Customers feel they're getting a bargain", "visualhl"],
  ] },
];

export const RISK_CUSTOMERS = [
  ["r-monetary", "It's €30,000 and that's ALL I have. What if something else comes up?", "💸"],
  ["r-monetary", "A university degree costs so much. What if I lose all that money?", "🎓"],
  ["r-monetary", "This car is a huge chunk of my savings…", "🚗"],
  ["r-functional", "What if this laptop breaks down on day two?", "💻"],
  ["r-functional", "Will this blender actually do the job?", "🥤"],
  ["r-functional", "What if the phone just stops working?", "📱"],
  ["r-physical", "A chainsaw? I could hurt myself.", "🪚"],
  ["r-physical", "Is this motorbike safe for me?", "🏍️"],
  ["r-physical", "Could this medicine harm my health?", "💊"],
  ["r-social", "What will my friends think of this coat?", "🧥"],
  ["r-social", "Everyone will see me in this car. Will they judge me?", "👀"],
  ["r-social", "Will people laugh at these sneakers?", "👟"],
  ["r-psychological", "A €2,400 watch… I'll feel guilty for a month.", "⌚"],
  ["r-psychological", "This spa weekend feels like too much of a treat for me.", "🧖"],
  ["r-psychological", "Do I really deserve this designer bag?", "👜"],
];

export const ORDER_SETS = [
  { id: "maslow", ep: 8, title: "Maslow's hierarchy", hint: "Bottom to top", items: ["mas-physiological", "mas-safety", "mas-belonging", "mas-esteem", "mas-selfact"], why: "Physiological → Safety → Belongingness & love → Esteem → Self-actualization. Levels 1–2 are basic needs, 3–4 psychological needs, 5 self-fulfillment." },
  { id: "perception", ep: 5, title: "The 6 stages of perception", hint: "First to last", items: ["st-stimuli", "st-receptors", "st-exposure", "st-attention", "st-interpretation", "st-adaptation"], why: "Sensory stimuli → Sensory receptors → Exposure → Attention → Interpretation → Adaptation." },
  { id: "memflow", ep: 5, title: "The memory flow", hint: "From the senses to permanent storage", items: ["sensorymem", "attgate", "stm", "elab", "ltm"], why: "Sensory memory → attention gate → short-term memory → elaborative rehearsal → long-term memory." },
  { id: "bun", ep: 5, title: "The cinnamon-bun example", hint: "The lecturer's store example, in order", raw: ["You smell cinnamon buns in a store", "It reaches your nose", "You notice it", "You think “I'm hungry”", "You buy one, or ignore it"], why: "Stimulus → receptors → exposure → attention and interpretation → adaptation." },
  { id: "vw", ep: 10, title: "Van Westendorp's 4 questions", hint: "Lowest price to highest", raw: ["Too cheap", "Cheap (inexpensive)", "Expensive", "Too expensive"], why: "Van Westendorp asks 4 questions: too cheap, cheap (inexpensive), expensive, too expensive. Result: an acceptable price range." },
  { id: "gens", ep: 2, title: "The generations", hint: "Oldest to youngest", items: ["boomer", "genx", "geny", "genz"], why: "Boomer 1940–59 → Gen X 1960–79 → Gen Y 1980–94 → Gen Z 1995–2010." },
];

// kind: tag | checkout | pair. fam: nudge | price
export const TACTICS = [
  { t: "charm", fam: "price", kind: "tag", price: "€9.99", sub: "T-shirt" },
  { t: "charm", fam: "price", kind: "tag", price: "€199", sub: "Headphones" },
  { t: "charm", fam: "price", kind: "tag", price: "€4.99", sub: "ZAP 6-pack" },
  { t: "prestige", fam: "price", kind: "tag", price: "€500", sub: "Leather bag", lux: true },
  { t: "prestige", fam: "price", kind: "tag", price: "$100", sub: "Perfume", lux: true },
  { t: "prestige", fam: "price", kind: "tag", price: "€2,000", sub: "Watch", lux: true },
  { t: "bogof", fam: "price", kind: "banner", text: "BUY 1 GET 1 FREE" },
  { t: "bogof", fam: "price", kind: "banner", text: "2 for the price of 1: buy one, get one free" },
  { t: "comparative", fam: "price", kind: "pair", a: ["Basic buds", "€79"], b: ["Pro buds", "€84"] },
  { t: "comparative", fam: "price", kind: "pair", a: ["Small popcorn", "€6.50"], b: ["Large popcorn", "€7"] },
  { t: "visualhl", fam: "price", kind: "strike", old: "€60", now: "€39", label: "NEW PRICE" },
  { t: "visualhl", fam: "price", kind: "strike", old: "€120", now: "€89", label: "SALE" },
  { t: "default", fam: "nudge", kind: "checkout", lines: [["Eco-friendly shipping", true], ["Express shipping", false]] },
  { t: "default", fam: "nudge", kind: "checkout", lines: [["Annual plan", true], ["Monthly plan", false]] },
  { t: "default", fam: "nudge", kind: "checkout", lines: [["Add 2-year protection", true]] },
  { t: "anchoring", fam: "nudge", kind: "speech", text: "“Was €149, now €99.”" },
  { t: "anchoring", fam: "nudge", kind: "speech", text: "“Normally €300… today €180.”" },
  { t: "salience", fam: "nudge", kind: "plans", plans: ["Basic", "Plus", "Max"], hot: 1, badge: "BEST VALUE" },
  { t: "salience", fam: "nudge", kind: "plans", plans: ["S", "M", "L"], hot: 2, badge: "MOST POPULAR" },
];
export const TACTIC_WHY = {
  charm: "Charm pricing: reduce the left digit by one, with prices ending in 9 or 99.",
  prestige: "Prestige pricing: the opposite of charm. Round the figures so it feels premium.",
  bogof: "BOGOF: buy one, get one free.",
  comparative: "Comparative pricing: two similar products at the same time, one price made much more attractive.",
  visualhl: "Visually highlight the different prices: the old price next to the new one (labels, bold).",
  default: "Default option: pre-selected. Most people stick with the default.",
  anchoring: "Anchoring: the first, higher price sets a mental anchor, so the discount looks more attractive.",
  salience: "Salience: a color or a badge draws attention to one specific choice.",
};

// Map It puzzles. Quadrants: TL, TR, BL, BR (x: low→high, y: high at top).
export const MAPS = [
  { id: "pq", x: ["Low price", "High price"], y: ["Low quality", "High quality"], brands: [
    ["ZAP", "BR", "Costs the most of all, and people say the quality is poor."],
    ["NOVA", "TR", "Expensive, and buyers call it the best-made on the shelf."],
    ["BOLT", "BL", "The cheapest can in the fridge. Nobody expects much from it."]], gap: "TL", gapText: "High quality at a low price: nobody is there." },
  { id: "sp", x: ["Low sugar", "High sugar"], y: ["Low price", "High price"], brands: [
    ["FIZZO", "TR", "Very sweet, and pricey."],
    ["DROP", "BR", "Loaded with sugar, and the cheapest soda in the shop."],
    ["PURA", "TL", "Barely any sugar, and it costs a lot."]], gap: "BL", gapText: "Low sugar at a low price: an open spot." },
  { id: "st", x: ["Low sugar", "High sugar"], y: ["Weak taste", "Great taste"], brands: [
    ["MELLO", "TR", "Sugary, and everyone loves the taste."],
    ["BLAND-O", "BL", "No sugar, and no flavor either."],
    ["STIKY", "BR", "Full of sugar, yet people say it tastes of nothing."]], gap: "TL", gapText: "Low sugar that still tastes great: the gap." },
  { id: "pq2", x: ["Low price", "High price"], y: ["Low quality", "High quality"], brands: [
    ["KICKR", "TL", "Cheap sneakers that reviewers rate as excellent."],
    ["STRIDE", "TR", "Top quality, top price."],
    ["FLOP", "BL", "Cheap, and they fall apart."]], gap: "BR", gapText: "High price with low quality: empty, and for good reason. A gap is only worth taking if buyers want it." },
];

export const GEN_PERSONAS = [
  ["boomer", "I grew up in the postwar years. I was an idealist, a bit of a revolutionary. My money goes on vinyl and movies."],
  ["boomer", "We were collectivist. I buy for ideology, not for show."],
  ["genx", "I came of age when capitalism and meritocracy took over. I'm competitive. I spend on status: brands and cars."],
  ["genx", "Call me materialistic and individualistic. Luxury articles are how I show I made it."],
  ["geny", "I grew up with globalization and the first internet. I'd rather pay for an experience: festivals and travel."],
  ["geny", "I question everything and I'm oriented to self. They call us the “me generation”. I love a flagship store."],
  ["genz", "I'm a digital native living on social networks. I want things that are unique and ethical."],
  ["genz", "My identity is undefined, I'm a “communaholic” and a “dialoguer”. McKinsey calls us “True Gen”."],
  ["genz", "Mobility and multiple realities are normal for me. I'm realistic, and my consumption is unlimited."],
  ["boomer", "Dictatorship and repression shaped my youth. I believe in ideas more than brands."],
  ["genx", "Political transition was the backdrop of my twenties. Status matters to me."],
  ["geny", "Economic stability, a globalist outlook, and a ticket to the next festival."],
];

export const DUELS = [
  { id: "psy-beh", ep: 4, sides: ["psychographic", "behavioral"], hook: "PSYCHO = the mind. BEHAVIOR = the wallet.", rounds: [
    ["Targets vegans who care about animal welfare.", 0], ["Targets shoppers who buy only on Black Friday.", 1], ["Targets heavy users who reorder every week.", 1], ["Targets people whose hobby is climbing.", 0],
    ["Groups people by how price-sensitive they are.", 1], ["Groups people by personality and attitudes.", 0], ["Groups customers by loyalty.", 1], ["Groups people by their fears and beliefs.", 0]] },
  { id: "sys", ep: 1, sides: ["sys1", "sys2"], hook: "System 1 guides most of our choices.", rounds: [
    ["2 + 2", 0], ["17 × 24", 1], ["Grabbing the snack at the till without thinking.", 0], ["Comparing three phone contracts line by line.", 1], ["Fast, instinctive, emotional.", 0], ["Slow, logical, effortful.", 1], ["Works by association.", 0], ["Forward-thinking.", 1]] },
  { id: "econ", ep: 1, sides: ["homo", "homer"], hook: "Homo = the wrong model. Homer = the real us.", rounds: [
    ["Fully rational and all-knowing.", 0], ["Gives little thought to the future.", 1], ["The old economics model of a buyer.", 0], ["How people really behave.", 1], ["Only makes choices that benefit them in the long run.", 0], ["Doesn't know everything.", 1]] },
  { id: "conflicts", ep: 8, sides: ["c-appapp", "c-appavo", "c-avoavo"], hook: "Two yeses. A yes-but. Two nos.", rounds: [
    ["Burger or kebab?", 0], ["Ice cream on a diet.", 1], ["Costly winter tires or less-safe all-season tires.", 2], ["Two great concerts on the same night.", 0], ["A luxury watch you'd feel guilty about.", 1], ["Two undesirable alternatives.", 2], ["A guilt of desire occurs.", 1], ["Links to cognitive dissonance.", 0]] },
  { id: "vw-gg", ep: 10, sides: ["vanw", "gabor"], hook: "VAN = a RANGE. GABOR = the one best price.", rounds: [
    ["“At what price is it too cheap?”", 0], ["“Would you buy it at €70?”", 1], ["Gives an acceptable price range.", 0], ["Finds the revenue-maximizing price.", 1], ["Asks 4 questions.", 0], ["Builds estimated demand.", 1], ["“At what price is it too expensive?”", 0], ["The highest price most people still agree to pay.", 1]] },
  { id: "maps", ep: 3, sides: ["journey", "empathy", "avatar"], hook: "Steps. One moment. Who.", rounds: [
    ["Every step the customer takes, and how they feel at each.", 0], ["Says, thinks, does, feels.", 1], ["A fictional, composite customer profile.", 2], ["Finds frustrations, mismatches and opportunities.", 0], ["Most useful at the start of a project.", 1], ["Make 3–5 per project.", 2], ["“Step into your customer's shoes.”", 0], ["Use a photo to build empathy.", 2]] },
  { id: "nudges", ep: 2, sides: ["default", "anchoring", "salience"], hook: "Pre-selected. A reference price. Visual emphasis.", rounds: [
    ["Eco-shipping already ticked.", 0], ["“Was €149, now €99.”", 1], ["A “Best Value” badge.", 2], ["Most people stick with it.", 0], ["The first, higher price sets it.", 1], ["A color draws attention to one choice.", 2]] },
  { id: "charm-prestige", ep: 10, sides: ["charm", "prestige"], hook: "Charm ends in 9. Prestige rounds up.", rounds: [
    ["€9.99", 0], ["$100", 1], ["Reduce the left digit by one.", 0], ["Round the figures so it feels premium.", 1], ["Works on irrational buying.", 0], ["€500 instead of €499.", 1]] },
  { id: "aaker-arch", ep: 9, sides: ["a-ruggedness", "ar-rebel"], labels: ["Aaker dimension", "Archetype"], generic: true, hook: "Traits vs characters. 5 vs 12.", rounds: [
    ["Ruggedness", 0], ["The Rebel", 1], ["Sincerity", 0], ["The Nurturer", 1], ["Sophistication", 0], ["The Jester", 1], ["Competence", 0], ["The Explorer", 1], ["Excitement", 0], ["The Sage", 1], ["A character with a core desire and a fear.", 1], ["A personality trait with facets.", 0]] },
  { id: "util-hed", ep: 4, sides: ["utilitarian", "hedonic"], hook: "Planned vs for pleasure.", rounds: [
    ["Comparing warranties before buying a fridge.", 0], ["An impulse candy bar at the till.", 1], ["Functional, tangible, objective attributes.", 0], ["Spontaneous and experiential.", 1], ["Planning the purchase.", 0], ["Purely for pleasure.", 1]] },
  { id: "mem", ep: 5, sides: ["sensorymem", "stm", "ltm"], hook: "A blink. 20 seconds. Forever.", rounds: [
    ["Less than 1 sec for vision.", 0], ["5–9 chunks.", 1], ["Unlimited.", 2], ["Less than 20 sec.", 1], ["High capacity, gone in a moment.", 0], ["Relatively permanent storage.", 2]] },
  { id: "inv", ep: 7, sides: ["inv-product", "inv-message", "inv-situational"], hook: "The thing. The story. The place.", rounds: [
    ["Interest in a particular product.", 0], ["Engagement with a story or narrative.", 1], ["Engagement with a store or website.", 2], ["Raised by gamification.", 0], ["Raised by celebrity endorsers.", 1], ["Raised by subscription boxes.", 2]] },
  { id: "soc-psy", ep: 7, sides: ["r-social", "r-psychological"], hook: "Others judging you vs you judging yourself.", rounds: [
    ["“What will friends think of my outfit?”", 0], ["“I'll feel guilty about this luxury.”", 1], ["Self-esteem and self-confidence at stake.", 0], ["Affiliations and status at stake.", 1], ["Socially visible goods: clothes, jewelry.", 0], ["One possible fix: “you deserve it”.", 1], ["One possible fix: social proof.", 0], ["Services that demand self-discipline or sacrifice.", 1]] },
];

// Campaign: which mini-games each level uses (the mini-boss is added automatically).
export const CAMPAIGN = {
  1: [["match"], ["duel", { duels: ["sys", "econ"] }], ["blank"]],
  2: [["tactic", { fam: "nudge" }], ["gen"], ["sort", { sets: ["gens"] }]],
  3: [["match"], ["duel", { duels: ["maps"] }], ["blank"]],
  4: [["sort", { sets: ["segbases", "motives"] }], ["duel", { duels: ["psy-beh", "util-hed"] }], ["match"]],
  5: [["order", { sets: ["perception", "memflow", "bun"] }], ["sort", { sets: ["memory"] }], ["match"]],
  6: [["map"], ["sort", { sets: ["posdims"] }], ["blank"]],
  7: [["risk"], ["sort", { sets: ["risks", "involvement"] }], ["duel", { duels: ["soc-psy", "inv"] }]],
  8: [["order", { sets: ["maslow"] }], ["sort", { sets: ["conflicts"] }], ["duel", { duels: ["conflicts"] }]],
  9: [["who"], ["match"], ["duel", { duels: ["aaker-arch"] }]],
  10: [["tactic", { fam: "price" }], ["duel", { duels: ["vw-gg", "charm-prestige"] }], ["match"]],
};
