import { CONTACT_NOTE, enquiry, GROUPS, range, rangeText } from "./estimate.js";

/**
 * Dev asks the questions of the Packages page (data/estimate.js) in his chat and gives a rough price.
 * `quiz` = where the visitor is: { group, kind, picks }. The chat keeps it and gives it back.
 */
export const AGAIN = "Ask another price";
export const RESUME = "Back to my price";

const left = (n) => (n === 1 ? "one quick question" : `${n} quick questions`);

/** The question the visitor is at, as a message. */
export function show(quiz, before = "") {
  const { group, kind, picks } = quiz;
  const say = (text, options, many) => ({
    text: [before, text].filter(Boolean).join("\n\n"),
    chips: options.map((o) => o.name),
    many,
    quiz,
  });
  if (!group) {
    return say("What do you need?", GROUPS);
  }
  if (!kind) {
    return say(group.ask, group.kinds);
  }
  const q = kind.questions[picks.length];
  if (q) {
    return say(
      `${picks.length + 1} of ${kind.questions.length}. ${q.ask}${q.many ? " Pick as many as you like." : ""}`,
      q.options,
      q.many,
    );
  }
  const e = enquiry(group, kind, picks);
  return {
    text: `${kind.name}: about ${e.price}\nUsual time: ${kind.time}\n\n${CONTACT_NOTE}${kind.note ? ` ${kind.note}` : ""}`,
    links: [
      { label: "Send a message", to: "contact", prefill: e.prefill },
      { label: "WhatsApp us", href: e.whatsapp },
    ],
    chips: [AGAIN],
    quiz: null,
  };
}

/** Starts with a kind of project ("how much is a website?"), or from the beginning. */
export function start(kind) {
  if (!kind) {
    return show(
      { group: null, kind: null, picks: [] },
      "It depends on what you need. Answer a few quick questions and I give you a rough price.",
    );
  }
  const group = GROUPS.find((g) => g.kinds.some((k) => k.id === kind.id));
  const real = group.kinds.find((k) => k.id === kind.id);
  return show(
    { group, kind: real, picks: [] },
    `${real.name}: a small one is about ${rangeText(real, range(real))}. That is only to give you an idea. Answer ${left(real.questions.length)} and I get closer.`,
  );
}

const plain = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const LITTLE =
  "a an the my our of or and to in it i we with for up than more not yet is only please want need".split(" ");
const words = (s) =>
  plain(s)
    .split(" ")
    .filter((w) => !LITTLE.includes(w));

/** Does a number fit an option such as "Up to 5", "6 to 15", "3 or 4" or "More than 15"? */
function holds(name, n) {
  const [a, b] = (name.match(/\d+/g) ?? []).map(Number);
  if (a === undefined) {
    return false;
  }
  if (/more/i.test(name)) {
    return n > a || (/or more/i.test(name) && n === a);
  }
  return /up to/i.test(name) ? n <= a : n >= a && n <= (b ?? a);
}

/** What someone typed -> the numbers of the options they mean, or null. */
function read(text, options, many) {
  const line = plain(text);
  const same = options.findIndex((o) => plain(o.name) === line);
  if (same >= 0) {
    return [same];
  }
  if (
    text.includes("?") ||
    /^(how|what|why|who|when|where|which|can|do|does|is|are|will|take|show|open|go)\b/.test(line)
  ) {
    return null; // a new question, not an answer
  }
  if (many && /^(no|none|nothing|nope|skip|next)\b/.test(line)) {
    return [];
  }
  if (/\b(not sure|dont know|don t know|idk|no idea|maybe|you decide|any)\b/.test(line)) {
    const open = options.findIndex((o) => /not sure|you decide|don't know/i.test(o.name));
    return open >= 0 ? [open] : many ? [] : [0];
  }
  const n = line.match(/\d+/);
  if (n && line.split(" ").length < 5) {
    const i = options.findIndex((o) => holds(o.name, Number(n[0])));
    if (i >= 0) {
      return [i];
    }
  }
  const said = words(text);
  const hits = options.map((o) => words(o.name).filter((w) => said.includes(w)).length);
  const top = Math.max(...hits);
  if (!top) {
    return null;
  }
  const found = hits.flatMap((h, i) => ((many ? h > 0 : h === top) ? [i] : []));
  return many || found.length === 1 ? found : null;
}

/** The next step after an answer, or null when the message was not an answer. `pick`: clicked options. */
export function next(quiz, text, pick) {
  const { group, kind, picks } = quiz;
  const line = plain(text);
  if (line === plain(RESUME)) {
    return show(quiz);
  }
  if (/^(stop|cancel|exit|quit|leave it|never ?mind)\b/.test(line)) {
    return { text: "Okay, no problem. Ask me anything else.", quiz: null };
  }
  const q = kind?.questions[picks.length];
  const options = q?.options ?? group?.kinds ?? GROUPS;
  const got = pick ?? read(text, options, q?.many);
  if (!got) {
    return null;
  }
  if (kind) {
    return show({ group, kind, picks: [...picks, got] });
  }
  return show(
    group ? { group, kind: options[got[0]], picks: [] } : { group: options[got[0]], kind: null, picks: [] },
  );
}
