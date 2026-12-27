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
  { id: "branding", label: "Branding" },
];

/**
 * Works page gallery.
 * `image`: import a real project picture and put it here. `concept: true` = our own concept work.
 * `soon: true` = still being made: remove it (and add the picture) when the project is done.
 */
export const WORKS = [
  { category: "websites", name: "Bathnroom", kind: "Bathroom products website", image: null },
  { category: "websites", name: "Subha Yatra", kind: "Bus, Hiace & jeep booking website", image: null },
  { category: "websites", name: "Restaurant & Barber CRM", kind: "CRM for restaurants & barber shops", image: null, soon: true },
  { category: "branding", name: "HANGR", kind: "Clothing brand", image: null, concept: true },
  { category: "branding", name: "Bathnroom", kind: "Bathroom products brand", image: null },
  { category: "branding", name: "Restaurant", kind: "Restaurant brand identity", image: null, soon: true },
  { category: "branding", name: "CRM", kind: "CRM product brand identity", image: null, soon: true },
];

/** Home page "Our recent works": the top 5 [name, service, what we made]. Each name once. */
export const RECENT_WORKS = [
  ["Bathnroom", "Website", "Bathroom products website"],
  ["Subha Yatra", "Website", "Bus, Hiace & jeep booking"],
  ["HANGR", "Branding", "Clothing brand, our own concept"],
  ["Restaurant & Barber CRM", "Website", "In progress"],
  ["Restaurant", "Branding", "In progress"],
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
