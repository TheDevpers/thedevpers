import { Go } from "../home/story/Go.jsx";
import { POSTS } from "../../data/journal.js";
import { PostCard } from "./PostCard.jsx";

/** Home, after the projects: the three newest articles of the Journal. Nothing while there are none. */
export function JournalPreview({ go }) {
  return (
    POSTS.length > 0 && (
      <section className="hs-sec tdp-jr-home" data-flow="">
        <div className="hs-text">
          <p className="hs-eb">The Devpers Journal</p>
          <h2>
            Worth reading <em>before you build.</em>
          </h2>
          <p>Short, practical articles about brands, websites and being found online.</p>
        </div>
        <div className="tdp-jr-grid">
          {POSTS.slice(0, 3).map((p) => (
            <PostCard post={p} go={go} key={p.slug} />
          ))}
        </div>
        <Go to="journal" go={go}>
          Explore the Journal
        </Go>
      </section>
    )
  );
}
