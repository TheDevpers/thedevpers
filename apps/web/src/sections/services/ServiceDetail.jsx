import { useCallback, useEffect, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { SERVICES } from "../../data/services.js";
import { BTN, CONTAINER, FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
import { BookCover } from "./BookCover.jsx";
import { Wafer } from "./Wafer.jsx";
export function ServiceDetail({ index, onClose, onPick, contactWith }) {
  const r = SERVICES[index];
  const [l, s] = useState(false);
  const u = (index + 1) % SERVICES.length;
  const i = useCallback(() => {
    s(true);
    setTimeout(onClose, 380);
  }, [onClose]);
  useEffect(() => {
    const d = document.documentElement;
    d.style.overflow = "hidden";
    const g = (c) => c.key === "Escape" && i();
    window.addEventListener("keydown", g);
    return () => {
      d.style.overflow = "";
      window.removeEventListener("keydown", g);
    };
  }, [i]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={r.title}
      className={`tdp-bg fixed inset-0 z-[90] overflow-y-auto overscroll-contain font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] text-white antialiased transition-opacity duration-300 ${l ? "opacity-0" : "motion-safe:animate-[tdp-fade_.5s_ease]"}`}
      style={{
        backgroundImage: `radial-gradient(ellipse 60% 50% at 80% 40%, ${r.color}33, transparent 70%), radial-gradient(ellipse 50% 40% at 0% 100%, ${r.color}1f, transparent 70%)`,
      }}
    >
      <button
        type="button"
        onClick={i}
        className="fixed left-4 top-4 z-[5] flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xl transition-colors hover:bg-white/[0.12] sm:left-6 sm:top-6"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Back to the shelf
      </button>
      <div
        className={`${CONTAINER} grid min-h-[100svh] items-center gap-12 py-24 lg:grid-cols-[1.1fr_1fr]`}
        key={index}
      >
        <div className="min-w-0 motion-safe:animate-[tdp-rise_.7s_.15s_cubic-bezier(.2,.8,.2,1)_both]">
          <div
            className={`${FONT_MONO} flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#A1A1AA]`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: r.color,
              }}
            />{" "}
            {r.code} · {r.kind}
          </div>
          <p
            className="mt-5 text-lg"
            style={{
              color: r.color,
            }}
          >
            {r.sub}
          </p>
          <h2
            className={`${FONT_DISPLAY} mt-1 text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]`}
          >
            {r.title}
          </h2>
          <div className={`${FONT_MONO} mt-5 text-[11px] uppercase tracking-[0.25em] text-[#71717A]`}>
            {r.steps.length} steps / {r.weeks} / fixed quote
          </div>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#D4D4D8]">{r.desc}</p>
          <ol className="mt-8 max-w-xl divide-y divide-white/10 border-y border-white/10">
            {r.steps.map(([d, g], c) => (
              <li
                className="flex items-center gap-4 py-3.5 motion-safe:animate-[tdp-rise_.6s_cubic-bezier(.2,.8,.2,1)_both]"
                style={{
                  animationDelay: `${0.35 + c * 0.07}s`,
                }}
                key={d}
              >
                <span
                  className={`${FONT_MONO} w-6 text-xs`}
                  style={{
                    color: r.color,
                  }}
                >
                  {String(c + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-white">{d}</span>
                <span className={`${FONT_MONO} text-xs text-[#A1A1AA]`}>{g}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                i();
                setTimeout(
                  () =>
                    contactWith({
                      needs: [],
                      message: `I'd like to talk about ${r.title.toLowerCase()}.`,
                    }),
                  400,
                );
              }}
              className={`${BTN.brand} !text-black`}
              style={{
                background: r.color,
              }}
            >
              Get a quote for this{" "}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button type="button" onClick={() => onPick(u)} className={BTN.outline}>
              Next: {SERVICES[u].title}
            </button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div
            className="relative mr-[30%] aspect-[1/1.18] motion-safe:animate-[tdp-rise_.8s_.1s_cubic-bezier(.2,.8,.2,1)_both]"
            style={{
              fontSize: "min(5.4vw, 34px)",
            }}
          >
            <div className="absolute left-[30%] top-[6%] w-[88%] motion-safe:animate-[spin_14s_linear_infinite]">
              <Wafer book={r} />
            </div>
            <div className="absolute inset-0 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              <BookCover book={r} i={index} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
