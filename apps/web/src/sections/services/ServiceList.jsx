import { ArrowUpRightIcon } from "lucide-react";
import { SERVICE_GROUPS } from "../../data/serviceGroups.js";
import { FONT_MONO } from "../../lib/theme.js";

/** The five services in words: what each one is, what it includes and who it is for. */
export function ServiceList({ contactWith, Reveal }) {
  return (
    <div className="mx-auto w-full px-4 pb-10 pt-6 sm:px-[5vw] sm:pb-16" style={{ maxWidth: 1720 }}>
      {SERVICE_GROUPS.map((g, i) => (
        <article
          key={g.id}
          id={g.id}
          aria-labelledby={`${g.id}-t`}
          className="scroll-mt-16 border-t border-black/[0.08] py-12 first:border-t-0 sm:py-20"
        >
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-[5vw]">
            <div>
              <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.2em] text-[#6b6b72]`}>
                [0{i + 1}] <span className="ml-2">{g.name}</span>
              </p>
              <h2
                id={`${g.id}-t`}
                className="mt-4 max-w-[15ch] text-[clamp(1.9rem,3.6vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.035em]"
              >
                {g.title}
              </h2>
            </div>
            <div className="max-w-[640px]">
              {g.text.map((t) => (
                <p key={t} className="mb-4 text-[16px] leading-relaxed text-[#3f3f46] sm:text-[17px]">
                  {t}
                </p>
              ))}
              <ul className="mt-6 grid border-t border-black/[0.08] text-[15px] sm:grid-cols-2 sm:gap-x-8">
                {g.list.map((t) => (
                  <li key={t} className="border-b border-black/[0.08] py-3 font-medium leading-snug">
                    {t}
                  </li>
                ))}
              </ul>
              {g.ideal && (
                <p className="mt-6 text-[14.5px] leading-relaxed text-[#52525b]">
                  <b className="font-semibold text-[#121214]">Ideal for:</b> {g.ideal}
                </p>
              )}
              <button
                type="button"
                onClick={() => contactWith?.({ needs: [g.name], message: "" })}
                className="group mt-7 inline-flex items-center gap-1.5 border-b border-[#121214] pb-0.5 text-[15px] font-semibold"
              >
                {g.cta}
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
