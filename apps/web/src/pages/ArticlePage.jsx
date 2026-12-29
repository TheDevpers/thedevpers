import { useMemo } from "react";
import { ArrowLeftIcon } from "lucide-react";
import { NavLink } from "../components/ui/NavLink.jsx";
import { categoryOf, niceDate, postHtml, related } from "../data/journal.js";
import { Go } from "../sections/home/story/Go.jsx";
import { PostCard, ReadTime } from "../sections/journal/PostCard.jsx";

/** One article of the Journal: title on black, the text on white, what to read next and a way to get in touch. */
export function ArticlePage({ post, go }) {
  const html = useMemo(() => ({ __html: postHtml(post) }), [post]); // our own files, checked in journal.js
  const more = related(post);
  const cat = categoryOf(post);
  // links to other pages of the site open like every other link here
  const follow = (e) => {
    const a = e.target.closest("a[data-go]");
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      go(a.dataset.go, a.dataset.part);
    }
  };
  return (
    <>
      <section data-flow="" className="tdp-glow tdp-lg-top tdp-jr-title">
        <div>
          <NavLink to="journal" go={go} className="back">
            <ArrowLeftIcon /> The Devpers Journal
          </NavLink>
          <span className="cat">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.description}</p>
          <p className="date">
            By {post.author} · <time dateTime={post.date}>{niceDate(post.date)}</time> ·{" "}
            <ReadTime post={post} />
            {post.updated && (
              <>
                {" "}
                · Updated <time dateTime={post.updated}>{niceDate(post.updated)}</time>
              </>
            )}
          </p>
        </div>
      </section>
      <section data-flow="" data-light="" className="tdp-jr">
        <div>
          <article>
            <figure className="tdp-jr-main">
              <img src={post.images[0]} alt={post.imageAlt} {...post.imageSize} decoding="async" />
              {post.imageCaption && <figcaption>{post.imageCaption}</figcaption>}
            </figure>
            <div className="tdp-jr-text" onClick={follow} dangerouslySetInnerHTML={html} />
          </article>
          {more.length > 0 && (
            <aside className="tdp-jr-next" aria-labelledby="read-next">
              <h2 id="read-next">Read next</h2>
              <div className="tdp-jr-grid">
                {more.map((p) => (
                  <PostCard post={p} go={go} key={p.slug} />
                ))}
              </div>
            </aside>
          )}
        </div>
      </section>
      <section data-flow="" className="tdp-glow tdp-jr-ask">
        <div>
          <h2>{cat.ask}</h2>
          <p>{cat.text}</p>
          <div className="hs-btns">
            <Go to="contact" go={go} solid>
              Start a conversation
            </Go>
            <Go to="services" part={cat.service} go={go}>
              {cat.label}
            </Go>
          </div>
        </div>
      </section>
    </>
  );
}
