import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { imagePath, readPosts, withDrafts } from "./journal.js";
import { PAGES } from "./src/data/navigation.js";
import { SEO, SITE_NAME, SITE_URL, pageUrl, postSeo } from "./src/data/seo.js";
import { EMAIL, INSTAGRAM, PHONES } from "./src/data/contact.js";
import { FAQ } from "./src/data/faq.js";
import { SERVICE_GROUPS } from "./src/data/serviceGroups.js";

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
  "Cybersecurity",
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

const ld = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
const postUrl = (p) => pageUrl(`journal/${p.slug}`);
/** The picture of an article under a name that stays the same, for shared links. */
const shareName = (p) => `share${extname(p.images[0]).toLowerCase()}`;
const publisher = {
  "@type": "Organization",
  "@id": `${SITE_URL}#business`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}favicon.png` },
};

/** The details of an article that search engines read. */
function articleSchema(p) {
  return ld({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: p.title,
        description: p.description,
        image: [`${postUrl(p)}${shareName(p)}`],
        datePublished: p.date,
        dateModified: p.updated || p.date,
        articleSection: p.category,
        wordCount: p.words,
        inLanguage: "en",
        author:
          p.author === SITE_NAME
            ? { "@type": "Organization", name: SITE_NAME, url: SITE_URL }
            : { "@type": "Person", name: p.author, url: pageUrl("about") },
        publisher,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl(p) },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: SEO.journal.heading, item: pageUrl("journal") },
          { "@type": "ListItem", position: 3, name: p.title, item: postUrl(p) },
        ],
      },
    ],
  });
}

function blogSchema(posts) {
  return ld({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: SEO.journal.heading,
    url: pageUrl("journal"),
    description: SEO.journal.description,
    inLanguage: "en",
    publisher,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: postUrl(p),
      datePublished: p.date,
    })),
  });
}

/** Where a page sits: Home > Services. */
const crumbs = (page) =>
  ld({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: CRUMB[page] ?? page[0].toUpperCase() + page.slice(1),
        item: pageUrl(page),
      },
    ],
  });
const CRUMB = {
  works: "Work",
  journal: "The Devpers Journal",
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
};

/** The five services, for the Services page. */
const serviceSchema = () =>
  ld({
    "@context": "https://schema.org",
    "@graph": SERVICE_GROUPS.map((g) => ({
      "@type": "Service",
      name: g.name,
      description: g.answer,
      url: pageUrl("services"),
      areaServed: { "@type": "Country", name: "Nepal" },
      provider: {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}#business`,
        name: SITE_NAME,
        url: SITE_URL,
      },
    })),
  });

/** An article for readers without JavaScript. */
function articleText(p) {
  const html = p.html
    .replace(/%%IMG:0%%/g, `${postUrl(p)}${shareName(p)}`)
    .replace(/<figure>.*?%%IMG:.*?<\/figure>/g, "")
    .replace(/%%PAGE:([^%]+)%%/g, (_, page) => pageUrl(page));
  return `<article><h1>${esc(p.title)}</h1><p>By ${esc(p.author)}, ${p.date}</p>${html}</article>`;
}

/** Links to every page, for crawlers that don't run the app (and anyone without JavaScript). */
function fallback(page, posts, post) {
  const links = PAGES.filter((p) => p !== "journal" || posts.length)
    .map((p) => `<li><a href="${pageUrl(p)}">${esc(SEO[p].heading)}</a></li>`)
    .join("");
  const list =
    page === "journal" ? posts.map((p) => `<li><a href="${postUrl(p)}">${esc(p.title)}</a></li>`) : [];
  const text = post
    ? articleText(post)
    : `<h1>${esc(SEO[page].heading)}</h1><p>${esc(SEO[page].description)}</p>`;
  return `<noscript><main>${text}<nav><ul>${list.join("")}${links}</ul></nav></main></noscript>`;
}

function head(page, { index = true, posts, post }) {
  const m = post ? postSeo(post) : SEO[page];
  const url = pageUrl(page);
  const image = post ? `${url}${shareName(post)}` : `${SITE_URL}og-image.png`;
  const size = post ? post.imageSize : { width: 1200, height: 630 };
  return [
    `<meta name="robots" content="${index ? "index, follow, max-image-preview:large" : "noindex"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${post ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_NP" />`,
    `<meta property="og:title" content="${esc(post?.title ?? m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    size && `<meta property="og:image:width" content="${size.width}" />`,
    size && `<meta property="og:image:height" content="${size.height}" />`,
    post && `<meta property="og:image:alt" content="${esc(post.imageAlt)}" />`,
    post && `<meta property="article:published_time" content="${post.date}" />`,
    post && `<meta property="article:modified_time" content="${post.updated || post.date}" />`,
    post && `<meta property="article:section" content="${esc(post.category)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(post?.title ?? m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    page === "home" ? schema() : "",
    page === "services" ? faqSchema() : "",
    page === "services" ? serviceSchema() : "",
    page !== "home" && !post && index ? crumbs(page) : "",
    page === "journal" && posts.length ? blogSchema(posts) : "",
    post && articleSchema(post),
  ]
    .filter(Boolean)
    .join("\n    ");
}

function render(base, page, { prefix = "./", index = true, posts = [], post } = {}) {
  const m = post ? postSeo(post) : SEO[page];
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.description)}" />`)
    .replace("</head>", `    ${head(page, { index, posts, post })}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    ${fallback(page, posts, post)}`);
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
    const posts = readPosts({ drafts: withDrafts() });
    writeFileSync(join(dist, "index.html"), render(base, "home", { posts }));
    for (const p of PAGES.filter((x) => x !== "home")) {
      mkdirSync(join(dist, p), { recursive: true });
      writeFileSync(
        join(dist, p, "index.html"),
        render(base, p, { prefix: "../", posts, index: p !== "journal" || posts.length > 0 }),
      );
    }
    for (const p of posts) {
      const folder = join(dist, "journal", p.slug);
      mkdirSync(folder, { recursive: true });
      copyFileSync(imagePath(p.images[0]), join(folder, shareName(p)));
      writeFileSync(
        join(folder, "index.html"),
        render(base, `journal/${p.slug}`, { prefix: "../../", posts, post: p, index: !p.draft }),
      );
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
      render(base, "home", { prefix: new URL(SITE_URL).pathname, index: false, posts }),
    );
    const today = new Date().toISOString().slice(0, 10);
    const urls = PAGES.filter((p) => p !== "journal" || posts.length)
      .map(
        (p) =>
          `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod><priority>${p === "home" ? "1.0" : p === "privacy" || p === "terms" ? "0.2" : "0.8"}</priority></url>`,
      )
      .concat(
        posts.map(
          (p) =>
            `  <url><loc>${postUrl(p)}</loc><lastmod>${p.updated || p.date}</lastmod><priority>0.7</priority></url>`,
        ),
      )
      .join("\n");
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
