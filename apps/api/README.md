# @thedevpers/api (planned)

Backend for The Devpers. Not started yet — this folder reserves its place in the monorepo.

Planned first features:
- `POST /api/contact` — receive the contact / quote form (currently the site opens the visitor's e-mail app instead).
- E-mail notification to hello@thedevpers.com + auto-reply to the visitor.
- Spam protection (rate limit + honeypot / captcha).
- Later: projects / case studies content API for "Our recent works".

Suggested layout once we start:
```
apps/api/
  src/
    routes/        # HTTP routes (contact.js, projects.js)
    services/      # e-mail, storage
    middleware/    # validation, rate limiting, errors
    config/        # env loading
    server.js
  .env.example
  package.json
```
