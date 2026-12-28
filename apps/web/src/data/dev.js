import { EMAIL, PHONES_TEXT, whatsapp } from "./contact.js";
import { move } from "./devGo.js";
import { ABOUT_ME, ABOUT_US, TALK } from "./devTalk.js";
import { FAQ } from "./faq.js";
import { KINDS as PRICED, range, rangeText } from "./estimate.js";
import { PROCESS_STEPS } from "./process.js";
import { WORKS } from "./projects.js";
import { SERVICES } from "./services.js";

/**
 * What Dev, the robot in the top right corner, knows. There is no server and no outside AI: he
 * recognises words in the question and answers from the site's own data, so his prices and times
 * always match the pages. Questions about himself and the company are in data/devTalk.js, the pages he can take people to in data/devGo.js. What he doesn't know he passes on to WhatsApp.
 */
const faq = (start) => FAQ.find((f) => f.q.startsWith(start)).a;
const page = (label, to, part) => ({ label, to, part });
const chat = (text) => ({ label: "WhatsApp us", href: whatsapp(text) });

export const HELLO = {
  text: "Hi, I'm Dev, the robot of The Devpers. Ask me about services, prices, timings, our work or our company. I can also take you to any page.",
};
export const STARTERS = [
  "What do you make?",
  "How much is a website?",
  "How long does it take?",
  "Talk to a person",
];
/** The buttons under his first message. */
export const FIRST = [
  ...STARTERS.slice(0, 2),
  "Take me to your works",
  "Who are you?",
  ABOUT_US[1],
  STARTERS[3],
];

// [title in SERVICES, words people use]
const KINDS = [
  ["Online Stores", "store shop ecommerce e-commerce shopping pasal"],
  ["Mobile Apps", "mobile android iphone ios app apps"],
  ["Web Apps", "webapp software dashboard portal crm system"],
  ["SEO", "seo google ranking rank search"],
  ["Digital Marketing", "marketing ads advertising facebook instagram social tiktok boost"],
  ["Cyber Security", "security secure hack hacked cyber safe ssl"],
  ["Cloud & Hosting", "hosting host cloud server domain backup"],
  ["UI & UX Design", "ui ux figma screens"],
  ["Animation & Motion", "animation animated motion"],
  ["Video Editing", "video videos editing reel reels edit"],
  ["Business Websites", "website websites site web webpage"],
].map(([title, words]) => ({
  service: SERVICES.find((s) => s.title === title),
  words: words.split(" "),
}));

const PRICES = PRICED.filter((k) => k.words).map((k) => ({ ...k, words: k.words.split(" ") }));
const rough = (k) => rangeText(k, range(k));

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

// how people type in a hurry
const SHORT = {
  u: "you",
  ya: "you",
  ur: "your",
  r: "are",
  whats: "what",
  hows: "how",
  wat: "what",
  hw: "how",
};

/** The answer to one question, or null when Dev doesn't know. */
function answer(question, here) {
  const said = (question.toLowerCase().match(/[a-z0-9-]+/g) || []).map((w) => SHORT[w] ?? w);
  const has = (words) => said.some((w) => words.some((x) => near(w, x)));
  const kind = KINDS.find((k) => has(k.words));
  const s = kind?.service;
  const is = (k) => has(WORDS[k]);

  const trip = move(said, has, kind, here);
  if (trip) {
    return trip;
  }
  const talk = TALK.find(
    (t) =>
      (t.price || !is("price")) &&
      !(t.skill && kind) &&
      !said.some((w) => t.not.includes(w)) &&
      t.when.some((line) => line.every(has)),
  );
  if (talk) {
    return { text: talk.text, links: talk.links, chips: talk.chips };
  }

  const steps = {
    text: PROCESS_STEPS.map((p, i) => `${i + 1}. ${p.title} (${p.when})`).join("\n"),
    links: [page("How we work", "home", "how-we-work"), page("Start a project", "contact")],
  };
  if (/\bhow (do |does |can )?(you|we|they|it|devpers) (all )?works?\b/.test(said.join(" "))) {
    return steps;
  }
  if (is("price")) {
    // the exact word first ("crm"), then with spelling mistakes; "website" only when nothing else fits
    const fits = (test) => PRICES.filter((k) => k.words.some(test));
    const web = /\bweb[- ]?apps?\b/.test(said.join(" ")) && PRICES.find((k) => k.id === "webapp");
    const found = [...fits((w) => said.includes(w)), ...fits((w) => has([w]))];
    const p = web || (found.find((k) => k.id !== "business") ?? found[0]);
    if (p) {
      return {
        text: `${p.name}: a small one is about ${rough(p)}. That is only an estimate. For the full price, talk to my team in person.`,
        links: [page("Get a rough price", "packages"), chat(question)],
      };
    }
    return {
      text: "It depends on what you need. Answer a few quick questions on the Packages page and I show you a rough price. For the full price, talk to my team in person.",
      links: [page("Get a rough price", "packages"), chat(question)],
    };
  }
  if (is("time")) {
    return s
      ? {
          text: `${s.title}: ${s.weeks === "Ongoing" ? "ongoing, month by month" : `usually ${s.weeks}`}.`,
          links: [page("How we work", "home", "how-we-work")],
        }
      : { text: faq("How long"), links: [page("How we work", "home", "how-we-work")] };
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
      links: [page("All services", "services"), page("Get a rough price", "packages")],
    };
  }
  if (is("human")) {
    return {
      text: `Call or WhatsApp ${PHONES_TEXT}, or write to ${EMAIL}.`,
      links: [chat(""), page("Contact page", "contact")],
    };
  }
  if (is("process")) {
    return steps;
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
    return { text: "Namaste! What are you planning to build?", hello: true, chips: STARTERS };
  }
  if (is("thanks")) {
    return { text: "Any time. I'm in this corner if you need me." };
  }
  if (is("who")) {
    return {
      text: "I'm Dev, a small robot helper. I answer from what is on this website, and pass the rest to the team.",
      chips: ABOUT_ME,
    };
  }
  return null;
}

/**
 * The answer to a message: { text, links: [{ label, to | href }], chips: [question], go }.
 * `here` is the page that is open; `go` says where to take the visitor (data/devGo.js).
 * Several questions in one message ("who are you? who made you?") are answered one after the other.
 */
export function ask(message, here) {
  const parts = message.split(/[?!\n]+/).filter((p) => /[a-z0-9]/i.test(p));
  let got = parts.map((p) => answer(p, here)).filter(Boolean);
  if (got.length > 1) {
    got = got.filter((a) => !a.hello); // "Hi! How much is …": straight to the answer
  }
  got = got.filter((a, i) => got.findIndex((b) => b.text === a.text) === i).slice(0, 3);
  if (got.length < 2) {
    got = [answer(message, here) ?? got[0]].filter(Boolean);
  }
  if (!got.length) {
    return {
      text: "Good question! The team can answer that one best. Send it to them:",
      links: [chat(message), page("Contact page", "contact")],
    };
  }
  const links = got.flatMap((a) => a.links ?? []);
  return {
    text: got.map((a) => a.text).join("\n\n"),
    links: links.filter((l, i) => links.findIndex((x) => x.label === l.label) === i).slice(0, 3),
    chips: got.at(-1).chips,
    go: got.find((a) => a.go)?.go,
  };
}
