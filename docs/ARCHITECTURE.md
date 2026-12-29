# Architecture

## Stack
- **React 18** (function components + hooks), **Vite 5** (dev server / bundler)
- **Tailwind CSS 3.4** for utility classes + plain CSS files for the big custom animations
- **lucide-react** icons, Google Fonts (Unbounded, Bricolage Grotesque, JetBrains Mono, Playfair Display, …)
- No router library: pages are switched by URL hash (`#services`, `#contact` …) in `App.jsx`
  with an animated transition: four columns, white over dark pages and dark over white ones, and the name of the next page (`components/layout/PageCurtain.jsx`).

## Source layout (`apps/web/src`)
```
main.jsx                 entry: mounts <App/>, loads styles, starts the scroll cue
App.jsx                  page state, hash routing, page transition, footer
pages/                   one file per page (Home, Services, Works, Packages)
sections/
  home/                  HomeHero (first screen), HomeStory (the scroll scenes),
                         story/art.jsx (tubes, ring, wheel, ball), story/motion.js (GSAP + Lenis)
  services/              ServiceShelf (bookshelf), BookCover, BookSpine, Wafer, ServiceDetail
  portfolio/             WorksGallery (Work page: grid 3, grid 2, list), ProjectCase (one project)
components/
  layout/                Intro (loading screen), MenuNav (navbar; Menu button + menu on phones), DevBot (Dev the robot helper; his answers come from data/dev.js, no server or outside AI), HomeLogo, PageCurtain, Footer, FooterMark (the big outlined name with Dev and the ball on it)
  contact/               ContactSheet (used on Home and as the Contact page)
  brand/                 BrandMark + brand PNG assets
  (sections/packages/AskPrice.jsx: Dev asks questions and shows a rough price; questions and prices in data/estimate.js)
  mockups/               Laptop / phone / tablet screen mockups used by Portfolio
  ui/                    NavLink, Eyebrow, CtaBanner, TiltCard
hooks/                   useInView, useMediaQuery, useScrollProgress, useScrambleText,
                         useCanvas, useStackedSections
data/                    all copy and lists (services, projects, packages, process, tech, navigation)
components/dev/          Dev on the pages: DevHost (stands and reacts), DevWalk (rolls his ball), moves.js (his moves)
lib/                     theme tokens, math helpers, router helper, scroll cue
styles/                  global.css (Tailwind + keyframes) + layout/ + sections/ CSS
assets/                  brand PNGs, service photos, project photo slot
```

## Home page scroll story (`sections/home/HomeStory.jsx`)
Lenis glides the real scrollbar; GSAP ScrollTrigger ties every scene to it (`story/motion.js`).
1. `HomeHero`: after the loading screen (`Intro`: our three words, the icon with the name, the icon slides into the corner and the navbar opens from it), the phrase and two buttons
   The page holds still (`.hs-open` is taller than the screen, `.hs-pin` is sticky) while the robot (`story/Pusher.jsx`, drawn by `story/robot.js`) pushes the ball off its stand onto a box (it bounces up, the box is gone), wipes his hands, jumps onto the square frame of the next section and later off it, to land in Ready (`story/Ready.jsx`). While nobody scrolls he talks (`talker` in `story/actor.js`; his lines are the `SAY` lists)
   over a row of shapes. Moving backgrounds (flying nodes, grid, dots) are `story/Field.jsx`.
2. Scenes, top to bottom: About (square frame, then the keywords under the services heading), Brand (boards), Build (tube; the ball
   lands on the screen of the next scene), AnyScreen, Market (paper plane, then the bars), Works (the first three of `RECENT_WORKS`,
   pictures at different speeds), Steps (wheel stays, steps go by, the ball bounces on the wheel once per step), Why (five points), Team (towers),
   Ready (the ball becomes the dot of the question mark and stays with the robot). The texts and their order come from the owner.
The ball leaves each scene over the side of the screen and comes back from that side in the next one
(`story/route.js`: every scene lists its legs). Not in Works.
Scrolling changes transform, opacity and clip-path; only the square frame (`story/art.jsx`) is drawn again as it turns.
With "reduce motion" switched on nothing moves and everything is still readable.

## Conventions
- Components: PascalCase files, named exports. Data/helpers: camelCase `.js`.
- Shared class strings and colours live in `lib/theme.js` (e.g. `FONT_DISPLAY`, `BTN`, `CONTAINER`).
- Respect `prefers-reduced-motion` in every animation.
- Some older components (Portfolio, Packages, Tech Stack internals) still use short
  variable names from the original build; tidy them when those pages are reworked.

## Backend (planned) — `apps/api`
See `apps/api/README.md`. First endpoint: `POST /api/contact` to replace the mailto form.

## Privacy Policy and Terms

`pages/LegalPage.jsx` shows both (`/privacy/`, `/terms/`); the text is in `data/legal.js`. Change it, and its date, when the site changes what it does with information: another host, analytics, a new form service, online payment.

## Partners and testimonials on Home

`sections/home/HomeClients.jsx`, just before Contact: the names come from `CLIENTS` (`data/projects.js`), the cards from `TESTIMONIALS` (`data/testimonials.js`). A client's `video` plays only while their card is hovered (tapped on touch screens); without one the card says it is coming soon. How to add a video: `assets/videos/testimonials/README.md`.

## Dev's answers

`data/devTalk.js` holds what Dev says about himself and the company (who made you, is it good, trust, work culture ...); `data/devKnow.js` holds his advice about branding, marketing, websites and software; `data/devPrice.js` asks the price questions of `data/estimate.js` in the chat; `data/dev.js` answers services and times from the site's data and puts it all together. Keep the answers friendly and true. `data/devGo.js` holds the places he can take people to ("take me to works", "go back", "scroll down"): add a new page there too.

## The Devpers Journal

Every article is a text file in `content/journal` (see the README there). `journal.js`, next to `vite.config.js`, checks and reads them: the website gets them as `virtual:journal` (`data/journal.js`), the build writes `/journal/<name>/` with its own tags, picture and sitemap entry (`seo-pages.js`). Only `published: yes` is built; `npm run dev` or `JOURNAL_DRAFTS=1 npm run build` shows drafts too. With no published article the menu, footer, Dev and Home leave the Journal out (`HAS_JOURNAL` in `data/navigation.js`). Pages: `pages/JournalPage.jsx`, `pages/ArticlePage.jsx`; cards and the Home preview: `sections/journal`. An article's page name is `journal/<name>`, so `go`, `NavLink` and the back button work as everywhere.
