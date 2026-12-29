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
 * Work page gallery and the page of each project (sections/portfolio/ProjectCase.jsx).
 * `kind`: one sentence on the card. `image`: a real project picture; with null the box shows the
 * project's name. `concept: true` = our own concept work.
 * `soon: true` = still being made: remove it (and add the picture) when the project is done.
 * challenge, direction, did, outcome, year: only facts that are checked. Leave one out and it is
 * not shown. No results without numbers from the client.
 */
export const WORKS = [
  {
    category: "websites",
    name: "Bathnroom",
    industry: "Tiles & sanitaryware",
    kind: "A website to browse the catalogues and ask for a quotation.",
    image: bathnroomSite,
    intro: "The website of BathNRoom, a tiles and sanitaryware business with showrooms in Kathmandu.",
    did: [
      "Website design",
      "Website development",
      "Product catalogues",
      "Room visualiser",
      "Quotation requests",
    ],
    outcome: "The website is live at bathnroom.com, on phones, tablets and computers.",
  },
  {
    category: "websites",
    name: "Subha Yatra",
    industry: "Transport",
    kind: "One website to book a bus, a Hiace or a jeep.",
    image: subhaYatra,
    intro: "A booking website for a transport business that runs buses, Hiaces and jeeps.",
    did: ["Website design", "Website development", "Vehicle pages", "Trip tracking page"],
  },
  {
    category: "websites",
    name: "Sahuji",
    industry: "Restaurants & barber shops",
    kind: "A CRM that runs a restaurant or a barber shop from one place.",
    image: sahuji,
    concept: true,
    year: "2026",
    intro: "A CRM for small shops in Nepal. Sahuji means shopkeeper.",
    challenge:
      "A restaurant and a barber shop work in very different ways, but both need to keep track of customers, bookings and the day.",
    direction: "One app with two modes: the same calm screens, with the words and tools of each business.",
    did: ["Name and logo", "UI/UX design", "Web application"],
    outcome: "A working demo with sample data. It is an own concept, not a client project.",
  },
  {
    category: "branding",
    name: "HANGR",
    industry: "Clothing",
    kind: "The look of a clothing brand, with a 3D fitting room.",
    image: hangr,
    concept: true,
    year: "2026",
    intro: "A clothing brand with a landing page where every piece can be seen in 3D.",
    challenge: "Clothes are hard to judge from flat pictures on a screen.",
    direction:
      "Put the clothes on a rail in 3D and let people turn each piece, then try it on a model with colours and accessories.",
    did: ["Brand look", "Landing page design", "3D fitting room"],
    outcome: "A working landing page. It is an own concept, not a client project.",
  },
  {
    category: "branding",
    name: "Bathnroom",
    industry: "Tiles & sanitaryware",
    kind: "The logo of a tiles and sanitaryware business.",
    image: bathnroomBrand,
    intro: "The brand of BathNRoom, a tiles and sanitaryware business with showrooms in Kathmandu.",
  },
  {
    category: "branding",
    name: "Tapari",
    industry: "Restaurant",
    kind: "The brand of a Nepali restaurant, named after the leaf plate.",
    image: tapari,
    concept: true,
    year: "2026",
    intro: "A Nepali restaurant brand. A tapari is a plate stitched together from leaves.",
    challenge: "Make a Nepali restaurant look modern without losing where the food comes from.",
    direction: "Build everything from the leaf plate: eight leaves and their stitches make the logo.",
    did: ["Name and logo", "Colours and typography", "Menu", "Shop front and packaging", "Brand guide"],
    outcome: "A complete brand identity with a guide. It is an own concept, not a client project.",
  },
  {
    category: "branding",
    name: "Sahuji",
    industry: "Restaurants & barber shops",
    kind: "The brand of a shop CRM, with a shopkeeper as its logo.",
    image: sahujiBrand,
    concept: true,
    year: "2026",
    intro: "The name, logo and colours of Sahuji, a CRM for restaurants and barber shops.",
    direction:
      "A friendly shopkeeper in a topi stands behind his counter: the name of the brand as a picture.",
    did: ["Name and logo", "Colours and typography", "Tagline: Keep every chair busy."],
    outcome: "A brand identity used in the working demo. It is an own concept, not a client project.",
  },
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
