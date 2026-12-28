import { EMAIL, PHONES_TEXT, whatsapp } from "./contact.js";
import { move } from "./devGo.js";
import { ABOUT_ME, ABOUT_US, TALK } from "./devTalk.js";
import { FAQ } from "./faq.js";
import { KNOW, TOPICS } from "./devKnow.js";
import { next, RESUME, start } from "./devPrice.js";
import { KINDS as PRICED } from "./estimate.js";
import { PROCESS_STEPS } from "./process.js";
import { WORKS } from "./projects.js";
import { SERVICES } from "./services.js";

/**
 * What Dev, the robot in the top right corner, knows. There is no server and no outside AI: he
 * recognises words in the question and answers from the site's own data, so his prices and times
 * always match the pages. Questions about himself and the company are in data/devTalk.js, advice about branding, marketing, websites and software in data/devKnow.js, the price questions in data/devPrice.js, the pages he can take people to in data/devGo.js. What he doesn't know he passes on to WhatsApp.
 */
const faq = (start) => FAQ.find((f) => f.q.startsWith(start)).a;
const page = (label, to, part) => ({ label, to, part });
const chat = (text) => ({ label: "WhatsApp us", href: whatsapp(text) });

export const HELLO = {
  text: "Hi, I'm Dev, the robot of The Devpers. Ask me about branding, marketing, websites, software, prices or our company. I can also take you to any page.",
};
export const STARTERS = [
  "What do you make?",
  "How much is a website?",
  "How long does it take?",
  "Talk to a person",
];
/** The buttons under his first message. */
export const FIRST = [
  STARTERS[1],
  "How can I improve my brand?",
  "How do I get more customers?",
  STARTERS[0],
  "Take me to your works",
  "Who are you?",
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

/** The kind of project a price question is about: the exact word first ("crm"), then with spelling mistakes. */
function priced(said, has) {
  if (/\bweb[- ]?apps?\b/.test(said.join(" "))) {
    return PRICES.find((k) => k.id === "webapp");
  }
  const fits = (test) => PRICES.filter((k) => k.words.some(test));
  const found = [...fits((w) => said.includes(w)), ...fits((w) => has([w]))];
  return found.find((k) => k.id !== "business") ?? found[0]; // "website" only when nothing else fits
}

// buttons with a price question for each topic
const ASK_PRICE = {
  brand: "How much is a logo?",
  marketing: "How much is social media marketing?",
  web: "How much is a website?",
  software: "How much is a CRM?",
};
/** Two or three buttons under an answer: more questions about the topic, and its price. */
const more = (topic, from = -1) => [
  ...[1, 2].map((n) => KNOW[topic][(from + n) % KNOW[topic].length].q),
  ASK_PRICE[topic],
];
const ADVICE =
  /\b(how (to|can|could|do|should|would)|what (can|could|should|do|makes?|to)|tips?|ways?|advice|advise|suggest\w*|improve|help (me|us))\b/;
const BETTER =
  /\b(good|better|best|great|improv\w*|grow\w*|strong\w*|professional|successful|perfect|attractive|nice|tips?|advice|ways?|upgrade|famous|popular)\b/;

/** Advice about branding, marketing, websites and software, or null. */
function advise(said, has, price) {
  const line = said.join(" ");
  if (/^(can|could|will|would|do|are) (you|devpers|the devpers|your team)\b/.test(line)) {
    return null; // "can you …?" is about our services
  }
  const topics = Object.keys(TOPICS).filter((t) => TOPICS[t].words.some((w) => said.includes(w)));
  const wide = topics.length > 0 && ADVICE.test(line) && BETTER.test(line);
  const overview = () => ({
    text: [
      topics.length > 1 ? "Good question! The short version:" : "",
      ...topics.map((t) => (topics.length > 1 ? `• ${TOPICS[t].name}: ` : "In short: ") + TOPICS[t].text),
      price ? "For the price, tap below and I ask you a few quick questions." : "",
    ]
      .filter(Boolean)
      .join("\n"),
    chips:
      topics.length > 1
        ? [
            ...topics.slice(0, 3).map((t) => KNOW[t].find((k) => /good|more/.test(k.q)).q),
            "Give me a rough price",
          ]
        : more(topics[0]),
  });
  if (wide && (topics.length > 1 || price)) {
    return overview();
  }
  for (const [topic, list] of Object.entries(KNOW)) {
    const i = list.findIndex(
      (k) => (k.price || !price) && !said.some((w) => k.not.includes(w)) && k.when.some((l) => l.every(has)),
    );
    if (i >= 0) {
      return { text: list[i].text, links: list[i].links, chips: more(topic, i) };
    }
  }
  return wide ? overview() : null;
}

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
  const much = said.join(" ").includes("much time"); // "how much time" is not about money
  const is = (k) => !(much && k === "price") && has(WORDS[k]);

  const trip = move(said, has, kind, here);
  if (trip) {
    return trip;
  }
  const advice = advise(said, has, is("price"));
  if (advice) {
    return advice;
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
    return start(priced(said, has));
  }
  if (is("time")) {
    const p = !s && priced(said, has);
    if (p && !p.per) {
      return { text: `${p.name}: usually ${p.time}.`, chips: ["Give me a rough price"] };
    }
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
    return {
      text: faq("What should I look for in branding"),
      links: [page("See our branding", "works")],
      chips: more("brand"),
    };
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
 * The answer to a message: { text, links: [{ label, to | href, prefill }], chips: [question], go, many, quiz }.
 * `here` is the page that is open; `go` says where to take the visitor (data/devGo.js). `quiz`: where they
 * are in the price questions (data/devPrice.js), `pick`: the options they clicked; `many`: several fit.
 * Several questions in one message ("who are you? who made you?") are answered one after the other.
 */
export function ask(message, here, quiz, pick) {
  if (!quiz) {
    return reply(message, here);
  }
  const step = next(quiz, message, pick);
  if (step) {
    return step;
  }
  if (!quiz.kind) {
    // "crm" while he asks what we should build
    const said = message.toLowerCase().match(/[a-z0-9-]+/g) || [];
    const kind =
      said.length < 6 &&
      !message.includes("?") &&
      priced(said, (w) => said.some((x) => w.some((y) => near(x, y))));
    if (kind) {
      return start(kind);
    }
  }
  // something else in between: answer it, and keep his place
  const a = reply(message, here);
  return a.quiz || a.go ? a : { ...a, quiz, chips: [RESUME] };
}

function reply(message, here) {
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
      chips: ["Branding tips", "Marketing tips", "Website tips", "Software tips"],
    };
  }
  const links = got.flatMap((a) => a.links ?? []);
  return {
    text: got.map((a) => a.text).join("\n\n"),
    links: links.filter((l, i) => links.findIndex((x) => x.label === l.label) === i).slice(0, 3),
    chips: got.at(-1).chips,
    many: got.at(-1).many,
    quiz: got.at(-1).quiz,
    go: got.find((a) => a.go)?.go,
  };
}
