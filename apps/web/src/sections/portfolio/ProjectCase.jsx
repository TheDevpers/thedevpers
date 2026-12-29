import { Fragment, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import { linkLabel, projectLink, WORK_CATEGORIES } from "../../data/projects.js";
import { FONT_MONO } from "../../lib/theme.js";

/** Real pictures of the project, each with a line under it. */
function Shots({ list }) {
  return (
    <div
      className={`grid gap-6 border-b border-black/[0.08] py-10 sm:py-14 ${list.length > 1 ? "md:grid-cols-2" : ""}`}
    >
      {list.map(([src, caption]) => (
        <figure key={src}>
          <img
            src={src}
            alt={caption}
            loading="lazy"
            className="block w-full rounded-[12px] border border-black/[0.08]"
          />
          <figcaption className="mt-3 text-[14.5px] text-[#6b6b72]">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * One project (opens from its picture on the Work page), in the look of a service page (ServiceCase).
 * Everything comes from WORKS in data/projects.js; a part without checked facts is simply not shown.
 */
export function ProjectCase({ work: w, next, onPick, onClose, contactWith }) {
  const [leaving, setLeaving] = useState(false);
  const live = w.category === "websites" ? projectLink(w.name) : "";
  const close = useCallback(() => {
    setLeaving(true);
    setTimeout(onClose, 380);
  }, [onClose]);

  useEffect(() => {
    const de = document.documentElement;
    de.style.overflow = "hidden";
    const key = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => {
      de.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [close]);

  const type = WORK_CATEGORIES.find((c) => c.id === w.category).label;
  const parts = [
    ["Business context", w.background],
    ["The challenge", w.challenge],
    ["The thinking", w.direction],
    ["What The Devpers did", w.did],
    ["Deliverables", w.features],
    ["Final execution", w.built],
    ["The result", w.outcome],
  ].filter(([, v]) => v);
  // the first picture follows the thinking, the others stand together before the result
  const [lead, ...more] = w.shots ?? [];
  const after = { "The thinking": lead && [lead], "Final execution": more.length > 0 && more };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={w.name}
      className={`tdp-cs fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-white text-[#121214] ${leaving ? "out" : ""}`}
    >
      <button
        type="button"
        onClick={close}
        autoFocus
        className="fixed left-4 top-4 z-[5] inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2.5 text-[13px] font-semibold shadow-[0_8px_24px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:bg-white sm:left-6 sm:top-6"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Back to all work
      </button>
      <div className="mx-auto w-full px-5 pb-16 pt-24 sm:px-[6vw] sm:pt-28" style={{ maxWidth: 1500 }}>
        <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.2em] text-[#6b6b72]`}>
          {[w.industry, type, w.year, w.concept ? "Own concept" : "Client project"]
            .filter(Boolean)
            .join(" / ")}
        </p>
        <h2 className="mt-4 text-[clamp(2.4rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          {w.name}
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-[#3f3f46] sm:text-[19px]">
          {w.intro}
        </p>
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 border-b border-[#121214] pb-0.5 text-[15px] font-semibold"
          >
            Visit {linkLabel(live)} <ArrowUpRightIcon className="h-4 w-4" />
          </a>
        )}
        <img
          src={w.image}
          alt={`${w.name}: ${w.kind}`}
          className="mt-10 block w-full rounded-[12px] border border-black/[0.08]"
        />
        {parts.map(([label, v], i) => (
          <Fragment key={label}>
            <section className="grid gap-5 border-b border-black/[0.08] py-10 sm:py-14 md:grid-cols-[1fr_1.15fr]">
              <h3 className={`${FONT_MONO} text-[11px] uppercase tracking-[0.2em] text-[#6b6b72]`}>
                [0{i + 1}] <span className="ml-2">{label}</span>
              </h3>
              {Array.isArray(v) ? (
                <ul className="max-w-[560px] text-[16px] font-medium">
                  {v.map((t) => (
                    <li key={t} className="border-b border-black/[0.08] py-3 first:pt-0 last:border-0">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="max-w-[560px] text-[17px] leading-relaxed text-[#3f3f46]">{v}</p>
              )}
            </section>
            {after[label] && <Shots list={after[label]} />}
          </Fragment>
        ))}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-black/[0.12] pt-10">
          <div>
            <h3 className="text-[clamp(1.8rem,3.6vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.035em]">
              Have a project in mind?
            </h3>
            <p className="mt-3 text-[16px] text-[#52525b]">
              Let&rsquo;s discuss what could be built together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPick(next)}
              className="rounded-full border border-black/20 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-[#121214]"
            >
              Next project: {next.name}
            </button>
            <button
              type="button"
              onClick={() => contactWith?.({ needs: [], message: "" })}
              className="rounded-full bg-[#9b0b38] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#121214]"
            >
              Start a project
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
