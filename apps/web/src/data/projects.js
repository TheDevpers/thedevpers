import bathnroomSite from "../assets/images/projects/bathnroom-website.webp";
import bathnroomSiteTall from "../assets/images/projects/bathnroom-website-tall.webp";
import bathnroomBrand from "../assets/images/projects/bathnroom-branding.webp";
import subhaYatra from "../assets/images/projects/subha-yatra-website.webp";
import subhaYatraTall from "../assets/images/projects/subha-yatra-website-tall.webp";
import hangr from "../assets/images/projects/hangr-branding.webp";
import hangrTall from "../assets/images/projects/hangr-branding-tall.webp";
import sahuji from "../assets/images/projects/sahuji-website.webp";
import sahujiTall from "../assets/images/projects/sahuji-website-tall.webp";
import sahujiBrand from "../assets/images/projects/sahuji-branding.webp";
import tapari from "../assets/images/projects/tapari-branding.webp";
import tapariTall from "../assets/images/projects/tapari-branding-tall.webp";

/** Every client we have worked with (the running name strips on Home and Services). */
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
 * `image`: a real project picture; with null the box shows the project's name. `concept: true` = our own concept work.
 * `soon: true` = still being made: remove it (and add the picture) when the project is done.
 */
export const WORKS = [
  { category: "websites", name: "Bathnroom", kind: "Bathroom products website", image: bathnroomSite },
  { category: "websites", name: "Subha Yatra", kind: "Bus, Hiace & jeep booking website", image: subhaYatra },
  {
    category: "websites",
    name: "Sahuji",
    kind: "CRM for restaurants & barber shops",
    image: sahuji,
    concept: true,
  },
  { category: "branding", name: "HANGR", kind: "Clothing brand", image: hangr, concept: true },
  { category: "branding", name: "Bathnroom", kind: "Bathroom products brand", image: bathnroomBrand },
  { category: "branding", name: "Tapari", kind: "Restaurant brand identity", image: tapari, concept: true },
  { category: "branding", name: "Sahuji", kind: "CRM brand identity", image: sahujiBrand, concept: true },
];

/**
 * Our best projects: [name, type of work, what we made, industry, one line for the card on Home (the
 * first three)]. Each name once. Only facts here: no results or client words that nobody checked.
 */
export const RECENT_WORKS = [
  [
    "Bathnroom",
    "Website",
    "Bathroom products website",
    "Tiles & sanitaryware",
    "Browse the catalogues and ask for a quotation online.",
  ],
  [
    "Subha Yatra",
    "Website",
    "Bus, Hiace & jeep booking",
    "Transport",
    "One website to book a bus, a Hiace or a jeep.",
  ],
  [
    "HANGR",
    "Branding",
    "Clothing brand, our own concept",
    "Clothing",
    "The look of a clothing brand. Our own concept.",
  ],
  ["Sahuji", "Website", "Restaurant & barber CRM, our own concept"],
  ["Tapari", "Branding", "Nepali restaurant, our own concept"],
];
/** Add a project photo here (same order as above) to replace its placeholder. */
export const RECENT_WORK_IMAGES = [bathnroomSiteTall, subhaYatraTall, hangrTall, sahujiTall, tapariTall];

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
