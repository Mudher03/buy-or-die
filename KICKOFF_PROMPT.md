Read CLAUDE.md in this folder, then DESIGN.md, EXAM_CONTENT.md and every script in episodes/. Build my whole "Buy or Die" animated series for my Consumer Behavior final: all 11 episodes, about 60 minutes, landscape 16:9, rendered to MP4 in renders/.

FULL PERMISSION
I'm going to sleep, so don't stop to ask me anything.
- You have my permission to install packages, create and edit any files in this project, run any commands, and use any connector, MCP tool, plugin or skill you have that helps.
- Don't wait for my approval on previews or renders. Make your own calls, check your own work (frame screenshots, fix, re-check) and keep going.
- If something blocks you, pick the most reasonable workaround, write it in PROGRESS.md and continue.
- Hard limits:
  - Don't spend money or paid credits. No paid generations, no ElevenLabs (my credits are nearly gone). Use free edge-tts voices as CLAUDE.md says.
  - Don't delete anything outside this project folder.
  - Don't send or post anything anywhere.

SKILLS TO USE
Load each of these before the step it helps with. Skip any that aren't installed, and if a better one is installed, use it.

Video build:
- Remotion agent skills. Install with `npx skills add remotion-dev/skills`, then use remotion-best-practices, remotion-create, remotion-markup, remotion-captions and remotion-render.
- video-making
- scripting-and-storyboarding
- short-form-video-script
- hook-writer
- storytelling-and-narrative
- educational-content-and-how-to

Design and look:
- frontend-design, for the overall aesthetic direction, type and motion feel
- canvas-design, for the character design sheet and poses
- theme-factory, to lock the palette and type tokens from DESIGN.md into one theme file
- dataviz and infographic-and-data-viz, for the diagram scenes (perceptual map, Van Westendorp and Gabor-Granger charts, Maslow pyramid, risk cards, generations table)
- quote-cards-and-text-graphics, for the term cards, quote cards and quiz cards
- design-and-templates, for reusable scene templates
- design-critique, to review your own frames before rendering
- accessibility-review, to check contrast and text size so everything is readable on my monitor

Audio:
- ai-voiceover
- ai-music-and-sound
- captions-and-clipping

Printable sheets:
- pdf, for the one-page sheets in sheets/

ORDER
1. Set up the Remotion project, the theme, the cast and the shared components.
2. Build, self-review and render EP04 first, then EP07, EP08, EP10, EP09, EP05, EP06, EP01, EP02, EP03, EP11.
3. Render each episode as soon as it passes your review, so finished ones exist even if my usage limit hits.
4. Update PROGRESS.md after every step.

KEEP THE MAC AWAKE
Run `caffeinate -dimsu &` at the start so the Mac doesn't sleep while you work. The charger is plugged in.

RESUME AT 7:01 AM
My usage resets at 7:00 AM Vilnius time. Before you start building, set up a one-time job on this Mac (launchd or `at`) that runs at 07:01 today. It should:
- open Claude Code in this project folder with the same model and permissions as this session
- tell it: "Continue the Buy or Die build. Read PROGRESS.md and CLAUDE.md and carry on from where the last session stopped, with the same full permissions and rules."
- start `caffeinate` again

Test that the job is scheduled (list it), then start building.

WHEN EVERYTHING IS DONE
Write a short summary at the top of PROGRESS.md:
- which episodes are rendered
- their runtimes
- anything you couldn't do

Then stop.
