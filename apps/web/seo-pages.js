import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PAGES } from "./src/data/navigation.js";
import { SEO, SITE_NAME, SITE_URL, pageUrl } from "./src/data/seo.js";
import { EMAIL, INSTAGRAM, PHONES } from "./src/data/contact.js";
import { FAQ } from "./src/data/faq.js";

/** What we offer, for Google's business details. */
const SERVICES = [
  "Website development",
  "Web app development",
  "Online store development",
  "Mobile app development",
  "UI/UX design",
  "Logo design and branding",
  "Digital marketing",
  "Search engine optimisation (SEO)",
  "Cyber security",
  "Cloud hosting",
  "Motion design and video editing",
];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Business details Google reads (shown on the home page). */
function schema() {
  const org = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}#business`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}favicon.png`,
        image: `${SITE_URL}og-image.png`,
        description: SEO.home.description,
        email: EMAIL,
        telephone: PHONES.map((n) => n.replace(/ /g, "-")),
        address: { "@type": "PostalAddress", addressCountry: "NP" },
        areaServed: { "@type": "Country", name: "Nepal" },
        sameAs: INSTAGRAM ? [`https://www.instagram.com/${INSTAGRAM}/`] : [],
        employee: [
          { "@type": "Person", name: "Saugat Rasaily", jobTitle: "Chief Executive Officer" },
          { "@type": "Person", name: "Bishal Poudel Khatri", jobTitle: "Chief Marketing Officer" },
          { "@type": "Person", name: "Kridish Basnet", jobTitle: "Chief Technology Officer" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: SERVICES.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}#website`, name: SITE_NAME, url: SITE_URL, inLanguage: "en" },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(org).replace(/</g, "\\u003c")}</script>`;
}

/** The Services page's Q&A, for Google. */
function faqSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

/** Links to every page, for crawlers that don't run the app (and anyone without JavaScript). */
function fallback(page) {
  const links = PAGES.map((p) => `<li><a href="${pageUrl(p)}">${esc(SEO[p].heading)}</a></li>`).join("");
  return `<noscript><main><h1>${esc(SEO[page].heading)}</h1><p>${esc(SEO[page].description)}</p><nav><ul>${links}</ul></nav></main></noscript>`;
}

function head(page, { index = true } = {}) {
  const m = SEO[page];
  const url = pageUrl(page);
  return [
    `<meta name="robots" content="${index ? "index, follow, max-image-preview:large" : "noindex"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_NP" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}og-image.png" />`,
    page === "home" ? schema() : "",
    page === "services" ? faqSchema() : "",
  ].join("\n    ");
}

function render(base, page, { prefix = "./", index = true } = {}) {
  const m = SEO[page];
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.description)}" />`)
    .replace("</head>", `    ${head(page, { index })}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    ${fallback(page)}`);
  if (prefix !== "./") {
    html = html.replace(/(src|href)="\.\//g, `$1="${prefix}`);
  }
  return html;
}

/**
 * After the build: give every page its own real address (dist/services/index.html …) with
 * its own title, description and share tags, plus sitemap.xml, robots.txt and a 404 page.
 */
export const seoPages = {
  name: "tdp-seo-pages",
  apply: "build",
  closeBundle() {
    const dist = join(process.cwd(), "dist");
    const base = readFileSync(join(dist, "index.html"), "utf8");
    writeFileSync(join(dist, "index.html"), render(base, "home"));
    for (const p of PAGES.filter((x) => x !== "home")) {
      mkdirSync(join(dist, p), { recursive: true });
      writeFileSync(join(dist, p, "index.html"), render(base, p, { prefix: "../" }));
    }
    // old addresses that moved: send visitors (and Google) to the new page
    for (const [from, to] of Object.entries({ team: "about", process: "home" })) {
      const url = to === "home" ? "../" : `../${to}/`;
      mkdirSync(join(dist, from), { recursive: true });
      writeFileSync(
        join(dist, from, "index.html"),
        `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><title>${esc(SEO[to].title)}</title><link rel="canonical" href="${pageUrl(to)}" /><meta name="robots" content="noindex" /><meta http-equiv="refresh" content="0; url=${url}" /></head><body><a href="${url}">${esc(SEO[to].heading)}</a></body></html>\n`,
      );
    }
    // GitHub Pages shows 404.html for unknown addresses; it may be at any depth, so links are absolute
    writeFileSync(
      join(dist, "404.html"),
      render(base, "home", { prefix: new URL(SITE_URL).pathname, index: false }),
    );
    const today = new Date().toISOString().slice(0, 10);
    const urls = PAGES.map(
      (p) =>
        `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod><priority>${p === "home" ? "1.0" : p === "privacy" || p === "terms" ? "0.2" : "0.8"}</priority></url>`,
    ).join("\n");
    writeFileSync(
      join(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
    writeFileSync(
      join(dist, "robots.txt"),
      `User-agent: *\nAllow: /\nDisallow: /email/\n\nSitemap: ${SITE_URL}sitemap.xml\n`,
    );
  },
};
