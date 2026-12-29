/* global __HAS_JOURNAL__ */
/** Is there an article to read? Without one, the menu, the footer, Dev and Home leave the Journal out. */
export const HAS_JOURNAL = typeof __HAS_JOURNAL__ === "undefined" || __HAS_JOURNAL__;
const shown = (l) => l.to !== "journal" || HAS_JOURNAL;

/** Every page. An article of the Journal is "journal/its-name" (lib/router.js). */
export const PAGES = [
  "home",
  "about",
  "services",
  "works",
  "journal",
  "packages",
  "contact",
  "privacy",
  "terms",
];
export const NAV_LINKS = [
  {
    label: "Services",
    to: "services",
  },
  {
    label: "Work",
    to: "works",
  },
  {
    label: "Journal",
    to: "journal",
  },
  {
    label: "Packages",
    to: "packages",
  },
  {
    label: "Contact",
    to: "contact",
  },
].filter(shown);
/**
 * Menu: every page, a short line, and (except Home) what its dropdown shows:
 * two real photos (assets/images/services/photos), a heading and a few points.
 */
export const MENU_ITEMS = [
  { label: "Home", to: "home", blurb: "Brand and website, built as one." },
  {
    label: "About",
    to: "about",
    blurb: "The people and the teams behind The Devpers.",
    more: {
      title: "The people behind The Devpers",
      text: "Creative thinking, thoughtful design and technology that brings ideas to life.",
      points: ["The team", "Client stories", "Client testimonials"],
      photos: ["x5-team", "05c"],
    },
  },
  {
    label: "Services",
    to: "services",
    blurb: "Branding, websites, software, marketing and security.",
    more: {
      title: "The right thinking behind every digital decision",
      text: "Connected creative and technical services, from a recognisable brand to the technology behind it.",
      points: [
        "Brand Identity",
        "Website & Digital Experience",
        "Software Development",
        "Digital Marketing",
        "Cybersecurity",
        "Q&A",
      ],
      photos: ["01-business-websites", "08-cyber-security"],
    },
  },
  {
    label: "Work",
    to: "works",
    blurb: "Selected projects: websites and branding.",
    more: {
      title: "Seeing ideas come to life",
      text: "A selection of projects, creative work and digital experiences.",
      points: ["Websites", "Branding"],
      photos: ["03-online-stores", "05-ui-ux-design"],
    },
  },
  {
    label: "Journal",
    to: "journal",
    blurb: "Ideas worth thinking about.",
    more: {
      title: "Ideas worth thinking about",
      text: "Insights on brands, digital experiences, design and technology.",
      points: ["Brand thinking", "Digital experiences", "Design perspective", "Business & technology"],
      photos: ["01b", "02c"],
    },
  },
  {
    label: "Packages",
    to: "packages",
    blurb: "Get an initial estimate in a minute.",
    more: {
      title: "Get a starting point for your project",
      text: "Answer a few easy questions and get an initial estimate to plan your next step.",
      points: ["Website or app", "Branding", "Marketing", "Security"],
      photos: ["x3-analytics", "07-digital-marketing"],
    },
  },
  {
    label: "Contact",
    to: "contact",
    blurb: "Tell us about your project.",
    more: {
      title: "Let's talk about what you're building",
      text: "Share a few details about your project and get a free quote.",
      points: ["Call or WhatsApp", "Email", "Free quote"],
      photos: ["04b", "x1-macbook"],
    },
  },
].filter(shown);

/** The small links next to the © line at the very bottom. */
export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "privacy" },
  { label: "Terms & Conditions", to: "terms" },
];

/** Footer links, in the order shown on every page. */
export const FOOTER_LINKS = [
  { label: "Home", to: "home" },
  { label: "Work", to: "works" },
  { label: "Journal", to: "journal" },
  { label: "Services", to: "services" },
  { label: "About", to: "about" },
  { label: "Packages", to: "packages" },
  { label: "Contact", to: "contact" },
].filter(shown);
