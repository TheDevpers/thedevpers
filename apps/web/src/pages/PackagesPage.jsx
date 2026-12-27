import { useEffect, useRef } from "react";
import { ArrowDownIcon } from "lucide-react";
import { FONT_MONO } from "../lib/theme.js";
import { PriceBuilder } from "../sections/packages/PriceBuilder.jsx";

const PROMISES = [
  ["No hidden fees", "The price you see is the price we start from."],
  ["You own everything", "Code, design and content are yours."],
  ["Fixed quote", "We confirm one clear price before we start."],
];

/**
 * Packages: a calm hero (headline rises in, then drifts up and fades as you scroll),
 * followed by the step-by-step price builder.
 */
export function PackagesPage({ contactWith }) {
  const hero = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = 0;
      const h = hero.current;
      const el = inner.current;
      if (!h || !el) {
        return;
      }
      const p = Math.min(1, Math.max(0, -h.getBoundingClientRect().top / h.offsetHeight));
      el.style.transform = `translateY(${p * -60}px)`;
      el.style.opacity = String(1 - p * 1.1);
    };
    const on = () => {
      raf ||= requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  return (
    <div className="text-[#121214]">
      <section ref={hero} data-light="" className="relative overflow-hidden bg-[var(--ice)]">
        <div
          ref={inner}
          className="mx-auto flex min-h-[92svh] w-full max-w-7xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6 lg:px-8"
        >
          <p
            className={`${FONT_MONO} flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#8F0B36]`}
          >
            <span className="h-px w-8 bg-[#9B0B38] bg-fabric" />
            Packages & pricing
          </p>
          <h1 className="mt-6 text-[clamp(2.8rem,8vw,7.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            <span className="tdp-pk-hero-line">
              <span>What will it cost?</span>
            </span>
            <span className="tdp-pk-hero-line">
              <span style={{ animationDelay: "0.12s" }}>
                Build your{" "}
                <span className="font-['Instrument_Serif',serif] font-normal italic tracking-[-0.02em] tdp-cloth-dark">
                  price.
                </span>
              </span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[#52525b] motion-safe:animate-[tdp-blur-in_.9s_.35s_cubic-bezier(.2,.8,.2,1)_both]">
            Websites and software, digital marketing or cyber security: pick what you need, add the features
            you want and see an estimate straight away.
          </p>
          <div className="mt-12 grid max-w-4xl gap-6 border-t border-black/10 pt-7 sm:grid-cols-3">
            {PROMISES.map(([t, d], i) => (
              <div
                key={t}
                className="motion-safe:animate-[tdp-blur-in_.8s_cubic-bezier(.2,.8,.2,1)_both]"
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
              >
                <p className="text-[15px] font-semibold">{t}</p>
                <p className="mt-1 text-[14px] leading-snug text-[#6f6f76]">{d}</p>
              </div>
            ))}
          </div>
          <span
            className={`${FONT_MONO} mt-14 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#8a8a90]`}
          >
            <ArrowDownIcon className="h-3.5 w-3.5 motion-safe:animate-bounce" /> Start below
          </span>
        </div>
      </section>
      <PriceBuilder contactWith={contactWith} />
    </div>
  );
}
