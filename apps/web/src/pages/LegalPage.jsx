import { NavLink } from "../components/ui/NavLink.jsx";
import { LEGAL, UPDATED } from "../data/legal.js";

const id = (i) => `part-${i + 1}`;

/** Privacy Policy and Terms & Conditions: a dark top, then the text on white with a list of its parts. */
export function LegalPage({ page, go }) {
  const { title, intro, sections } = LEGAL[page];
  const other = page === "privacy" ? "terms" : "privacy";
  const jump = (e, i) => {
    e.preventDefault(); // the address stays clean: # in it means a page (lib/router.js)
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = document.getElementById(id(i));
    h.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    h.focus({ preventScroll: true });
  };
  return (
    <>
      <section data-flow="" className="tdp-glow tdp-lg-top">
        <div>
          <h1>{title}</h1>
          <p>{intro}</p>
          <p className="date">Last updated: {UPDATED}</p>
        </div>
      </section>
      <section data-flow="" data-light="" className="tdp-lg">
        <div>
          <nav aria-label="On this page">
            <b>On this page</b>
            <ol>
              {sections.map(([h], i) => (
                <li key={h}>
                  <a href={`#${id(i)}`} onClick={(e) => jump(e, i)}>
                    {h}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article>
            {sections.map(([h, ...parts], i) => (
              <div key={h}>
                <h2 id={id(i)} tabIndex={-1}>
                  <span>{i + 1}.</span> {h}
                </h2>
                {parts.map((p) =>
                  Array.isArray(p) ? (
                    <ul key={p[0]}>
                      {p.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={p}>{p}</p>
                  ),
                )}
              </div>
            ))}
            <NavLink to={other} go={go} className="tdp-lg-other">
              Read our {LEGAL[other].title}
            </NavLink>
          </article>
        </div>
      </section>
    </>
  );
}
