import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { BrandMark } from "../../components/brand/BrandMark.jsx";
import { SERVICE_GROUPS } from "../../data/serviceGroups.js";
import { SERVICES } from "../../data/services.js";
import { FONT_MONO } from "../../lib/theme.js";
import { SERVICE_PHOTOS } from "./servicePhotos.js";

/** What sits in each numbered section, per service kind. */
const APPROACH = [
  ["Plan", "It starts with your goals and your customers, then a clear plan and a fixed quote."],
  ["Build", "Small steps, real progress every week, and your feedback built into the next step."],
  ["Grow", "After launch it stays fast, safe and up to date, with help to get more from it."],
];

/**
 * Full case-study page for a service (opens when a service tile is clicked):
 * photo hero, numbered sections (What it is / Snapshot / How it works / Our approach),
 * a row of key facts, large real photos, and a floating "Ask us / Next" pill.
 */
export function ServiceCase({ index, onClose, onPick, contactWith }) {
  const s = SERVICES[index];
  const group = SERVICE_GROUPS.find((g) => g.name === s.kind);
  const [p0, p1, p2] = SERVICE_PHOTOS[index];
  const next = (index + 1) % SERVICES.length;
  const scroller = useRef(null);
  const [leaving, setLeaving] = useState(false);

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

  // new service -> back to the top
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [index]);

  // reveal blocks as they scroll into view (inside this overlay)
  useEffect(() => {
    const root = scroller.current;
    if (!root) {
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { root, rootMargin: "0px 0px -8% 0px" },
    );
    root.querySelectorAll(".tdp-cs-rv").forEach((el) => {
      el.classList.remove("in");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [index]);

  const ask = () => contactWith?.({ needs: [group.name], message: `I'd like to talk about ${s.title}.` });

  return (
    <div
      ref={scroller}
      role="dialog"
      aria-modal="true"
      aria-label={s.title}
      className={`tdp-cs fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-white text-[#121214] ${leaving ? "out" : ""}`}
      key={index}
    >
      <button
        type="button"
        onClick={close}
        className="fixed left-4 top-4 z-[5] inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2.5 text-[13px] font-semibold shadow-[0_8px_24px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md transition-colors hover:bg-white sm:left-6 sm:top-6"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Back to services
      </button>

      {/* hero */}
      <header
        className="relative mx-2 mt-2 overflow-hidden rounded-[14px] sm:mx-3 sm:mt-3"
        style={{ height: "min(78svh, 760px)" }}
      >
        <img src={p0} alt="" className="tdp-cs-hero absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.82)_0%,rgba(0,0,0,.45)_38%,rgba(0,0,0,0)_70%)]" />
        <div className="absolute bottom-0 left-0 p-5 sm:p-10">
          <h1 className="tdp-cs-title max-w-[22ch] text-[clamp(1.7rem,3.4vw,3.1rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
            {s.title} — {s.sub.toLowerCase()}.
          </h1>
          <div className="tdp-cs-title mt-4 flex flex-wrap gap-2" style={{ animationDelay: ".15s" }}>
            {[s.kind, s.weeks, "Fixed quote"].map((c) => (
              <span
                key={c}
                className="rounded-full bg-white/18 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md"
                style={{ background: "rgba(255,255,255,.18)" }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto w-full px-5 sm:px-[6vw]" style={{ maxWidth: 1500 }}>
        <Row n={1} label="What it is">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {s.sub}.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#52525b]">{s.desc}</p>
          <button
            type="button"
            onClick={ask}
            className="group mt-6 inline-flex items-center gap-1.5 border-b border-[#121214] pb-0.5 text-[13px] font-semibold"
          >
            {group.cta}{" "}
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </Row>

        {/* key facts */}
        <div className="tdp-cs-rv grid grid-cols-2 gap-y-8 border-y border-black/[0.08] py-10 md:grid-cols-4">
          {[
            [String(s.steps.length), "Steps to launch"],
            [s.weeks, "Typical timeline"],
            ["1", "Team, start to finish"],
            ["0→1", "From idea to live"],
          ].map(([v, l], i) => (
            <div key={l}>
              <div
                className={`text-[clamp(1.9rem,3.6vw,3.2rem)] font-medium leading-none tracking-[-0.04em] ${i === 3 ? "text-[#8F0B36]" : ""}`}
              >
                {v}
              </div>
              <div className={`${FONT_MONO} mt-2 text-[10px] uppercase tracking-[0.18em] text-[#8a8a90]`}>
                {l}
              </div>
            </div>
          ))}
        </div>

        <figure className="tdp-cs-rv mt-16 overflow-hidden rounded-[12px]">
          <img src={p1} alt="" className="aspect-[16/8] w-full object-cover" loading="lazy" />
        </figure>

        <Row n={2} label="Service snapshot">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            Everything you need for {s.title.toLowerCase()}.
          </h2>
          <dl className="mt-7 divide-y divide-black/[0.08] border-y border-black/[0.08] text-[14px]">
            {[
              ["Service", s.title],
              ["Part of", s.kind],
              ["Timeline", s.weeks],
              ["Price", "Fixed quote, agreed up front"],
              ["After launch", "Support, updates and backups"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3">
                <dt className="text-[#8a8a90]">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Row>

        <Row n={3} label="How it works">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {s.steps.length} clear steps. <span className="text-[#8a8a90]">No surprises.</span>
          </h2>
          <ol className="mt-7 space-y-3">
            {s.steps.map(([step, when], i) => (
              <li
                key={step}
                className="flex items-baseline gap-4 border-b border-black/[0.06] pb-3 text-[15px]"
              >
                <span className={`${FONT_MONO} w-7 text-[11px] text-[#8F0B36]`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-medium">{step}</span>
                <span className="text-[13px] text-[#8a8a90]">{when}</span>
              </li>
            ))}
          </ol>
        </Row>

        {/* collage */}
        <div className="tdp-cs-rv grid gap-3 sm:grid-cols-[1.2fr_1fr_0.8fr]">
          {[p2, p0, p1].map((src, i) => (
            <div key={i} className={`overflow-hidden rounded-[12px] ${i === 0 ? "sm:row-span-1" : ""}`}>
              <img src={src} alt="" loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* our approach (black band) */}
      <div className="tdp-glow-still mt-20 text-white">
        <div className="mx-auto w-full px-5 sm:px-[6vw]" style={{ maxWidth: 1500 }}>
          <Row n={4} label="Our approach" dark>
            <h2 className="text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium leading-[1.12] tracking-[-0.03em]">
              From first call to launch — and long after it.
            </h2>
          </Row>
          <div className="grid gap-10 pb-20 md:grid-cols-3">
            {APPROACH.map(([t, d], i) => (
              <div
                key={t}
                className="tdp-cs-rv border-t border-white/15 pt-6"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className={`${FONT_MONO} text-[10.5px] uppercase tracking-[0.2em] text-[#8F0B36]`}>
                  0{i + 1}
                </div>
                <h3 className="mt-3 text-[1.35rem] font-medium tracking-[-0.02em]">{t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/65">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* next service */}
      <button
        type="button"
        onClick={() => onPick(next)}
        className="group relative block h-[46svh] w-full overflow-hidden text-left"
      >
        <img
          src={SERVICE_PHOTOS[next][0]}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-black/45" />
        <span className="absolute bottom-0 left-0 p-6 text-white sm:p-10">
          <span className={`${FONT_MONO} block text-[10.5px] uppercase tracking-[0.22em] text-white/70`}>
            Next service
          </span>
          <span className="mt-2 flex items-center gap-3 text-[clamp(1.8rem,4vw,3.6rem)] font-medium tracking-[-0.03em]">
            {SERVICES[next].title}
            <ArrowRightIcon className="h-8 w-8 transition-transform group-hover:translate-x-2" />
          </span>
        </span>
      </button>
      <div className="h-24" />

      {/* floating pill */}
      <div className="tdp-cs-pill fixed bottom-5 left-1/2 z-[6] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#ececee]/90 p-1 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <button
          type="button"
          onClick={ask}
          className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-[12.5px] font-medium hover:bg-white/70"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#121214] text-[#8F0B36]">
            <BrandMark mono={true} className="h-[11px] w-auto" />
          </span>
          <span className="whitespace-nowrap">
            Ask us<span className="hidden sm:inline"> about {s.title}</span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => onPick(next)}
          className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12.5px] font-semibold shadow-sm"
        >
          Next <ArrowRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/** "[01]  LABEL" on the left of each section */
function Label({ n, children }) {
  return (
    <div className={`${FONT_MONO} text-[10.5px] uppercase tracking-[0.2em] text-[#8a8a90]`}>
      [{String(n).padStart(2, "0")}] <span className="ml-2">{children}</span>
    </div>
  );
}
function Row({ n, label, children, dark = false }) {
  return (
    <section
      className={`tdp-cs-rv grid gap-6 py-16 sm:py-20 md:grid-cols-[1fr_1.15fr] ${dark ? "text-white" : ""}`}
    >
      <Label n={n}>{label}</Label>
      <div className="max-w-[560px]">{children}</div>
    </section>
  );
}
