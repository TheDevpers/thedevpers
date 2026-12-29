import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import { JOURNAL_CATEGORIES } from "./src/data/journalCategories.js";
import { PAGES } from "./src/data/navigation.js";

/**
 * The Devpers Journal: every article is one text file in content/journal (how to write one: the README there).
 * This file reads them for the website (`virtual:journal`) and for the build (seo-pages.js). Only articles with
 * `published: yes` are built. While working on the site (npm run dev), or with JOURNAL_DRAFTS=1, the others show too.
 */
const DIR = join(fileURLToPath(new URL(".", import.meta.url)), "content", "journal");
const IMAGES = join(DIR, "images");
const NEEDED = ["title", "description", "category", "author", "date", "image", "imageAlt"];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (html) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Width and height of a JPG, so the page keeps its place while pictures load. */
function jpgSize(file) {
  const b = readFileSync(file);
  for (let i = 2; b[0] === 0xff && b[1] === 0xd8 && i < b.length - 9; ) {
    const mark = b[i + 1];
    if (mark >= 0xc0 && mark <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mark)) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

function read(file, slugs) {
  const slug = basename(file, ".md");
  const stop = (why) => {
    throw new Error(`Journal article "${file}": ${why}`);
  };
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    stop("the file name becomes the address, so use small letters, numbers and dashes only.");
  }
  const parts = readFileSync(join(DIR, file), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!parts) {
    stop("it must start with the details between two lines of ---.");
  }
  const m = Object.fromEntries(
    parts[1]
      .split("\n")
      .filter((l) => l.includes(":") && !l.startsWith("#"))
      .map((l) => [
        l.slice(0, l.indexOf(":")).trim(),
        l
          .slice(l.indexOf(":") + 1)
          .trim()
          .replace(/^"(.*)"$/, "$1"),
      ]),
  );
  const missing = NEEDED.filter((k) => !m[k]);
  if (missing.length) {
    stop(`please fill in: ${missing.join(", ")}.`);
  }
  if (!JOURNAL_CATEGORIES.some((c) => c.name === m.category)) {
    stop(`"${m.category}" is not a category. Use: ${JOURNAL_CATEGORIES.map((c) => c.name).join(", ")}.`);
  }
  for (const k of ["date", "updated"]) {
    if (m[k] && !(/^\d{4}-\d\d-\d\d$/.test(m[k]) && !Number.isNaN(Date.parse(m[k])))) {
      stop(`write the ${k} like 2026-12-29.`);
    }
  }
  const images = []; // files in images/, the first one is the main picture
  const image = (name) => {
    if (basename(name) !== name || !/\.(jpe?g|png|webp)$/i.test(name) || !existsSync(join(IMAGES, name))) {
      stop(`there is no picture "${name}" in content/journal/images.`);
    }
    if (!images.includes(name)) {
      images.push(name);
    }
    return images.indexOf(name);
  };
  image(m.image);

  const md = new Marked({
    renderer: {
      // the title is the only h1 on the page
      heading({ tokens, depth }) {
        const h = Math.min(Math.max(depth, 2), 4);
        return `<h${h}>${this.parser.parseInline(tokens)}</h${h}>\n`;
      },
      paragraph({ tokens }) {
        const inside = this.parser.parseInline(tokens);
        return tokens.length === 1 && tokens[0].type === "image" ? inside : `<p>${inside}</p>\n`;
      },
      image({ href, title, text }) {
        const at = image(href);
        const size = jpgSize(join(IMAGES, href));
        const wh = size ? ` width="${size.width}" height="${size.height}"` : "";
        const under = title ? `<figcaption>${esc(title)}</figcaption>` : "";
        return `<figure><img src="%%IMG:${at}%%" alt="${esc(text)}"${wh} loading="lazy" decoding="async" />${under}</figure>\n`;
      },
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens);
        const own = href.match(/^\/([a-z0-9/-]*?)\/?(?:#([\w-]+))?$/);
        if (own) {
          const page = own[1] || "home";
          if (!PAGES.includes(page) && !slugs.includes(page.replace(/^journal\//, ""))) {
            stop(`the link "${href}" goes to a page that does not exist.`);
          }
          return `<a href="%%PAGE:${page}%%" data-go="${page}"${own[2] ? ` data-part="${own[2]}"` : ""}>${text}</a>`;
        }
        if (!/^(https:\/\/|mailto:|tel:)/.test(href)) {
          stop(`the link "${href}" must start with https:// (or / for a page of this website).`);
        }
        return href.startsWith("https")
          ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${esc(href)}">${text}</a>`;
      },
      html: ({ text }) => esc(text), // code typed into an article is shown, never run
    },
  });
  const html = md.parse(parts[2]);
  const words = plain(html).split(" ").length;
  return {
    slug,
    title: m.title,
    description: m.description,
    category: m.category,
    author: m.author,
    date: m.date,
    updated: m.updated || "",
    imageAlt: m.imageAlt,
    imageCaption: m.imageCaption || "",
    imageSize: jpgSize(join(IMAGES, m.image)),
    featured: m.featured === "yes",
    draft: m.published !== "yes",
    minutes: Math.max(1, Math.round(words / 200)),
    words,
    html,
    images,
  };
}

/** Every article to show, newest first. */
export function readPosts({ drafts = false } = {}) {
  const files = readdirSync(DIR).filter((f) => f.endsWith(".md") && f !== "README.md" && !f.startsWith("_"));
  const all = files.map((f) =>
    read(
      f,
      files.map((x) => basename(x, ".md")),
    ),
  );
  const shown = all.filter((p) => drafts || !p.draft);
  for (const p of shown) {
    for (const [, slug] of p.html.matchAll(/%%PAGE:journal\/([a-z0-9-]+)%%/g)) {
      if (!shown.some((x) => x.slug === slug)) {
        throw new Error(`Journal article "${p.slug}.md" links to "${slug}", which is not published.`);
      }
    }
  }
  return shown.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const imagePath = (name) => join(IMAGES, name);
export const withDrafts = () => process.env.JOURNAL_DRAFTS === "1";

const ID = "virtual:journal";
let drafts = false;

export const journal = {
  name: "tdp-journal",
  config(_, { command }) {
    drafts = command === "serve" || withDrafts();
    // no article yet: the menu, the footer and Home leave the Journal out (data/navigation.js)
    return { define: { __HAS_JOURNAL__: JSON.stringify(readPosts({ drafts }).length > 0) } };
  },
  resolveId: (id) => (id === ID ? `\0${ID}` : null),
  load(id) {
    if (id !== `\0${ID}`) {
      return null;
    }
    const posts = readPosts({ drafts });
    const names = [...new Set(posts.flatMap((p) => p.images))];
    const imports = names.map(
      (n, i) => `import i${i} from ${JSON.stringify(`/content/journal/images/${n}`)};`,
    );
    const items = posts.map(
      ({ images, ...p }) =>
        `{ ...${JSON.stringify(p)}, images: [${images.map((n) => `i${names.indexOf(n)}`).join(", ")}] }`,
    );
    return `${imports.join("\n")}\nexport default [${items.join(",\n")}];`;
  },
  configureServer(server) {
    server.watcher.add(DIR);
    server.watcher.on("all", (_, file) => {
      const mod = resolve(file).startsWith(DIR) && server.moduleGraph.getModuleById(`\0${ID}`);
      if (mod) {
        server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      }
    });
  },
};
