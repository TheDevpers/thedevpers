# The Devpers Journal

Every article is one text file in this folder. The name of the file is its address:
`three-checks-for-your-website.md` opens at `/journal/three-checks-for-your-website/`.

| To… | Do this |
|---|---|
| Write a new article | Copy `_template.md`, give it a new name (small letters, numbers, dashes) and fill it in |
| See it before it is public | `npm run dev` from the project folder. Drafts show there with a "Draft" mark |
| Publish it | Set `published: yes` and push to `main` |
| Take it down | Set `published: no` and push |
| Change it later | Edit the file and write today in `updated:` (like 2026-12-29) |
| Put it at the top of the Journal | Set `featured: yes` (and `no` on the old one). Without one, the newest is at the top |
| Add a picture | Put a JPG in `images/`, 1600 px wide or a little more, and use its name |

All of this also works on github.com: open the file, press the pencil, change it and save.

- **Categories:** `src/data/journalCategories.js`. The filter shows only the ones that have articles.
- **Home** shows the three newest articles. With no published article, the menu, the footer and Home leave the Journal out.
- The Google tags, the shared picture and the sitemap are made from the details at the top of the file.
- A mistake (a missing picture, a wrong link, an unknown category) stops the build and says what to fix. The live site then stays as it was.
- Keep a published file name as it is: a new name is a new address, and old links stop working.
- Only real articles: no invented results, quotes or numbers. Link to the source of a number.
- Never write "we" (the owner's rule). Start with the action, or say "The Devpers".
