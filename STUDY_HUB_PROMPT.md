# Prompt: "Buy or Die" Study Hub

*Paste this into Claude Code once the 11 episodes are rendered. Keep it in the same project folder as `EXAM_CONTENT.md`, `DESIGN.md` and the rendered videos.*

---

## Goal

Build me a polished, animated study hub for my Consumer Behavior final exam (multiple choice + open-ended). It runs locally on localhost and has everything in one place: the episodes, flashcards, quizzes, slides, notes and practice questions. It should feel like part of the "Buy or Die" show, not a generic study app.

## Rules

- **Source of truth for content: `EXAM_CONTENT.md` only.** Every term, definition, quiz question and model answer comes from it. Don't add facts from general knowledge.
- **Look and feel: `DESIGN.md`.** Use the same dark neon palette, the same fonts and the same cast (Mo, Rush, Sage, Vera, Pix), with Rush and Sage reacting to my answers.
- **Local-first:** no accounts and no backend. Save progress in localStorage.
- **One command to start:** `npm run dev`.
- **Multiple-choice options are always named by the term itself, never A/B/C/D.**
- Keep it fast and smooth. Animate it like the show (snappy springs, pops, swooshes), but never let motion get in the way of reading.

## What I want (7 sections)

### 1. Episodes
- All 11 rendered MP4s in watch order (Ep 1 → Ep 11).
- Chapter markers for each term, so I can click straight to any term.
- Speed control.
- Mark as watched.
- "Continue where I left off."

### 2. Flashcards
- Built from every term in `EXAM_CONTENT.md`: term on the front; definition, example and source on the back.
- A satisfying flip animation.
- Spaced repetition with **Again / Good / Easy** buttons.
- Shuffle, and filter by episode.
- **Confusion-pair mode:** shows two look-alike terms side by side, for example psychographic vs behavioral, approach-avoidance vs avoidance-avoidance, or Van Westendorp vs Gabor-Granger. I have to say which is which.

### 3. Quiz mode
- Multiple-choice questions from the quiz items in `EXAM_CONTENT.md`.
- Optional 5-second countdown ring, the same as in the episodes.
- 🔥 streak counter, with Rush celebrating or crying.
- Mixed mode that pulls questions from across all episodes, plus single-episode mode.
- Score history over time.

### 4. Animated slides
- One deck per episode with the key terms plus animated diagrams:
  - segmentation tree
  - perceived-risk cards (flip to show the fix)
  - perception flow
  - memory boxes
  - Maslow pyramid
  - motivational-conflict arrows
  - perceptual map
  - Van Westendorp and Gabor-Granger charts
  - Aaker's 5 columns
  - 12-archetype grid
  - generations table
- Keyboard navigation (← → and space). Full-screen mode.

### 5. Notes
- A one-page summary sheet per episode: terms, short definitions and one simple diagram.
- Clean and printable, made for rewriting by hand. Print-to-PDF should look good.

### 6. Open-ended practice
- The homework question from each episode.
- I answer in a text box *or* upload a photo of my handwritten answer.
- After I attempt it, show the model answer from `EXAM_CONTENT.md`.
- Self-rating: Nailed it / Partly / Missed it. No auto-grading needed (only add it if it's easy).

### 7. Dashboard
- Progress per episode: watched, flashcards mastered, quiz accuracy, open-ended self-ratings.
- **Weak topics** list, based on quiz misses, "Again" cards and "Missed it" ratings, with a one-click "drill my weak spots" session.
- A days-until-exam countdown that I can set.

## Done when

- [ ] `npm run dev` starts it on localhost with no errors.
- [ ] All 11 episodes play in order, with working chapter markers and speed control.
- [ ] Every term in `EXAM_CONTENT.md` appears as a flashcard, and the confusion-pair mode works.
- [ ] The quiz works in mixed and single-episode modes, with the countdown, streak and history. No lettered options anywhere.
- [ ] Each episode has a slide deck with its diagrams, and keyboard navigation works.
- [ ] The notes sheets print cleanly.
- [ ] Open-ended practice shows the model answer after an attempt and saves my self-rating.
- [ ] The dashboard shows progress and weak topics, and progress survives a page reload.
- [ ] It looks and feels like "Buy or Die" (`DESIGN.md`), not a template.
