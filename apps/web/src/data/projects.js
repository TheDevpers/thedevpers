/** Every client we have worked with (the scrolling name strip on the Services page). */
export const CLIENTS = [
  "Bathnroom",
  "Hehsnoozy Media",
  "Lalit Clothing Brand",
  "Paperwork",
  "Junkiri Guest House",
  "Kishan Group",
  "Herbsteak",
];

/** The kinds of work on the Works page, in the order of the filter buttons. */
export const WORK_CATEGORIES = [
  { id: "websites", label: "Websites" },
  { id: "uiux", label: "UI/UX" },
  { id: "logos", label: "Logos" },
  { id: "branding", label: "Branding" },
];

/**
 * Works page gallery. `name: null` is an empty box ("Coming soon") until the project is done.
 * `image`: import a real project picture and put it here. `concept: true` = our own concept work.
 * TODO: give the transport client's real name (and add its site to PROJECT_LINKS).
 */
export const WORKS = [
  { category: "websites", name: "Bathnroom", kind: "Bathroom products website", image: null },
  { category: "websites", name: "Transport company", kind: "Transportation business website", image: null },
  { category: "websites", name: "Lalit Clothing Brand", kind: "Clothing brand store", image: null },
  { category: "websites", name: "Junkiri Guest House", kind: "Guest house website", image: null },
  { category: "uiux", name: "HANGR", kind: "Clothing store, 3D fitting room", image: null, concept: true },
  { category: "uiux", name: "Darta Nepal", kind: "Business-registration learning guide", image: null },
  { category: "uiux", name: null, kind: "App design", image: null },
  { category: "logos", name: null, kind: "Logo design", image: null },
  { category: "logos", name: null, kind: "Logo design", image: null },
  { category: "logos", name: null, kind: "Logo design", image: null },
  { category: "branding", name: "Herbsteak", kind: "Brand identity & social media", image: null },
  { category: "branding", name: null, kind: "Brand identity", image: null },
  { category: "branding", name: null, kind: "Brand identity", image: null },
];

/** Home page "Our recent works": the top 5 [name, service, what we made]. */
export const RECENT_WORKS = [
  ["Bathnroom", "Website", "Bathroom products website"],
  ["Transport company", "Website", "Transportation business website"],
  ["HANGR", "UI/UX", "Clothing store, 3D fitting room"],
  ["Darta Nepal", "UI/UX", "Business-registration learning guide"],
  ["Herbsteak", "Branding", "Brand identity & social media"],
];
/** Add a project photo here (same order as above) to replace its placeholder. */
export const RECENT_WORK_IMAGES = [null, null, null, null, null];

/**
 * Live websites of our projects (shown as "Visit …" links). Add the others here when they
 * are live, e.g. "Junkiri Guest House": "https://example.com". Only https addresses are used.
 */
export const PROJECT_LINKS = {
  Bathnroom: "https://bathnroom.com",
};

/** The project's live address (https only), or "" if there isn't one. */
export function projectLink(name) {
  const url = PROJECT_LINKS[name] || "";
  return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[^\s"'<>]*)?$/i.test(url) ? url : "";
}

/** "https://www.bathnroom.com/" -> "bathnroom.com" */
export const linkLabel = (url) => url.replace(/^https:\/\/(www\.)?/i, "").replace(/\/$/, "");
