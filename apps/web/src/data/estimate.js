import { whatsapp } from "./contact.js";

/**
 * The questions and rough prices of the Packages page (sections/packages/AskPrice.jsx).
 *
 * ⚠ STARTING ESTIMATES in Nepali rupees: The Devpers should check them and put in its own. The page
 * only shows a rough range ("about Rs. 25,000 – 45,000"); the full price is given in person.
 *
 * GROUPS -> kinds. A kind: from (the smallest one, in rupees), per ("month" or nothing), time, words
 * (how people ask Dev for it) and its questions. A question's options have `add`: how much more it
 * makes the price (0.5 = half more). `many: true` = pick any number of them.
 * for: who it is made for (only the ones on the page).
 * gets / apart: what is usually in it and what is priced apart (shown with the price; the first ones
 * also on the page itself: PACKAGES). ⚠ The Devpers should check these too.
 * `art` = a small drawing (sections/packages/LogoArt.jsx).
 */
export const CURRENCY = "Rs.";

const WEB = "Website & Digital Experience";
const SOFT = "Software Development";
const BRAND = "Brand Identity";
const MKT = "Digital Marketing";
const SEC = "Cybersecurity";

const o = (name, add = 0, hint = "") => ({ name, add, hint });

const logo = (art, ...rest) => ({ ...o(...rest), art });

/* ---------- questions that more than one kind asks ---------- */
const PAGES = {
  ask: "How many pages, more or less?",
  options: [o("Up to 5"), o("6 to 15", 0.5), o("More than 15", 1.2), o("Not sure yet", 0.3)],
};
const LOOK = {
  ask: "How should it look?",
  options: [
    o("Clean and simple", 0, "Tidy, in your colours."),
    o("Made just for you", 0.4, "Designed from zero."),
    o("Wow, with motion", 0.8, "Moves while you scroll, like this website."),
  ],
};
const USERS = {
  ask: "Who will use it?",
  options: [
    o("Only my team", 0, "Up to 10 people."),
    o("A bigger team", 0.4, "Many people, different roles."),
    o("My customers too", 0.7, "They get their own login."),
  ],
};
const SPEED = {
  ask: "When do you need it?",
  options: [
    o("No rush", 0, "Our normal pace."),
    o("As soon as possible", 0.25, "More people work on it."),
    o("Just looking for now", 0, "That's fine too!"),
  ],
};
const PLATFORMS = {
  ask: "On how many platforms?",
  options: [o("1 or 2"), o("3 or 4", 0.3), o("5 or more", 0.6)],
};
const STAGE = {
  ask: "Where is your business now?",
  options: [
    o("Just starting", 0, "Nobody knows us yet."),
    o("Growing", 0.4, "Some customers, ready for more."),
    o("Well known", 1, "Bigger audience, more campaigns."),
  ],
};
const PLACE = {
  ask: "What needs protection?",
  options: [
    o("One website"),
    o("A small office", 0.5, "Up to 10 people."),
    o("A company", 1.5, "More than 10 people."),
  ],
};

export const GROUPS = [
  {
    id: "web",
    name: "Website or app",
    hint: "Design, websites, stores, CRM, SaaS",
    need: WEB,
    ask: "What are you building?",
    kinds: [
      {
        id: "uiux",
        name: "Design only (UI/UX)",
        hint: "How it looks and works. You have a developer.",
        from: 20000,
        time: "2–5 weeks",
        words: "ui ux uiux figma",
        gets: "The design of every agreed screen, for phone and computer, as files your developer can use.",
        apart: "The code, the texts and the photos.",
        questions: [
          {
            ask: "What needs designing?",
            options: [o("A website"), o("A mobile app", 0.5), o("A dashboard or software", 0.8)],
          },
          {
            ask: "How many screens?",
            options: [o("Up to 5"), o("6 to 15", 0.8), o("More than 15", 1.8), o("Not sure yet", 0.5)],
          },
          {
            ask: "Do you have a logo and colours?",
            options: [o("Yes, all ready"), o("Only a logo", 0.15), o("Nothing yet", 0.4)],
          },
          SPEED,
        ],
      },
      {
        id: "business",
        name: "Full website",
        hint: "Design, code and launch (full stack).",
        from: 25000,
        time: "2–4 weeks",
        words: "website websites site full-stack fullstack",
        for: "For businesses that need to be found, understood and contacted.",
        gets: "Design, development, a contact form, testing on phones and computers, and the launch.",
        apart: "Domain and hosting fees, photography, and the extras you did not pick.",
        questions: [
          PAGES,
          LOOK,
          {
            ask: "Anything extra?",
            many: true,
            options: [
              o("I can edit it myself", 0.3),
              o("Blog or news", 0.15),
              o("Online payment", 0.4),
              o("Bookings", 0.5),
              o("English and Nepali", 0.3),
              o("Google setup (SEO)", 0.25),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "store",
        name: "Online store",
        hint: "E-commerce with cart and checkout.",
        from: 60000,
        time: "3–6 weeks",
        words: "store shop ecommerce e-commerce pasal",
        for: "For businesses that want to take orders online.",
        gets: "Shop design, product pages, cart and checkout, testing and the launch.",
        apart: "Domain and hosting fees, product photos, and the fees of the payment company.",
        questions: [
          {
            ask: "How many products?",
            options: [o("Up to 50"), o("50 to 300", 0.4), o("More than 300", 0.9), o("Not sure yet", 0.2)],
          },
          LOOK,
          {
            ask: "What should it do?",
            many: true,
            options: [
              o("eSewa, Khalti and cards", 0.15),
              o("Delivery tracking", 0.2),
              o("Stock control", 0.2),
              o("Discounts and coupons", 0.1),
              o("Customer accounts", 0.2),
              o("Many sellers", 0.8),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "crm",
        need: SOFT,
        name: "CRM system",
        hint: "Customers, bills and staff in one place.",
        from: 120000,
        time: "6–12 weeks",
        words: "crm",
        gets: "The agreed features, logins for your team, testing with your staff and the launch.",
        apart: "Server fees, SMS fees, and moving old records unless agreed.",
        questions: [
          USERS,
          {
            ask: "What should it handle?",
            many: true,
            options: [
              o("Customers and follow-ups"),
              o("Bills and payments", 0.2),
              o("Bookings", 0.2),
              o("Stock", 0.25),
              o("Staff and attendance", 0.25),
              o("Reports and charts", 0.15),
            ],
          },
          {
            ask: "How many branches?",
            options: [o("One"), o("2 to 5", 0.3), o("More than 5", 0.7)],
          },
          SPEED,
        ],
      },
      {
        id: "saas",
        need: SOFT,
        name: "SaaS product",
        hint: "Your own software that others pay to use.",
        from: 250000,
        time: "10–20 weeks",
        words: "saas",
        gets: "A plan, the design, the agreed first version, testing and the launch.",
        apart: "Server fees, payment company fees, and features for later versions.",
        questions: [
          {
            ask: "How far is your idea?",
            options: [
              o("Only an idea", 0.2, "It gets planned with you."),
              o("I have a plan"),
              o("The design is ready", -0.1),
              o("It exists, make it better", 0.1),
            ],
          },
          {
            ask: "How big is the first version?",
            options: [
              o("Small, to test it", 0, "The main thing, done well."),
              o("Medium", 0.6, "Ready for paying customers."),
              o("Complete", 1.4, "Everything from day one."),
            ],
          },
          {
            ask: "What does it need?",
            many: true,
            options: [
              o("Monthly payments", 0.15),
              o("Teams and roles", 0.15),
              o("Admin dashboard", 0.15),
              o("Phone app too", 0.7),
              o("Connects to other apps", 0.2),
              o("AI features", 0.3),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "mobile",
        need: SOFT,
        name: "Mobile app",
        hint: "For Android and iPhone.",
        from: 200000,
        time: "8–14 weeks",
        words: "mobile android iphone ios app apps",
        gets: "The design, the app, testing and help to put it in the app stores.",
        apart: "App store accounts, server fees, and new features after the launch.",
        questions: [
          {
            ask: "Which phones?",
            options: [o("Android"), o("iPhone", 0.1), o("Both", 0.25)],
          },
          {
            ask: "How many screens?",
            options: [o("Up to 10"), o("10 to 25", 0.5), o("More than 25", 1.2), o("Not sure yet", 0.3)],
          },
          {
            ask: "What should it have?",
            many: true,
            options: [
              o("Login", 0.05),
              o("Payments", 0.1),
              o("Maps and location", 0.1),
              o("Chat", 0.15),
              o("Notifications", 0.05),
              o("Works without internet", 0.15),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "webapp",
        need: SOFT,
        name: "Web app or dashboard",
        hint: "A tool made for the way you work.",
        from: 150000,
        time: "6–12 weeks",
        words: "webapp software dashboard portal system",
        gets: "The agreed features, the screens, logins, testing and the launch.",
        apart: "Server fees, and moving old records unless agreed.",
        questions: [
          USERS,
          {
            ask: "How big is it?",
            options: [
              o("Small", 0, "It does one job."),
              o("Medium", 0.5, "A few jobs together."),
              o("Large", 1.2, "It runs the business."),
              o("Not sure yet", 0.3),
            ],
          },
          LOOK,
          SPEED,
        ],
      },
      {
        id: "booking",
        name: "Booking website",
        hint: "Hotels, trekking, clinics, salons.",
        from: 45000,
        time: "3–6 weeks",
        words: "booking hotel",
        gets: "Design, development, the booking steps, testing and the launch.",
        apart: "Domain and hosting fees, SMS fees, and the fees of the payment company.",
        questions: [
          {
            ask: "What do people book?",
            options: [
              o("Rooms", 0.1),
              o("Trips or tickets", 0.2),
              o("A time with someone"),
              o("Something else", 0.1),
            ],
          },
          LOOK,
          {
            ask: "Anything extra?",
            many: true,
            options: [
              o("Online payment", 0.3),
              o("SMS or WhatsApp reminders", 0.15),
              o("More languages", 0.25),
              o("Reviews", 0.1),
            ],
          },
          SPEED,
        ],
      },
    ],
  },
  {
    id: "brand",
    name: "Branding",
    hint: "Logo, identity, brand and website",
    need: BRAND,
    ask: "What does your brand need?",
    kinds: [
      {
        id: "both",
        name: "Brand and website",
        hint: "Both together, planned as one.",
        need: BRAND,
        from: 60000,
        time: "5–8 weeks",
        for: "For new businesses, or a brand and website that no longer match.",
        gets: "The logo, colours, fonts and brand guide, plus a website designed around them, tested and launched.",
        apart: "Printing, domain and hosting fees, photography, and the extras you did not pick.",
        questions: [
          {
            ask: "What do you have now?",
            options: [
              o("Nothing yet"),
              o("Only a logo", 0, "It can stay or get better."),
              o("An old brand and website", 0.15),
            ],
          },
          PAGES,
          LOOK,
          SPEED,
        ],
      },
      {
        id: "logo",
        name: "Logo only",
        hint: "One mark people remember.",
        from: 12000,
        time: "1–2 weeks",
        words: "logo logos",
        gets: "The number of ideas you picked, one final logo, and files for screen and print.",
        apart: "Colours, fonts and a full guide. Those are in Brand identity.",
        questions: [
          {
            ask: "Which type of logo?",
            options: [
              logo("word", "Wordmark", 0, "Your name, drawn well."),
              logo("letters", "Letters", 0.05, "Only your initials."),
              logo("symbol", "Symbol", 0.2, "A small picture."),
              logo("both", "Combined", 0.3, "Symbol and name together."),
              logo("emblem", "Emblem", 0.4, "The name inside a badge."),
              logo("mascot", "Mascot", 0.9, "A character of your own."),
              o("Not sure, you decide", 0.2, "The team looks at your business and suggests one."),
            ],
          },
          {
            ask: "How many ideas do you want to see?",
            options: [o("2"), o("3 or 4", 0.3), o("5 or more", 0.7)],
          },
          SPEED,
        ],
      },
      {
        id: "identity",
        name: "Brand identity",
        hint: "Logo, colours, fonts and a guide.",
        from: 35000,
        time: "2–4 weeks",
        words: "brand branding identity",
        for: "For businesses that already have a website, or will build it later.",
        gets: "The logo, colours, fonts, a brand guide, and files for screen and print.",
        apart: "Printing, signs, trademark registration, and the website.",
        questions: [
          {
            ask: "Do you have a name?",
            options: [o("Yes"), o("A few ideas", 0.1), o("No, help me find one", 0.3)],
          },
          {
            ask: "Where will people see it?",
            many: true,
            options: [
              o("Social media", 0.15),
              o("Cards and letters", 0.1),
              o("Packaging", 0.35),
              o("Shop and signs", 0.25),
              o("Clothes and uniforms", 0.2),
              o("A short video", 0.4),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "rebrand",
        name: "A new look (rebrand)",
        hint: "Keep what works, change the rest.",
        from: 45000,
        time: "3–5 weeks",
        words: "rebrand rebranding",
        gets: "The new look, an updated guide, and files for screen and print.",
        apart: "Printing, new signs, and changes to your website.",
        questions: [
          {
            ask: "How much should change?",
            options: [
              o("A small refresh", 0, "People still know it."),
              o("A big change", 0.4, "New logo and look."),
              o("Everything, name too", 0.8),
            ],
          },
          {
            ask: "Where is your brand now?",
            options: [o("Mostly online"), o("Online and one shop", 0.25), o("Many shops or products", 0.7)],
          },
          SPEED,
        ],
      },
      {
        id: "packaging",
        name: "Packaging",
        hint: "Boxes, bags, bottles and labels.",
        from: 15000,
        time: "1–3 weeks",
        words: "packaging label labels",
        gets: "The design of each agreed pack, and files ready for the printer.",
        apart: "Printing, samples and product photos.",
        questions: [
          {
            ask: "How many products?",
            options: [o("1"), o("2 to 5", 0.8), o("More than 5", 2)],
          },
          {
            ask: "Do you have a logo?",
            options: [o("Yes"), o("It needs work", 0.4), o("Not yet", 0.8)],
          },
          SPEED,
        ],
      },
    ],
  },
  {
    id: "marketing",
    name: "Marketing",
    hint: "Social media, ads, SEO, video",
    need: MKT,
    ask: "What do you need help with?",
    kinds: [
      {
        id: "social",
        name: "Social media",
        hint: "Planning, posts and replies.",
        from: 15000,
        per: "month",
        time: "Every month",
        words: "social",
        gets: "A monthly plan, the agreed posts and replies, and a report.",
        apart: "Money for ads, and photo or video days.",
        questions: [
          STAGE,
          PLATFORMS,
          {
            ask: "How often should posts go out?",
            options: [o("2 or 3 times a week"), o("Almost every day", 0.5), o("Every day, with reels", 1)],
          },
        ],
      },
      {
        id: "ads",
        name: "Ads",
        hint: "Facebook, Instagram, Google, TikTok.",
        from: 8000,
        per: "month",
        time: "Every month",
        words: "ads advertising boost",
        note: "The money you pay to Facebook or Google for the ads is extra.",
        gets: "Setup, the ads, daily care and a clear report every month.",
        apart: "The money you pay to Facebook, Google or TikTok.",
        questions: [
          {
            ask: "What do you want from the ads?",
            options: [o("More people know us"), o("More messages and calls", 0.2), o("More sales", 0.4)],
          },
          PLATFORMS,
          STAGE,
        ],
      },
      {
        id: "seo",
        name: "SEO",
        hint: "Come up higher on Google.",
        from: 10000,
        per: "month",
        time: "First results in 2–4 months",
        words: "seo ranking",
        gets: "The technical fixes, page titles and descriptions, content advice and a report every month.",
        apart: "A new website. A certain place on Google can never be promised.",
        questions: [
          {
            ask: "Do you have a website?",
            options: [o("Yes"), o("Yes, but it is old", 0.3), o("Not yet", 0.2)],
          },
          {
            ask: "Where are your customers?",
            options: [o("In my city"), o("All over Nepal", 0.4), o("Other countries", 1)],
          },
          STAGE,
        ],
      },
      {
        id: "video",
        name: "Videos and reels",
        hint: "Edited for you, posted by you.",
        from: 12000,
        per: "month",
        time: "Every month",
        words: "video videos reel reels editing",
        gets: "The agreed number of edited videos, with captions, ready to post.",
        apart: "Filming, actors and paid music.",
        questions: [
          {
            ask: "How many videos a month?",
            options: [o("Up to 4"), o("5 to 10", 0.8), o("More than 10", 1.8)],
          },
          {
            ask: "What kind?",
            options: [
              o("Simple cuts and captions"),
              o("With motion graphics", 0.5),
              o("Fully animated", 1.2),
            ],
          },
        ],
      },
    ],
  },
  {
    id: "security",
    name: "Security",
    hint: "Check-ups, protection, help",
    need: SEC,
    ask: "How can your business stay safe?",
    kinds: [
      {
        id: "check",
        name: "A check-up",
        hint: "Find the weak spots.",
        from: 8000,
        time: "1–3 weeks",
        words: "security secure",
        gets: "The check and a list of weak spots in simple words.",
        apart: "Fixing them. That is quoted after the check.",
        questions: [
          PLACE,
          {
            ask: "How deep should the check go?",
            options: [
              o("A quick scan"),
              o("A full check", 1.5, "With a list of what to fix."),
              o("Try to break in", 5, "A real test, with your permission."),
            ],
          },
          SPEED,
        ],
      },
      {
        id: "protect",
        name: "Protection every month",
        hint: "Watching, updates and backups.",
        from: 10000,
        per: "month",
        time: "Every month",
        gets: "The care you picked, and a message when something is wrong.",
        apart: "Repairs after an attack that started before.",
        questions: [
          PLACE,
          {
            ask: "What should be taken care of?",
            many: true,
            options: [
              o("Watching day and night", 0.6),
              o("Updates", 0.2),
              o("Backups", 0.2),
              o("Virus protection", 0.3),
            ],
          },
        ],
      },
      {
        id: "hacked",
        name: "Help, my website got hacked!",
        hint: "Help starts straight away.",
        from: 15000,
        time: "Starts the same day",
        words: "hack hacked",
        gets: "Finding the cause, cleaning, and closing the weak spot where possible.",
        apart: "Building a new website, and lost data that has no backup.",
        questions: [
          PLACE,
          {
            ask: "What happened?",
            options: [
              o("The website is broken"),
              o("Someone took an account", 0.1),
              o("Data was stolen", 0.6),
              o("I don't know", 0.3),
            ],
          },
        ],
      },
    ],
  },
];

export const KINDS = GROUPS.flatMap((g) => g.kinds);

/** Explained on the Packages page itself, without a price: what is in it and what is not. */
export const PACKAGES = ["both", "identity", "business", "store"].map((id) => KINDS.find((k) => k.id === id));

const nice = (v) => {
  const step = v < 20000 ? 1000 : v < 100000 ? 5000 : v < 500000 ? 10000 : 50000;
  return Math.round(v / step) * step;
};
const num = (v) => v.toLocaleString("en-IN");

/** The rough range [low, high] of a kind. `picks`: for each question the numbers of the chosen options. */
export function range(kind, picks = []) {
  const more = kind.questions.reduce(
    (sum, q, i) => sum + (picks[i] || []).reduce((a, k) => a + q.options[k].add, 0),
    1,
  );
  const low = kind.from * more;
  return [nice(low), nice(low * 1.65)];
}

/** "Rs. 25,000 – 40,000", and " a month" when it is paid monthly. */
export const rangeText = (kind, [low, high]) =>
  `${CURRENCY} ${num(low)} – ${num(high)}${kind.per ? " a month" : ""}`;

/** Under the estimator, and next to every price it gives. */
export const DISCLAIMER =
  "This estimate is an initial guide, not a final quotation or contractual offer. The scope, deliverables, timeline and pricing are confirmed after a review of your requirements, before work begins.";

export const CONTACT_NOTE =
  "This is only to give you an idea, not the real price. For the real price, send us a message on the Contact page. Your answers go with it.";

/** Everything we send along when someone wants the full price: used by the Packages page and by Dev's chat. */
export function enquiry(group, kind, picks) {
  const price = rangeText(kind, range(kind, picks));
  const items = kind.questions.map((q, i) => [
    q.ask,
    picks[i].map((k) => q.options[k].name).join(", ") || "Nothing extra",
  ]);
  const lines = items.map(([q, a]) => `• ${q} ${a}`);
  const hello = "Hi! I answered Dev's questions";
  const end = "I'd like to talk about the full price.";
  return {
    price,
    items,
    whatsapp: whatsapp(
      [`${hello} about: ${kind.name}.`, ...lines, `Rough estimate: ${price}`, end].join("\n"),
    ),
    prefill: {
      needs: kind.id === "both" ? [BRAND, WEB] : [kind.need ?? group.need],
      message: `${hello}. ${end}`,
      // travels separately, so the answers always reach the inbox
      quote: {
        service: kind.name,
        lines,
        items,
        total: kind.per ? "" : price,
        monthly: kind.per ? price : "",
      },
    },
  };
}
