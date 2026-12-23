import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, PlayIcon, XIcon } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { linkLabel, projectLink } from "../../data/projects.js";
import { FONT_MONO } from "../../lib/theme.js";
import { photo } from "../services/servicePhotos.js";

/**
 * Pop-up for one client: their video testimonial on the left, the story on the right.
 * Esc closes, arrow keys move between clients.
 */
export function TestimonialModal({ index, onClose, onPick, contactWith }) {
  const t = TESTIMONIALS[index];
  const n = TESTIMONIALS.length;
  const prev = (index - 1 + n) % n;
  const next = (index + 1) % n;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        onPick(next);
      } else if (e.key === "ArrowLeft") {
        onPick(prev);
      }
    };
    window.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = before;
    };
  }, [onClose, onPick, next, prev]);

  return createPortal(
    <div
      className="tdp-tm fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${t.name} testimonial`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="tdp-tm-bg absolute inset-0 cursor-default bg-[#121214]/55 backdrop-blur-[6px]"
      />
      <div
        key={index}
        className="tdp-tm-panel relative flex max-h-[92svh] flex-col md:grid w-full max-w-[1100px] overflow-auto rounded-[22px] bg-white text-[#121214] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1.15fr_1fr] md:overflow-hidden"
      >
        {/* left: video */}
        <div className="relative aspect-[4/3] w-full flex-none overflow-hidden bg-[#121214] md:aspect-auto md:min-h-[560px]">
          {t.video ? (
            <video
              src={t.video}
              controls
              autoPlay
              playsInline
              className="absolute inset-0 h-full w-full bg-black object-cover"
            />
          ) : (
            <>
              <img src={photo(t.photo)} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center text-white">
                <span className="text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1] tracking-[-0.035em]">
                  {t.name}
                </span>
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/70 bg-white/10 backdrop-blur-sm">
                  <PlayIcon className="ml-1 h-6 w-6" />
                </span>
                <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.22em] text-white/80`}>
                  Video testimonial coming soon
                </span>
              </div>
            </>
          )}
        </div>

        {/* right: description */}
        <div className="flex flex-col p-6 sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.22em] text-[#8a8a90]`}>
              {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f2f0ec] transition-colors hover:bg-[#9B0B38] hover:bg-fabric hover:text-white"
            >
              <XIcon className="h-4 w-4" />
            </button>
          </div>
          <h3 className="mt-6 text-[clamp(1.9rem,3.2vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {t.name}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#C2184C]/[0.12] px-3 py-1 text-[12px] font-medium text-[#8F0B36]">
              {t.service}
            </span>
            <span className="rounded-full bg-[#f2f0ec] px-3 py-1 text-[12px] font-medium text-[#52525b]">
              {t.kind}
            </span>
          </div>
          {t.quote && (
            <blockquote className="mt-7 border-l-2 border-[#C2184C] pl-4 font-['Instrument_Serif',serif] text-[1.5rem] leading-[1.2]">
              “{t.quote}”
              {t.person && (
                <footer className="mt-3 font-sans text-[13px] text-[#52525b]">
                  <b className="font-semibold text-[#121214]">{t.person}</b>
                  {t.role && ` · ${t.role}`}
                </footer>
              )}
            </blockquote>
          )}
          <p className="mt-6 text-[15px] leading-relaxed text-[#3f3f46]">{t.story}</p>
          {projectLink(t.name) && (
            <a
              href={projectLink(t.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-black/15 px-4 py-2.5 text-[14px] font-medium text-[#121214] transition-colors hover:border-[#C2184C] hover:text-[#8F0B36]"
            >
              Visit {linkLabel(projectLink(t.name))}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          )}

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={() => {
                onClose();
                contactWith?.({
                  needs: [],
                  message: `I'd like something like ${t.name}'s ${t.kind.toLowerCase()}.`,
                });
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-[#121214] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#9B0B38] hover:bg-fabric"
            >
              Start a similar project
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <div className="mt-6 flex items-center justify-between border-t border-black/[0.08] pt-5 text-[13px]">
              <button
                type="button"
                onClick={() => onPick(prev)}
                className="inline-flex items-center gap-1.5 text-[#52525b] hover:text-[#121214]"
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" /> {TESTIMONIALS[prev].name}
              </button>
              <button
                type="button"
                onClick={() => onPick(next)}
                className="inline-flex items-center gap-1.5 font-medium text-[#121214] hover:text-[#8F0B36]"
              >
                {TESTIMONIALS[next].name} <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
