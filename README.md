# Zephra AI: 3D homepage

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · React Three Fiber + Drei · GSAP ScrollTrigger · Lenis · Lucide.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Content

All copy lives in [`lib/content.ts`](lib/content.ts), taken only from the approved v9 homepage. Em and en dashes were swapped for commas or "to". The Klüber testimonial block is left out until an approved quote exists. CTAs link to zephraai.com (demo, signup, pricing, how-it-works, industries, security, about).

## Page structure

| # | Section | File | 3D state |
| --- | --- | --- | --- |
| 1 | Hero: rotating benefit headline, CTAs, platforms, results, clients | `components/sections/Hero.tsx` | Glass prism turns channel spend into a sales-outcome beam |
| 2 | Connected by intelligence: 6-part diagram + interactive workspace | `Platform.tsx`, `ProductDemo.tsx` | (DOM) |
| 3 | Beyond the click: scenario tabs, light mode | `Beyond.tsx` | Prism fractures into a leaking funnel |
| 4 | Where can Zephra help you? | `Challenges.tsx` | none |
| 5 | Autonomy with accountability, pinned horizontal Act / Ask / Investigate / Wait | `Control.tsx` | Chrome gears turn with progress |
| 6 | Is Zephra right for you? FAQ + pricing | `Faq.tsx` | none |
| 7 | Give your marketing the attention it deserves | `Close.tsx` | Gold-lit core locks its rings |

## How the 3D works

- One fixed, transparent `<Canvas>` (`components/three/Experience.tsx`) sits at `z-index: 1`: above section backgrounds, below section content (`z-index: 2`).
- Each section marks where its object belongs with `data-anchor="prism|shards|gears|vault"`. `RigUpdater` reads those rectangles every frame. It converts them to world space and blends between them, so a single object glides down the page and morphs as you scroll.
- DOM to scene communication goes through the mutable `lib/sceneState.ts`, with no React re-renders. It carries pointer, input focus, form pulses, the selected path and timeline progress.
- Performance: GPU-only particle shaders, instanced shards, an environment baked once from Lightformers (no HDR download), adaptive DPR via `PerformanceMonitor`, and invisible groups skipped.
- Loading: `SceneLoader` ships three.js only to capable desktops: ≥1024px, fine pointer, WebGL2, no reduced motion, no Save-Data. It loads after idle, so it never competes with LCP. Everyone else keeps the CSS fallbacks in `components/visuals/`, which are also what renders before WebGL is ready.

## Interaction & motion

- **Grab and throw:** every 3D object (prism, funnel, gears, vault) sits in a `SceneAnchor`. Drag to spin it directly; release to throw it with inertia and friction. Spinning the prism orders the particles and flares the beam. Throwing the vault unlocks its rings, and they re-lock as it slows.
- **Cursor physics:** shards sit on springs and get shoved by the cursor. A teal light follows the pointer across chrome and glass.
- **Scroll velocity:** Lenis velocity makes particles rush, shards scatter and the prism lean.
- QA for this: `node scripts/drag-test.mjs` (server on :3100).

## MotionSites Studio MCP

`.mcp.json` registers `https://studio.motionsites.ai/api/mcp`. Approve it in Claude Code (`/mcp`) and sign in with a Studio account to use it. Generations draw on Studio's paid AI budget.

## Analytics

`lib/track.ts` pushes `cta_click`, `demo_stage`, `scenario_tab` and `object_drag` events to `window.dataLayer`.

## QA

`npm run build && npx next start -p 3100`, then `node scripts/shots.mjs` (uses local Chrome) for fold metrics and screenshots in `qa-shots/`.
