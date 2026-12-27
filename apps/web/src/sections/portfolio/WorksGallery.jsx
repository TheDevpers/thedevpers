import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { NodeField } from "../../components/ui/NodeField.jsx";
import { WORKS, WORK_CATEGORIES, linkLabel, projectLink } from "../../data/projects.js";

const LABEL = Object.fromEntries(WORK_CATEGORIES.map((c) => [c.id, c.label]));

function Card({ w }) {
  const live = w.category === "websites" ? projectLink(w.name) : "";
  const Tag = live ? "a" : "div";
  return (
    <Tag
      {...(live
        ? {
            href: live,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": `${w.name}: visit ${linkLabel(live)} (opens in a new tab)`,
          }
        : {})}
      className={`tdp-wg-card group ${w.soon ? "soon" : ""}`}
    >
      <span className="tdp-wg-img">
        {w.image ? (
          <img src={w.image} alt={`${w.name} — ${w.kind}`} loading="lazy" draggable={false} />
        ) : (
          <span className="tdp-wg-ph" aria-hidden="true">
            <span>{w.name}</span>
          </span>
        )}
        <span className="tdp-wg-cat">{LABEL[w.category]}</span>
        {w.concept && <span className="tdp-wg-concept">Concept</span>}
      </span>
      <span className="tdp-wg-meta">
        <span>
          <span className="tdp-wg-name">{w.name}</span>
          <span className="tdp-wg-kind">{w.soon ? `${w.kind} · In progress` : w.kind}</span>
        </span>
        {live && (
          <span className="tdp-wg-go" aria-hidden="true">
            <ArrowUpRightIcon />
          </span>
        )}
      </span>
    </Tag>
  );
}

/**
 * Works page: every project, with buttons to show one kind of work at a time.
 * The title and buttons stay at the top (with the logo and menu) while the projects scroll up and
 * disappear under them; when the projects are finished the title leaves and the footer follows.
 */
export function WorksGallery() {
  const [cat, setCat] = useState("all");
  const sec = useRef(null);
  const head = useRef(null);
  const grid = useRef(null);
  useEffect(() => {
    const upd = () => {
      const h = head.current;
      const g = grid.current;
      if (!h || !g) {
        return;
      }
      // hide the part of the projects that is behind the title, so the background shows there
      const cut = h.getBoundingClientRect().bottom - g.getBoundingClientRect().top;
      g.style.setProperty("--cut", `${Math.max(0, cut)}px`);
      // projects finished: fade the title before the footer pushes it under the logo
      const room = sec.current.getBoundingClientRect().bottom - h.offsetHeight;
      const fade = Math.min(1, Math.max(0, room / 90));
      h.style.opacity = String(fade);
      h.style.visibility = fade === 0 ? "hidden" : "";
    };
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(sec.current);
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", upd);
      window.removeEventListener("resize", upd);
    };
  }, [cat]);
  const show = (id) => {
    setCat(id);
    // already scrolled into the list: start the new one from its first project
    const top = sec.current.getBoundingClientRect().top;
    if (top < 0) {
      window.scrollTo({ top: window.scrollY + top, behavior: "instant" });
    }
  };
  const tabs = [{ id: "all", label: "All" }, ...WORK_CATEGORIES];
  const list = cat === "all" ? WORKS : WORKS.filter((w) => w.category === cat);
  return (
    <section ref={sec} className="tdp-wg relative z-[2] tdp-glow text-white" aria-labelledby="tdp-wg-title">
      <NodeField className="pinned" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div ref={head} className="tdp-wg-head">
          <p className="tdp-wg-eyebrow">Our work</p>
          <div className="mt-3 flex flex-col gap-5 sm:mt-4 lg:flex-row lg:items-end lg:justify-between">
            <h1 id="tdp-wg-title" className="tdp-wg-title">
              Websites <span>&amp; branding.</span>
            </h1>
            <div className="tdp-wg-tabs" role="tablist" aria-label="Kind of work">
              {tabs.map((t) => {
                const n = t.id === "all" ? WORKS.length : WORKS.filter((w) => w.category === t.id).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={cat === t.id}
                    onClick={() => show(t.id)}
                    className={cat === t.id ? "on" : ""}
                  >
                    {t.label} <i>{n}</i>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div ref={grid} className="tdp-wg-grid" key={cat}>
          {list.map((w, i) => (
            <div key={`${w.category}-${i}`} className="tdp-wg-cell" style={{ "--i": i }}>
              <Card w={w} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
