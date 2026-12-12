# Zephra rebuild spec: "Signal", a cinematic, futuristic landing page

The owner rejected the docs-only approach and the restrained look. In their words: **"I need super and highly futuristic UI UX with cinematic design. Rebuild."** This spec is the single source of truth for every agent working on the rebuild.

Read it fully before writing code. Also read `AGENTS.md`: Next.js 16 has breaking changes, so check `node_modules/next/dist/docs/` before writing Next-specific code.

---

## 0. The bar

The bar is an Awwwards Site-of-the-Day experience: one living, continuous 3D world behind precise, editorial, futuristic UI. When someone opens the page, the reaction should be "how did they build this?"

Reference captures (open with the Read tool):

- **igloo.inc**
  - `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/sheets/igloo-a.jpg`
  - `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/sheets/igloo-b.jpg`
  - `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/sheets/igloo2.jpg`
  - What it has:
    - a full-screen misty 3D world;
    - **characters built from thousands of particles, standing on holographic platforms of concentric rings**;
    - IBM-Plex-like mono micro-text in the screen corners (logo top-left, manifesto top-right, "Sound: Off" bottom-left);
    - chromatic fringing during transitions;
    - a sound toggle.
- **lusion.co**
  - `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/sheets/lusion-a.jpg`
  - `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/sheets/lusion-b.jpg`
  - What it has:
    - a **000 to 100 counter preloader** with a thin bar;
    - huge clean type;
    - pill buttons (`LET'S TALK •`, `MENU ••`);
    - a `+ —— SCROLL TO EXPLORE —— +` rule with crosshair markers;
    - tactile 3D objects that react to the cursor;
    - smooth scroll.
- Raw frames are in `C:/Users/Lenovo/AppData/Local/Temp/claude/zephra-scratch/inspo/`.

Take the techniques and the feeling. Do not copy their assets, names or layouts.

**The Zephra idea: "Signal".**

- Thousands of lead signals from Google, Meta and LinkedIn stream into a living **AI neural core**.
- Most are noise. The core resolves them, and a rare **gold** signal emerges: the qualified, high-value lead.
- Above it hovers the **Zephra hummingbird, built entirely from glowing particles sampled from the real mascot render**. It assembles out of data at the start, and dissolves into the stream as you scroll. It re-forms at the end to deliver the call to action.
- The hero line says it in words: *"Don't just generate leads. Generate the ones that drive your business."*

---

## 1. Non-negotiables

### Stack

| Package | Version / rule |
|---|---|
| Next.js | 16.5.1 App Router, `cacheComponents: true` |
| React | 19.3 |
| Tailwind | v4 (`@theme` in `app/globals.css`, compiled via `@tailwindcss/turbopack`) |
| TypeScript | strict |
| three | 0.187 |
| R3F | 9 |
| drei | 10 |
| `@react-three/postprocessing` | 3 (plus `postprocessing` 6) |
| motion | 15. Import from `motion/react`. The app uses `LazyMotion strict`, so components must use `m.div` and friends, never `motion.div`. |
| Other | `lenis`, `maath`, `zustand`, `lucide-react`, `sharp` (Node scripts only) |

**No new npm dependencies.**

### Lint

- `eslint-config-next` 16 includes the React Compiler rules:
  - no reading or writing refs during render;
  - no mutating props, state or module variables from components;
  - `useMemo(() => …, deps)` must take an inline arrow.
- These rules are relaxed only for `components/world/**` (3D render loops). That block already exists in `eslint.config.mjs`.

### Copy

- All copy comes from `lib/content.ts`, which is already written. Do not invent marketing copy.
- If you truly need a new visible string, add it to `lib/content.ts` in the matching object with a `// NEW` comment, and list it in your report.
- ARIA labels may be inline.
- House style: **no em dashes or en dashes**. Keep the `→` arrow inside CTA labels.
- Never invent metrics or results.

### Brand identity, which stays intact

**Palette (Gravitas):**

| Token | Hex |
|---|---|
| Ink | `#0F1923` |
| Ink 2 | `#1C2D3E` |
| Ink 3 | `#2B4260` |
| Signal Teal | `#00C4A1` |
| Teal 2 | `#00A588` |
| Teal Deep | `#007D67` |
| Mint | `#C9F2E8` (from the mascot palette) |
| Gold | `#F2A623` |
| Gold 2 | `#D48B18` |
| Canvas | `#F8F7F4` |
| Slate | `#6B7280` |

- **Never purple, violet or electric blue.**
- **Gold is precious: one gold moment per screen.** It marks the qualified high-value signal, the key stat or the key metric.

**Fonts:**

- **Schibsted Grotesk**: every heading and body text.
- **IBM Plex Mono**: HUD text, labels, buttons, numbers, status.
- **Josefin Sans 500, +0.18em**: only for the `ZEPHRA` wordmark.
- Never Inter, Roboto, Arial or Fraunces.

**Logo mark:** `docs/brand/zephra-mark.svg`, used unmodified. Never rotate, stretch, recolour or animate its shape. Fading or translating the whole mark is fine.

**Mascot:** `docs/brand/mascot-master-A.png`, the hummingbird. In 3D it is rebuilt as particles that keep its real colours and silhouette. Never mirror it: it faces right.

### Cinematic effects, which are allowed

The owner asked for these explicitly:

- bloom and emissive light;
- fog;
- film grain;
- subtle chromatic aberration;
- glass HUD panels (`backdrop-filter`);
- scrims behind text for legibility.

Text stays crisp. Body text must keep WCAG AA contrast.

### Themes

- **Dark is the default and the hero experience.**
- Keep the light/dark toggle: light is a "white lab" world, Canvas `#F8F7F4` with ink particles and teal light. Both must look intentional.
- The theme lives as the `dark` class on `<html>`.

### Accessibility

- One `h1`.
- Landmarks (`header`, `main`, `footer`).
- A skip link.
- Visible `:focus-visible` rings.
- Full keyboard support.
- `prefers-reduced-motion` respected everywhere, with static alternatives.
- The 3D layer is `aria-hidden`.

### Never

- commit, push, or run git commands that change state;
- touch files outside your ownership (§7);
- leave dev servers running when you finish.

---

## 2. Visual system

### 2.1 Tokens

Implement these in `app/globals.css` as CSS variables, exposed through the Tailwind v4 `@theme` block. Theme-dependent values use semantic variables that flip under `html:not(.dark)`; dark is the default.

**Dark (default):**

| Variable | Value |
|---|---|
| `--bg` | `#0A1118` (the cinematic base, a deeper ink) |
| `--bg-2` | `#0F1923` |
| `--surface` | `rgba(15,25,35,.58)` |
| `--surface-solid` | `#111C27` |
| `--line` | `rgba(201,242,232,.12)` |
| `--line-strong` | `rgba(201,242,232,.26)` |
| `--fg` | `#EEF3F1` |
| `--fg-muted` | `#9DA9B1` |
| `--fg-dim` | `#66737D` |
| `--accent` | `#00C4A1` |
| `--accent-2` | `#00A588` |
| `--accent-fg` | `#03120E` (text on teal) |
| `--mint` | `#C9F2E8` |
| `--gold` | `#F2A623` |
| `--scrim` | `rgba(10,17,24,.72)` |

**Light ("white lab"):**

| Variable | Value |
|---|---|
| `--bg` | `#F8F7F4` |
| `--bg-2` | `#EFEDE7` |
| `--surface` | `rgba(248,247,244,.66)` |
| `--surface-solid` | `#FFFFFF` is forbidden, so use `#FBFAF8` |
| `--line` | `rgba(15,25,35,.12)` |
| `--line-strong` | `rgba(15,25,35,.24)` |
| `--fg` | `#0F1923` |
| `--fg-muted` | `#46525C` |
| `--fg-dim` | `#6B7280` |
| `--accent` | `#007D67` (text-safe teal) |
| `--accent-2` | `#00A588` |
| `--accent-fg` | `#F8F7F4` |
| `--mint` | `#007D67` |
| `--gold` | `#D48B18` |
| `--scrim` | `rgba(248,247,244,.78)` |

Use Gold as a fill or marker only. Never set gold text on light.

Static brand colours also go into `@theme`: `--color-ink`, `--color-teal`, `--color-gold`, `--color-mint` and the rest of the palette.

### 2.2 Type

Load fonts with `next/font/google`. Expose them as CSS variables and map them in `@theme`: `--font-sans` (Schibsted), `--font-mono` (Plex Mono), `--font-wordmark` (Josefin).

| Role | Spec |
|---|---|
| `display-xl` (hero h1, close h2) | `clamp(2.6rem, 1rem + 5.4vw, 6.9rem)`, line-height .94, tracking -.028em, weight 600 |
| `display` (section h2 / statements) | `clamp(2.1rem, 1rem + 3.4vw, 4.6rem)`, line-height 1.0, tracking -.022em, weight 600 |
| `h3` | `clamp(1.3rem, 1.05rem + .8vw, 1.8rem)`, line-height 1.15, tracking -.01em, weight 600 |
| body | 16 to 17px, line-height 1.6, weight 400. Body-lg 18px. |
| `mono-label` | 11.5px uppercase, tracking .16em, Plex Mono 500 |
| `mono-data` | 13 to 14px, `tabular-nums` |
| buttons | Plex Mono 500, 12.5px uppercase, tracking .12em |

### 2.3 Layout

- 12-column grid, `max-width: 1440px`, gutters `clamp(20px, 4vw, 56px)`.
- Cinematic sections are `min-height: 100svh`.
- Section padding: `clamp(96px, 14vh, 180px)`.
- Breakpoints: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.

### 2.4 UI kit

Build these in `components/ui/**`.

| Component | Spec |
|---|---|
| **HudPanel** | Glass panel: `--surface` background, `backdrop-filter: blur(16px) saturate(1.2)`, 1px `--line` border, 14px radius, a 1px inner top highlight, and **4 corner brackets** (10px, `--line-strong`; four small linear gradients make this easy). Optional crosshair markers. |
| **SectionLabel** | Mono: `[03]` index + label, plus a small 6px square marker. |
| **ScrambleText** | Decodes from glyphs (`A–Z 0–9 / < > [ ] = + * #`) to the final text, left to right, over about 600ms. Triggers on reveal and optionally on hover. Accessible: the real text sits in an `sr-only` span or `aria-label`; animated glyphs are `aria-hidden`. Reduced motion: no scramble. |
| **SplitReveal** | Headline lines rise from `translateY(110%)` inside `overflow:hidden` masks, with a slight `rotate(2deg)` to 0, stagger .08s, duration 1.1s, ease `[0.16,1,0.3,1]`. Modes: on in-view (once) or on a custom event (the hero waits for `zephra:intro`). |
| **PillButton** | Lusion-style. Height 48px (44 on mobile), radius 999px, Plex Mono label, a leading dot or trailing arrow. **Primary:** teal fill, `--accent-fg` text; on hover a mint fill wipes in from the left, the label scrambles and the arrow nudges 4px. **Ghost:** `--line-strong` border, `--fg` text. Magnetic (±8px spring). Attribute `data-sfx` for the hover tick. Renders `<a>` when it has `href`. |
| **StatusChip** | Dot plus mono label. Available: teal dot with a soft pulse. In Build: mint ring. Planned: slate dot. |
| **CountUp** | Reuse `components/CountUp.tsx`, restyled. |
| **Spotlight card** | Card border with a radial highlight that follows the cursor, using CSS variables `--mx` and `--my`. |
| **Crosshair** | 9px plus sign drawn with 1px lines. |
| **Global grain** | A fixed SVG `feTurbulence` noise layer, opacity .05 on dark and .035 on light, `pointer-events:none`, `z-index` 70. |

### 2.5 Motion tokens

Add these to `components/motion/presets.ts`:

| Token | Value |
|---|---|
| `EASE` | `[0.16, 1, 0.3, 1]` (expo out) |
| `EASE_IO` | `[0.65, 0, 0.35, 1]` |
| Durations | micro .25s, ui .5s, reveal 1.1s, cinematic 1.6 to 2.4s |
| Stagger | .06 to .09s |
| Magnetic spring | `{stiffness: 220, damping: 18}` |
| Cursor spring | `{stiffness: 500, damping: 40}` |

Reveals use `whileInView` with `viewport={{ once: true, margin: "-10% 0px" }}`. Scrubbed effects use `useScroll({ target })`.

---

## 3. Layering (z-index contract)

| z | Layer | Owner |
|---|---|---|
| 0 | `body` background (`--bg`) | U1 |
| 1 | `<World/>`: fixed `inset:0` canvas plus projected 3D HUD labels, `pointer-events:none` (it listens to `window` pointer events itself) | W |
| 2 | Page content (`main`). Section backgrounds are **transparent** so the world shows through. Use scrims and panels for legibility. | U1/U2 |
| 40 | HUD frame (corners, rails, readouts) | U1 |
| 50 | Nav | U1 |
| 60 | Menu overlay | U1 |
| 70 | Grain | U1 |
| 80 | Cursor | U1 |
| 90 | Preloader | U1 |

---

## 4. Page architecture

Section order and ids live in `lib/content.ts` as `sectionOrder`. Every section root must be:

```tsx
<section id="<id>" data-world="<id>" aria-labelledby="<id>-title">
```

Ids: `hero`, `problem`, `system`, `product`, `capabilities`, `governance`, `audience`, `proof`, `faq`, `close`. Then the footer.

For each section, "World" says what the 3D layer shows. DOM layouts must keep that area free.

### 4.1 Hero, `#hero` (U1)

**Layout.** 100svh (minimum 720px on desktop).

Desktop, left column (max about 46vw):

1. A pulsing teal dot plus the scrambled mono eyebrow, `hero.eyebrow`.
2. The h1 (`id="hero-title"`), split into the two lines of `hero.title`. The phrase "drive your business." takes `--accent`.
3. The support paragraph (max 520px, `--fg-muted`).
4. The CTA row: the primary PillButton (`hero.primary`) and the ghost button (`hero.secondary`).
5. A mono platform row: "WORKS ACROSS" plus Google Ads / Meta Ads / LinkedIn Ads with hairline dividers.

The right half stays empty for the 3D core and bird. Mark it with `data-world-drag` and `data-cursor="drag"`.

Bottom edge, two items:

- A centered rule: `+ ———— SCROLL TO EXPLORE ———— +`, mono, with crosshairs.
- Bottom-right: the ICP qualifier (`hero.qualifier`) as a small 2-line mono caption.

**Mobile.** The world occupies the top about 48vh (the bird and core are centered there). The text block sits below over a soft scrim. CTAs stack full width. The h1 is about 40 to 44px.

**Motion.** Everything waits for the `zephra:intro` event (dispatched when the preloader lifts; immediate on repeat visits):

- eyebrow scramble at 0.2s;
- h1 lines at 0.35s, stagger .1;
- support at 0.8s;
- CTAs at 0.95s;
- platforms and the scroll rule at 1.1s.

Reduced motion: plain opacity fades.

**World.** Wide shot. The neural core sits at about 64 to 68% of the screen width on desktop. The particle hummingbird hovers at about 50 to 55% width, slightly above the core, **facing right toward the core**. Data streams flow in from off-screen left and behind. The gold signal arcs out of the core toward the bird. The bird assembles from particles during the intro.

### 4.2 Problem, `#problem` (U1)

**Layout.** 200vh tall with a sticky 100svh stage.

- `problem.statement` is a huge scroll-scrubbed reveal, centered-left: each word goes from opacity .14 to 1 and blur 6px to 0 as `scrollYProgress` advances.
- Next the four `problem.items` rise in as HudPanels: 4 columns on xl, 2×2 on md, stacked on mobile. Each shows its mono key in `--accent` (for example `VOLUME ≠ VALUE`) and its body text.
- An infinite mono marquee along the bottom carries `problem.bridge`.

**World.** The camera flies **into the stream**: dense slate particles rush past and depth-of-field streaks appear. Only one or two gold signals are visible: the needle in the haystack.

### 4.3 System, `#system` (U1)

**Layout.** Pinned. The section is 520vh tall on desktop and 440vh on mobile, with a sticky 100svh stage. Add `data-world-steps="5"`.

- **Progress 0 to .12:** the section header: SectionLabel, `system.title` as an h2, and `system.body` as small text.
- **Progress .12 to .95:** the step stage, driven by `system.steps`.
  - A giant outlined step numeral (01 to 05, Schibsted 700, `-webkit-text-stroke: 1px var(--line-strong)`, transparent fill).
  - The mono label (SEE, UNDERSTAND, and so on) in `--accent`, with a scramble on change.
  - The `question` in large type.
  - The `title` in body-lg.
  - `tags` as chips.
  - Steps cross-fade and slide (y 24px, .5s).
- A 5-segment stepper bar along the bottom fills with progress. The active segment is labelled.
- **Progress .95 to 1:** `system.loopNote` appears.

Desktop text sits left (max 520px); mobile text sits at the bottom over a scrim.

**World.** The camera orbits the core. The middle orbital ring carries **5 stations** (SEE, UNDERSTAND, DECIDE, ACT, LEARN at 72° steps). Each step rotates the active station to face the camera; it flares teal and its projected HUD label brightens.

### 4.4 Product, `#product` (U2)

**Header.** SectionLabel, `product.title` (h2), `product.body`.

**Console.** A large glass app window (max-width 1200px, HudPanel styling):

- **Top bar:** traffic-light dots replaced by three mono status ticks, `product.workspace` as a path, and the tag `product.tag`.
- **Left sidebar:** the `product.sidebar` label, then 6 stage tabs from `product.stages`. Each tab shows its index, label and status. `role="tablist"`, roving tabindex, arrow keys.
- **Main panel:**
  - stage title and desc;
  - 3 metric tiles with mono values;
  - a viz card (`viztitle` + `viztag`) with bars that animate width;
  - a "Zephra's next move" box (`decision` / `detail` / `rule` / `next`);
  - a footer row with `footLeft` and `footRight`.

Auto-advance through stages every 5.5s while in view. Pause on hover, on focus and under reduced motion.

**Floating Decision card** (`product.decision`), overlapping the console's top-right corner on desktop and placed below on mobile:

- kicker;
- **the gold moment for this screen**: the metric in gold mono;
- insight;
- recommendation;
- confidence;
- 4 option buttons, where Apply is teal-filled;
- the elapsed note.

**World.** Dimmed. The core is small at the far top-right and the stream is slow.

### 4.5 Capabilities, `#capabilities` (U2)

**Header.** SectionLabel, `capabilities.title`, `capabilities.body`, and a legend of the three StatusChips.

**System map.** 5 pillar columns (See, Understand, Decide, Act, Learn) with a thin connector line and crosshairs. Each module is a Spotlight card containing:

- the StatusChip;
- the name (h3, smaller);
- the job line (`--fg-muted`).

Visual weight by status:

| Status | Treatment |
|---|---|
| Available | 2px teal top line |
| In Build | dashed mint border |
| Planned | dimmer |

Mobile: pillars stack; the cards inside each pillar form a horizontal snap scroller.

**World.** 10 small module satellites orbit the core on the outer ring: 5 teal (Available), 3 mint outline (In Build), 2 slate (Planned).

### 4.6 Governance, `#governance` (U2)

**Left.**

- SectionLabel.
- `governance.title` (display size).
- `governance.lead` in `--accent`.
- The two `governance.lines`.
- `boundariesTitle` and `boundariesText`.
- The link.

**Right: a control console (HudPanel).**

- A 2×2 grid of decision tiles from `governance.decisions`, each with index, title and text. Hover lifts the tile and lights it teal.
- Below it, `controlsLabel` and 4 toggle switches (`governance.controls`). All start on; clicking animates the switch. These are `role="switch"` with `aria-checked`, and purely illustrative.

**World.** The three orbital rings **lock into a gimbal cage** around the core: they align to the orthogonal axes and slow down, and their colour shifts to calm mint. Control.

### 4.7 Audience, `#audience` (U2)

- **Header:** SectionLabel, `audience.title`, `audience.qualifier`.
- **Segment switcher:** two big tabs, B2B SaaS and Marketing agencies, with a sliding indicator (`layoutId`).
- **Panel:** title (h3), body, the 3 points with mono check glyphs, the `story` as a mono caption, and a CTA PillButton.
- **Right side:** a HudPanel mini-visual.
  - For SaaS: a sample funnel built from the `product.stages[4]` bars (Enquiries, Qualified, Opportunities), labelled "Sample".
  - For agencies: a "signals → decision" mini diagram built from `hud.sources` feeding a core dot.

**World.** A gentle side orbit. The stream splits into two currents that track the selected tab, but only if that is cheap; otherwise a plain orbit.

### 4.8 Proof, `#proof` (U2)

- **Header:** SectionLabel and `proof.title`.
- **Stats:** three giant stats from `proof.items`, count-up on view, display size, mono `tabular-nums`. **The first stat (+60%) is gold: the one gold moment.** The others use `--fg`. Labels in mono.
- **Below:** `proof.note` in small `--fg-dim` text.
- **Clients row:** `clientsLabel`, then the client names as large muted Schibsted 600 text. Text only, no logos.

**World.** A gold burst: three gold signals flare out of the core in sync with the counters.

### 4.9 FAQ, `#faq` (U2)

Two columns.

- **Left (sticky on desktop):** SectionLabel, `faq.title`, `faq.body`, a pricing block (`pricingTitle`, `pricingText`, link) and the industries link.
- **Right:** an accordion of `faq.items`.
  - `+` rotates to `×`.
  - Height animates.
  - Collapsed content is `inert`.
  - Trigger buttons are `aria-expanded` and `aria-controls`.

**World.** Calm and far: the core is small, dust drifts.

### 4.10 Close, `#close` (U2)

100svh, centered:

- SectionLabel;
- `close.title` at `display-xl`;
- `close.body`;
- the CTA row (`close.primary`, `close.secondary`);
- `close.trustline` in mono.

Leave the upper about 40% of the viewport free.

**World.** **The bird re-forms** from the stream in the upper center, wings beating, facing right, framed by the platform rings. This is the final hero shot.

### 4.11 Footer (U2)

- Solid `--bg-2` background, with a top rule and crosshairs.
- **Left:** the lockup (mark SVG plus `ZEPHRA` in Josefin Sans 500, +0.18em), then `footer.tagline` and `footer.mission`.
- **Then:** the link columns.
- **Bottom row:** `site.legal`, `site.legalNote`, and a mono "↑ Back to top" link to `#hero`.
- **Below everything:** a giant `ZEPHRA` wordmark (Josefin 500, +0.18em, about 17vw), very low contrast, clipped at the bottom.

---

## 5. Global chrome (U1)

### Preloader (`components/chrome/Preloader.tsx`)

- **Layout:** a full-screen `--bg` overlay.
  - Center: the mark (40px) and the mono `hud.boot` text with a blinking caret.
  - Bottom-left: a **3-digit counter** (Schibsted 600, `clamp(72px, 13vw, 200px)`, `tabular-nums`, `000` to `100`).
  - Bottom-right: a 1px progress bar, 160px wide.
- **Timing:**
  - The counter eases 0 → 80 over about 1.1s.
  - It holds until the `zephra:world-ready` event, or 2.6s at most.
  - It then runs → 100 in about .35s.
- **Exit:** the counter slides up and the overlay wipes away (clip-path inset from the bottom, .9s expo). Then dispatch `window.dispatchEvent(new Event("zephra:intro"))` and add `intro-done` to `<html>`.
- **First visit only** (`sessionStorage` key `zephra:booted`). On later loads, skip the overlay and dispatch `zephra:intro` on mount.
- **Reduced motion:** no counter run; a .3s fade.
- Never lock scrolling after exit. No layout shift.

### Nav (`components/chrome/Nav.tsx`)

- **Left:** the lockup (mark plus `ZEPHRA` wordmark).
- **Right:** pills.
  - Primary pill: the full `primaryCta.label` at xl and above, `primaryCta.short` below xl.
  - `MENU ••` pill, which opens the menu overlay.
- **Hide/show:** hides while scrolling down quickly; shows on scroll up or near the top.
- Over the hero, no background. After 80px, a slight glass background.

### Menu overlay (`components/chrome/Menu.tsx`)

- Full screen.
- **Left:** huge links from `nav.links` (`[01]` index, Schibsted 600, `clamp(40px, 6vw, 84px)`). Hover scrambles and turns the link teal.
- **Right:** CTA buttons, the login link, and theme and sound toggles.
- **Behaviour:**
  - Esc closes it.
  - Focus is trapped while open.
  - Scrolling stops while open (`window.__lenis?.stop()`) and resumes on close.
  - The links scroll to sections.
- **Animation:** a clip-path reveal with staggered links.

### HUD frame (`components/chrome/Hud.tsx`)

- Fixed, `pointer-events:none` except on its controls.
- **4 corner brackets.**
- **Bottom-left:** SOUND toggle (mono `hud.sound` text with 4 tiny animated bars), then the THEME toggle (restyled `ThemeToggle`; keep its View Transition circle reveal).
- **Bottom-right:** the active section readout, `[03] HOW IT WORKS`, plus scroll percent (`037%`). Compute these from the DOM: the section whose rect contains the viewport center.
- **Left rail (lg+):** a 1px vertical line with 10 ticks; the filled portion shows page progress.
- **Mobile:** corners plus the percent only.

### Cursor (`components/chrome/Cursor.tsx`)

- Fine pointers only, and not under reduced motion.
- A 6px mint dot plus a 34px ring (1px `--line-strong`), spring-following.
- **States:**
  - Over `a`, `button` and `[data-cursor="hover"]`: the ring grows to 54px and fills with `--mint` at 8%.
  - Over `[data-cursor="drag"]`: the ring shows the mono "DRAG".
- Hide the native cursor with `cursor:none` on `html.has-cursor` only. Text inputs keep the system cursor.

### Sound (`components/chrome/Sound.tsx` plus `lib/sound.ts`)

- Procedural WebAudio. **Off by default.** The preference persists in `localStorage` under `zephra:sound`.
- The `AudioContext` is created on the toggle click (autoplay policy).
- **Ambient:** two detuned sines (55Hz and 82.4Hz) through a 700Hz lowpass with a slow LFO, plus pink-ish filtered noise at a very low level. Master gain .05, fading in 1.2s and out .4s.
- **UI tick** on `[data-sfx]` hover: a 1.8kHz sine, 35ms, gain .025.
- Suspend when the tab is hidden.

### Theme script (`app/layout.tsx`)

The site is **dark unless the user explicitly chose light**:

```js
try{if(localStorage.getItem("theme")!=="light")document.documentElement.classList.add("dark")}catch(e){document.documentElement.classList.add("dark")}
```

Also put `class="dark"` on `<html>` in the SSR markup, so dark is the default with no flash. The script removes it if the saved theme is light.

### Smooth scroll

- Keep `components/SmoothScroll.tsx` and remove the `sceneState` import.
- Expose the Lenis instance as `window.__lenis`.
- Set the anchor offset to 0.

### Skip link and grain

- Skip link: "Skip to content", targeting `#main`.
- Grain: the global layer described in §2.4.

---

## 6. The 3D world (W)

### 6.1 Package and mount

- **Public API:** `components/world/World.tsx` (default export), a `"use client"` component the integrator places once at the top of `<main>`'s parent.
- **Mount behaviour:**
  1. Run the capability and tier detection.
  2. `next/dynamic` (`ssr:false`) the canvas after first paint, on idle.
  3. Render `<WorldFallback/>` when WebGL2 is unavailable.
  4. Add `html.webgl` or `html.no-webgl`.
  5. After the first frame rendered **with the bird data uploaded**, dispatch `window.dispatchEvent(new Event("zephra:world-ready"))`.
- **Store:** `lib/world.ts` holds the store and a tiny vanilla mutable singleton with subscribe. Its state:
  - `section` (active id);
  - per-section `progress` (0 to 1);
  - `systemStep` (0 to 4 plus fraction);
  - `pointer` (NDC);
  - `drag`;
  - `theme`;
  - `tier`;
  - `reduced`;
  - `intro` (0 to 1).
- **Sync component (`components/world/WorldSync.tsx`):** reads the DOM every animation frame.
  - For each `[data-world]` element: `progress = clamp((vh - rect.top) / (rect.height + vh), 0, 1)`.
  - The active section is the one containing the viewport center.
  - The pinned System section uses `inner = clamp(-rect.top / (rect.height - vh), 0, 1)`, so `systemStep = inner * 5` (it reads `data-world-steps`).
  - Window listeners: `pointermove` (NDC), plus `pointerdown` / `pointerup` only when the target is inside `[data-world-drag]`, for drag-rotate with inertia.
  - Watches the `<html>` class for the theme.
  - Listens for `zephra:intro` to start the intro timeline.

### 6.2 Scene composition

**Camera and look:**

- Perspective camera, fov 35 (desktop) or 46 (portrait).
- ACES Filmic tone mapping, sRGB output.
- Background colour from the theme: `#0A1118` dark, `#F1F0EC` light.
- Exponential fog in the background colour.

**A. The Neural Core.** It is the AI, so make it beautiful and alive; not a cartoon brain.

1. **Nucleus.** An icosahedron with radius 1 and high detail, with a custom `ShaderMaterial`:
   - Simplex-noise vertex displacement makes it breathe (amplitude about .06, slow).
   - A fresnel rim in teal fades to mint at grazing angles.
   - Animated "vein" emissive patterns from domain-warped noise pulse through it.
   - The interior reads deep ink.
   - Inside sits a tiny, very bright point/sphere ("hot core") that bloom catches.
2. **Neural lattice shell.** About 220 nodes on a Fibonacci sphere at r ≈ 1.75, jittered:
   - Nodes are small points (mint).
   - Each node links to its 3 nearest neighbours (deduplicated) as `LineSegments` with a custom shader.
   - Base alpha .10 to .16 in teal.
   - **Travelling pulses** along each segment: per-segment phase and speed, with a soft window moving along the segment's 0 to 1 parameter.
   - About 1 in 14 pulses is gold.
   - The shell slowly rotates, opposite to the nucleus.
3. **Orbital rings.** Three thin rings (r 2.35, 2.9, 3.6) at different tilts:
   - Draw them as line loops with **tick marks** (a short segment every 6°, a longer one every 30°) and dashed arcs: HUD dial aesthetics.
   - Rotation speeds .03 to .09 rad/s.
   - The middle ring carries the 5 operating-model **stations**: small diamond markers at 72°, with labels projected as DOM HUD text when System is active.
4. **Holographic platform** (an igloo-style pedestal) about 2.4 units below the core:
   - A plane with a shader drawing concentric rings (`fract(r * N)` with thin lines), a slow radial sweep, a faint polar grid and an edge falloff.
   - A soft light pool directly under the core.
   - Rings pulse outward when a gold signal is emitted.
5. **Ambient dust.** 1.2k (desktop) or 500 (mobile) tiny points in a large volume, slow drift, for depth parallax.

**B. Data streams.** These are leads.

- **Sources:** 3 points off to the left and behind (Google, Meta, LinkedIn). In the LEARN beat, a 4th "CRM · Sales feedback" source on the right feeds back. Each source is a small wireframe octahedron.
- **Particles:** instanced points (4k desktop, 2.5k medium, 1.2k mobile), each on a cubic Bézier from its source to the core.
  - Per-particle attributes: stream id, phase, speed, lateral jitter.
  - Positions are computed in the vertex shader from `uTime`; no CPU per-frame loops.
  - Colour: slate-grey noise that turns teal as the particle enters the lattice (t > .82). Volume is grey; meaning is teal.
- **Outflow, the gold moment:** about every 1.6s one particle leaves the core as a **gold** signal on a separate curve arcing toward the bird and the upper right.
  - Bright head plus a short trail (6 to 10 trailing points).
  - It triggers a platform ring pulse.
  - The DOM HUD tag `hud.qualified` rides on it (projected).

**C. The Data Hummingbird.** This is the hero character.

- **Offline script, `scripts/build-bird.mjs`:**
  1. Use `sharp` to read `docs/brand/mascot-master-A.png` (1199×1312 RGBA, faces right).
  2. Sample the alpha mask on a grid (stride 3), keeping alpha > .5.
  3. **Inflate to 3D:**
     - Compute a two-pass chamfer distance transform of the mask.
     - Set `z = sqrt(d / dMax) * depth`, where depth is about .55 for the body and head and about .18 for the wings and tail.
     - Mirror body points to a back layer with slight jitter, so turning the bird reads as volume.
  4. **Wing weights:** inspect the image to define a left-wing region and a right-wing region, plus shoulder pivots. Store a signed per-point weight with smooth falloff toward the shoulder, so the wings never tear.
  5. Store sRGB colours from the pixels.
  6. Shuffle the points so taking the first N gives uniform coverage per tier.
  7. Write `public/world/hummingbird.bin` (Int16 or Float32 positions, Uint8 RGB, Int8 wing weight, Uint8 random) and `public/world/hummingbird.json` (count, bbox, pivots, format).
  8. Target 60k to 80k stored points; runtime takes 34k (high), 22k (medium) or 12k (mobile).
- **Runtime points shader:**
  - **Intro assembly:** points start scattered as a cloud around the core and fly to place with per-point stagger and expo easing over about 2.2s after `zephra:intro`.
  - **Wing flap:** rotation about each shoulder pivot. Animated-film speed, not literal hummingbird speed: about 5.5Hz with an amplitude of about 38°, plus a secondary 2-frame "blur" from duplicating a sparse set of wing points at the opposite phase with low alpha.
  - **Hover:** a 3.2s rise-and-settle loop, plus a slight head-tilt look-at toward the pointer (±6°).
  - **Pointer repel:** points within the pointer radius push out and spring back. Tactile.
  - **Twinkle and size:** per-point twinkle and size jitter. Soft round sprites with bright centres.
  - **Blending:** normal blending keeps mascot colours faithful. A sparse 8% subset is drawn again larger and additive, so bloom gives a holographic glow.
  - **Dissolve:** a uniform streams the bird points into the core along curved paths (used when scrolling into Problem), and reverses to re-form for Close.
- **Fallback:** if `hummingbird.bin` fails to load, procedurally scatter points in a hummingbird silhouette so the world never crashes.

### 6.3 Director (camera shots and scene states per section)

- Implement a keyed shot table: per section, a camera position, a look-at target, fov, and scene parameters:
  - `coreScale`, `streamSpeed`, `streamDensity`;
  - `birdState` (`assembled` / `dissolved` / `perched`) and `birdPos`;
  - `ringMode` (`free` / `stations` / `gimbal`);
  - `dim`, `ca` (chromatic aberration amount), `bloom`.
- Blend between adjacent shots by the active section's progress, and damp everything with `maath/easing` `damp3` / `damp` (smoothTime about .6 to .9s).
- Add pointer parallax of ±.35 units and drag-rotate inertia on the core group.
- Desktop composition offsets the core to the right in the hero (camera or group offset). Portrait compositions centre it.
- **Chromatic aberration spikes briefly on section changes** (igloo fringing): .0006 base, .004 peak, decaying over .6s.

### 6.4 Post FX (`@react-three/postprocessing`)

| Tier | Effects |
|---|---|
| High | Bloom (mipmapBlur, threshold about .22, intensity about 1.15), ChromaticAberration (driven), Noise (opacity .035), Vignette (.85) |
| Medium | Bloom plus Vignette |
| Mobile / low | No composer. Fake the glow with additive sprites. |

Use `<EffectComposer multisampling={0}>`.

### 6.5 Projected HUD labels (`components/world/Labels.tsx`)

- DOM elements (mono, 11px uppercase, with a 1px leader line and a small square), positioned every frame from 3D anchors via `vector.project(camera)`.
- **Update via refs and transforms, never React state.**
- **Labels:**
  - the 3 sources;
  - the gold-signal tag;
  - the 5 stations (System only);
  - "Zephra signal core" near the core (hero only).
- Fade them by section. Hide them on mobile, except the gold tag.

### 6.6 Tiers, performance and fallbacks

**Tier detection:**

| Tier | Conditions |
|---|---|
| `high` | fine pointer, ≥ 8 cores, `deviceMemory` ≥ 8 or unknown, width ≥ 1280 |
| `medium` | other desktops |
| `mobile` | coarse pointer or width < 768 |

Use drei `<PerformanceMonitor>`. On decline, lower the DPR step and drop chromatic aberration and noise; then bloom; then halve the particles.

**DPR and frame targets:**

- DPR: high `[1, 1.75]`, medium `[1, 1.4]`, mobile `[1, 1.5]`.
- Target 60fps on a mid laptop and 45fps or better on a mid phone.
- No per-frame allocations. Dispose geometries on unmount.
- Pause rendering (`frameloop="never"`) when the tab is hidden.

**Reduced motion:**

- `frameloop="demand"`.
- Render static shots: assembled bird, frozen streams.
- Cut, rather than glide, between section shots. Invalidate on section change, resize and theme change.

**No WebGL2:** `WorldFallback` shows the real mascot PNG (`/brand/mascot-master-A.png`, `next/image`, no priority) in the hero position, with CSS concentric rings and a soft pulse (static under reduced motion), plus the CSS grain.

**Budgets:**

- World JS loads after first paint.
- **The hero h1 must never wait for WebGL.**
- `hummingbird.bin` should be 700KB or less.

---

## 7. Ownership

Agents must only write inside their own area.

### W (World)

**During development, everything happens in `.lab/**`.** It is a separate Next app the main build never sees: it is gitignored, excluded from the main `tsconfig`, and ignored by ESLint.

- Run it from the repo root: `npx next dev .lab -p 3101`.
- Build the world under `.lab/world/**` with the store at `.lab/world/store.ts`.
- `.lab/app/page.tsx` must simulate the real page: 10 tall dummy sections with the exact ids and `data-world` attributes, the System section 520vh with `data-world-steps="5"`, plus a fake intro trigger.
- Put assets in `.lab/public/world/**`.
- Put the bird script at `scripts/build-bird.mjs` (Node, outside the Next build). It writes to `public/world/` and `.lab/public/world/`.

**At handoff,** copy the finished code to:

- `components/world/**`
- `lib/world.ts`
- `public/world/**`

Fix import paths and make sure `npx tsc --noEmit -p .` reports **zero errors in those paths**. Do not edit any other main-tree file.

### U1 (Foundation, chrome and first sections)

- `app/layout.tsx`, `app/globals.css`, `app/page.tsx`
- `components/chrome/**`, `components/ui/**`, `components/motion/**`
- `components/SmoothScroll.tsx`, `components/ThemeToggle.tsx`, `components/MagneticLink.tsx`, `components/CountUp.tsx`
- `components/sections/Hero.tsx`, `Problem.tsx`, `System.tsx`
- `public/brand/**`: copy `docs/brand/zephra-mark.svg` and `docs/brand/mascot-master-A.png` there.
- `lib/sound.ts`
- `scripts/shots.mjs`: new section ids, plus `THEME`, `REDUCED=1` (emulate reduced motion) and `NOGL=1` (`--disable-gpu --disable-webgl`) switches.

U1 also **deletes obsolete files**:

- `components/three/**`, `components/showcase/**`, `components/visuals/**`;
- the old sections;
- `components/Nav.tsx`, `RotatingHeadline.tsx`, `ProductDemo.tsx`, `SceneAnchor.tsx`, `components/ui.tsx`;
- `lib/sceneState.ts`;
- `scripts/showcase-test.mjs`, `scripts/drag-test.mjs`.

In `app/page.tsx`, U1 leaves clearly marked slots for U2's sections and for `<World/>`. Use a comment `{/* WORLD */}` where the integrator will mount it.

### U2 (Product sections)

- `components/sections/Product.tsx`, `Capabilities.tsx`, `Governance.tsx`, `Audience.tsx`, `Proof.tsx`, `Faq.tsx`, `Close.tsx`, `Footer.tsx`
- `components/sections/parts/**`
- Its own sections in `app/page.tsx`
- A clearly marked `/* U2 */` block at the end of `app/globals.css`, if needed

### Integrator and fixers

Anything.

---

## 8. QA protocol

**Static checks:** `npx tsc --noEmit`, then `npm run lint`, then `npm run build`. All three must be clean.

**Servers and ports:**

| Port | Use |
|---|---|
| 3100 | Main app. Kill the port first, then `npx next start -p 3100` (or `next dev`), run with the Bash `run_in_background` option. |
| 3101 | Lab |
| 3102, 3103 | Critics |

Kill a port from Bash with:

```
powershell -NoProfile -Command 'Get-NetTCPConnection -LocalPort 3100 -State Listen -ErrorAction SilentlyContinue | % { Stop-Process -Id $_.OwningProcess -Force }' (single quotes matter in Git Bash: double quotes would expand $_)
```

**Screenshots:** use puppeteer-core with local Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`.

- Try GPU flags first: `--use-angle=d3d11 --enable-gpu-rasterization --ignore-gpu-blocklist`.
- Fall back to `--use-angle=swiftshader --enable-unsafe-swiftshader` if WebGL fails.
- Navigate with `waitUntil: "load"`, timeout 90000.
- Wait at least 3.5s for the world, longer under swiftshader.

**Viewports:** desktop 1440×900, laptop 1280×720, mobile 390×844 (`isMobile`, `hasTouch`).

**Run in both themes.** Do one reduced-motion pass and one no-WebGL pass.

**Check:**

- zero console errors;
- no horizontal overflow;
- the hero h1 visible in the first viewport on all sizes;
- the CTA visible on desktop without scrolling;
- text legible over the world.

**Grep checks:**

- no `—` or `–` in `components/`, `app/` or `lib/content.ts`;
- no `Inter`, `Fraunces`, `violet` or `#7c6cf2`;
- no `motion.div` (use `m.div`);
- no hard-coded copy.

**Look at your screenshots with the Read tool before claiming anything works.**
