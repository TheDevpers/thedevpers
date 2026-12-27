# Security — The Devpers website

The site is a static React + Vite website (no server, no database, no logins). Enquiries are
e-mailed to info@thedevpers.tech through FormSubmit (formsubmit.co); visitors can also use WhatsApp, Instagram or e-mail.

## What is in place

| Area | Protection | Where |
| --- | --- | --- |
| Cross-site scripting (XSS) | React escapes all text; no `dangerouslySetInnerHTML`, `eval` or user-built HTML anywhere. Content-Security-Policy only lets the site's own scripts run (inline and outside scripts are blocked). | whole site, `vite.config.js` |
| Content-Security-Policy | `default-src 'self'`, scripts only from the site, fonts only from Google Fonts, the form may only post to FormSubmit, no plugins/frames, `base-uri 'self'`, `upgrade-insecure-requests`. In the page itself and as a header. | `vite.config.js`, `public/_headers`, `vercel.json`, `public/.htaccess` |
| Clickjacking | `frame-ancestors 'none'` + `X-Frame-Options: DENY` (headers only). | host header files |
| Other headers | HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, mic, location, payment, USB off), `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`. | host header files |
| Input limits | Every field has a maximum length (name 80, company 100, mobile 20, e-mail 100, location 100, message 2000, estimate 3000), enforced in the input and again before sending. | `src/lib/enquiry.js` |
| Input validation | Name: letters only. Mobile: a real Nepal number (96/97/98…, 10 digits, optional +977). E-mail: a real Gmail address. | `ContactSheet.jsx` |
| Input cleaning | Invisible/control characters removed. | `src/lib/enquiry.js` |
| Rate limiting | One message per browser every 5 minutes, at most 3 per day, a hidden spam-bot trap field, and messages sent within 3 seconds of opening the page are ignored. | `ContactSheet.jsx` |
| Where data can go | The form only posts to `https://formsubmit.co/ajax/info@thedevpers.tech`; the Content-Security-Policy blocks every other address. | `src/data/contact.js`, `vite.config.js` |
| Links | Every link that opens a new tab has `rel="noopener noreferrer"`. Page addresses (`#…`) are checked against a fixed list. | whole site |
| Dependencies | `npm audit`: 0 known vulnerabilities (Vite 6.4.6, PostCSS 8.5.34). | `package.json` |
| Secrets | No keys, passwords or tokens in the code. TruffleHog scans the full git history on every push; `.gitignore` blocks key/credential files; GitHub secret scanning is on for the public repo. | `.github/workflows/security.yml`, `.gitignore` |
| Dependency alerts | `npm audit` fails the build on high/critical issues; Dependabot opens weekly update pull requests. | `.github/workflows/`, `.github/dependabot.yml` |
| Outbound links | Project links must be `https://` addresses (no `javascript:`, `data:` or plain `http:`), open in a new tab with `noopener noreferrer`. | `src/data/projects.js` |
| Contact for security reports | `/.well-known/security.txt` | `public/.well-known/security.txt` |

## Pentest results (8 December 2026)

Tested against the production build:

- Malicious page address (`#<img src=x onerror=…>`): nothing injected, nothing ran.
- Injected inline `<script>`: blocked by the Content-Security-Policy.
- Script from another website: blocked by the Content-Security-Policy.
- Script/HTML typed into every form field: shown as plain text only, nothing ran.
- Spreadsheet formulas (`=HYPERLINK(…)`, `+cmd|…`, `@SUM(…)`): neutralised with a leading `'`.
- Over-long input (5,000+ characters): cut to the field limit.
- Hidden spam-bot field filled: nothing sent.
- Sending again within 5 minutes / a 4th time in a day: blocked with a message.
- All pages load with no Content-Security-Policy violations; all fonts load.

## Old Google Form tests (8 December 2026; the form was replaced by e-mail on 27 December 2026)

- Normal enquiry, several services (sent to "Other"), and attack-style text: saved (HTTP 200).
  The formula name `=HYPERLINK(…)` arrived as `'=HYPERLINK(…)`, so the sheet shows it as text.
- A submission missing a required answer: refused by Google (HTTP 400).
- A made-up answer for "Service you want": refused by Google (HTTP 400).
- Sent from the built website: request allowed by the Content-Security-Policy, thank-you
  pop-up shown, 5-minute wait started.

## Limits to know about

- **Rate limiting is per browser.** The site has no server, so the limits live in the
  visitor's browser. They stop normal repeat sending, but someone could clear their browser
  data or post to FormSubmit directly. FormSubmit filters spam itself; for stronger limits a small
  server would be needed.
- **Security headers depend on the host.** The files for Netlify / Cloudflare Pages
  (`_headers`), Vercel (`vercel.json`) and Apache / cPanel (`.htaccess`) are included. On
  other hosts, copy the same headers into its settings. The Content-Security-Policy is also in
  the page itself, so it works on any host (except `frame-ancestors`, which only works as a
  header).
- **Use HTTPS** on the live site (free with all the hosts above). HSTS assumes it.

## Re-running the checks

```powershell
npm audit
npm run build
```
