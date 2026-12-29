import { instagramUrl, whatsapp } from "./contact.js";
import { HAS_JOURNAL } from "./navigation.js";

/**
 * Places Dev can take people to ("take me to the works", "open packages", "go to the top").
 * words: what people call it.  to: the page.  part: the id of a section on it.
 * When two fit, the one higher up wins.
 */
const PLACES = [
  {
    name: "client testimonials",
    words: "testimonial testimonials review reviews feedback",
    to: "about",
    part: "client-testimonials",
  },
  { name: "client stories", words: "story stories", to: "about", part: "our-stories" },
  {
    name: "questions and answers",
    words: "faq faqs q qa qna question questions",
    to: "services",
    part: "qa",
  },
  { name: "the team", words: "team teams heads founder founders ceo members", to: "about", part: "the-team" },
  { name: "the Privacy Policy", words: "privacy policy", to: "privacy" },
  { name: "the Terms & Conditions", words: "terms term conditions condition", to: "terms" },
  {
    name: "Packages",
    words: "package packages price prices pricing cost costs plan plans calculator estimate estimates",
    to: "packages",
  },
  { name: "Contact", words: "contact contacts form quote enquiry", to: "contact" },
  { name: "the process", words: "process processes steps", to: "home", part: "how-we-work" },
  { name: "Work", words: "work works portfolio project projects gallery examples", to: "works" },
  ...(HAS_JOURNAL
    ? [{ name: "the Journal", words: "journal journals blog blogs article articles", to: "journal" }]
    : []),
  { name: "Services", words: "service services", to: "services" },
  { name: "Home", words: "home homepage main ghar", to: "home" },
  { name: "About", words: "about company devpers aboutus", to: "about" },
].map((p) => ({ ...p, words: p.words.split(" ") }));

const MOVE =
  /\b(take|bring) (me|us)\b|\b(lead|get|send|redirect|direct|guide|navigate) (me|us) (to|back|on)\b|\b(go|navigate|jump|scroll|head|switch|return|redirect) (to|back|home|up|down)\b|^(please |hey |hi |dev |now |ok |and )*(go|open|visit)\b|\b(can|could|will|would|please) (you )?(please )?(open|go)\b|\b(laija|laijau|lagnus|lagideu|khola|kholnus|kholdeu|jau|jaam)\b/;
const SHOW = /\b(show|view|dekhau|dekhaunus)\b/;
const ASKS = /\b(how|what|why|when|who|much|is|are|do|does)\b/;

/**
 * Where a message asks to go: { text, go: { to, part } | { scroll } | { back: true } }, or null when it
 * is not such a request. `said`: its words; `has`: finds words, spelling mistakes included; `kind`: a
 * service it names; `here`: the page that is open.
 */
export function move(said, has, kind, here) {
  const line = said.join(" ");
  const strong = MOVE.test(line);
  const named = said.includes("page") && said.length < 6 && !ASKS.test(line); // "services page"
  const soft = SHOW.test(line) && !kind && !/\b(what|why|much|cost)\b/.test(line);
  if (!strong && !named && !soft) {
    return null;
  }
  if (has(["whatsapp"])) {
    return { text: "Here is our WhatsApp:", links: [{ label: "WhatsApp us", href: whatsapp("") }] };
  }
  if (has(["instagram", "insta"])) {
    return { text: "Here is our Instagram:", links: [{ label: "Open Instagram", href: instagramUrl() }] };
  }
  if (/\b(start|begin)\b.*\bproject\b/.test(line)) {
    return { text: "Let's start! Here is the form.", go: { to: "contact" } };
  }
  if (/\bhow (you|we|they) works?\b/.test(line)) {
    return { text: "Sure! Here is the process.", go: { to: "home", part: "how-we-work" } };
  }
  const place =
    PLACES.find((p) => p.words.some((w) => said.includes(w))) ??
    PLACES.find((p) => has(p.words)) ??
    ((strong || named) && kind ? PLACES.find((p) => p.to === "services") : null);
  if (place) {
    return here === place.to && !place.part
      ? { text: `You are on ${place.name} already, so here is the top of it.`, go: { scroll: "top" } }
      : { text: `Sure! Taking you to ${place.name}.`, go: { to: place.to, part: place.part } };
  }
  if (!strong && !named) {
    return null;
  }
  if (/\b(back|previous|last)\b/.test(line)) {
    return { text: "Going back.", go: { back: true } };
  }
  if (/\b(scroll|go) (up|down)\b/.test(line) && !/\b(top|bottom|end|footer)\b/.test(line)) {
    return line.includes("up")
      ? { text: "A bit up.", go: { scroll: "up" } }
      : { text: "A bit further down.", go: { scroll: "down" } };
  }
  if (/\b(top|up)\b/.test(line)) {
    return { text: "Up!", go: { scroll: "top" } };
  }
  if (/\b(bottom|down|footer|end)\b/.test(line)) {
    return { text: "Down!", go: { scroll: "bottom" } };
  }
  if (/\b(take|bring) (me|us)\b/.test(line) || said.includes("page")) {
    return {
      text: "Happy to! Which page would you like to see?",
      chips: ["Home", "About", "Services", "Work", "Packages", "Contact"].map((n) => `Open ${n}`),
    };
  }
  return null;
}
