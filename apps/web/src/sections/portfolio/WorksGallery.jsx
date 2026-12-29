import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { WORKS, WORK_CATEGORIES } from "../../data/projects.js";
import { ProjectCase } from "./ProjectCase.jsx";

const LABEL = Object.fromEntries(WORK_CATEGORIES.map((c) => [c.id, c.label]));

function Card({ w, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(w)}
      className={`tdp-wg-card group w-full text-left ${w.soon ? "soon" : ""}`}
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
          <span className="tdp-wg-industry">
            {w.industry}
            {w.soon && " · In progress"}
          </span>
          <span className="tdp-wg-kind">{w.kind}</span>
          <span className="tdp-wg-view">View project</span>
        </span>
        <span className="tdp-wg-go" aria-hidden="true">
          <ArrowRightIcon />
        </span>
      </span>
    </button>
  );
}

/**
 * Works page: every project, with buttons to show one kind of work at a time.
 * The title and buttons stay at the top (with the logo and menu) while the projects scroll up and
 * disappear under them; when the projects are finished the title leaves and the footer follows.
 */
export function WorksGallery({ contactWith }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState(null);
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
  const tabs = [{ id: "all", label: "All work" }, ...WORK_CATEGORIES];
  const list = cat === "all" ? WORKS : WORKS.filter((w) => w.category === cat);
  return (
    <section ref={sec} className="tdp-wg tdp-onnodes relative z-[2]" aria-labelledby="tdp-wg-title">
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div ref={head} className="tdp-wg-head">
          <p className="tdp-wg-eyebrow">Selected projects</p>
          <div className="mt-3 flex flex-col gap-5 sm:mt-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="tdp-wg-title" className="tdp-wg-title">
              Websites <span>&amp; branding.</span>
            </h2>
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
              <Card w={w} onOpen={setOpen} />
            </div>
          ))}
        </div>
      </div>
      {open && <ProjectCase work={open} onClose={() => setOpen(null)} contactWith={contactWith} />}
    </section>
  );
}
