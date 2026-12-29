import POSTS from "virtual:journal"; // made by journal.js (next to vite.config.js) from content/journal
import { pageHref } from "../lib/router.js";
import { JOURNAL_CATEGORIES } from "./journalCategories.js";

export { POSTS };

/** The page name of an article, for `go` and `pageHref`. */
export const postPage = (post) => `journal/${post.slug}`;

/** The article a page name stands for ("journal/three-checks"), if there is one. */
export const postOf = (page) => POSTS.find((p) => postPage(p) === page);

export const categoryOf = (post) => JOURNAL_CATEGORIES.find((c) => c.name === post.category);

export const niceDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The text of an article with the real addresses of its pictures and links. */
export const postHtml = (post) =>
  post.html
    .replace(/%%IMG:(\d+)%%/g, (_, i) => post.images[i])
    .replace(/%%PAGE:([^%]+)%%/g, (_, page) => pageHref(page));

/** What to read next: the same category first, then the newest. */
export const related = (post, n = 3) => {
  const rest = POSTS.filter((p) => p !== post);
  return [
    ...rest.filter((p) => p.category === post.category),
    ...rest.filter((p) => p.category !== post.category),
  ].slice(0, n);
};
