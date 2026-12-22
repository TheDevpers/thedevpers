export const PAGES = ["home", "services", "works", "process", "team", "packages", "contact"];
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
    label: "Process",
    to: "process",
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
/** Menu tiles: page, count, a real photo (assets/images/services/photos) and a short line. */
export const MENU_ITEMS = [
  { label: "Home", to: "home", count: null, photo: "x1-macbook", blurb: "Who we are and what we do." },
  {
    label: "Services",
    to: "services",
    count: "11",
    photo: "05b",
    blurb: "Websites, apps, marketing, security and more.",
  },
  {
    label: "Works",
    to: "works",
    count: "07",
    photo: "03-online-stores",
    blurb: "Our clients and what they say.",
  },
  {
    label: "Process",
    to: "process",
    count: "04",
    photo: "x5-team",
    blurb: "Four simple steps, start to finish.",
  },
  {
    label: "Team",
    to: "team",
    count: "03",
    photo: "05c",
    blurb: "The three heads and the teams behind them.",
  },
  {
    label: "Packages",
    to: "packages",
    count: "03",
    photo: "x3-analytics",
    blurb: "Build your price in a minute.",
  },
  { label: "Contact", to: "contact", count: null, photo: "04b", blurb: "Tell us about your project." },
];

/** Footer links, in the order shown on every page. */
export const FOOTER_LINKS = [
  { label: "Home", to: "home" },
  { label: "Services", to: "services" },
  { label: "Works", to: "works" },
  { label: "Processes", to: "process" },
  { label: "Team", to: "team" },
  { label: "Packages", to: "packages" },
  { label: "Contact", to: "contact" },
];
