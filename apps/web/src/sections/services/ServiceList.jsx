import { ArrowUpRightIcon } from "lucide-react";
import { SERVICE_GROUPS } from "../../data/serviceGroups.js";
import { askWork, WORKS, workId } from "../../data/projects.js";
import { pageHref } from "../../lib/router.js";
import { FONT_MONO } from "../../lib/theme.js";

/** The projects of a service: a picture opens the project on the Work page. */
function Examples({ list, go }) {
  return (
    <div className="mt-7">
      <p className="text-[16px] font-semibold sm:text-[17px]">See it in real work</p>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
        {list.map((id) => {
          const w = WORKS.find((x) => workId(x) === id);
          return (
            <li key={id}>
              <a
                href={pageHref("works")}
                className="group/ex block"
                onClick={(e) => {
                  e.preventDefault();
                  askWork(w);
                  go("works");
                }}
              >
                <span className="block aspect-[4/3] overflow-hidden rounded-[8px] bg-[#f1f1f1]">
                  <img
                    src={w.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover/ex:scale-105"
                  />
                </span>
                <span className="mt-2 block text-[14.5px] font-semibold leading-tight underline-offset-4 group-hover/ex:underline">
                  {w.name}
                </span>
                <span className="block text-[13px] text-[#52525b]">
                  {w.concept ? "Own concept" : w.industry}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** The five services in words: the problem, the answer, what people receive and what is not in it. */
export function ServiceList({ go, contactWith, Reveal }) {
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
                <span className="ml-2 normal-case tracking-normal">
                  · {g.core ? "Primary offering" : "Supporting capability"}
                </span>
              </p>
              <h2
                id={`${g.id}-t`}
                className="mt-4 max-w-[15ch] text-[clamp(1.9rem,3.6vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.035em]"
              >
                {g.title}
              </h2>
            </div>
            <div className="max-w-[640px]">
              {[
                ["The problem", g.problem],
                ["The answer", g.answer],
              ].map(([k, t]) => (
                <p key={k} className="mb-4 text-[16px] leading-relaxed text-[#3f3f46] sm:text-[17px]">
                  <b className="block font-semibold text-[#121214]">{k}</b>
                  {t}
                </p>
              ))}
              <p className="mt-7 text-[16px] font-semibold sm:text-[17px]">What you receive</p>
              <ul className="mt-3 grid border-t border-black/[0.08] text-[15px] sm:grid-cols-2 sm:gap-x-8">
                {g.list.map((t) => (
                  <li key={t} className="border-b border-black/[0.08] py-3 font-medium leading-snug">
                    {t}
                  </li>
                ))}
              </ul>
              {[
                ["Not included", g.apart],
                ["Who needs it", g.ideal],
              ].map(([k, t]) => (
                <p key={k} className="mt-5 text-[14.5px] leading-relaxed text-[#52525b] [&+p]:mt-2">
                  <b className="font-semibold text-[#121214]">{k}:</b> {t}
                </p>
              ))}
              {g.works && <Examples list={g.works} go={go} />}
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
