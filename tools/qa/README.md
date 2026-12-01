# QA scripts

`smoke.mjs` opens every page at desktop (1440×900) and phone (390×844) sizes and fails on
page errors or horizontal overflow; screenshots go to `tools/qa/screenshots/`.

```bash
npm run build && npm run preview   # in one terminal
npm run test:e2e                   # in another (URL override: QA_URL=http://localhost:5173)
```
Requires Playwright with Chromium (`npx playwright install chromium` if not installed).
