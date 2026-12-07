# ALL DONE: Buy or Die, all 11 episodes rendered (finished 02:56, 5 Dec 2026)

## Summary
All 11 episodes are in `renders/` as 1920x1080, 30 fps MP4s, each with a `EPxx_chapters.txt`. All 11 one-page study sheets are in `sheets/EPxx.pdf`.

| Episode | File | Runtime |
|---|---|---|
| EP01 | EP01_You_Are_Not_a_Calculator.mp4 | 6:42 |
| EP02 | EP02_The_Checkout_Trap.mp4 | 6:26 |
| EP03 | EP03_Pixs_Lab.mp4 | 6:47 |
| EP04 | EP04_Five_Ways_to_Stalk_Mo.mp4 | 6:24 |
| EP05 | EP05_The_Cinnamon_Bun_Ambush.mp4 | 5:50 |
| EP06 | EP06_Veras_Map_of_Your_Mind.mp4 | 5:02 |
| EP07 | EP07_Mo_Buys_a_Car_and_Panics.mp4 | 6:28 |
| EP08 | EP08_Burger_or_Kebab.mp4 | 6:28 |
| EP09 | EP09_Brands_Come_Alive.mp4 | 6:53 |
| EP10 | EP10_The_Price_of_Sneakers.mp4 | 6:23 |
| EP11 | EP11_Mo_vs_The_Exam.mp4 | 7:40 |

Total: about 71 minutes (target was about 60).

### Where a script and EXAM_CONTENT.md disagreed (EXAM_CONTENT.md won)
- EP10: charm pricing "works on irrational buying" (script said System 1).
- EP06: positioning definition has no "relative to competing brands"; Sage's category line dropped.
- EP05: attention definition uses the EXAM_CONTENT wording.
- EP02: the "Harvard study" on the insurance form is dropped (not in EXAM_CONTENT).
- EP03: attention tools are "NeuroVision, Attention Insight" (script said Attention Insight and Neurons); the four companies are shown as one list, not assigned to tools.
- EP01: bank example names Revolut and First Direct as plain text, as in EXAM_CONTENT.
- Quiz distractors follow the scripts.

### Not done / worth knowing
- Review was by contact sheets of still frames (in `review/epNN/`). I did not watch any episode end to end or listen to the full audio mix.
- The design-critique and accessibility-review skills were not run.
- No money or paid credits spent: voices are edge-tts, music and sound effects are generated in code. Nothing was sent or posted.
- The 07:01 resume job (`com.buyordie.resume`) is still registered; it will see this ALL DONE line and skip. Remove it with `launchctl bootout gui/$(id -u)/com.buyordie.resume`.
- To rebuild an episode: in `video/`, `npx tsx scripts/build.ts N` then `scripts/queue.sh N`. Sheets: `npx tsx scripts/dump.ts` then `python3 scripts/sheets.py`.

---

## Build log (older heading: PROGRESS)

## Log
- 01:45 Read CLAUDE.md, DESIGN.md, EXAM_CONTENT.md. caffeinate running.
- 01:50 Resume job `com.buyordie.resume` registered with launchd for 07:01 (files in `resume/`). It opens Terminal and runs `claude --model claude-fable-5-2 "Continue the Buy or Die build…"` in this folder, and restarts caffeinate.
  - NOTE: it starts with your normal Claude Code permission settings. I did not add a skip-permissions flag: choosing a weaker permission mode for a future session is yours to do. If the resumed session is waiting on a permission prompt when you wake up, approve it or switch its mode.
  - It is one-time: the job unregisters itself after firing, and does nothing if the first line of this file says ALL DONE.

## Next
- Set up Remotion project, theme, cast, shared components.

## 02:10 — Shared system built, EP04 rendered
- Remotion project in `video/` (data-driven: `src/episodes/epNN.ts` → `npx tsx scripts/build.ts N` → voices + timeline → `scripts/render.sh N`).
- Voices via edge-tts (cached in `video/public/voice`), music + SFX synthesized locally (`scripts/audio_gen.py`), so royalty-free.
- Review per episode: `node scripts/sheet.mjs N all 0.8` → contact sheets in `review/epNN/`.
- **EP04 rendered**: `renders/EP04_Five_Ways_to_Stalk_Mo.mp4` (6:24). Chapters in `renders/EP04_chapters.txt`.
- EP07 built and reviewed (risk-card layout fixed), rendering now.
- Skills note: ai-voiceover / ai-music-and-sound / theme-factory were loaded but are ElevenLabs/slide oriented, so not used (no paid tools).
- Next: EP08, EP10, EP09, EP05, EP06, EP01, EP02, EP03, EP11, then sheets/EPxx.pdf.
- 02:25 **EP07 rendered**: `renders/EP07_Mo_Buys_a_Car_and_Panics.mp4` (6:28). EP08 built + reviewed, rendering. Next: EP10.
- 02:45 **EP08 rendered**: `renders/EP08_Burger_or_Kebab.mp4` (6:28). EP10 built + reviewed, rendering. Next: EP09.
- 03:10 **EP10 rendered**: `renders/EP10_The_Price_of_Sneakers.mp4` (6:23). EP09 rendering, EP05 built + reviewed and queued. Next: EP06, EP01, EP02, EP03, EP11.
- 03:30 **EP09 rendered**: `renders/EP09_Brands_Come_Alive.mp4` (6:53). EP05 rendering. EP06 in review.
- 02:25 (clock corrected: earlier times in this log were estimates) **EP05 rendered**: `renders/EP05_The_Cinnamon_Bun_Ambush.mp4`. EP06 reviewed, rendering. Next: EP01, EP02, EP03, EP11, sheets.
- 02:29 EP01 built (6.7 min) + reviewed, queued for render. New generic list diagram (src/diagrams/list.tsx). Next: EP02.
- 02:34 EP06 rendered (5:02). EP02 built (6.4 min) + reviewed, queued. Script said 'Harvard study' for the insurance form; EXAM_CONTENT doesn't, so dropped. Next: EP03.
- 02:39 EP01 rendered. EP02 rendering, EP03 built (6.8 min) + reviewed, queued. EP03: attention tools follow EXAM_CONTENT (NeuroVision, Attention Insight), companies shown as one list, not assigned to tools as the script did. Next: EP11.
- 02:45 EP02 rendered. EP03 rendering, EP11 built (7.7 min, 21 boss quizzes) + reviewed, queued. Next: sheets/EPxx.pdf, final summary.

- 02:47 All 11 sheets/EPxx.pdf generated (one page each), three checked by eye.
- 02:56 EP11 rendered (exit 0, 7:40). All done.
