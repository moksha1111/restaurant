# Tavolo — Eight-course tasting restaurant landing page

> A premium restaurant landing page (the fictional Tavolo, an eight-course tasting menu). Assembled from four component prompts (animated Hero · Feature108 tabs · circular testimonials · Footer7) and unified into a single warm-palette design system. Sticky scroll-canvas section between Hero and Features replays a Hailuo-generated burger video frame-by-frame as you scroll, using the same `ImageBitmap` engine as `aero`/`pulse`/`vex`/`vr` — no `video.currentTime` scrubbing. Cream is the default; a sun/moon toggle in the nav switches every section to dark with the preference persisted to `localStorage`.

**[Live demo →](https://tavolo-ten.vercel.app/)**

<video src="docs/preview.mp4" controls autoplay loop muted playsinline width="100%"></video>

## What it does

A restaurant landing page where the Hero opens with a framer-motion rotating-word headline (`story → craft → memory → journey → ritual`) and two CTAs (call us, reserve a table). A 420 vh sticky scroll section between Hero and Features replays a food video frame-by-frame as the user scrolls. Features then renders a custom-built three-tab panel (The Menu · The Cellar · The Room), Testimonials presents a 3D-arc carousel of four voices with autoplay + keyboard navigation, and the Footer wraps with the Tavolo monogram, social links, a wait-list signup, and three column-grouped links. A fixed-top glass nav houses brand mark, anchor links, and the dark/light theme toggle.

## Tech

React 18 · Vite · Tailwind CSS v3 (`darkMode: 'class'`) · framer-motion · lucide-react · react-icons · Canvas 2D · `requestVideoFrameCallback`

## Highlights

- **Frame extractor** (`src/lib/frameExtractor.js`) — downloads the source video as a Blob, plays it muted at 4× into a hidden `<video>`, captures each decoded frame via `requestVideoFrameCallback` as an `ImageBitmap`. Once finished, scroll only paints cached bitmaps to a DPR-aware canvas.
- **Background frame extraction** — runs in `App.jsx` without blocking the rest of the page. The scroll section paints a theme-aware placeholder (cream or ink) until frames arrive, then fills in.
- **Theme toggle** (`src/hooks/useTheme.js` + `src/components/Nav.jsx`) — an inline script in `index.html` adds the `dark` class to `<html>` before first paint (no flash on dark-mode reload). Sun/moon icons cross-fade as you click. Default is light (the restaurant feel works best in cream); dark is opt-in.
- **Unified design system** — single `Button` + `Badge` primitive (`src/components/ui/primitives.jsx`) used by every CTA on the page. Three button sizes (`sm`/`default`/`lg`), four button variants (`primary`/`ghost`/`accent`/`subtle`), three radius tiers (`rounded-full` for pills, `rounded-2xl` for major cards, `rounded-xl` for chrome), three shadow tokens (`shadow-card`/`shadow-elevated`/`shadow-glass`).
- **Type system** — Cormorant Garamond for the editorial display headings (h1/h2/h3), Inter for body and UI. Display h1 `text-[clamp(2.75rem,8vw,5.75rem)]` leading-[1.02]; Section h2 `text-3xl → lg:text-[3.5rem]` leading-[1.05]; Card h3 `text-2xl → lg:text-[2.4rem]` leading-[1.1]. One uppercase tracking value (`0.2em`) for every label.
- **Rotating-word Hero** — framer-motion `<motion.span>` per word, vertical spring animation, 2.2 s cadence. Word colour is terracotta italic so it's the focal point of the headline.
- **Sticky scroll-canvas** (`src/components/ScrollVideo.jsx`) — 420 vh outer with a `sticky top-0 h-screen` inner that holds the canvas full-bleed. Scroll handler is rAF-throttled, draws only when the frame index changes (zero React re-renders during scroll). Theme-aware placeholder reads `.dark` on each paint so toggling mid-scroll updates the canvas background.
- **Custom tabs primitive** in Features — replaces `@radix-ui/react-tabs` with a 15-line `useState` + buttons + a single panel. Saves the dependency.
- **3D-arc testimonial carousel** — circular-testimonials component ported from the prompt: TypeScript dropped, Next.js-only `<style jsx>` block moved to plain CSS in `index.css`, framer-motion word-blur quote animation preserved. Autoplay every 5 s; arrow keys + click navigation cancel autoplay.

## Run locally

```bash
npm install
npm run dev    # http://localhost:5202
```

## Build

```bash
npm run build
npm run preview
```

The `build` script invokes Vite via `node ./node_modules/vite/bin/vite.js build` so the executable bit isn't required — deploys cleanly to Render and similar Linux hosts that may lose the bit when extracting npm packages.

## Environment variables

This site has no runtime secrets. A `.env` file is gitignored and reserved for future use (e.g. reservation-system endpoint, analytics ID). See `.env.example` for the variables the code currently looks for — none required to run.
