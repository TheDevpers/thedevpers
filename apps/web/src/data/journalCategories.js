/**
 * The categories of the Journal, in the order of the filter (one without articles is not shown), and what the
 * end of an article in each one offers: a line, a sentence and the service to read about.
 */
export const JOURNAL_CATEGORIES = [
  {
    name: "Brand Thinking",
    ask: "Does your brand look like one company everywhere?",
    text: "Share what you have today and talk about what to keep and what to change first.",
    service: "branding",
    label: "See the brand identity service",
  },
  {
    name: "Digital Experiences",
    ask: "Is your website doing its job?",
    text: "Send the link and talk about what to improve first.",
    service: "website-development",
    label: "See the website service",
  },
  {
    name: "Design Perspective",
    ask: "Do your brand and your website feel connected?",
    text: "Share what you are planning and talk about building both with the same direction.",
    service: "website-development",
    label: "See the website service",
  },
  {
    name: "Business & Technology",
    ask: "Not sure what your business needs next?",
    text: "Start with the challenge. The right direction becomes clearer once the requirements are understood.",
    service: "software-development",
    label: "See software development",
  },
];
