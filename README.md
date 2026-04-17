# AquaNote Technical Pitch Site

Astro-based technical pitch site for AquaNote waterproof sticky notes.

## Quick Start

```bash
cd aquanote-web
npm install
npm run dev
```

Visit http://localhost:4321

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Tech Stack

- **Astro 6** — Static site generation with islands architecture
- **React 19** — Interactive components (3D viz, forms)
- **Three.js** — 3D sticky note visualization
- **OKLCH colors** — Perceptually uniform color palette

## Project Structure

```
aquanote-web/
├── src/
│   ├── components/
│   │   ├── StickyNote3D.tsx    # Three.js 3D demo
│   │   ├── MaterialViewer.tsx  # Canvas polymer viz
│   │   ├── FormulaRenderer.tsx # LaTeX formulas
│   │   └── ProcessDiagram.tsx  # Manufacturing flow
│   ├── layouts/
│   │   └── Layout.astro        # Base layout
│   ├── pages/
│   │   ├── index.astro         # Main pitch page
│   │   └── api/waitlist.ts    # Waitlist API endpoint
│   └── styles/
│       └── global.css          # Design system
├── astro.config.mjs
└── package.json
```

## Design System

- **Fonts:** Clash Display (headings), DM Sans (body), JetBrains Mono (code)
- **Colors:** OKLCH-based palette, minimal light theme
- **Container:** 900px max-width, 4pt spacing scale

## Deployment

**Live:** https://aquanote-26finrczh-senik.vercel.app

Auto-deploys on push to main branch. Private GitHub repo connected.

## Related Projects

Root repo contains:
- `/app/` — Ruby on Rails main app (waitlist, e-commerce)
- `/lib/materials-simulation/` — Fortran material simulation
- `/systems/quality-control/` — Ada/SPARK QC system
- `/dsl/product-config/` — Common Lisp product DSL
