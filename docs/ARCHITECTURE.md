# Architecture

## Stack
- **React 18** (function components + hooks), **Vite 5** (dev server / bundler)
- **Tailwind CSS 3.4** for utility classes + plain CSS files for the big custom animations
- **lucide-react** icons, Google Fonts (Unbounded, Bricolage Grotesque, JetBrains Mono, Playfair Display, …)
- No router library: pages are switched by URL hash (`#services`, `#contact` …) in `App.jsx`
  with an animated curtain transition (`components/layout/PageCurtain.jsx`).

## Source layout (`apps/web/src`)
```
main.jsx                 entry: mounts <App/>, loads styles, starts the scroll cue
App.jsx                  page state, hash routing, page transition, footer
pages/                   one file per page (Home, Services, Works, Process, Packages — Tech Stack now lives inside Packages)
sections/
  home/                  HeroJourney (intro → rectangle → About us → What we do → zoom),
                         RecentWorks, serviceCards (layout + photos for the What we do cards)
  services/              ServiceShelf (bookshelf), BookCover, BookSpine, Wafer, ServiceDetail
  portfolio/             PortfolioRing (3D ring), RingCard, ProjectDetail, ProjectGallery
components/
  layout/                MenuNav, MenuItem, PageCurtain, Footer
  contact/               ContactSheet (used on Home and as the Contact page)
  brand/                 BrandMark + brand PNG assets
  (packages UI lives in sections/packages: service cards, type pop-up, slingshot tech stack)
  mockups/               Laptop / phone / tablet screen mockups used by Portfolio
  ui/                    NavLink, Eyebrow, CtaBanner, TiltCard
hooks/                   useInView, useMediaQuery, useScrollProgress, useScrambleText,
                         useCanvas, useStackedSections
data/                    all copy and lists (services, projects, packages, process, tech, navigation)
lib/                     theme tokens, math helpers, router helper, scroll cue
styles/                  global.css (Tailwind + keyframes) + layout/ + sections/ CSS
assets/                  brand PNGs, service photos, project photo slot
```

## Home page scroll story (`sections/home/HeroJourney.jsx`)
One sticky "stage" driven by scroll position:
1. Intro (first visit): Create → Code → Elevate → Devpers + 0–10 counter, "Devpers" joins "The".
2. Rectangle grows to full screen → **About us** on paper background, text types in.
3. Name glides to the centre; **What we do** cards scroll past with colour-split glitch.
4. Name zooms in from its middle until the screen is the ink colour → **Our recent works**.
The stage writes `data-state="rest"|"anim"` so the floating Scroll cue (`lib/scrollCue.js`)
only appears when a section's animation has finished.

## Conventions
- Components: PascalCase files, named exports. Data/helpers: camelCase `.js`.
- Shared class strings and colours live in `lib/theme.js` (e.g. `FONT_DISPLAY`, `BTN`, `CONTAINER`).
- Respect `prefers-reduced-motion` in every animation.
- Some older components (Portfolio, Process, Packages, Tech Stack internals) still use short
  variable names from the original build; tidy them when those pages are reworked.

## Backend (planned) — `apps/api`
See `apps/api/README.md`. First endpoint: `POST /api/contact` to replace the mailto form.
