/** Home page "Our recent works": [name, service, what we made]. */
export const RECENT_WORKS = [
  ["Bathnroom", "Website & Software Development", "Bathroom products website"],
  ["Hehsnoozy Media", "Digital Marketing", "Media & content"],
  ["Lalit Clothing Brand", "Website & Software Development", "Clothing brand store"],
  ["Paperwork", "Multiple services", "Website, marketing & support"],
  ["Junkiri Guest House", "Website & Software Development", "Guest house website"],
  ["Kishan Group", "Website & Software Development", "Company website"],
  ["Herbsteak", "Digital Marketing", "Brand & social media"],
];
/** Add a project photo here (same order as above) to replace its placeholder. */
export const RECENT_WORK_IMAGES = [null, null, null, null, null, null, null];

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
