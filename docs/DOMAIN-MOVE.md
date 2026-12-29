# Moving the website to thedevpers.tech

The plan for the day the website leaves GitHub Pages. Nothing here is done yet.

1. **Before:** note the pages Google shows today (Search Console, or search `site:thedevpers.github.io/thedevpers`).
2. **Server:** run `deploy/setup.sh`. It builds with `SITE_URL=https://thedevpers.tech/`, so every canonical address, share tag, structured data and the sitemap use the new domain by themselves. No page changes its path: `/services/` stays `/services/`.
3. **DNS:** change only the website records (A / AAAA, and `www`). Leave MX and TXT alone: the Zoho e-mail needs them.
4. **Check:** every address in the new `sitemap.xml` answers 200, the contact form arrives, https works, `www` goes to the main address.
5. **Old address:** GitHub Pages cannot send a real 301 from its own address to a server elsewhere. Build once with `SITE_URL=https://thedevpers.tech/` and publish that to GitHub Pages, so every old page names the new one as its canonical address. Keep it online for at least a year.
6. **Google:** add thedevpers.tech to Search Console and send the new sitemap.
7. **Links:** Instagram, WhatsApp, Google Business Profile, e-mail signatures and business cards.
8. **Backups:** GitHub keeps the whole history. Before the move, also save `thedevpers.zip` somewhere else.

Turn it back: point the DNS records at the old place again. The GitHub version stays ready until the end.
