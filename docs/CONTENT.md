# Changing content

| To change… | Edit |
|---|---|
| The 8 services (title, description, steps, timeline) | `apps/web/src/data/services.js` → `SERVICES` |
| "What we do" card photos | replace files in `apps/web/src/assets/images/services/` (keep the names) |
| "Our recent works" projects | `apps/web/src/data/projects.js` → `RECENT_WORKS` |
| "Our recent works" photos | add files to `assets/images/projects/`, import them in `data/projects.js` and put them in `RECENT_WORK_IMAGES` (same order) |
| Portfolio ring projects + stories | `data/projects.js` → `PROJECTS`, `PROJECT_STORIES` |
| Packages | `data/packages.js` |
| Process steps | `data/process.js` |
| Packages, package types & slingshot tech stack | `data/packages.js` |
| About us text | `sections/home/HeroJourney.jsx` (search "One team for") + `data/home.js` (`VALUES`) |
| Contact e-mail address | `components/contact/ContactSheet.jsx`, `sections/home/RecentWorks.jsx`, `components/layout/Footer.jsx` |
| Brand colours / fonts | `lib/theme.js`, `styles/global.css` |

Note: project names in `RECENT_WORKS` / `PROJECTS` are **sample content** — replace with real clients before launch.

| Services page photos (real photos, Unsplash licence + credits) | `assets/images/services/photos/` |
| Services (11) — titles, steps, colours | `data/services.js` |
