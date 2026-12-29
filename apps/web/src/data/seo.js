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
    title: "The Devpers — Branding, Website Development & Cybersecurity in Nepal",
    description:
      "Brand and website, built as one. The Devpers is a brand and web company in Nepal: branding, website and software development, digital marketing and cybersecurity.",
    heading: "Brand and website, built as one",
  },
  services: {
    title: "Services — Branding, Website & Software Development, Marketing | The Devpers",
    description:
      "Branding, website development, software development, digital marketing and cybersecurity: connected creative and technical services for businesses, from The Devpers in Nepal.",
    heading: "The right thinking behind every digital decision",
  },
  works: {
    title: "Our Work — Website & Branding Projects | The Devpers",
    description:
      "Explore websites and branding projects by The Devpers, a brand and web company in Nepal: Bathnroom, Subha Yatra, HANGR, Sahuji and Tapari.",
    heading: "Ideas are good. Seeing them come to life is better.",
  },
  journal: {
    title: "The Devpers Journal — Articles on Branding, Websites & Marketing",
    description:
      "Clear, practical articles about brands, websites and being found online, for people who run a business. From The Devpers in Nepal.",
    heading: "The Devpers Journal",
  },
  about: {
    title: "About — The People Behind The Devpers",
    description:
      "The Devpers is a brand and web company in Nepal, built on one idea: brand and website should be made together. Read the story and meet the people behind the work.",
    heading:
      "This is The Devpers. Creative thinking, thoughtful design, technology that brings ideas to life",
  },
  packages: {
    title: "Packages & Pricing — Website, Branding & Marketing Costs in Nepal | The Devpers",
    description:
      "What does a website, online store, CRM, SaaS, app or brand cost in Nepal? Answer a few quick questions and get an initial estimate in a minute.",
    heading: "Packages and pricing",
  },
  contact: {
    title: "Contact The Devpers — Get a Free Quote for Your Project",
    description:
      "Share a few details about your project and get a free quote. Call or WhatsApp +977 9741669109 or +977 9818070497, or email info@thedevpers.tech.",
    heading: "Let's talk about what you're building",
  },
  privacy: {
    title: "Privacy Policy | The Devpers",
    description:
      "What information The Devpers gets when you use this website or get in touch, why it is needed, and what you can ask for.",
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

/** The same details for an article of the Journal, from its file. */
export const postSeo = (post) => ({
  title: `${post.title} | ${SITE_NAME}`,
  description: post.description,
  heading: post.title,
});
