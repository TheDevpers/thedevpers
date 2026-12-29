import bathnroomSite from "../assets/images/projects/bathnroom-website.webp";
import bathnroomSiteTall from "../assets/images/projects/bathnroom-website-tall.webp";
import bathnroomBrand from "../assets/images/projects/bathnroom-branding.webp";
import bathnroomDetail from "../assets/images/projects/bathnroom-website-detail.webp";
import subhaYatraDetail from "../assets/images/projects/subha-yatra-website-detail.webp";
import sahujiDetail from "../assets/images/projects/sahuji-website-detail.webp";
import hangrDetail from "../assets/images/projects/hangr-branding-detail.webp";
import tapariDetail from "../assets/images/projects/tapari-branding-detail.webp";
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
 * background (the business, or why the concept was made), challenge, direction, did (our part), features (what it can do), built (technology), outcome,
 * year, detail (a second real picture) and caption: only facts that are checked. Leave one out and
 * it is not shown. No results without numbers from the client.
 */
export const WORKS = [
  {
    category: "websites",
    name: "Bathnroom",
    industry: "Tiles & sanitaryware",
    kind: "Find a tile, see it in a room and ask for a quotation.",
    image: bathnroomSite,
    intro: "The website of BathNRoom, a tiles and sanitaryware business with showrooms in Kathmandu.",
    background: "The business sells thousands of tiles and bathroom products from more than 60 brands.",
    challenge:
      "That is a lot to compare, and one tile does not show how a whole room will look. Customers also need a price for a full list, not for one product.",
    direction:
      "Make the website work like a visit to the showroom: find the product, see it in a room, then ask for a quotation.",
    did: ["Website design", "Website development"],
    features: [
      "Product search with filters for brand, size, colour, finish and price",
      "Visualiser: try a tile on the wall and floor of a bathroom, kitchen or living room",
      "A cart that becomes an itemised quotation",
      "Brand catalogues, news and offers",
    ],
    detail: bathnroomDetail,
    caption: "The visualiser on bathnroom.com, with one tile on the wall and floor.",
    built:
      "Built with Next.js and React. Search and filters narrow the range, the visualiser puts a tile on the wall or floor, and the cart turns the choice into a quotation.",
    outcome: "The website is live at bathnroom.com, on phones, tablets and computers.",
  },
  {
    category: "websites",
    name: "Subha Yatra",
    industry: "Transport",
    kind: "One website to book a bus, a Hiace or a jeep.",
    image: subhaYatra,
    intro: "A booking website for a transport business that runs buses, Hiaces and jeeps.",
    background: "The business runs three kinds of vehicles: buses, Hiaces and jeeps.",
    challenge:
      "Every vehicle has different seats and routes. Travellers want to see what is free and what it costs before they pay.",
    direction:
      "One simple path for every vehicle: choose the vehicle, the route, the departure and the seat. The total is always in sight.",
    did: ["Website design", "Website development"],
    features: [
      "Seat map that shows free, booked and reserved seats",
      "Routes, departure times and fares for each vehicle",
      "Ticket with reminders for the trip",
      "Trip page to share with family, without the traveller's name or phone number",
    ],
    detail: subhaYatraDetail,
    caption: "Choosing seats on a bus from Kathmandu to Pokhara. The trips and prices are samples.",
    built:
      "Built with Next.js, React and TypeScript. The seat map, the fares and the ticket are ready to be connected to real trips and a real payment service.",
    outcome:
      "A complete working version, with sample trips and test payments. Real payments and live GPS are the next step.",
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
    background:
      "There is no client behind Sahuji. The Devpers made it to explore how one system could serve two kinds of small shop.",
    challenge:
      "A restaurant and a barber shop work in very different ways, but both need to keep track of customers, bookings and the day.",
    direction: "One app with two modes: the same calm screens, with the words and tools of each business.",
    did: ["Name and logo", "UI/UX design", "Web application"],
    features: [
      "Restaurant: tables, kitchen orders and bills",
      "Barber shop: a day plan for every chair",
      "Bookings, customer notes and loyalty cards",
      "Sales of the day, and a list of regulars who stopped coming",
    ],
    detail: sahujiDetail,
    caption: "The day plan of the barber shop. All names are samples.",
    built:
      "Built with React. The demo runs a sample day on its own clock, so every screen shows a shop at work. It keeps its data in the browser.",
    outcome:
      "A working demo with sample data. It is an own concept, not a client project. For a real shop, logins and a database come next.",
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
    background: "HANGR is not a real shop. The Devpers made it to try another way of showing clothes online.",
    challenge: "Clothes are hard to judge from flat pictures on a screen.",
    direction:
      "Put the clothes on a rail in 3D and let people turn each piece, then try it on a model with colours and accessories.",
    did: ["Brand look", "Landing page design", "3D fitting room"],
    features: [
      "Clothes on a 3D rail, for men and women",
      "Fitting room with colours and accessories",
      "Studio to put your own design on a T-shirt",
    ],
    detail: hangrDetail,
    caption: "The fitting room: choose the clothes and turn the model.",
    built:
      "The clothes were fitted to the models in Blender and are shown with Three.js and GSAP. The 3D models are licensed from their makers.",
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
    background:
      "Tapari is not a real restaurant. The Devpers made it to show a complete brand, from the logo to the menu.",
    challenge: "Make a Nepali restaurant look modern without losing where the food comes from.",
    direction: "Build everything from the leaf plate: eight leaves and their stitches make the logo.",
    did: ["Name and logo", "Colours and typography", "Menu", "Shop front and packaging", "Brand guide"],
    detail: tapariDetail,
    caption: "The menu, in English and Nepali.",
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
    "Find a tile, see it in a room and ask for a quotation.",
  ],
  [
    "Subha Yatra",
    "Website",
    "Bus, Hiace & jeep booking",
    "Transport",
    "Choose the route, see the free seats and book.",
  ],
  [
    "HANGR",
    "Branding",
    "Clothing brand, our own concept",
    "Clothing",
    "Try the clothes on a 3D model. Our own concept.",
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
