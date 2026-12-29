import POSTS from "virtual:journal";
import { PAGES } from "../data/navigation.js";

/** Old page addresses that now live under a new name (keeps shared links working). */
const ALIASES = {
  portfolio: "works",
  stack: "packages",
  team: "about",
  "privacy-policy": "privacy",
  process: "home",
};
const canon = (v) => {
  const [top, slug] = v.split("/");
  if (top === "journal") {
    return POSTS.some((p) => p.slug === slug) ? `journal/${slug}` : top; // an article, or the list
  }
  const p = ALIASES[v] ?? v;
  return PAGES.includes(p) ? p : null;
};

/**
 * Pages have real addresses (/services/, /works/ …) on the web. Opened straight from disk
 * (the zip), the browser can't serve those, so there the pages use #services etc. instead.
 */
const usePaths = typeof window !== "undefined" && window.location.protocol !== "file:";

/** Where the site starts, e.g. "/thedevpers/" — found from where our own script is served. */
const ROOT = (() => {
  if (typeof document === "undefined") {
    return "/";
  }
  const s = document.querySelector('script[type="module"][src]');
  const path = s ? new URL(s.getAttribute("src"), window.location.href).pathname : "/";
  const k = path.lastIndexOf("/assets/");
  return k >= 0 ? path.slice(0, k + 1) : "/";
})();

/** The link for a page: /thedevpers/services/ (or #services when opened from disk). */
export function pageHref(page) {
  if (!usePaths) {
    return `#${page}`;
  }
  return page === "home" ? ROOT : `${ROOT}${page}/`;
}

/** Which page the address points at. Old #page links are moved to the real address. */
export function getPage() {
  if (typeof window === "undefined") {
    return "home";
  }
  const fromHash = canon(window.location.hash.replace("#", ""));
  if (!usePaths) {
    return fromHash ?? "home";
  }
  if (fromHash) {
    window.history.replaceState(null, "", pageHref(fromHash));
    return fromHash;
  }
  const rest = window.location.pathname.startsWith(ROOT) ? window.location.pathname.slice(ROOT.length) : "";
  const seg = rest.replace(/(index\.html|\/+)$/, "").replace(/\/$/, "");
  const known = canon(seg) ?? canon(seg.split("/")[0]);
  const page = known ?? "home";
  if (known && seg !== page) {
    window.history.replaceState(null, "", pageHref(page)); // e.g. /team/ -> /about/
  }
  return page;
}

/** Kept for older imports. */
export const getPageFromHash = getPage;
