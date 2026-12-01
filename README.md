# The Devpers

Marketing website for **The Devpers** — websites & software, digital marketing and cyber security.
Monorepo with the website today and a backend (API) planned.

```
thedevpers/
├── apps/
│   ├── web/                 # The website (React 18 + Vite 5 + Tailwind CSS 3)
│   └── api/                 # Backend — planned (contact form, e-mail, content)
├── docs/                    # Architecture, changelog, content guide
├── design/references/       # Reference videos the animations were built from
├── tools/qa/                # Automated browser checks (Playwright)
├── archive/builds/          # Previous single-file builds (v34 … v58) for rollback / comparison
├── package.json             # npm workspaces root
└── README.md
```

## Getting started

Requirements: Node.js 20+.

```bash
npm install          # installs all workspaces
npm run dev          # http://localhost:5173 (website, hot reload)
npm run build        # production build -> apps/web/dist
npm run preview      # serve the production build on http://localhost:4173
npm run test:e2e     # smoke test (needs `npm run preview` running)
```

## Where things live (website)

| What | Where |
|---|---|
| Pages | `apps/web/src/pages/` |
| Home page sections (hero → about → what we do → recent works) | `apps/web/src/sections/home/` |
| Contact sheet (home + contact page) | `apps/web/src/components/contact/ContactSheet.jsx` |
| Menu, footer, page transition | `apps/web/src/components/layout/` |
| Text & lists (services, projects, packages…) | `apps/web/src/data/` |
| Colours, fonts, button styles | `apps/web/src/lib/theme.js` |
| Styles per section | `apps/web/src/styles/` |
| Images | `apps/web/src/assets/` |

See `docs/ARCHITECTURE.md` for details and `docs/CONTENT.md` for how to change text and images.
