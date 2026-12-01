import { Fragment, useEffect, useRef, useState } from "react";
import { ChartColumnIcon, ShieldCheckIcon, SparklesIcon } from "lucide-react";
import { TechBubbles } from "../components/canvas/TechBubbles.jsx";
import { CtaBanner } from "../components/ui/CtaBanner.jsx";
import { Eyebrow } from "../components/ui/Eyebrow.jsx";
import { TECH_GROUPS } from "../data/techStack.js";
import { CONTAINER, FONT_DISPLAY, FONT_MONO, GRADIENT_BG, GRADIENT_TEXT } from "../lib/theme.js";
export function TechStackPage({ go }) {
  const [t, a] = useState(0);
  const o = useRef([]);
  const [r, l] = useState({
    left: 0,
    width: 0,
  });
  useEffect(() => {
    const s = () => {
      const u = o.current[t];
      if (u) {
        l({
          left: u.offsetLeft,
          width: u.offsetWidth,
        });
      }
    };
    s();
    window.addEventListener("resize", s);
    return () => window.removeEventListener("resize", s);
  }, [t]);
  return (
    <Fragment>
      <section className="relative overflow-hidden pt-32 lg:pt-36">
        <div className={CONTAINER}>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Tech Stack</Eyebrow>
              <h1
                className={`${FONT_DISPLAY} mt-4 max-w-xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-[#FFFFFF] sm:text-7xl`}
              >
                The tools we build with.
              </h1>
            </div>
            <p className="max-w-sm text-lg text-[#A1A1AA]">
              You don't need to know any of this. We pick the right tools so your site is fast, safe and ready
              to grow.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,255,255,0.14),transparent_60%)] bg-white/[0.05] backdrop-blur-md">
            <TechBubbles className="h-[24rem] w-full sm:h-[30rem]" />
            <p
              className={`${FONT_MONO} pointer-events-none absolute bottom-5 right-6 text-[10px] uppercase tracking-[0.3em] text-[#A1A1AA]`}
            >
              Push the bubbles around
            </p>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className={CONTAINER}>
          <div
            className="relative mx-auto flex w-fit max-w-full overflow-x-auto rounded-full border border-white/10 p-1 [scrollbar-width:none]"
            role="tablist"
          >
            <span
              className={`absolute bottom-1 top-1 rounded-full transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${GRADIENT_BG}`}
              style={{
                left: r.left,
                width: r.width,
              }}
            />
            {TECH_GROUPS.map((s, u) => (
              <button
                ref={(i) => (o.current[u] = i)}
                type="button"
                role="tab"
                aria-selected={t === u}
                onClick={() => a(u)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${t === u ? "text-[#FFFFFF]" : "text-[#A1A1AA] hover:text-[#FFFFFF]"}`}
                key={s.label}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" key={t}>
            {TECH_GROUPS[t].items.map(([s, u], i) => (
              <div
                className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-md p-7 motion-safe:animate-[tdp-blur-in_.6s_cubic-bezier(.2,.8,.2,1)_both]"
                style={{
                  animationDelay: `${i * 90}ms`,
                }}
                key={s}
              >
                <span
                  className={`${FONT_DISPLAY} flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 text-lg font-semibold ${GRADIENT_TEXT}`}
                >
                  {s.slice(0, 2)}
                </span>
                <h3 className={`${FONT_DISPLAY} mt-5 text-xl font-semibold text-[#FFFFFF]`}>{s}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{u}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className={`${CONTAINER} grid gap-10 border-y border-white/10 py-14 sm:grid-cols-3`}>
          {[
            [SparklesIcon, "Fast", "Pages load in a blink, which keeps visitors around."],
            [ShieldCheckIcon, "Safe", "Your data and your customers' data stay protected."],
            [ChartColumnIcon, "Ready to grow", "Start small and scale up without starting over."],
          ].map(([_Component29, u, i]) => (
            <div key={u}>
              <_Component29 className="h-7 w-7 text-[#CFE7EA]" />
              <h3 className={`${FONT_DISPLAY} mt-4 text-xl font-semibold text-[#FFFFFF]`}>{u}</h3>
              <p className="mt-2 text-[#A1A1AA]">{i}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner title="Let us worry about the tech." go={go} />
    </Fragment>
  );
}
