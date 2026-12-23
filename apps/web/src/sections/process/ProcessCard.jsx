import { forwardRef, useRef, useState } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { useInView } from "../../hooks/useInView.js";
import { FONT_MONO } from "../../lib/theme.js";
import { photo } from "../services/servicePhotos.js";

/**
 * Process card: a real photo of the step, full bleed, with the step number, tag, title and
 * a short line over a dark fade.
 *  - Scrolling in: the photo is revealed like a curtain lifting.
 *  - When the bike's headlight reaches it ("lit"): the photo develops from dark grey to full
 *    colour, a beam of light sweeps across, the text rises in and an burgundy line fills.
 *  - Hover: the photo drifts slightly toward the pointer.
 *  - Click / tap: a frosted "What you get" panel slides up with the deliverables.
 */
export const ProcessCard = forwardRef(function ProcessCard({ step, index, lit, onHover, onLeave }, ref) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const wrap = useRef(null);
  const seen = useInView(wrap, "0px 0px -10% 0px", true);
  const n = String(index + 1).padStart(2, "0");
  const on = lit || hover || open;

  const move = (e) => {
    if (e.pointerType !== "mouse") {
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    setPt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <div
      ref={(el) => {
        wrap.current = el;
        if (typeof ref === "function") {
          ref(el);
        } else if (ref) {
          ref.current = el;
        }
      }}
      className={`tdp-pc relative h-[520px] w-full sm:aspect-[4/5] sm:h-auto ${seen ? "seen" : ""} ${on ? "on" : ""} ${open ? "open" : ""}`}
      onPointerEnter={() => {
        setHover(true);
        onHover?.();
      }}
      onPointerLeave={() => {
        setHover(false);
        setPt({ x: 0, y: 0 });
        onLeave?.();
      }}
      onPointerMove={move}
    >
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`Step ${index + 1}: ${step.title}. ${open ? "Hide" : "Show"} what you get`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
        onFocus={onHover}
        onBlur={onLeave}
        className="tdp-pc-card relative h-full w-full cursor-pointer overflow-hidden rounded-[26px] bg-[#0f0f11] outline-none focus-visible:ring-2 focus-visible:ring-[#F6ECE7] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      >
        {/* photo */}
        <div className="tdp-pc-photo absolute inset-0">
          <img
            src={photo(step.photo)}
            alt=""
            loading="lazy"
            draggable={false}
            className="tdp-pc-img absolute inset-0 h-full w-full object-cover"
            style={{ "--mx": `${pt.x * -14}px`, "--my": `${pt.y * -14}px` }}
          />
        </div>
        <span aria-hidden="true" className="tdp-pc-beam" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10"
        />

        {/* top: number + when */}
        <div className="relative flex items-start justify-between p-6 sm:p-7">
          <span className="tdp-pc-num text-[clamp(3.2rem,5vw,4.6rem)] font-semibold leading-none tracking-[-0.06em]">
            {n}
          </span>
          <span
            className={`${FONT_MONO} rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md`}
          >
            {step.when}
          </span>
        </div>

        {/* bottom: tag, title, line */}
        <div className="tdp-pc-text absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.22em] text-[#F6ECE7]`}>
            {step.tag} · {step.meta}
          </p>
          <h2 className="mt-2 text-[clamp(2rem,3.2vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
            {step.title}
          </h2>
          <p className="mt-3 max-w-[38ch] text-[14.5px] leading-relaxed text-white/75">{step.desc}</p>
          <span className="mt-5 flex items-center justify-between gap-3">
            <span className="tdp-pc-bar relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/15" />
            <span
              className={`${FONT_MONO} inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-white/70`}
            >
              <PlusIcon className="h-3.5 w-3.5" /> What you get
            </span>
          </span>
        </div>

        {/* what you get (slides up on click / tap) */}
        <div className="tdp-pc-more absolute inset-x-3 bottom-3 rounded-[20px] border border-white/15 bg-[#121214]/80 p-5 text-white backdrop-blur-xl sm:p-6">
          <p className={`${FONT_MONO} text-[10.5px] uppercase tracking-[0.2em] text-[#F6ECE7]`}>
            Step {n} · What you get
          </p>
          <ul className="mt-3 space-y-2.5">
            {step.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-[14.5px]">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#9B0B38] bg-fabric text-white">
                  <CheckIcon className="h-3 w-3" strokeWidth={3} />
                </span>
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-[13.5px]">
            {[
              ["You", step.you],
              ["Us", step.us],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white/[0.07] p-3">
                <div className={`${FONT_MONO} text-[10px] uppercase tracking-[0.18em] text-white/50`}>
                  {k}
                </div>
                <div className="mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});
