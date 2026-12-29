# Changing content

| To change… | Edit |
|---|---|
| The 8 services (title, description, steps, timeline) | `apps/web/src/data/services.js` → `SERVICES` |
| "Our recent works" projects | `apps/web/src/data/projects.js` → `RECENT_WORKS` |
| "Our recent works" photos | add files to `assets/images/projects/`, import them in `data/projects.js` and put them in `RECENT_WORK_IMAGES` (same order) |
| Projects on the Work page and the page of each one | `data/projects.js` → `WORKS` (only checked facts); `cover` = picture on the Work page, `shots` = more pictures |
| The five services in words (Services page, contact form, footer) | `data/serviceGroups.js` |
| Packages: questions, rough prices, "What you get" and "Priced apart" | `data/estimate.js` (`gets`, `apart`, `PACKAGES`) |
| Packages: quote, payment, changes, support | `pages/PackagesPage.jsx` → `FACTS` |
| Contact: what happens next | `components/contact/ContactSheet.jsx` → `NEXT` |
| Process steps | `data/process.js` |
| Q&A on the Services page | `data/faq.js` |
| About page text | `sections/about/AboutSections.jsx`, team heading in `sections/team/TeamDiagram.jsx` |
| About us text on Home | `sections/home/HomeStory.jsx` (component `About`) + `data/home.js` (`VALUES`) |
| Contact e-mail address | `data/contact.js` |
| Journal articles (write, publish, take down) | `apps/web/content/journal/` (how: the README there) |
| Journal categories, and the last lines of an article | `data/journalCategories.js` |
| Brand colours / fonts | `lib/theme.js`, `styles/global.css` |

Note: project names in `RECENT_WORKS` / `PROJECTS` are **sample content** — replace with real clients before launch.

| Services page photos (real photos, Unsplash licence + credits) | `assets/images/services/photos/` |
| Services (11) — titles, steps, colours | `data/services.js` |

Writing rules from the owner: start with the client or the action, not with "we". "We" is allowed only where it makes the text more personal (the About title, the Contact introduction). No invented results, testimonials or credentials. Service names: Brand Identity, Website & Digital Experience (primary), Software Development, Digital Marketing, Cybersecurity (supporting).
