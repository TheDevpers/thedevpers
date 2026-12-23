import { Fragment, useRef } from "react";
import { CtaBanner } from "../components/ui/CtaBanner.jsx";
import { PROCESS_PROMISES, PROCESS_STEPS } from "../data/process.js";
import { useInView } from "../hooks/useInView.js";
import { useScrambleText } from "../hooks/useScrambleText.js";
import { ProcessRoad } from "../sections/process/ProcessRoad.jsx";
import { TypedHeading } from "../sections/process/TypedHeading.jsx";
import { CONTAINER, FONT_MONO, FONT_SCRIPT, FONT_SERIF } from "../lib/theme.js";

/** Promise tiles: one calm dark style; the photo-free middle tile carries the burgundy. */
const TILE = [
  {
    box: "bg-[#0f0f11] text-white ring-1 ring-white/10",
    sub: "text-[#A1A1AA]",
    icon: "bg-[#9B0B38] bg-fabric text-white",
  },
  { box: "bg-[#9B0B38] bg-fabric text-white", sub: "text-[#F6CBD7]", icon: "bg-[#121214] text-[#EA4C78]" },
  {
    box: "bg-[#0f0f11] text-white ring-1 ring-white/10",
    sub: "text-[#A1A1AA]",
    icon: "bg-[#9B0B38] bg-fabric text-white",
  },
];

/** Fades/slides children in when they scroll into view (once). */
function Reveal({ children, delay = 0, from = "translateY(70px)", className = "" }) {
  const ref = useRef(null);
  const on = useInView(ref, "0px 0px -12% 0px", true);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : from,
        transition: `opacity .9s ease ${delay}s, transform 1.1s cubic-bezier(.2,.8,.2,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export function ProcessPage({ go }) {
  const t = useScrambleText("HOW WE WORK", 250);
  return (
    <Fragment>
      <section className="tdp-glow relative overflow-hidden pb-20 pt-36 lg:pt-44">
        <div className={`${CONTAINER} text-center`}>
          <p
            className={`${FONT_MONO} flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#F2A0B8]`}
          >
            <span className="h-px w-8 bg-[#9B0B38] bg-fabric" />
            Process
            <span className="h-px w-8 bg-[#9B0B38] bg-fabric" />
          </p>
          <h1
            className={`${FONT_MONO} mt-6 text-[clamp(2.6rem,9vw,7rem)] font-medium leading-none tracking-tight text-[#FFFFFF]`}
            aria-label="How we work"
          >
            {t.split("").map((l, s) => (
              <span className={s >= 7 ? "text-[#EA4C78]" : ""} key={s}>
                {l}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-8 max-w-md text-lg text-[#A1A1AA]">
            Four simple steps. No jargon, no surprises, and you're in the loop the whole way.
          </p>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-2 sm:gap-3">
            {PROCESS_STEPS.map((l, s) => (
              <Fragment key={l.title}>
                <span
                  className={`${FONT_MONO} rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-white/85`}
                >
                  <span className="text-[#EA4C78]">{String(s + 1).padStart(2, "0")}</span> {l.tag}
                </span>
                {s < PROCESS_STEPS.length - 1 && <span className="hidden h-px w-6 bg-white/20 sm:block" />}
              </Fragment>
            ))}
          </div>
          <p className={`${FONT_SCRIPT} mt-8 -rotate-2 text-2xl text-[#F2A0B8]`}>
            scroll down &amp; ride along ↓
          </p>
        </div>
      </section>
      <ProcessRoad steps={PROCESS_STEPS} />
      <section className="relative tdp-glow py-28">
        <div className={CONTAINER}>
          <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.24em] text-[#F2A0B8]`}>
            Our promises
          </p>
          <TypedHeading
            text="What you can always count on."
            className={`${FONT_SERIF} mt-3 max-w-3xl text-[clamp(2.6rem,6vw,5.2rem)] leading-[1] tracking-[-0.01em] text-white`}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {PROCESS_PROMISES.map(({ icon: Icon, title, desc }, i) => {
              const s = TILE[i % TILE.length];
              return (
                <Reveal key={title} delay={i * 0.12} from="translateY(60px)">
                  <div
                    className={`group flex aspect-[4/5] flex-col rounded-[1.6rem] p-7 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-2 ${s.box}`}
                  >
                    <div
                      className={`${FONT_MONO} flex justify-between text-[10.5px] uppercase tracking-[0.18em] opacity-60`}
                    >
                      <span>Promise {String(i + 1).padStart(2, "0")}</span>
                      <span>Always</span>
                    </div>
                    <span
                      className={`mt-8 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 ${s.icon}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className={`${FONT_SERIF} mt-auto text-[clamp(2rem,3vw,2.8rem)] leading-[1]`}>
                      {title}.
                    </h3>
                    <p className={`mt-3 text-[15px] ${s.sub}`}>{desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <Reveal from="translateY(80px) scale(0.94)">
        <CtaBanner title="Step one is just a conversation." go={go} />
      </Reveal>
    </Fragment>
  );
}
