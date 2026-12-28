export const PAGES = ["home", "about", "services", "works", "packages", "contact", "privacy", "terms"];
export const NAV_LINKS = [
  {
    label: "Services",
    to: "services",
  },
  {
    label: "Works",
    to: "works",
  },
  {
    label: "Packages",
    to: "packages",
  },
  {
    label: "Contact",
    to: "contact",
  },
];
/**
 * Menu: every page, a short line, and (except Home) what its dropdown shows:
 * two real photos (assets/images/services/photos), a heading and a few points.
 */
export const MENU_ITEMS = [
  { label: "Home", to: "home", blurb: "Who we are and what we do." },
  {
    label: "About us",
    to: "about",
    blurb: "The people and the teams behind The Devpers.",
    more: {
      title: "One team for everything tech",
      text: "Three heads lead specialist teams for websites, apps, marketing and security, all working together for your business.",
      points: ["The team", "Our stories", "Client testimonials"],
      photos: ["x5-team", "05c"],
    },
  },
  {
    label: "Services",
    to: "services",
    blurb: "Websites, apps, marketing, security and more.",
    more: {
      title: "Everything your business needs online",
      text: "From a first website to apps, marketing and cyber security, built and looked after by one team.",
      points: [
        "Websites & web apps",
        "Mobile apps & UI/UX",
        "Digital marketing & SEO",
        "Cyber security & cloud",
        "Q&A",
      ],
      photos: ["01-business-websites", "08-cyber-security"],
    },
  },
  {
    label: "Works",
    to: "works",
    blurb: "Our projects: websites and branding.",
    more: {
      title: "Work we are proud of",
      text: "Websites and brands we have made, and the ones we are working on now.",
      points: ["Websites", "Branding"],
      photos: ["03-online-stores", "05-ui-ux-design"],
    },
  },
  {
    label: "Packages",
    to: "packages",
    blurb: "Get a rough price in a minute.",
    more: {
      title: "What will it cost? Ask Dev",
      text: "Answer a few easy questions and get a rough price. For the full price, talk to us in person.",
      points: ["Website or app", "Branding", "Marketing", "Security"],
      photos: ["x3-analytics", "07-digital-marketing"],
    },
  },
  {
    label: "Contact",
    to: "contact",
    blurb: "Tell us about your project.",
    more: {
      title: "Let's talk about your project",
      text: "Tell us what you need and we will reply with a free quote, usually the same day.",
      points: ["Call or WhatsApp", "Email", "Free quote"],
      photos: ["04b", "x1-macbook"],
    },
  },
];

/** The small links next to the © line at the very bottom. */
export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "privacy" },
  { label: "Terms & Conditions", to: "terms" },
];

/** Footer links, in the order shown on every page. */
export const FOOTER_LINKS = [
  { label: "Home", to: "home" },
  { label: "About us", to: "about" },
  { label: "Services", to: "services" },
  { label: "Works", to: "works" },
  { label: "Packages", to: "packages" },
  { label: "Contact", to: "contact" },
];
