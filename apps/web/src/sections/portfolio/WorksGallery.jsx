import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRightIcon } from "lucide-react";
import { WORKS, WORK_CATEGORIES, workId, takeAskedWork } from "../../data/projects.js";
import { ProjectCase } from "./ProjectCase.jsx";

gsap.registerPlugin(Flip);

const KIND = Object.fromEntries(WORK_CATEGORIES.map((c) => [c.id, c.one]));
const FILTERS = [{ id: "all", label: "All" }, ...WORK_CATEGORIES].map((c) => ({
  ...c,
  n: c.id === "all" ? WORKS.length : WORKS.filter((w) => w.category === c.id).length,
}));
const WIDE = "(min-width: 760px)";
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fills the columns one project at a time: the next one goes where there is the most room. */
function columns(list, n) {
  const cols = Array.from({ length: n }, () => ({ h: 0, works: [] }));
  list.forEach((w) => {
    const c = cols.reduce((a, b) => (b.h < a.h - 0.01 ? b : a));
    c.works.push(w);
    c.h += 1 / w.shape;
  });
  return cols.map((c) => c.works);
}

const kindOf = (w) => (w.concept ? `${KIND[w.category]} · Own concept` : KIND[w.category]);

function Card({ w, row, first, onOpen }) {
  return (
    <button
      type="button"
      className={row ? "tdp-wk-row" : "tdp-wk-card"}
      onClick={() => onOpen(w)}
      aria-label={`${w.name}, ${kindOf(w)}: open the project`}
    >
      <span className="pic" data-flip-id={workId(w)} style={row ? undefined : { aspectRatio: w.shape }}>
        <img src={w.cover} alt="" loading={first ? "eager" : "lazy"} decoding="async" draggable={false} />
      </span>
      <span className={`txt ${w.ink ?? ""}`}>
        <span className="name">[ {w.name} ]</span>
        <span className="kind">{kindOf(w)}</span>
      </span>
      {row && (
        <>
          <span className="about">{w.kind}</span>
          <ArrowUpRightIcon aria-hidden="true" />
        </>
      )}
    </button>
  );
}

/**
 * Work page: the word WORK stands still at the top while the projects slide over it. The visitor
 * chooses how to see them (big, small or as a list) and which kind; the pictures move to their new place.
 */
export function WorksGallery({ contactWith }) {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  const [view, setView] = useState("first");
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState(null);
  const box = useRef(null);
  const was = useRef(null);

  // another page asked for one project
  useEffect(() => {
    const w = takeAskedWork();
    if (w) {
      setOpen(w);
    }
  }, []);

  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  // the pictures travel from where they were to where they are now
  useLayoutEffect(() => {
    if (!was.current) {
      return;
    }
    const pics = box.current.querySelectorAll(".pic");
    const words = box.current.querySelectorAll(".txt, .about, svg");
    const run = Flip.from(was.current, {
      targets: pics,
      duration: 0.8,
      ease: "power3.inOut",
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.25 }),
    });
    const fade = gsap.fromTo(
      words,
      { opacity: 0 },
      { opacity: 1, duration: 0.4, delay: 0.55, clearProps: "opacity" },
    );
    was.current = null;
    return () => {
      run.progress(1);
      fade.progress(1);
    };
  }, [view, cat]);

  const change = (set, to) => {
    if (!calm()) {
      was.current = Flip.getState(box.current.querySelectorAll(".pic"));
    }
    set(to);
  };

  const list = cat === "all" ? WORKS : WORKS.filter((w) => w.category === cat);
  const views = [
    ["first", wide ? "Grid 3" : "Grid 1", wide ? 3 : 1],
    ["second", "Grid 2", 2],
    ["list", "List", 0],
  ];
  const n = views.find((v) => v[0] === view)[2];
  return (
    <section className="tdp-wk" aria-labelledby="tdp-wk-title">
      <h1 id="tdp-wk-title" className="tdp-wk-word">
        Work
      </h1>
      <div className="tdp-wk-bar">
        <div role="group" aria-label="How to show the projects">
          {views.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => view !== id && change(setView, id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Kind of work">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={cat === f.id}
              onClick={() => cat !== f.id && change(setCat, f.id)}
            >
              {f.label} <sup>{f.n}</sup>
            </button>
          ))}
        </div>
      </div>
      <div ref={box} className={n ? `tdp-wk-grid n${n}` : "tdp-wk-list"}>
        {n
          ? columns(list, n).map((works, i) => (
              <div key={i}>
                {works.map((w, j) => (
                  <Card key={workId(w)} w={w} first={!j} onOpen={setOpen} />
                ))}
              </div>
            ))
          : list.map((w) => <Card key={workId(w)} w={w} row onOpen={setOpen} />)}
      </div>
      {open && (
        <ProjectCase
          key={workId(open)}
          work={open}
          next={WORKS[(WORKS.indexOf(open) + 1) % WORKS.length]}
          onPick={setOpen}
          onClose={() => setOpen(null)}
          contactWith={contactWith}
        />
      )}
    </section>
  );
}
