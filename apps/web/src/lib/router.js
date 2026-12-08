import { PAGES } from "../data/navigation.js";

/** Old page addresses that now live under a new name (keeps shared links working). */
const ALIASES = { portfolio: "works", stack: "packages" };

export function getPageFromHash() {
  const raw = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
  const e = ALIASES[raw] ?? raw;
  if (e !== raw && typeof window !== "undefined") {
    window.history.replaceState(null, "", `#${e}`);
  }
  return PAGES.includes(e) ? e : "home";
}
