# Buy or Die

An 11-episode animated study series for a Consumer Behavior final, plus a
game-first study website. Everything is generated from code: the animation
(Remotion), the voices (free edge-tts), and the music and sound effects.

**Play it online: https://mudher03.github.io/buy-or-die/**

**Study guide (PDF, every term and model answer): https://mudher03.github.io/buy-or-die/Consumer_Behavior_Study_Guide.pdf**

## Watch the episodes

The finished videos (1920x1080, about 71 minutes in total) are not stored in
the repository itself. Download them from the **Releases** page of this
repository.

| # | Episode | Length |
|---|---------|--------|
| 1 | You Are Not a Calculator | 6:42 |
| 2 | The Checkout Trap | 6:26 |
| 3 | Pix's Lab | 6:47 |
| 4 | Five Ways to Stalk Mo | 6:24 |
| 5 | The Cinnamon Bun Ambush | 5:50 |
| 6 | Vera's Map of Your Mind | 5:02 |
| 7 | Mo Buys a Car and Panics | 6:28 |
| 8 | Burger or Kebab | 6:28 |
| 9 | Brands Come Alive | 6:53 |
| 10 | The Price of Sneakers | 6:23 |
| 11 | Mo vs The Exam | 7:40 |
| 12 | The Final Hour (one-hour review: https://mudher03.github.io/buy-or-die/#/hour) | 9:26 |

## What is in here

| Path | What it is |
|------|------------|
| `EXAM_CONTENT.md` | The facts the series teaches. This file wins over the scripts. |
| `episodes/` | The script for each episode |
| `sheets/` | A one-page study sheet (PDF) per episode |
| `renders/` | Chapter timestamps per episode (videos are in the Release) |
| `video/` | The Remotion project that renders the episodes |
| `study-hub/` | "BUY OR DIE: The Game", the study website |
| `DESIGN.md`, `CLAUDE.md` | Look, characters and build rules |
| `PROGRESS.md` | Build log and notes on where the scripts and the exam content disagreed |

## Run the study website

Needs Node.js 20 or newer.

```bash
cd study-hub
npm install
npm run dev
```

Then open http://localhost:5173. The written-answer grader uses a local
[Ollama](https://ollama.com) model (`qwen2.5:7b`); the rest of the site works
without it.

## Re-render an episode

Needs Node.js 20 or newer, Python 3 with `edge-tts`, and ffmpeg.

```bash
cd video
npm install
npx tsx scripts/build.ts 1
scripts/queue.sh 1
```

Replace `1` with the episode number. Study sheets are rebuilt with
`npx tsx scripts/dump.ts` followed by `python3 scripts/sheets.py`.

## Notes

- Characters are original. No real logos are drawn.
- The course material this is based on belongs to the course and its
  lecturer. It is shared here for study only.
