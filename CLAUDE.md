# BUY OR DIE: Make My Exam Episodes

## What I want

I have a Consumer Behavior final exam. Turn my course into an **animated episodic series**: 11 episodes, about **60 minutes in total**, landscape 16:9.

It must be fun, high-energy and high-retention, like a good animated YouTube show with recurring characters, a story in every episode, and quiz breaks where I pause and answer. It also has to genuinely teach me every term so I can answer multiple-choice and open-ended exam questions.

**Not** an animated PowerPoint.

## Files in this folder

| File | What it is |
|---|---|
| `DESIGN.md` | Show bible: cast (Mo, Rush, Sage, Vera, Pix, Narrator), art direction, palette, type, reusable scene templates, motion and sound rules |
| `episodes/EP01…EP11.md` | Full scene-by-scene scripts: dialogue, term cards, quiz cards, diagrams, timings. **Build these as written.** |
| `EXAM_CONTENT.md` | Source of truth for every fact, plus model answers for the homework prompts |
| `review_class_transcript.txt` | The lecturer's exam-review class (backup context) |
| `sources/` | The lecturer's 3 PowerPoint decks and my slide photos (backup context, and visual reference for the diagrams) |
| `STUDY_HUB_PROMPT.md` | **Later**, a separate project. Ignore it until the episodes are done. |

## Rules

1. **No approval needed. Build and render everything without waiting for me.** I'm asleep while this runs.
   - Check your own work instead: preview, take frame screenshots, fix problems, then render.
   - Keep a running `PROGRESS.md` (what's done, what's next) so any new session can pick up where the last one stopped.
2. **Facts come only from `EXAM_CONTENT.md`.**
   - The story, jokes and invented brands are free to change.
   - Definitions, numbers, lists and model answers are not.
   - Don't add facts from general knowledge. If a script and `EXAM_CONTENT.md` ever disagree, `EXAM_CONTENT.md` wins. Tell me.
3. **The videos must work and look great. There's no time limit.**
   - Iterate until each episode is genuinely good.
   - Check frames yourself before rendering.
4. **Original characters only.**
   - Nothing that resembles an existing cartoon, mascot or brand character.
   - Never draw Homer Simpson. "Homer economicus" is spoken only.
   - No real logos; products on screen are invented.
5. **Quiz options are named by the term itself, never A/B/C/D.**
6. **Definitions on screen hold still and stay readable for 3–4 seconds.** Energy comes from story, cuts, character reactions and the quiz game, not from distracting effects.

## Tech

- **Remotion**, with its official agent skills: `npx skills add remotion-dev/skills`.
- Build reusable components:
  - the characters, as code-drawn SVG with poses, blinks and lip flaps
  - `TermCard`, `QuizCard`, `ConfuseCard`, `Recap`, `HomeworkCard`
  - the diagram scenes listed in each script
- **Voices: free `edge-tts`** (`pip install edge-tts`). My ElevenLabs credits are used up, so don't spend any.
  - Give each character a distinct Microsoft neural voice and lock them in `voices.json`.
  - Use edge-tts word timings for the captions and lip-sync.
  - **American accents only. No British voices.**
  - **Andrew is the voice I hear most, so he narrates.** Narrator = `en-US-AndrewNeural` (or `en-US-AndrewMultilingualNeural`).
  - To make Andrew the voice heard most, the Narrator reads **every term-card definition, quiz question, quiz answer, recap and homework card** aloud. The characters say their story lines around those.
  - Mo = `en-US-BrianNeural`, young and energetic.
  - Vera = `en-US-AvaNeural` (female, US).
  - Pix = `en-US-EricNeural`, faster rate.
  - Rush = `en-US-JennyNeural`, faster rate and higher pitch.
  - Sage = `en-US-GuyNeural`, slower rate and lower pitch.
  - Check that every voice ID exists with `edge-tts --list-voices`. If one is missing, swap in another `en-US-` voice.
  - Use the pronunciation respellings from `DESIGN.md`.
- Music and sound effects: royalty-free only. One looped track per episode, ducked under the voices, plus the small sound-effect set in `DESIGN.md`.
- Per episode, also produce:
  - `chapters.txt`, with a timestamp per term
  - a one-page printable `sheets/EPxx.pdf` with the key terms and one diagram, for me to rewrite by hand

## Order of work

1. Build the cast and the shared components. Check them in frame screenshots.
2. Build, self-review and render EP04 (segmentation) first.
3. Then do the rest in this order: EP07, EP08, EP10, EP09, EP05, EP06, EP01, EP02, EP03, EP11. Render each one as soon as it passes your own review, so finished episodes exist even if the usage limit hits.
4. Put the finished MP4s in `renders/`, named like `EP01_You_Are_Not_a_Calculator.mp4`.

**Watch order** for me is EP01 → EP11.
