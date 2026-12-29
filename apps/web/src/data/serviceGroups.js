/**
 * The five services, named the same everywhere (Services page, contact form, footer, tiles).
 * `id` is the address of its part on the Services page: go("services", id).
 * problem -> answer -> list (what the client receives) -> apart (not in it unless agreed) -> ideal.
 * works = projects (workId in projects.js) that show it (leave it out when there is none yet).
 * `core: true` = brand and website, the heart of the company; the others support them.
 * Security: list only what the team is able and qualified to do.
 */
export const SERVICE_GROUPS = [
  {
    id: "branding",
    name: "Brand Identity",
    core: true,
    title: "An identity built around what makes your business different.",
    problem: "The logo, the posts and the website all look different, so people do not remember who you are.",
    answer:
      "One clear identity: what your business stands for, how it looks and how it speaks. It is planned together with the website, so both tell the same story.",
    list: [
      "Brand discovery and positioning",
      "Logo and visual identity",
      "Typography and colour systems",
      "Brand guidelines",
      "Cards, posts, packaging and other uses, as agreed",
      "Files ready for screen and print",
    ],
    apart: "Printing, signs and trademark registration.",
    works: ["tapari-branding", "sahuji-branding", "hangr-branding", "bathnroom-branding"],
    ideal: "New businesses, and established ones that look different in every place.",
    cta: "Discuss a branding project",
  },
  {
    id: "website-development",
    name: "Website & Digital Experience",
    core: true,
    title: "Digital experiences designed around your business.",
    problem:
      "People visit, but they do not understand what you offer or what to do next. So they leave without asking.",
    answer:
      "An online presence built around your products, customers and business goals, with the functions your business needs to work well.",
    list: [
      "Business, ecommerce and booking websites",
      "UI/UX design that follows your brand",
      "Web applications and custom functionality",
      "Every page for phone, tablet and computer",

      "Forms, payments and other integrations, as agreed",
      "Testing, launch, and handover of code, designs and access",
    ],
    apart: "Domain and hosting fees, photography, and features that are not in your quote.",
    works: ["bathnroom-websites", "subha-yatra-websites"],
    ideal: "Businesses that need a professional website, an online store or a better version of an old one.",
    cta: "Discuss a website project",
  },
  {
    id: "software-development",
    name: "Software Development",
    title: "Technology designed around the way your business works.",
    problem:
      "Bookings, bills and customers live in notebooks, chats and Excel files that do not talk to each other.",
    answer:
      "One tool made around the way your team already works, starting with the part that saves the most time.",
    list: [
      "Custom business software",
      "Management systems and CRM",
      "Workflow solutions",
      "Web-based applications and integrations",
      "Testing with the people who will use it",
      "The code and the access",
    ],
    apart: "Fees of other services, such as servers, SMS and payment companies.",
    works: ["sahuji-websites"],
    ideal: "Businesses that have outgrown ready-made tools.",
    cta: "Discuss a software project",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    title: "A more consistent and purposeful digital presence.",
    problem: "The website is ready, but the right people do not know about it.",
    answer:
      "A plan for search, social media and content that speaks with the same voice as your brand, and gets better every month.",
    list: [
      "Digital growth strategy",
      "Search engine optimisation",
      "Digital campaign planning",
      "Social media content",
      "Brand communication",
      "A clear report every month",
    ],
    apart:
      "The money paid to Google, Meta or TikTok for ads. No honest company can promise a place on Google.",
    ideal: "Businesses with a brand and a website that are ready to be found.",
    cta: "Discuss a marketing project",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    title: "Security-conscious technology and practical protection.",
    problem: "Old software, weak passwords and missing backups are often noticed only when something breaks.",
    answer: "A check that shows the weak spots, in simple words, and a plan to fix the important ones first.",
    // the same things the Cybersecurity tile and the Q&A already promise
    list: [
      "Security check-up of websites and accounts",
      "Fixing the weak spots found",
      "Secure setup, SSL and safe forms",
      "Updates, backups and monitoring",
    ],
    apart: "Work on systems that are not in your quote. Complete security cannot be promised by anyone.",
    ideal: "Businesses that keep customer data or depend on their website every day.",
    cta: "Discuss a security requirement",
  },
];

/** The answers to "Project type" in the contact form. */
export const NOT_SURE = "Not sure yet";
export const PROJECT_TYPES = [...SERVICE_GROUPS.map((g) => g.name), NOT_SURE];
