# BUY OR DIE: Design & Look

This file covers the show bible: the cast, art direction and reusable scene templates. Every episode script in `episodes/` uses these names and templates.

## Format

- 16:9 landscape, 1920×1080, 30 fps.
- Episodes run 5–6 minutes each. Ep 11 runs about 4 minutes. The full series is about 60 minutes.
- Animated in Remotion (React). Everything is code-drawn: SVG characters, shapes and type. No stock footage.

## Art direction

**Style:** bold flat 2D cartoon in the style of a modern explainer show. Thick rounded outlines (6 px), chunky shapes, squash and stretch on every character move, snappy easing (spring in, ease out).

**Palette:** a dark world with neon accents, so the text pops on a monitor.

| Token | Hex | Use |
|---|---|---|
| `bg` | #12101F | night-city background |
| `bg2` | #1E1A33 | panels, cards |
| `ink` | #F5F1FF | main text |
| `mo` | #FFB547 | Mo's hoodie, highlights |
| `rush` | #FF4D4D | Rush, "wrong", urgency |
| `sage` | #4DD9FF | Sage, "right", calm logic |
| `agency` | #B26CFF | Vera, Pix and the Agency world |
| `good` | #3DF5A0 | correct answers, streak |

Each episode also gets one accent color for its title card and term cards, listed in its script.

**Type:**
- Headings: a heavy rounded display face, e.g. "Rubik" 800 or "Baloo 2" 800.
- Body and captions: "Inter" 600.
- Term cards: the term at 110–140 px with the definition at 44–52 px.
- No more than 12 words of non-caption text on screen at once.

**Captions:**
- Word-by-word highlight in the lower third, synced to the voice timestamps.
- The current word lights up in the speaker's color.

## Cast (all original; must not resemble any existing character)

**MO**
- Who: a broke international uni student, early 20s. He's our shopper, and every episode is his mission.
- Look:
  - Orange oversized hoodie, hood down, messy dark hair, big expressive eyes and eyebrows.
  - Sneakers with one untied lace (his running gag).
  - Carries a cracked phone.
- Personality: dramatic, impulsive, funny. He makes the exact mistakes the exam tests, then learns.
- Poses: neutral, shocked, smug, panicking, thinking (hand on chin), celebrating (arms up), crying (comic tears), whispering.
- Voice: young, energetic male.

**RUSH (System 1)**
- A tiny red flame-shaped creature that lives in Mo's head. He pops out of Mo's hoodie hood.
- Personality: fast, emotional, impatient. Everything is "NOW!"
- He speaks in short bursts and flares up bigger when excited.
- He hosts the quiz breaks ("PAUSE THE MISSION!") and the streak counter.

**SAGE (System 2)**
- A tiny round blue owl with oversized glasses who also lives in Mo's head and sits on his shoulder.
- Personality: slow, calm, does the math. He says "Hmm… let's think" and carries a tiny calculator.
- When Sage talks, the pacing visibly slows (slower camera, softer music). That's the visual cue for System 2.

**VERA (The Agency strategist)**
- A confident marketer with a purple blazer, a sleek bob and a clipboard that turns into a tablet.
- She explains theory as if she's planning how to "win Mo".
- She speaks directly to camera in slick, witty asides.

**PIX (The Agency intern)**
- A hyper intern with big goggles, carrying a giant eye-tracking scanner gun that shows heatmaps.
- He handles research tools, data and diagrams, and says "Scanning!" a lot.

**NARRATOR**
- An off-screen voice-over, warm, like a nature documentary about shoppers.
- Used for cold opens, recaps and the homework card.

**THE AGENCY HQ**
- A purple glass office floating over the night city, with screens everywhere.
- It's the setting for theory scenes.

## Real brands

- Real brand names may be *spoken* or *shown as plain text* when the course uses them as examples (Volvo, Apple, Harley-Davidson…).
- Never draw real logos, mascots or packaging. Products on screen are invented, e.g. "ZAP energy drink" or "NOVA phone".

## Reusable scene templates

1. **`TitleCard`**: the episode number, a big title that slams in with squash, the episode accent color, and Mo's pose for that episode. 3s.
2. **`ColdOpen`**: the Narrator says "Previously on Buy or Die…" over a 1-second flash montage, then the two `QuizCard`s.
3. **`TermCard`**:
   - The term slams in (scale 0→1.1→1, pop sound), then the definition types in word by word.
   - It **holds still for 3–4 seconds** after the voice finishes.
   - Characters can react at the edges of the frame, but the card itself doesn't move while it's being read.
4. **`QuizCard` ("PAUSE THE MISSION")**:
   - The screen freezes and desaturates. Rush bursts in and yells "PAUSE THE MISSION!"
   - The question appears with 4 option tiles, each named by its term. **Never A/B/C/D.**
   - A 5-second countdown ring with ticks, then the correct tile glows green (`good`) and the wrong ones dim.
   - One line explains why it's right.
   - The streak counter 🔥 in the top-right goes up by one.
   - About 12–14 seconds in total.
5. **`ConfuseCard` ("DON'T CONFUSE THESE")**:
   - A versus split screen with the two terms in left and right corners, like a fighting game intro.
   - Each side has a one-line definition and one example, and a memory hook appears at the bottom.
   - About 15–20 seconds.
6. **`DiagramScene`**: the episode's main framework animated step by step (see each script). Built as a reusable component.
7. **`Recap`**: fast cuts with one line per term (about 2 seconds each), synced to a music hit.
8. **`HomeworkCard`**:
   - A notebook-paper background with the open-ended question.
   - It says "PAUSE. Write your answer by hand. Check it against the model answer."
   - 10s hold.
9. **`EndCard`**: shows the streak total and a "Next episode:" teaser. 4s.

## Motion & sound rules

- Something changes every 2–3 seconds: a push-in, a character reaction, a cut, a caption.
- Definitions themselves stay still and readable.
- Music: one upbeat loop per episode, ducked to about −22 dB under voices. It drops out during the quiz countdown, which is ticks only.
- SFX set: whoosh (transitions), pop (term in), tick (countdown), ding (correct), buzzer (wrong), record-scratch (Mo's mistake moments).
- No memes, no random B-roll, nothing on screen that isn't about the lesson.

## Voices & pronunciation

- Use ElevenLabs if there are credits, otherwise edge-tts. Each character gets a distinct voice, locked in `voices.json`.
- Respell these in the TTS input only:
  - Van Westendorp → "Van WEST-en-dorp"
  - Gabor-Granger → "GAH-bor GRAIN-jer"
  - Affectiva → "Af-fek-TEE-va"
  - Aaker → "AH-ker"
  - Maslow → "MAZ-low"
  - Damasio → "dah-MAH-see-oh"
  - Kahneman → "KAHN-eh-man"
