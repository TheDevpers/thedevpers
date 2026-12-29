/**
 * The categories of the Journal, in the order of the filter (one without articles is not shown), and what the
 * end of an article in each one offers: a line, a sentence and the service to read about.
 */
export const JOURNAL_CATEGORIES = [
  {
    name: "Branding",
    ask: "Does your brand look like one company everywhere?",
    text: "Share what you have today. The Devpers will tell you what to keep and what to change first.",
    service: "branding",
    label: "See the branding service",
  },
  {
    name: "Websites",
    ask: "Is your website doing its job?",
    text: "Send the link. The Devpers will look at it and tell you what to fix first.",
    service: "website-development",
    label: "See website development",
  },
  {
    name: "Software",
    ask: "Is a daily task still done by hand?",
    text: "Describe how the work goes today. The Devpers will tell you if software would help.",
    service: "software-development",
    label: "See software development",
  },
  {
    name: "Marketing",
    ask: "Are the right people finding you?",
    text: "Share what you sell and who buys it. The Devpers will suggest where to start.",
    service: "digital-marketing",
    label: "See digital marketing",
  },
  {
    name: "Security",
    ask: "Is your website safe?",
    text: "Share what you run today. The Devpers will tell you what to check first.",
    service: "cybersecurity",
    label: "See the cybersecurity service",
  },
];
