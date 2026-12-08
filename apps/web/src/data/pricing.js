/**
 * Price calculator (Packages page).
 *
 * ⚠ These are STARTING ESTIMATES that The Devpers should check and change to its real prices.
 * Every number on the page comes from this file. All amounts are in Nepali rupees.
 *
 * TRACKS = the three things a visitor can price: website & software, digital marketing,
 * cyber security. Each track is a list of steps. Step kinds:
 *   base    pick one photo card; it sets the starting price             (option.base)
 *   scale   pick one; multiplies prices                                (option.factor)
 *             applies: "base" | "month" | "all"
 *   pct     pick one; adds a percentage                                (option.pct, may be negative;
 *             option.label = how it reads on the receipt)
 *             on: "base" (the sized base) | "once" (all one-time) | "month" (all monthly)
 *   toggles pick any; each item has a price, paid "once" or per "month"
 *             an item listed in the chosen base card's `includes` is free ("Included")
 */
export const CURRENCY = "Rs.";

/** Contact form service boxes */
const WEB = "Website & Software Development";
const MKT = "Digital Marketing";
const SEC = "Cyber Security";

export const TRACKS = [
  {
    id: "web",
    name: "Website & Software",
    hint: "Websites, online stores, web and mobile apps.",
    photo: "01-business-websites",
    need: WEB,
    steps: [
      {
        id: "type",
        kind: "base",
        title: "What are we building?",
        sub: "Pick the closest match.",
        options: [
          {
            id: "business",
            name: "Business website",
            hint: "Show who you are and bring in enquiries.",
            base: 25000,
            photo: "01-business-websites",
            unit: 0,
          },
          {
            id: "portfolio",
            name: "Portfolio or blog",
            hint: "A personal site to show your work or write.",
            base: 15000,
            photo: "05-ui-ux-design",
            unit: 0,
            includes: ["blog"],
          },
          {
            id: "store",
            name: "Online store",
            hint: "Sell products with cart and checkout.",
            base: 60000,
            photo: "03-online-stores",
            unit: 1,
            includes: ["payments", "cms"],
          },
          {
            id: "booking",
            name: "Booking website",
            hint: "Hotels, guest houses, clinics, salons.",
            base: 45000,
            photo: "01b",
            unit: 0,
            includes: ["booking"],
          },
          {
            id: "webapp",
            name: "Web app / software",
            hint: "Dashboards, portals and custom tools.",
            base: 150000,
            photo: "02-web-apps",
            unit: 2,
            includes: ["accounts", "dashboard"],
          },
          {
            id: "mobile",
            name: "Mobile app",
            hint: "Android and iPhone from one build.",
            base: 200000,
            photo: "04-mobile-apps",
            unit: 2,
            includes: ["accounts"],
          },
        ],
      },
      {
        id: "size",
        kind: "scale",
        applies: "base",
        title: "How big is it?",
        // `sizes` = what the size means for pages / products / screens (the type's `unit`)
        options: [
          {
            id: "s",
            name: "Small",
            factor: 1,
            sizes: ["Up to 5 pages", "Up to 50 products", "Up to 10 screens"],
          },
          {
            id: "m",
            name: "Medium",
            factor: 1.5,
            sizes: ["6 – 15 pages", "50 – 300 products", "10 – 25 screens"],
          },
          {
            id: "l",
            name: "Large",
            factor: 2.2,
            sizes: ["16 – 30 pages", "300+ products", "25+ screens"],
          },
        ],
      },
      {
        id: "design",
        kind: "pct",
        on: "base",
        title: "How should it look?",
        options: [
          {
            id: "clean",
            name: "Clean & simple",
            hint: "A tidy, proven layout styled to your brand.",
            pct: 0,
          },
          { id: "custom", name: "Custom design", hint: "Designed from scratch just for you.", pct: 0.4 },
          {
            id: "premium",
            name: "Premium + motion",
            hint: "Custom design with scroll animation and polish.",
            pct: 0.8,
          },
        ],
      },
      {
        id: "features",
        kind: "toggles",
        title: "Add features",
        sub: "Pick as many as you like. Anything your type already has is included.",
        options: [
          { id: "cms", name: "Edit it yourself (CMS)", price: 10000, per: "once" },
          { id: "blog", name: "Blog or news", price: 5000, per: "once" },
          { id: "payments", name: "Online payments (eSewa, Khalti, cards)", price: 15000, per: "once" },
          { id: "booking", name: "Booking & calendar", price: 20000, per: "once" },
          { id: "accounts", name: "User accounts & login", price: 20000, per: "once" },
          { id: "dashboard", name: "Admin dashboard", price: 25000, per: "once" },
          { id: "language", name: "English + Nepali", price: 12000, per: "once" },
          { id: "chat", name: "WhatsApp & live chat", price: 3000, per: "once" },
          { id: "seo", name: "SEO setup", price: 8000, per: "once" },
          { id: "analytics", name: "Analytics & reports", price: 4000, per: "once" },
          { id: "brand", name: "Logo & brand kit", price: 15000, per: "once" },
          { id: "content", name: "Content writing", price: 8000, per: "once" },
        ],
      },
      {
        id: "care",
        kind: "toggles",
        title: "Ongoing help",
        sub: "Monthly services after launch. Optional, cancel any time.",
        options: [
          {
            id: "care",
            name: "Hosting & care",
            hint: "Hosting, backups, updates and fixes.",
            price: 2500,
            per: "month",
          },
          {
            id: "social",
            name: "Social media",
            hint: "Posts, short videos and a monthly report.",
            price: 15000,
            per: "month",
            need: MKT,
          },
          {
            id: "search",
            name: "SEO & Google Ads",
            hint: "Rank higher and run ads that pay back.",
            price: 12000,
            per: "month",
            need: MKT,
          },
          {
            id: "security",
            name: "Security protection",
            hint: "Monitoring, patches and threat alerts.",
            price: 6000,
            per: "month",
            need: SEC,
          },
        ],
      },
      {
        id: "timeline",
        kind: "pct",
        on: "once",
        title: "When do you need it?",
        options: [
          { id: "standard", name: "Standard", hint: "Our normal pace, about 3 – 8 weeks.", pct: 0 },
          {
            id: "rush",
            name: "Rush",
            label: "Rush delivery",
            hint: "We put more people on it to finish sooner.",
            pct: 0.25,
          },
        ],
      },
    ],
  },

  {
    id: "marketing",
    name: "Digital Marketing",
    hint: "Branding, content, social media, SEO, ads and leads.",
    photo: "07-digital-marketing",
    need: MKT,
    note: "Ad spend (the money paid to Meta or Google for your ads) is paid by you directly and isn't included.",
    steps: [
      {
        id: "stage",
        kind: "scale",
        applies: "month",
        title: "Where is your business now?",
        sub: "This sets how much we do for you each month.",
        options: [
          { id: "start", name: "Just starting", hint: "New brand, building an audience.", factor: 1 },
          { id: "grow", name: "Growing", hint: "Some customers, ready to scale up.", factor: 1.4 },
          { id: "est", name: "Established", hint: "Bigger audience, more campaigns.", factor: 2 },
        ],
      },
      {
        id: "branding",
        kind: "toggles",
        title: "Branding & identity",
        sub: "One-time work that gives your business a look people remember.",
        options: [
          { id: "logo", name: "Logo design", price: 12000, per: "once" },
          { id: "identity", name: "Brand identity (colours, fonts, style guide)", price: 25000, per: "once" },
          { id: "strategy", name: "Brand strategy & naming", price: 20000, per: "once" },
          { id: "stationery", name: "Business cards & stationery", price: 6000, per: "once" },
          { id: "kit", name: "Social media kit (templates)", price: 8000, per: "once" },
          { id: "packaging", name: "Packaging & label design", price: 15000, per: "once" },
          { id: "brandvideo", name: "Brand intro video", price: 18000, per: "once" },
          { id: "photo", name: "Product & brand photoshoot", price: 15000, per: "once" },
        ],
      },
      {
        id: "monthly",
        kind: "toggles",
        title: "Monthly marketing",
        sub: "Pick the services you want each month.",
        options: [
          {
            id: "social",
            name: "Social media management",
            hint: "Planning, posting and replying.",
            price: 12000,
            per: "month",
          },
          {
            id: "content",
            name: "Content creation & design",
            hint: "Posts, graphics and carousels.",
            price: 10000,
            per: "month",
          },
          {
            id: "reels",
            name: "Video editing & reels",
            hint: "Short videos edited for each platform.",
            price: 12000,
            per: "month",
          },
          { id: "seo", name: "SEO", hint: "Rank higher on Google.", price: 10000, per: "month" },
          {
            id: "gads",
            name: "Google Ads management",
            hint: "Search and display ads.",
            price: 8000,
            per: "month",
          },
          {
            id: "meta",
            name: "Facebook & Instagram ads",
            hint: "Campaigns, targeting and testing.",
            price: 8000,
            per: "month",
          },
          {
            id: "leads",
            name: "Lead generation strategy",
            hint: "Funnels, landing pages and follow-ups.",
            price: 12000,
            per: "month",
          },
          {
            id: "email",
            name: "Email & WhatsApp marketing",
            hint: "Campaigns to people who already know you.",
            price: 6000,
            per: "month",
          },
          {
            id: "gbp",
            name: "Google Business profile & reviews",
            hint: "Show up on Maps and collect reviews.",
            price: 4000,
            per: "month",
          },
          {
            id: "copy",
            name: "Copywriting & blogs",
            hint: "Captions, articles and web copy.",
            price: 6000,
            per: "month",
          },
          {
            id: "influencer",
            name: "Influencer partnerships",
            hint: "We find and manage creators.",
            price: 10000,
            per: "month",
          },
          {
            id: "report",
            name: "Analytics & monthly report",
            hint: "What worked, in plain words.",
            price: 3000,
            per: "month",
          },
        ],
      },
      {
        id: "platforms",
        kind: "scale",
        applies: "month",
        title: "How many platforms?",
        sub: "Facebook, Instagram, TikTok, YouTube, LinkedIn…",
        options: [
          { id: "p2", name: "1 – 2 platforms", factor: 1 },
          { id: "p4", name: "3 – 4 platforms", factor: 1.3 },
          { id: "p5", name: "5 or more", factor: 1.6 },
        ],
      },
      {
        id: "commit",
        kind: "pct",
        on: "month",
        title: "How long should we work together?",
        options: [
          { id: "m1", name: "Month to month", hint: "Stop any time.", pct: 0 },
          { id: "m6", name: "6 months", hint: "Time to see real results.", pct: -0.1 },
          { id: "m12", name: "12 months", hint: "Best value for a full year.", pct: -0.15 },
        ],
      },
    ],
  },

  {
    id: "security",
    name: "Cyber Security",
    hint: "Check-ups, protection and help when something goes wrong.",
    photo: "08-cyber-security",
    need: SEC,
    steps: [
      {
        id: "size",
        kind: "scale",
        applies: "all",
        title: "What are we protecting?",
        sub: "Bigger setups take more checks.",
        options: [
          { id: "site", name: "A website", hint: "One site or online store.", factor: 1 },
          { id: "small", name: "Small office", hint: "Up to 10 people.", factor: 1.5 },
          { id: "company", name: "Company", hint: "10 – 50 people.", factor: 2.5 },
          { id: "large", name: "Large team", hint: "50+ people or many systems.", factor: 4 },
        ],
      },
      {
        id: "checks",
        kind: "toggles",
        title: "Security check-ups",
        sub: "One-time work to find and fix weak spots.",
        options: [
          { id: "scan", name: "Website security scan", price: 8000, per: "once" },
          { id: "vuln", name: "Vulnerability assessment", price: 25000, per: "once" },
          { id: "pentest", name: "Penetration test", price: 60000, per: "once" },
          { id: "harden", name: "SSL & server hardening", price: 10000, per: "once" },
          { id: "access", name: "Password & access review", price: 6000, per: "once" },
          { id: "backup", name: "Backup & recovery setup", price: 10000, per: "once" },
          { id: "firewall", name: "Firewall & network setup", price: 20000, per: "once" },
          { id: "emailsec", name: "Email security (SPF, DKIM, DMARC)", price: 6000, per: "once" },
          { id: "training", name: "Staff security training", price: 15000, per: "once" },
          { id: "policy", name: "Security policy writing", price: 12000, per: "once" },
        ],
      },
      {
        id: "protect",
        kind: "toggles",
        title: "Ongoing protection",
        sub: "Monthly cover so problems are caught early.",
        options: [
          {
            id: "monitor",
            name: "24/7 monitoring",
            hint: "We watch for attacks around the clock.",
            price: 8000,
            per: "month",
          },
          {
            id: "patch",
            name: "Updates & patches",
            hint: "Software kept up to date.",
            price: 4000,
            per: "month",
          },
          {
            id: "backups",
            name: "Managed backups",
            hint: "Daily backups, tested restores.",
            price: 3000,
            per: "month",
          },
          {
            id: "malware",
            name: "Malware & virus protection",
            hint: "On your site and computers.",
            price: 4000,
            per: "month",
          },
          {
            id: "incident",
            name: "Threat alerts & incident help",
            hint: "We step in fast if something happens.",
            price: 6000,
            per: "month",
          },
          {
            id: "review",
            name: "Monthly report & quarterly review",
            hint: "Clear updates on how safe you are.",
            price: 3000,
            per: "month",
          },
        ],
      },
      {
        id: "urgency",
        kind: "pct",
        on: "once",
        title: "How urgent is it?",
        options: [
          { id: "normal", name: "Planned", hint: "We schedule it in the coming weeks.", pct: 0 },
          {
            id: "urgent",
            name: "Urgent",
            label: "Urgent start",
            hint: "Hacked or at risk now. We start straight away.",
            pct: 0.3,
          },
        ],
      },
    ],
  },
];

/** Default choices for a track: first option of every single-pick step, nothing toggled. */
export function startChoices(track) {
  const c = {};
  track.steps.forEach((s) => {
    c[s.id] = s.kind === "toggles" ? [] : s.kind === "base" ? null : s.options[0].id;
  });
  return c;
}

/** The chosen base card of a track (e.g. "Online store"), if any. */
export function chosenBase(track, c) {
  const s = track.steps.find((x) => x.kind === "base");
  return s ? s.options.find((o) => o.id === c[s.id]) : null;
}

/** Works out the estimate for a track from its choices. */
export function estimate(track, c) {
  const pick = (s) => s.options.find((o) => o.id === c[s.id]);
  const steps = track.steps;
  const base = chosenBase(track, c);
  const f = { base: 1, month: 1, all: 1 };
  let sizeName = "";
  steps
    .filter((s) => s.kind === "scale")
    .forEach((s) => {
      const o = pick(s);
      if (o) {
        f[s.applies] *= o.factor;
        if (s.applies === "base") {
          sizeName = o.name;
        }
      }
    });
  const pcts = steps.filter((s) => s.kind === "pct").map((s) => [s, pick(s)]);
  const included = base?.includes || [];
  const once = [];
  const month = [];

  if (base) {
    const sized = base.base * f.base * f.all;
    once.push([`${base.name}${sizeName ? ` · ${sizeName}` : ""}`, sized]);
    pcts.filter(([s, o]) => s.on === "base" && o?.pct).forEach(([, o]) => once.push([o.name, sized * o.pct]));
  }
  steps
    .filter((s) => s.kind === "toggles")
    .forEach((s) =>
      s.options
        .filter((o) => c[s.id]?.includes(o.id) && !included.includes(o.id))
        .forEach((o) =>
          (o.per === "month" ? month : once).push([
            o.name,
            o.price * f.all * (o.per === "month" ? f.month : 1),
          ]),
        ),
    );
  const sum = (l) => l.reduce((a, [, v]) => a + v, 0);
  const onceSub = sum(once);
  const monthSub = sum(month);
  pcts.forEach(([s, o]) => {
    if (!o?.pct) {
      return;
    }
    if (s.on === "once" && onceSub) {
      once.push([o.label || o.name, onceSub * o.pct]);
    }
    if (s.on === "month" && monthSub) {
      month.push([`${o.name} discount`, monthSub * o.pct]);
    }
  });

  const round = (v) => Math.round(v / 500) * 500;
  const o2 = once.map(([k, v]) => [k, round(v)]);
  const m2 = month.map(([k, v]) => [k, round(v)]);
  const needs = new Set(o2.length || m2.length ? [track.need] : []);
  steps
    .filter((s) => s.kind === "toggles")
    .forEach((s) => s.options.forEach((o) => o.need && c[s.id]?.includes(o.id) && needs.add(o.need)));
  return { once: o2, month: m2, total: sum(o2), monthTotal: sum(m2), needs: [...needs] };
}

export const money = (v) =>
  `${v < 0 ? "− " : ""}${CURRENCY} ${Math.abs(Math.round(v)).toLocaleString("en-IN")}`;
