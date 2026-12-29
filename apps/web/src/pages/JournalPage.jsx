import { useState } from "react";
import { JOURNAL_CATEGORIES } from "../data/journalCategories.js";
import { POSTS } from "../data/journal.js";
import { PostCard } from "../sections/journal/PostCard.jsx";
import { Go } from "../sections/home/story/Go.jsx";

const STEP = 9; // articles shown at first, and with every "Load more"
const FEATURED = POSTS.find((p) => p.featured) ?? POSTS[0];
const TABS = [
  { name: "All", n: POSTS.length },
  ...JOURNAL_CATEGORIES.map(({ name }) => ({
    name,
    n: POSTS.filter((p) => p.category === name).length,
  })).filter((c) => c.n),
];

/** The Devpers Journal: a short introduction, the featured article, then every article with a filter. */
export function JournalPage({ go }) {
  const [cat, setCat] = useState("All");
  const [max, setMax] = useState(STEP);
  const list = POSTS.filter((p) => (cat === "All" ? p !== FEATURED : p.category === cat));
  return (
    <>
      <section data-flow="" className="tdp-glow tdp-lg-top tdp-jr-top">
        <div>
          <h1>The Devpers Journal</h1>
          <p>
            Clear, practical writing about brands, websites and being found online. For people who run a
            business and want to understand the work before they pay for it.
          </p>
        </div>
      </section>
      <section data-flow="" data-light="" className="tdp-jr">
        <div>
          {FEATURED ? (
            <>
              <div className="tdp-lightpage tdp-jr-filter">
                <h2 className="sr-only">Articles</h2>
                <div className="tdp-wg-tabs" role="group" aria-label="Filter articles by category">
                  {TABS.map(({ name, n }) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={cat === name}
                      className={cat === name ? "on" : ""}
                      onClick={() => {
                        setCat(name);
                        setMax(STEP);
                      }}
                    >
                      {name} <i>{n}</i>
                    </button>
                  ))}
                </div>
              </div>
              {cat === "All" && <PostCard post={FEATURED} go={go} big />}
              <div className="tdp-jr-grid" aria-live="polite">
                {list.slice(0, max).map((p) => (
                  <PostCard post={p} go={go} key={p.slug} />
                ))}
              </div>
              {list.length > max && (
                <button type="button" className="tdp-jr-more" onClick={() => setMax(max + STEP)}>
                  Load more articles
                </button>
              )}
            </>
          ) : (
            <div className="tdp-jr-empty">
              <h2>The first articles are being written.</h2>
              <p>Until then, the projects show how the work is done.</p>
              <Go to="works" go={go}>
                See the work
              </Go>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
