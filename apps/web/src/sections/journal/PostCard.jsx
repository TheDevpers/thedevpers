import { NavLink } from "../../components/ui/NavLink.jsx";
import { niceDate, postPage } from "../../data/journal.js";

/** "4 min read", and a mark on articles that are not published yet (only seen while working on the site). */
export const ReadTime = ({ post }) => (
  <>
    {post.minutes} min read{post.draft && <b className="tdp-jr-draft">Draft</b>}
  </>
);

/** An article in a list: picture, category, title, short text, date and reading time. `big`: the featured one. */
export function PostCard({ post, go, big = false, level: H = "h3" }) {
  return (
    <article className={`tdp-jr-card ${big ? "big" : ""}`}>
      <NavLink to={postPage(post)} go={go}>
        <span className="pic">
          <img src={post.images[0]} alt={post.imageAlt} loading={big ? "eager" : "lazy"} decoding="async" />
        </span>
        <span className="txt">
          <span className="cat">{post.category}</span>
          <H>{post.title}</H>
          <span className="sum">{post.description}</span>
          <span className="meta">
            <time dateTime={post.date}>{niceDate(post.date)}</time> · <ReadTime post={post} />
          </span>
          <span className="read">Read article</span>
        </span>
      </NavLink>
    </article>
  );
}
