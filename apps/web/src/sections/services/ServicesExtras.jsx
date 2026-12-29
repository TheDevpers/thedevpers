import { useRef } from "react";
import { ArrowRightIcon } from "lucide-react";
import { DevWalk } from "../../components/dev/DevWalk.jsx";
import { askWork, CLIENTS, WORK_CATEGORIES, WORKS, workId } from "../../data/projects.js";
import { useInView } from "../../hooks/useInView.js";
import { FONT_MONO } from "../../lib/theme.js";
import { ServiceList } from "./ServiceList.jsx";

/** Client names as text wordmarks (each set in its own type style). */
const WORDMARK = [
  "font-['Unbounded',sans-serif] font-bold tracking-[-0.04em]",
  "font-['Instrument_Serif',serif] italic text-[1.25em]",
  "font-['Bricolage_Grotesque',sans-serif] font-extrabold uppercase tracking-[0.08em] text-[0.8em]",
  "font-['JetBrains_Mono',monospace] font-medium uppercase tracking-[0.14em] text-[0.72em]",
  "font-['Playfair_Display',serif] italic font-semibold",
  "font-['Manrope',sans-serif] font-bold tracking-[-0.02em]",
  "font-['Caveat',cursive] font-bold text-[1.35em]",
];

/** The projects of "Selected work". */
const PICKED = ["bathnroom-websites", "subha-yatra-websites", "hangr-branding", "sahuji-websites"].map((id) =>
  WORKS.find((w) => workId(w) === id),
);

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const on = useInView(ref, "0px 0px -10% 0px", true);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(48px)",
        transition: `opacity .9s ease ${delay}s, transform 1.1s cubic-bezier(.2,.8,.2,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Below the services grid: the five services in words, a scrolling strip of client names, "Selected work"
 * and "Why businesses choose us".
 */
export function ServicesExtras({ go, contactWith }) {
  const names = CLIENTS;
  return (
    <section data-light="" className="relative bg-white pb-24 text-[#121214]">
      <ServiceList go={go} contactWith={contactWith} Reveal={Reveal} />
      {/* Dev walks along the top of the client strip */}
      <DevWalk
        className="light mx-auto h-[190px] w-full sm:h-[230px]"
        size={(w) => (w < 700 ? 0.3 : 0.38)}
        lines={[
          "Websites, apps, logos... all in one place.",
          "One team. And one ball.",
          "These are some of the clients.",
          "Questions? The answers are further down.",
        ]}
      />
      {/* client strip */}
      <div
        className="tdp-marquee overflow-hidden border-y border-black/[0.06] py-7 sm:py-9"
        aria-label="Some of our clients"
      >
        <div className="tdp-marquee-track flex w-max items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center" aria-hidden={dup === 1 || undefined}>
              {names.map((n, i) => (
                <span
                  key={`${dup}-${n}`}
                  className={`mx-7 whitespace-nowrap text-[1.15rem] text-[#6f6f76] sm:mx-12 sm:text-[1.35rem] ${WORDMARK[i % WORDMARK.length]}`}
                >
                  {n}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* selected work */}
      <div className="mx-auto w-full px-4 pt-16 sm:px-[5vw] sm:pt-24" style={{ maxWidth: 1720 }}>
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="text-[1.7rem] font-medium tracking-[-0.03em] sm:text-[2.3rem]">
            Selected <span className="text-[#8a8a90]">work</span>
          </h2>
          <button
            type="button"
            onClick={() => go?.("works")}
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121214]"
          >
            See all projects
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
        <div className="mt-7 grid gap-x-6 gap-y-10 sm:mt-9 sm:grid-cols-2">
          {PICKED.map((w, i) => {
            const kind = WORK_CATEGORIES.find((c) => c.id === w.category).one;
            return (
              <Reveal key={workId(w)} delay={(i % 2) * 0.12}>
                <button
                  type="button"
                  onClick={() => {
                    askWork(w);
                    go?.("works");
                  }}
                  className="group block w-full text-left"
                >
                  <span className="block aspect-[16/10] overflow-hidden rounded-[10px]">
                    <img
                      src={w.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="text-[15px] font-semibold tracking-[-0.01em]">{w.name}</span>
                    <span className="text-right text-[13px] text-[#52525b]">{w.kind}</span>
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-[#6b6b72]">
                    {w.concept ? `${kind} · Own concept` : kind}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* why businesses choose us */}
      <div className="mx-auto w-full px-4 pt-20 sm:px-[5vw] sm:pt-28" style={{ maxWidth: 1720 }}>
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="text-[1.7rem] font-medium tracking-[-0.03em] sm:text-[2.3rem]">
            Why businesses choose <span className="text-[#8a8a90]">The Devpers.</span>
          </h2>
          <button
            type="button"
            onClick={() => contactWith?.({ needs: [], message: "I'd like to talk about a project." })}
            className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121214]"
          >
            Start a project
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
        <div className="mt-8 grid gap-8 border-t border-black/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "One team, start to finish",
              "You talk to the people who do the work. Design, code, marketing and support are under one roof.",
            ],
            [
              "A fixed quote up front",
              "The scope and the price are agreed before work starts, so there are no surprise bills along the way.",
            ],
            [
              "Progress every week",
              "You see real work every week and your feedback goes straight into the next step.",
            ],
            [
              "Support after launch",
              "Updates, backups, security and help when you need it, for everything that gets built.",
            ],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <p className="font-['Instrument_Serif',serif] text-[1.55rem] leading-[1.1] tracking-[-0.01em]">
                {t}.
              </p>
              <p className="mt-3 max-w-[34ch] text-[14px] leading-relaxed text-[#52525b]">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
