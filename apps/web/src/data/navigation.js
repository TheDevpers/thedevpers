export const PAGES = ["home", "about", "services", "works", "process", "packages", "contact"];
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
      points: ["CEO, CMO & CTO", "11 specialist teams", "Based in Nepal"],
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
      points: ["Websites & web apps", "Mobile apps & UI/UX", "Digital marketing & SEO", "Cyber security & cloud"],
      photos: ["01-business-websites", "08-cyber-security"],
    },
  },
  {
    label: "Works",
    to: "works",
    blurb: "Our projects and what our clients say.",
    more: {
      title: "Work we are proud of",
      text: "Websites, UI/UX designs, logos and branding for businesses in Nepal, and what our clients say about it.",
      points: ["Websites", "UI/UX", "Logos", "Branding"],
      photos: ["03-online-stores", "05-ui-ux-design"],
    },
  },
  {
    label: "Process",
    to: "process",
    blurb: "Four simple steps, start to finish.",
    more: {
      title: "Four simple steps, start to finish",
      text: "You always know what is happening: weekly updates, one point of contact, and you own everything we make.",
      points: ["Let's talk", "Plan & design", "Build & test", "Launch & support"],
      photos: ["x2-design-system", "02-web-apps"],
    },
  },
  {
    label: "Packages",
    to: "packages",
    blurb: "Build your price in a minute.",
    more: {
      title: "Clear prices, no surprises",
      text: "Pick what you need and see the price straight away, for websites, marketing and security.",
      points: ["Website & software", "Digital marketing", "Cyber security"],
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

/** Footer links, in the order shown on every page. */
export const FOOTER_LINKS = [
  { label: "Home", to: "home" },
  { label: "About us", to: "about" },
  { label: "Services", to: "services" },
  { label: "Works", to: "works" },
  { label: "Processes", to: "process" },
  { label: "Packages", to: "packages" },
  { label: "Contact", to: "contact" },
];
