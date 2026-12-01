import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, SparklesIcon } from "lucide-react";
import { PROJECTS, PROJECT_ICONS, PROJECT_STORIES } from "../../data/projects.js";
import { clamp01 } from "../../lib/math.js";
import { BTN, FONT_DISPLAY, FONT_MONO, GRADIENT_BG } from "../../lib/theme.js";
import { RingCardBack } from "./RingCard.jsx";
export function ProjectDetail({ index, onClose, onPick, go }) {
  const r = PROJECTS[index];
  const _Component23 = PROJECT_ICONS[r.name] || SparklesIcon;
  const s = useRef(null);
  const u = useRef(null);
  const [i, d] = useState(false);
  const g = (index + 1) % PROJECTS.length;
  const c = useCallback(() => {
    d(true);
    setTimeout(onClose, 380);
  }, [onClose]);
  useEffect(() => {
    const v = document.documentElement;
    v.style.overflow = "hidden";
    const h = (w) => w.key === "Escape" && c();
    window.addEventListener("keydown", h);
    return () => {
      v.style.overflow = "";
      window.removeEventListener("keydown", h);
    };
  }, [c]);
  useEffect(() => {
    const v = s.current;
    if (!v) {
      return;
    }
    v.scrollTop = 0;
    const h = () => {
      const w = u.current;
      if (!w) {
        return;
      }
      const A = clamp01(v.scrollTop / v.clientHeight);
      w.style.transform = `translateY(${-A * v.clientHeight * 0.9}px) rotate(${A * -22}deg) scale(${1 - A * 0.25})`;
    };
    h();
    v.addEventListener("scroll", h, {
      passive: true,
    });
    return () => v.removeEventListener("scroll", h);
  }, [index]);
  const x = r.name.toUpperCase().split(" ");
  return (
    <div
      ref={s}
      role="dialog"
      aria-modal="true"
      aria-label={r.name}
      className={`tdp-bg fixed inset-0 z-[80] overflow-y-auto font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] text-[#F4F4F5] antialiased overscroll-contain transition-opacity duration-300 ${i ? "opacity-0" : "motion-safe:animate-[tdp-fade_.4s_ease]"}`}
    >
      <button
        type="button"
        onClick={c}
        className="fixed left-4 top-4 z-[5] flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] backdrop-blur-xl transition-colors hover:bg-white/[0.12] sm:left-6 sm:top-6"
      >
        <ArrowLeftIcon className="h-4 w-4" /> All projects
      </button>
      <section className="relative h-[100svh] overflow-hidden" key={index}>
        <h2
          className={`${FONT_DISPLAY} absolute inset-x-0 top-[22%] px-4 text-center text-[clamp(2.6rem,10vw,9rem)] font-semibold leading-[0.95] tracking-[-0.04em] sm:top-[16%]`}
        >
          {x.map((v, h) => (
            <span className="mx-[0.12em] inline-flex overflow-hidden pb-[0.08em]" key={h}>
              {v.split("").map((w, A) => (
                <span
                  className="inline-block bg-gradient-to-b from-[#FFFFFF] to-[#FFFFFF] bg-clip-text text-transparent motion-safe:animate-[tdp-line_.8s_cubic-bezier(.2,.8,.2,1)_both]"
                  style={{
                    animationDelay: `${0.15 + (h * 6 + A) * 0.04}s`,
                  }}
                  key={A}
                >
                  {w}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <div className="absolute bottom-[30%] left-4 max-w-[9rem] text-sm leading-snug text-[#D4D4D8] sm:bottom-[24%] sm:left-10 sm:text-base">
          <div className={`${FONT_MONO} text-[10px] uppercase tracking-[0.25em] text-[#A1A1AA]`}>Project</div>
          {r.type}
        </div>
        <div className="absolute bottom-[30%] right-4 max-w-[9rem] text-right text-sm leading-snug text-[#D4D4D8] sm:bottom-[24%] sm:right-10 sm:text-base">
          <div className={`${FONT_MONO} text-[10px] uppercase tracking-[0.25em] text-[#A1A1AA]`}>
            Launched
          </div>
          {r.year}
        </div>
        <div className="absolute bottom-0 left-1/2 w-[min(62vw,300px)] -translate-x-1/2 translate-y-[38%] motion-safe:animate-[tdp-rise_.9s_.2s_cubic-bezier(.2,.8,.2,1)_both]">
          <div
            ref={u}
            className="relative aspect-[1/1.32] w-full will-change-transform"
            style={{
              fontSize: "min(4.7vw, 23px)",
            }}
          >
            <RingCardBack p={r} index={index} />
          </div>
        </div>
      </section>
      <section className="relative px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className={`mx-auto block h-1.5 w-1.5 rounded-full ${GRADIENT_BG}`} />
          <p className="mt-10 text-balance text-xl leading-relaxed text-[#E4E4E7] sm:text-2xl">
            {PROJECT_STORIES[r.name]}
          </p>
          <p className="mt-8 text-base text-[#A1A1AA]">
            The result: <strong className="font-semibold text-[#FFFFFF]">{r.result}.</strong>
          </p>
          <span className={`mx-auto mt-10 block h-1.5 w-1.5 rounded-full ${GRADIENT_BG}`} />
        </div>
        <div className="mx-auto mt-16 grid max-w-3xl gap-6 text-sm sm:grid-cols-3">
          {[
            ["What it is", r.type],
            ["Result", r.result],
            ["Year", r.year],
          ].map(([v, h]) => (
            <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5 backdrop-blur-md" key={v}>
              <div className={`${FONT_MONO} text-[10px] uppercase tracking-[0.25em] text-[#CFE7EA]`}>{v}</div>
              <div className="mt-2 text-[#E4E4E7]">{h}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-4 pb-20">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-[1.6fr_1fr]">
          <div
            className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${r.tint}`}
          >
            <span className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[10px] border-white/20" />
            <_Component23 className="h-24 w-24 text-white" strokeWidth={1.2} />
          </div>
          <div className="grid gap-4">
            <div className="flex items-end rounded-3xl border border-white/10 bg-white/[0.05] p-6 text-white">
              <p className={`${FONT_DISPLAY} text-2xl font-semibold leading-tight`}>{r.result}</p>
            </div>
            <div className={`rounded-3xl bg-gradient-to-tr ${r.tint} opacity-70`} />
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <button type="button" onClick={() => onPick(g)} className={`${BTN.outline}`}>
            Next: {PROJECTS[g].name}{" "}
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            onClick={() => {
              c();
              setTimeout(() => go("contact"), 400);
            }}
            className={BTN.brand}
          >
            Start a project like this <ArrowUpRightIcon className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
