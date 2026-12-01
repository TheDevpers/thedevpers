import { PAGES } from "../data/navigation.js";
export function getPageFromHash() {
  const e = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
  if (PAGES.includes(e)) {
    return e;
  } else {
    return "home";
  }
}
