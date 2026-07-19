# ThoughtsWin Systems — website rebuild

Rebuild of thoughtswinsystems.com in a near-monochrome, Palantir-influenced design language.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · MDX content.

## Running

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 45 static pages
```

## Structure

| Path | Purpose |
|---|---|
| `src/lib/site.ts` | All products, services, sectors, case studies, leadership, offices, nav. Single source of truth — most copy edits happen here. |
| `src/lib/content.ts` | Reads MDX blog posts from `content/blogs/`. |
| `src/components/ui.tsx` | Design primitives: `Container`, `Section`, `Eyebrow`, `Heading`, `Button`, `Card`, `Rule`, `Arrow`. |
| `src/components/Reveal.tsx` | Scroll reveal. See note below. |
| `src/app/globals.css` | Design tokens (`@theme`) and base typography. |
| `content/blogs/*.mdx` | Blog posts. Frontmatter: title, date, sector, author, summary. |

## Design system

Structure extracted from live computed styles on palantir.com; color taken from ThoughtsWin's own brand.

- **Headings are weight 400**, never bold. Set in the `globals.css` base layer.
- **Buttons and cards have `border-radius: 0`.** Square corners throughout.
- **Eyebrow labels**: 10px uppercase, 0.5px letter-spacing (`.text-eyebrow`).
- **Body text is 18px**, not 16px.
- **Neutrals**: `ink #1E2124`, `ink-deep #0D0E10`, `paper #FFFFFF`, `mist #F3F3F3`, `line #DBDBDB`, `muted #666666`.
- **Sections alternate** paper → mist → ink bands via `<Section tone>`.
- Typeface is **Inter Tight** (Palantir's Alliance No.1 is proprietary).

### Color

The accent is `#06B0ED`, ThoughtsWin's actual brand cyan, lifted from the live site's CSS rather than invented.

It is **2.49:1 on white**, so it can never carry text on a light surface. The system splits it:

| Token | Value | Use |
|---|---|---|
| `accent` | `#06B0ED` | Graphics, borders, fills, and text **on dark only** (6.5:1 on ink) |
| `accent-deep` | `#056A8F` | Text on light surfaces (6.06:1 on white) |
| `accent-soft` | `#E8F7FD` | Tinted backgrounds and hover states |

`<Eyebrow>` defaults to `accent-deep`; pass `tone="onDark"` on ink bands to get the bright cyan. Getting this backwards is the easiest way to break contrast.

Product, service, sector, and feature grids also carry a five-hue categorical set (`cyan, indigo, teal, amber, violet`) as a 3px rule at the top of each card, via `<HueBar hue={hueAt(i)} />`. Every `hue-*` text value is AA on white; the brighter `bar-*` counterparts are for the graphic rule only.

`muted` is `#666666`, not the more common `#767676` — the lighter grey is 4.54:1 on white but only **4.09:1 on the mist bands**, which fails AA for the 18px body text that uses it.

## Verification

```bash
npm run build && npm start   # scripts run against the production server
npm run check:all
```

- `check:links` — crawls every internal link from `/` and reports non-200s.
- `check:console` — loads every page, reports console errors, stuck reveals, missing `h1`, images without `alt`.
- `check:contrast` — computes WCAG AA ratios on rendered text. Resolves colors through a canvas, because naive regex parsing of computed styles breaks on Tailwind's `oklab()` alpha output and reports false failures.
- `check:motion` — asserts no animated element translates vertically, reveals never get stuck, and reduced motion shows content immediately.
- `check:hydration` — boots its own dev server and loads every key page **in both motion modes**, failing on any server/client render mismatch.

### Why `check:hydration` is separate

A hydration mismatch needs two conditions at once, and every other check here misses both:

1. **Development mode.** React only emits the mismatch warning in dev builds. The other checks run against `next start`, which stays completely silent — so a production-only check can never catch one.
2. **`prefers-reduced-motion: reduce`.** A component that branches its markup on that query renders the *same* branch as the server in the default pass. It only diverges when the preference is on.

That gap let a real mismatch in `GridField` reach the browser. The check is validated against the bug it was written for: reintroducing the unsafe pattern makes it exit 1 with a mismatch on 8 pages in the reduce pass and stay clean in the default pass.

It boots on port 3009 with `NEXT_DIST_DIR=.next-hydration` so it never writes the `.next` a production server may be serving from, and it tears down the whole process tree — `shell: true` returns the wrapper's PID, so a plain `kill()` orphans the server and leaks the port.

**Never branch rendered markup on a client-only value during the first render.** The server cannot know the user's media preferences, so it always emits the "motion allowed" branch. Use CSS (`motion-safe:`, a media query) so the markup is identical, or `useSyncExternalStore` with a `getServerSnapshot` — React uses that snapshot during hydration too, which is why `src/lib/useReducedMotion.ts` is safe and framer-motion's equivalent was not.

Note: do **not** run `npm run build` while `npm run dev` is running — the production build clobbers the dev server's `.next` manifest and the dev server starts serving unstyled HTML. Stop the dev server first, or use a separate build.

## Media

Every image and video position is a declared **slot** in [`src/lib/media.ts`](src/lib/media.ts) — 52 of them across the site.

**To fill one, drop a file into `public/media/` named after the slot id.** Nothing else. `resolveMedia` scans the directory at build time, so no code change is needed:

```
public/media/product-amplifi-ui.jpg      → Amplifi interface screenshot
public/media/home-hero.mp4               → homepage hero loop
public/media/home-hero-poster.jpg        → its poster frame
```

Images accept `.avif .webp .jpg .jpeg .png .svg` (first match wins); video accepts `.webm` and `.mp4` — ship both. SVG passes through unoptimized, so `dangerouslyAllowSVG` is not required.

Until a file exists the slot renders a labelled placeholder carrying the slot id, the exact pixel dimensions, and the art direction — it doubles as the brief, and it is deliberately dashed so it cannot be mistaken for a finished empty state.

### Interim generated artwork

28 slots currently carry **generated** abstract SVGs rather than placeholders:

```bash
npm run media:art
```

Four archetypes, drawn from the brand palette: an abstract **UI mockup** for product screenshots, a **flow diagram** for services, a layered **contour field** for sectors, and a **chart plate** for case studies and articles. Output is deterministic — the seed comes from the slot id, so re-running reproduces byte-identical files and does not churn git history. Hue follows the same `hueAt(i)` cycle the site uses, so Amplifi's artwork is cyan because Amplifi's card rule is cyan.

These are **interim**, not finished assets. Each carries a `tws-generated-art` marker, and the checklist reports them as `interim` rather than `done` so 28 generated SVGs never read as 28 delivered assets. Replace them with real screenshots and photography.

Deliberately **not** generated, and left as placeholders:

- **Team, culture, press, and positioning** — these are photographs of the real company. Abstract art there would be filler pretending to be documentary.
- **Partner logos** — trademarks. Never synthesise a Databricks or Microsoft mark.
- **Leadership headshots** — real people.
- **Hero and reel videos** — video slots; heroes fall back to the animated grid.

**`public/media/README.md` is the generated asset checklist** — every slot, grouped by page, with dimensions and what each should depict. Regenerate it after changing the registry:

```bash
npm run media:manifest
```

Two behaviours worth knowing:

- **Hero videos fall back to the animated hairline grid**, not to a placeholder box — a hero never shows an empty slot behind live text.
- **Leadership headshots are all-or-nothing.** The About page keeps the text-only list until *all ten* exist. A grid with three photos and seven blanks looks worse than none, and text-only is a deliberate design choice.

Video is muted, looped, `playsInline`, and **paused under `prefers-reduced-motion`** with the poster shown instead.

Slots reserve their exact aspect ratio, so filling one causes **zero layout shift** — verified by measuring element positions across builds with and without assets present.

## Motion

**Constraint: nothing translates vertically.** No element slides up or down on entry, so text never appears to jump while it is being read. Every effect is built from opacity, blur, scale, color, or a horizontal sweep.

| Effect | Where | What it does |
|---|---|---|
| Focus-in reveal | `Reveal` | Opacity + `blur(6px)` → sharp + `scale(.99)` → 1, 700ms |
| Clip wipe | `.wipe-in` | Hero headline reveals left-to-right via `clip-path` |
| Underline sweep | `.link-sweep` | 1px rule scales in from the left on hover/focus |
| Fill sweep | `.btn-sweep` | Button fill wipes across from the left; label sits above via `isolation: isolate` |
| Hue bar | `HueBar` | Card rule sits at 28% width, wipes to 100% on hover |
| Fade + de-blur | `.menu-in` | Mega-menu, mobile drawer, FAQ answers; menu items stagger 35ms |
| Arrow slide | `Arrow` | Translates **x** only, 1.5 units on hover |

All easing is `cubic-bezier(0.22, 1, 0.36, 1)`. `prefers-reduced-motion` collapses every duration globally in `globals.css`, and `motion-safe:` guards the blur and scale so reduced-motion users get a plain instant state.

**If you have reduced motion enabled at OS level, you will see almost none of this** — the site intentionally falls back to a static presentation. That is correct behaviour, but worth knowing before judging how animated the site feels.

FAQ answers fade in place — the disclosure height is not animated, so surrounding copy never slides.

`npm run check:motion` asserts all of this: zero vertical translation on any animated element, sub-1.5px drift on a tracked heading through its reveal, no stuck reveals, and content visible immediately under reduced motion.

## Note on `Reveal`

It uses one shared, rAF-throttled scroll sweep rather than IntersectionObserver. An IO only fires when the intersection ratio *crosses* a threshold, so an element the user jumps past — anchor link, find-in-page, fast momentum scroll — goes from ratio 0 (below viewport) to ratio 0 (above viewport) without ever crossing, and stays invisible permanently. This was a real bug during the build; don't swap it back to `whileInView` without handling that case.

Reduced motion is handled globally in `globals.css`. A `<noscript>` block in the layout reveals everything if JS never runs.

## Before launch

1. **Real metrics.** The legacy About page shipped unfilled stat placeholders (clients, years, team size). No numbers were invented for the rebuild, so there is currently no metrics band. Add one once real figures exist.
2. **Contact form has no backend.** `ContactForm.tsx` opens the user's mail client. Point `onSubmit` at HubSpot/Salesforce/an API route once chosen.
3. **Legal copy is placeholder.** `/privacy-policy/`, `/terms-of-service/`, and `/cookies/` need review by counsel.
4. **Hero backdrop is a placeholder.** `GridField.tsx` draws an animated hairline grid standing in for the muted video loops the design calls for. Swap for `<video>` once footage exists.
5. **Media assets.** No real assets have been supplied yet: 28 slots carry interim generated artwork and 24 are still empty. See `public/media/README.md` for the checklist with dimensions and art direction. Supplying files needs no code change.
6. **Job listings** are hardcoded in `src/app/careers/page.tsx`. Move to MDX or an ATS feed if they change often.

## URL preservation

Legacy URLs are kept exactly, including the awkward `/about-us-2/` and `/sectors/energy-2/` WordPress slugs, so existing SEO is not disturbed. `next.config.ts` redirects `/about`, `/elementor-6479`, and `/sectors/energy` to their canonical targets.
