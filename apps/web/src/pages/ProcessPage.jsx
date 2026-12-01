import { Fragment, useRef } from "react";
import { CtaBanner } from "../components/ui/CtaBanner.jsx";
import { PROCESS_PROMISES, PROCESS_STEPS } from "../data/process.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { useScrambleText } from "../hooks/useScrambleText.js";
import { useScrollProgress } from "../hooks/useScrollProgress.js";
import {
  COLOR_ICE,
  COLOR_WHITE,
  CONTAINER,
  EYEBROW_CLASS,
  FONT_DISPLAY,
  FONT_MONO,
  GRADIENT_BG,
} from "../lib/theme.js";
export function ProcessPage({ go }) {
  const t = useScrambleText("HOW WE WORK", 250);
  const a = useRef(null);
  const o = useScrollProgress(a, "pass");
  const r = useMediaQuery("(min-width: 1024px)");
  return (
    <Fragment>
      <section className="relative overflow-hidden pb-20 pt-36 lg:pt-44">
        <div className={`${CONTAINER} text-center`}>
          <p className={`${EYEBROW_CLASS} flex items-center justify-center gap-2`}>
            <span className={`h-px w-8 ${GRADIENT_BG}`} />
            Process
            <span className={`h-px w-8 ${GRADIENT_BG}`} />
          </p>
          <h1
            className={`${FONT_MONO} mt-6 text-[clamp(2.6rem,9vw,7rem)] font-medium leading-none tracking-tight text-[#FFFFFF]`}
            aria-label="How we work"
          >
            {t.split("").map((l, s) => (
              <span className={s >= 8 ? "text-[#CFE7EA]" : ""} key={s}>
                {l}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-8 max-w-md text-lg text-[#A1A1AA]">
            Four simple steps. No jargon, no surprises, and you're in the loop the whole way.
          </p>
          <div className="mx-auto mt-10 flex max-w-lg items-center justify-between gap-2">
            {PROCESS_STEPS.map((l, s) => (
              <Fragment key={l.title}>
                <span
                  className={`${FONT_DISPLAY} flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-[#FFFFFF]`}
                >
                  {s + 1}
                </span>
                {s < PROCESS_STEPS.length - 1 && (
                  <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-white/5" />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <section ref={a} className="relative py-12 lg:py-20">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className={`absolute top-0 h-full ${r ? "left-1/2 w-40 -translate-x-1/2" : "left-6 w-6"}`}
        >
          <defs>
            <linearGradient id="tdp-path" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={COLOR_WHITE} />
              <stop offset="1" stopColor={COLOR_ICE} />
            </linearGradient>
          </defs>
          {r ? (
            <Fragment>
              <path
                d="M50 0 C100 125 0 250 50 375 S100 625 50 750 S0 875 50 1000"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M50 0 C100 125 0 250 50 375 S100 625 50 750 S0 875 50 1000"
                fill="none"
                stroke="url(#tdp-path)"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - o}
              />
            </Fragment>
          ) : (
            <Fragment>
              <path
                d="M50 0 V1000"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M50 0 V1000"
                stroke="url(#tdp-path)"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset={1 - o}
              />
            </Fragment>
          )}
        </svg>
        <ol className={`${CONTAINER} relative space-y-20 lg:space-y-32`}>
          {PROCESS_STEPS.map((l, s) => {
            const u = o > (s + 0.08) / PROCESS_STEPS.length;
            const _Component27 = l.icon;
            const d = s % 2 === 0;
            return (
              <li className={`relative grid lg:grid-cols-2 lg:gap-40 ${r ? "" : "pl-14"}`} key={l.title}>
                <div className={`${d ? "lg:col-start-1 lg:text-right" : "lg:col-start-2"}`}>
                  <div
                    className={`inline-block w-full max-w-md rounded-3xl border p-7 text-left transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${u ? "scale-100 border-[#A9D2D9]/30 bg-white/[0.05] backdrop-blur-md opacity-100" : "scale-90 border-white/5 bg-white/[0.05] backdrop-blur-md opacity-40"}`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-700 ${u ? `${GRADIENT_BG} rotate-0` : "-rotate-12 bg-white/5"}`}
                      >
                        <_Component27 className="h-6 w-6 text-black" />
                      </span>
                      <div>
                        <span
                          className={`${FONT_MONO} text-[11px] uppercase tracking-[0.2em] text-[#CFE7EA]`}
                        >
                          Step {s + 1} · {l.when}
                        </span>
                        <h2 className={`${FONT_DISPLAY} text-2xl font-semibold text-[#FFFFFF]`}>{l.title}</h2>
                      </div>
                    </div>
                    <p className="mt-4 leading-relaxed text-[#A1A1AA]">{l.desc}</p>
                    <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                      <div className="rounded-2xl bg-white/[0.05] p-3">
                        <div className="text-xs text-[#A1A1AA]">You</div>
                        <div className="mt-1 text-[#FFFFFF]">{l.you}</div>
                      </div>
                      <div className="rounded-2xl bg-white/[0.05] p-3">
                        <div className="text-xs text-[#A1A1AA]">Us</div>
                        <div className="mt-1 text-[#FFFFFF]">{l.us}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <span
                  className={`absolute top-8 h-4 w-4 rounded-full border-2 transition-all duration-500 ${r ? "left-1/2 -translate-x-1/2" : "left-[1.25rem]"} ${u ? "border-[#A9D2D9] bg-[#A9D2D9] shadow-[0_0_20px_rgba(191,227,230,0.8)]" : "border-white/20 bg-white/[0.05] backdrop-blur-md"}`}
                />
              </li>
            );
          })}
        </ol>
      </section>
      <section className="py-24">
        <div className={CONTAINER}>
          <h2
            className={`${FONT_DISPLAY} text-center text-3xl font-semibold tracking-tight text-[#FFFFFF] sm:text-4xl`}
          >
            What you can always count on
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {PROCESS_PROMISES.map(({ icon, title, desc }) => (
              <div
                className="group rounded-3xl border border-white/10 p-8 text-center transition-colors hover:bg-white/[0.12]"
                key={title}
              >
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-[#A9D2D9]/40 transition-transform duration-500 group-hover:scale-125" />
                  <span className="absolute inset-2 rounded-full border border-[#FFFFFF]/40 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-0" />
                  <icon className="h-6 w-6 text-[#CFE7EA]" />
                </span>
                <h3 className="mt-5 font-semibold text-[#FFFFFF]">{title}</h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner title="Step one is just a conversation." go={go} />
    </Fragment>
  );
}
