# AI-Powered Frontend Development — Interactive Workshop

A 30-slide, presenter-controlled workshop that runs entirely in the browser.
Every demo (website builder, prompt-to-website generator, AI code editor, debugging,
API calls, deployment) is a **local, deterministic simulation** — no API keys, no
backend, no internet needed after `npm install`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
# or a production build that works offline:
npm run build
npm run preview
```

Open `dist/index.html` through any static server (e.g. `npm run preview`). Jump to a slide with a URL hash: `/#14`.

## Presenting

| Key | Action |
| --- | --- |
| → / Space / PageDown | Next animation step, then next slide |
| ← / PageUp | Previous step (reverses animations), then previous slide |
| Home / End | First / last slide |
| F | Fullscreen |
| O | Slide overview |
| P | Presenter mode (notes, timer, next slide, step control) |
| N | Speaker notes panel |
| R | Replay current slide |
| Shift + R | Restart presentation (slide 1 + timer reset) |
| B or . | Black screen |
| Q | Reveal the audience question |
| T | Pause / resume timer |
| L | Demo Lab (Website Builder · Prompt → Website · Code Editor · Challenges) |
| C | Audience challenges |
| M | Toggle sound effects (off by default) |
| H or ? | Shortcut help |
| Esc | Close overlays / leave an input field |

Clicking an empty area of a slide also advances. Shortcuts are paused while typing in a demo input.

**Separate presenter window:** press `P` → “Open in separate window”. The two windows stay in sync through
`BroadcastChannel`. If the popup is blocked, the in-window presenter overlay keeps working.

## How it is built

- React + TypeScript + Vite, Tailwind CSS v4, GSAP, Framer Motion, Lucide icons. Fonts are bundled locally (Inter, Noto Sans Bengali, JetBrains Mono).
- **Navigation vs animation state are separate** (`src/hooks/usePresentation.ts`): `slide` picks the slide, `step` drives its timeline.
- **Declarative GSAP timelines** (`src/hooks/useAnimationSteps.ts`): mark elements with `data-step="n"` (reveal), `data-hide-step="n"` (hide) and `data-anim="up|left|right|scale|pop|fade|blur|draw"`. Each step becomes a timeline label; moving backwards tweens the timeline in reverse. `prefers-reduced-motion` jumps straight to the label.
- Slide metadata, step counts, questions and speaker notes live in `src/data/slides.ts`. The final step of each slide always reveals its audience question.
- One real DOM renderer (`src/components/visuals/MiniSite.tsx`) powers every mock website, driven by `src/data/websiteTemplates.ts`.

```
src/
  app/            App, presentation route, presenter window
  components/
    presentation/ engine, renderer, controls, overview, presenter, notes, help
    builder/      website builder (library, canvas, properties, device preview)
    ai-simulation/prompt → website, generation progress, code editor, AI chat
    challenges/   audience challenges
    visuals/      browser/code/device frames, MiniSite, diagrams
    slide/        SlideFrame, question card, typed text
  slides/         slide01.tsx … slide30.tsx
  data/           slides, templates, prompts, mock code, challenges
  hooks/ utils/ styles/
```

## Content notes

- No invented statistics (salaries, income, adoption). The slide 4 “race” is labelled illustrative; slide 22 QA results are simulated for the demo site.
- Tool names on slide 9 are shown with neutral monogram badges, not logos. Tool features change often — check each product's documentation.
