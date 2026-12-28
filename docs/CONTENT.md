# Changing content

| To change… | Edit |
|---|---|
| The 8 services (title, description, steps, timeline) | `apps/web/src/data/services.js` → `SERVICES` |
| "Our recent works" projects | `apps/web/src/data/projects.js` → `RECENT_WORKS` |
| "Our recent works" photos | add files to `assets/images/projects/`, import them in `data/projects.js` and put them in `RECENT_WORK_IMAGES` (same order) |
| Portfolio ring projects + stories | `data/projects.js` → `PROJECTS`, `PROJECT_STORIES` |
| Packages: questions and rough prices | `data/estimate.js` |
| Process steps | `data/process.js` |
| Q&A on the Services page | `data/faq.js` |
| About us text | `sections/home/HomeStory.jsx` (search "One team for") + `data/home.js` (`VALUES`) |
| Contact e-mail address | `data/contact.js` |
| Brand colours / fonts | `lib/theme.js`, `styles/global.css` |

Note: project names in `RECENT_WORKS` / `PROJECTS` are **sample content** — replace with real clients before launch.

| Services page photos (real photos, Unsplash licence + credits) | `assets/images/services/photos/` |
| Services (11) — titles, steps, colours | `data/services.js` |
