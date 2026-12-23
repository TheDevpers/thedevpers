import { useRef } from "react";
import { ArrowUpRightIcon, PlayIcon } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { useInView } from "../../hooks/useInView.js";
import { FONT_MONO } from "../../lib/theme.js";
import { photo } from "../services/servicePhotos.js";

/** One client box: a photo with the client's name and a play badge, the service below. */
function Box({ t, i, onOpen }) {
  const ref = useRef(null);
  const on = useInView(ref, "0px 0px -8% 0px", true);
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(i)}
      className="group block w-full text-left"
      aria-label={`${t.name}: open testimonial`}
      style={{
        opacity: on ? 1 : 0,
        transform: on ? "none" : "translateY(28px)",
        transition: `opacity .7s ease ${(i % 3) * 0.08}s, transform .8s cubic-bezier(.2,.8,.2,1) ${(i % 3) * 0.08}s`,
      }}
    >
      <span className="tdp-tb block">
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-[#15110E] ring-1 ring-white/10">
          <img
            src={photo(t.photo)}
            alt=""
            loading="lazy"
            draggable={false}
            className="tdp-tb-img absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
            <span className="min-w-0 text-white">
              <span className={`${FONT_MONO} block text-[10px] uppercase tracking-[0.2em] text-white/70`}>
                {t.kind}
              </span>
              <span className="mt-1 block text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
                {t.name}
              </span>
            </span>
            <span className="flex flex-none items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-3 text-[12px] font-medium text-[#121214] backdrop-blur transition-colors group-hover:bg-[#9B0B38] group-hover:bg-fabric group-hover:text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#121214] text-white">
                <PlayIcon className="ml-[1px] h-3 w-3" />
              </span>
              {t.video ? "Watch" : "Story"}
            </span>
          </span>
        </span>
        <span className="mt-3 flex items-center justify-between gap-3">
          <span className={`${FONT_MONO} block text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]`}>
            {t.service}
          </span>
          <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/15 text-white transition-colors group-hover:border-[#9B0B38] group-hover:bg-[#9B0B38] group-hover:bg-fabric">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
        </span>
      </span>
    </button>
  );
}

/** Works page: "Client testimonials", one box per client; a click opens the pop-up. */
export function ClientTestimonials({
  onOpen,
  eyebrow = "Works",
  className = "relative z-[2] tdp-glow pb-28 pt-24 text-white sm:pt-32",
}) {
  return (
    <section className={className}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className={`${FONT_MONO} text-[11px] font-medium uppercase tracking-[0.24em] text-[#A1A1AA]`}>
          {eyebrow}
        </span>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="text-balance text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Client{" "}
            <span className="font-['Instrument_Serif',serif] font-normal italic tdp-cloth">
              testimonials
            </span>
          </h2>
          <p className="max-w-sm text-[17px] leading-relaxed text-[#A1A1AA]">
            The businesses we work with, in their own words. <span className="only-fine">Click</span>
            <span className="only-touch">Tap</span> a client to hear their story.
          </p>
        </div>
        <div className="tdp-tb-grid mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Box key={t.name} t={t} i={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
