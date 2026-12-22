import { useState } from "react";
import { ArrowUpRightIcon, LayoutTemplate, MonitorSmartphone, Palette, PenTool } from "lucide-react";
import { WORKS, WORK_CATEGORIES, linkLabel, projectLink } from "../../data/projects.js";

const ICON = { websites: MonitorSmartphone, uiux: LayoutTemplate, logos: PenTool, branding: Palette };
const LABEL = Object.fromEntries(WORK_CATEGORIES.map((c) => [c.id, c.label]));

function Card({ w }) {
  const Icon = ICON[w.category];
  const live = w.name ? projectLink(w.name) : "";
  const Tag = live ? "a" : "div";
  return (
    <Tag
      {...(live ? { href: live, target: "_blank", rel: "noopener noreferrer", "aria-label": `${w.name}: visit ${linkLabel(live)} (opens in a new tab)` } : {})}
      className={`tdp-wg-card group ${w.name ? "" : "soon"}`}
    >
      <span className="tdp-wg-img">
        {w.image ? (
          <img src={w.image} alt={`${w.name} — ${w.kind}`} loading="lazy" draggable={false} />
        ) : (
          <span className="tdp-wg-ph" aria-hidden="true">
            <Icon strokeWidth={1.5} />
            <span>{w.name ? "Preview soon" : "Coming soon"}</span>
          </span>
        )}
        <span className="tdp-wg-cat">{LABEL[w.category]}</span>
        {w.concept && <span className="tdp-wg-concept">Concept</span>}
      </span>
      <span className="tdp-wg-meta">
        <span>
          <span className="tdp-wg-name">{w.name || "In progress"}</span>
          <span className="tdp-wg-kind">{w.kind}</span>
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

/** Works page: every project, with buttons to show one kind of work at a time. */
export function WorksGallery() {
  const [cat, setCat] = useState("all");
  const tabs = [{ id: "all", label: "All" }, ...WORK_CATEGORIES];
  const list = cat === "all" ? WORKS : WORKS.filter((w) => w.category === cat);
  return (
    <section className="tdp-wg relative z-[2] bg-[#040506] pt-24 text-white sm:pt-32" aria-labelledby="tdp-wg-title">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="tdp-wg-eyebrow">Our work</p>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="tdp-wg-title" className="tdp-wg-title">
            Websites, UI/UX, logos <span>&amp; branding.</span>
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
                  onClick={() => setCat(t.id)}
                  className={cat === t.id ? "on" : ""}
                >
                  {t.label} <i>{n}</i>
                </button>
              );
            })}
          </div>
        </div>
        <div className="tdp-wg-grid" key={cat}>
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
