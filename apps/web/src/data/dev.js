import { EMAIL, PHONE, whatsapp } from "./contact.js";
import { FAQ } from "./faq.js";
import { CURRENCY, TRACKS } from "./pricing.js";
import { PROCESS_STEPS } from "./process.js";
import { WORKS } from "./projects.js";
import { SERVICES } from "./services.js";

/**
 * What Dev, the robot in the top right corner, knows. There is no server and no outside AI: he
 * recognises words in the question and answers from the site's own data, so his prices and times
 * always match the pages. What he doesn't know he passes on to WhatsApp.
 */
const faq = (start) => FAQ.find((f) => f.q.startsWith(start)).a;
const page = (label, to) => ({ label, to });
const chat = (text) => ({ label: "WhatsApp us", href: whatsapp(text) });

export const HELLO = {
  text: "Hi, I'm Dev, the robot of The Devpers. Ask me about services, prices, timings or our work.",
};
export const STARTERS = [
  "What do you make?",
  "How much is a website?",
  "How long does it take?",
  "Talk to a person",
];

// [title in SERVICES, words people use, name in the price list]
const KINDS = [
  ["Online Stores", "store shop ecommerce e-commerce shopping pasal", "store"],
  ["Mobile Apps", "mobile android iphone ios app apps", "mobile"],
  ["Web Apps", "webapp software dashboard portal crm system", "webapp"],
  ["SEO", "seo google ranking rank search"],
  ["Digital Marketing", "marketing ads advertising facebook instagram social tiktok boost"],
  ["Cyber Security", "security secure hack hacked cyber safe ssl"],
  ["Cloud & Hosting", "hosting host cloud server domain backup"],
  ["UI & UX Design", "ui ux figma screens"],
  ["Animation & Motion", "animation animated motion"],
  ["Video Editing", "video videos editing reel reels edit"],
  ["Business Websites", "website websites site web webpage", "business"],
].map(([title, words, id]) => ({
  service: SERVICES.find((s) => s.title === title),
  words: words.split(" "),
  id,
}));

const PRICES = TRACKS[0].steps[0].options;
const rs = (n) => `${CURRENCY} ${n.toLocaleString("en-IN")}`;

const WORDS = {
  price:
    "price prices pricing cost costs much budget quote package packages rate charge fee kati paisa parcha",
  time: "long time weeks days fast quick when timeline deadline samaya",
  human: "human person someone talk call phone number whatsapp email mail contact message address meet",
  works: "work works portfolio projects project examples clients client made",
  process: "process steps start begin started",
  brand: "brand branding logo logos identity",
  own: "own owner ownership code belongs",
  support: "support maintenance after update updates help fix",
  services: "service services offer make do provide everything",
  who: "you who name robot ai bot real dev",
  team: "team company devpers about nepal kathmandu location located based where people",
  hello: "hi hello hey namaste namaskar",
  thanks: "thanks thank dhanyabad thankyou great nice ok okay bye",
};
for (const k in WORDS) {
  WORDS[k] = WORDS[k].split(" ");
}

/** The first letter must match. One letter wrong, missing, extra or swapped still counts, in words of five letters or more. */
function near(a, b) {
  if (a === b) {
    return true;
  }
  if (a[0] !== b[0] || b.length < 5 || a.length < 4 || Math.abs(a.length - b.length) > 1) {
    return false;
  }
  let i = 0;
  while (i < a.length && a[i] === b[i]) {
    i++;
  }
  const same = (x, y) => a.slice(x) === b.slice(y);
  return (
    same(i + 1, i + 1) ||
    same(i + 1, i) ||
    same(i, i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && same(i + 2, i + 2))
  );
}

/** The answer to a question: { text, links: [{ label, to | href }] } */
export function ask(question) {
  const said = question.toLowerCase().match(/[a-z0-9-]+/g) || [];
  const has = (words) => said.some((w) => words.some((x) => near(w, x)));
  const kind = KINDS.find((k) => has(k.words));
  const s = kind?.service;
  const is = (k) => has(WORDS[k]);

  if (is("price")) {
    const p = kind && PRICES.find((o) => o.id === kind.id);
    if (p) {
      return {
        text: `${p.name}: from about ${rs(p.base)}. That is a starting estimate for a small one; the final quote is agreed before we start.`,
        links: [page("Build your price", "packages")],
      };
    }
    if (kind || is("brand")) {
      return {
        text: "That depends on what you need. Pick the parts on our Packages page, or send us a message for a free quote.",
        links: [page("Build your price", "packages"), chat(question)],
      };
    }
    return {
      text: `Starting estimates:\n${PRICES.map((o) => `${o.name}: ${rs(o.base)}`).join("\n")}`,
      links: [page("Build your price", "packages")],
    };
  }
  if (is("time")) {
    return s
      ? {
          text: `${s.title}: ${s.weeks === "Ongoing" ? "ongoing, month by month" : `usually ${s.weeks}`}.`,
          links: [page("How we work", "process")],
        }
      : { text: faq("How long"), links: [page("How we work", "process")] };
  }
  if (said.some((w) => ["phones", "tablet", "tablets", "responsive"].includes(w))) {
    return { text: faq("Will my website work on phones") };
  }
  if (is("own")) {
    return { text: faq("Do I own") };
  }
  if (is("brand")) {
    return { text: faq("What should I look for in branding"), links: [page("See our branding", "works")] };
  }
  if (s) {
    return {
      text: `${s.title}. ${s.desc}`,
      links: [page("All services", "services"), page("Build your price", "packages")],
    };
  }
  if (is("human")) {
    return {
      text: `Call or WhatsApp +977 ${PHONE}, or write to ${EMAIL}.`,
      links: [chat(""), page("Contact page", "contact")],
    };
  }
  if (is("process")) {
    return {
      text: PROCESS_STEPS.map((p, i) => `${i + 1}. ${p.title} (${p.when})`).join("\n"),
      links: [page("How we work", "process"), page("Start a project", "contact")],
    };
  }
  if (is("works")) {
    const names = [...new Set(WORKS.map((w) => w.name))];
    return {
      text: `${names.join(", ")}. Some are our own concepts.`,
      links: [page("See our works", "works")],
    };
  }
  if (is("support")) {
    return { text: faq("Can you help after"), links: [page("Contact us", "contact")] };
  }
  if (is("team")) {
    return {
      text: "The Devpers is a brand and web company from Nepal. One team for websites, apps, marketing and security.",
      links: [page("About us", "about")],
    };
  }
  if (is("services")) {
    return {
      text: `${SERVICES.map((x) => x.title).join(", ")}, and branding.`,
      links: [page("All services", "services")],
    };
  }
  if (is("hello")) {
    return { text: "Namaste! What are you planning to build?", chips: STARTERS };
  }
  if (is("thanks")) {
    return { text: "Any time. I'm in this corner if you need me." };
  }
  if (is("who")) {
    return {
      text: "I'm Dev, a small robot helper. I answer from what is on this website, and pass the rest to the team.",
      chips: STARTERS,
    };
  }
  return {
    text: "I don't know that one yet, but the team does. Send them your question:",
    links: [chat(question), page("Contact page", "contact")],
  };
}
