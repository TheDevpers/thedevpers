/**
 * Search engine details for every page: the title and description Google shows, and the
 * site's public address. Used by the app (while browsing) and by the build (vite.config.js),
 * which writes a real page for each address with these tags already in it.
 *
 * The server build sets its own address with the SITE_URL environment variable (see
 * deploy/setup.sh); without it, this is the GitHub Pages address.
 */
/* global __SITE_URL__ */
export const SITE_URL =
  (typeof __SITE_URL__ !== "undefined" && __SITE_URL__) ||
  globalThis.process?.env?.SITE_URL ||
  "https://thedevpers.github.io/thedevpers/";
export const SITE_NAME = "The Devpers";

export const SEO = {
  home: {
    title: "The Devpers — Website Development, Branding & Cyber Security in Nepal",
    description:
      "The Devpers is a web and digital agency in Nepal: website and app development, UI/UX design, branding, digital marketing and cyber security for growing businesses.",
    heading: "Website development, branding & cyber security in Nepal",
  },
  services: {
    title: "Services — Website & App Development, Digital Marketing, Cyber Security | The Devpers",
    description:
      "Business websites, web apps, online stores, mobile apps, UI/UX design, cloud hosting, digital marketing and cyber security — everything tech for your business, from one team in Nepal.",
    heading: "Our services: websites, apps, marketing & cyber security",
  },
  works: {
    title: "Our Work — Website & Branding Projects | The Devpers",
    description:
      "See the websites and branding projects by The Devpers, a web and digital agency in Nepal: Bathnroom, Subha Yatra, HANGR, Sahuji and Tapari.",
    heading: "Our work: websites & branding",
  },
  process: {
    title: "How We Work — Our Website Design & Development Process | The Devpers",
    description:
      "From the first call to launch and support: how The Devpers plans, designs, builds, tests and looks after your website or app.",
    heading: "How we design and build your website",
  },
  about: {
    title: "About Us — The Team Behind The Devpers",
    description:
      "Who we are: The Devpers is a web and digital agency in Nepal. Meet our team, read our clients' stories and testimonials, and get answers to common questions about websites, SEO and branding.",
    heading: "We are The Devpers. One team for everything tech.",
  },
  packages: {
    title: "Packages & Pricing — Website, Marketing & Security Plans in Nepal | The Devpers",
    description:
      "Clear prices for websites, apps, digital marketing and cyber security in Nepal. Build your own package and see the cost straight away.",
    heading: "Packages and pricing",
  },
  contact: {
    title: "Contact The Devpers — Get a Free Quote for Your Website",
    description:
      "Tell us about your project and get a free quote. Call or WhatsApp +977 9741669109 or +977 9818070497, or email info@thedevpers.tech.",
    heading: "Contact us",
  },
  privacy: {
    title: "Privacy Policy | The Devpers",
    description:
      "What information The Devpers gets when you use this website or contact us, why we need it, and what you can ask us to do.",
    heading: "Privacy Policy",
  },
  terms: {
    title: "Terms & Conditions | The Devpers",
    description:
      "The rules for using The Devpers website and for working with us: quotes, payment, timelines and who owns the work.",
    heading: "Terms & Conditions",
  },
};

/** The public address of a page (home is the site root). */
export const pageUrl = (page) => SITE_URL + (page === "home" ? "" : `${page}/`);
