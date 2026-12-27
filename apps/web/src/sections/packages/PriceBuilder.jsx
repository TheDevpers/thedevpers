import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon, CheckIcon, ChevronUpIcon, FileTextIcon, RotateCcwIcon } from "lucide-react";
import { TRACKS, chosenBase, estimate, money, startChoices } from "../../data/pricing.js";
import { whatsapp } from "../../data/contact.js";
import { useInView } from "../../hooks/useInView.js";
import { WhatsAppIcon } from "../../components/contact/SocialButtons.jsx";
import { FONT_MONO } from "../../lib/theme.js";
import { photo } from "../services/servicePhotos.js";
import { PackageView } from "./PackageView.jsx";

/** Counts smoothly from the shown value to the new one. */
function useCount(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const a = from.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 650);
      const e = 1 - Math.pow(1 - k, 3);
      const x = a + (target - a) * e;
      from.current = x;
      setV(x);
      if (k < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    // if animation frames are paused (background tab), still land on the right number
    const done = setTimeout(() => {
      cancelAnimationFrame(raf);
      from.current = target;
      setV(target);
    }, 800);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, [target]);
  return v;
}

/** One step: number + title on top, its choices below; fades up as it scrolls in. */
function Step({ n, title, sub, children, stepRef, lit }) {
  const ref = useRef(null);
  const on = useInView(ref, "0px 0px -12% 0px", true);
  return (
    <section
      ref={(el) => {
        ref.current = el;
        stepRef(el);
      }}
      className={`tdp-pb-step relative scroll-mt-24 pb-20 pl-10 sm:pl-16 ${on ? "on" : ""} ${lit ? "lit" : ""}`}
    >
      <span className="tdp-pb-dot absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-black/15 bg-white text-[11px] font-semibold text-[#121214] sm:left-[6px]">
        {n}
      </span>
      <p className={`${FONT_MONO} text-[11px] uppercase tracking-[0.24em] text-[#8a8a90]`}>
        Step {String(n).padStart(2, "0")}
      </p>
      <h2 className="mt-2 text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
        {title}
      </h2>
      {sub && <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#6f6f76]">{sub}</p>}
      <div className="tdp-pb-body mt-7">{children}</div>
    </section>
  );
}

/** A plain choice card (size, design, timeline). */
function Choice({ on, onClick, title, hint, right }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`group relative flex flex-col rounded-[16px] border p-5 text-left transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 ${
        on
          ? "border-[#121214] bg-[#121214] text-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)]"
          : "border-black/10 bg-white text-[#121214] hover:border-black/30"
      }`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-[16px] font-semibold tracking-[-0.01em]">{title}</span>
        <span
          className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border transition-colors ${
            on ? "border-[#9B0B38] bg-[#9B0B38] bg-fabric text-white" : "border-black/20"
          }`}
        >
          {on && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
        </span>
      </span>
      {hint && (
        <span className={`mt-1.5 text-[13.5px] leading-snug ${on ? "text-white/65" : "text-[#6f6f76]"}`}>
          {hint}
        </span>
      )}
      {right && (
        <span
          className={`${FONT_MONO} mt-4 text-[12px] tracking-[0.04em] ${on ? "text-[#F6ECE7]" : "text-[#8F0B36]"}`}
        >
          {right}
        </span>
      )}
    </button>
  );
}

/** A toggle row (features, monthly services). */
function Toggle({ on, included, onClick, title, hint, price }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={included}
      aria-pressed={on || included}
      className={`flex w-full items-center gap-4 rounded-[14px] border px-4 py-3.5 text-left transition-[border-color,background-color] duration-300 ${
        included
          ? "cursor-default border-transparent bg-[#dbe5ea] text-[#66727a]"
          : on
            ? "border-[#9B0B38] bg-[#F8F2EE] text-[#121214]"
            : "border-black/10 bg-white text-[#121214] hover:border-black/30"
      }`}
    >
      <span
        className={`flex h-5 w-5 flex-none items-center justify-center rounded-[6px] border transition-colors ${
          on || included ? "border-[#9B0B38] bg-[#9B0B38] bg-fabric text-white" : "border-black/25"
        } ${included ? "opacity-50" : ""}`}
      >
        {(on || included) && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14.5px] font-medium leading-snug">{title}</span>
        {hint && <span className="mt-0.5 block text-[12.5px] text-[#8a8a90]">{hint}</span>}
      </span>
      <span className={`${FONT_MONO} flex-none text-[12px] ${on ? "text-[#8F0B36]" : "text-[#8a8a90]"}`}>
        {included ? "Included" : price}
      </span>
    </button>
  );
}

/** The receipt: every line of the estimate, the total counting up, and the send button. */
function Receipt({ est, note, onSend, onReset, onView, waText }) {
  const total = useCount(est.total);
  const monthly = useCount(est.monthTotal);
  const empty = est.once.length === 0 && est.month.length === 0;
  return (
    <div className="rounded-[22px] bg-[#121214] p-6 text-white shadow-[0_40px_90px_-50px_rgba(0,0,0,0.8)] sm:p-7">
      <div className="flex items-center justify-between">
        <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.24em] text-white/50`}>
          Your estimate
        </span>
        {!empty && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[12px] text-white/50 transition-colors hover:text-white"
          >
            <RotateCcwIcon className="h-3.5 w-3.5" /> Start over
          </button>
        )}
      </div>

      {empty ? (
        <div className="mt-6 space-y-3" aria-hidden="true">
          {[70, 52, 60].map((w) => (
            <div key={w} className="flex justify-between gap-6">
              <span className="h-2.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
              <span className="h-2.5 w-14 rounded-full bg-white/10" />
            </div>
          ))}
          <p className="pt-3 text-[14px] text-white/55">Make your picks and your price appears here.</p>
        </div>
      ) : (
        <ul className="mt-5 space-y-2.5">
          {est.once.map(([k, v]) => (
            <li key={k} className="tdp-pb-line flex items-baseline justify-between gap-4 text-[14px]">
              <span className="text-white/75">{k}</span>
              <span className={`${FONT_MONO} flex-none text-[13px]`}>{money(v)}</span>
            </li>
          ))}
          {est.month.map(([k, v]) => (
            <li key={k} className="tdp-pb-line flex items-baseline justify-between gap-4 text-[14px]">
              <span className="text-white/75">{k}</span>
              <span className={`${FONT_MONO} flex-none text-[13px] text-white/60`}>{money(v)}/mo</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 border-t border-white/10 pt-5">
        <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.24em] text-white/50`}>
          {est.total || !est.monthTotal ? "One-time, from" : "Monthly, from"}
        </span>
        <div className="mt-1 text-[clamp(2.2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
          {money(est.total || !est.monthTotal ? total : monthly)}
        </div>
        {est.monthTotal > 0 && est.total > 0 && (
          <div className="mt-2 text-[14px] text-[#F6ECE7] tabular-nums">+ {money(monthly)} / month</div>
        )}
        {est.monthTotal > 0 && !est.total && <div className="mt-2 text-[14px] text-white/55">per month</div>}
      </div>

      {!empty && (
        <button
          type="button"
          onClick={onView}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
        >
          <FileTextIcon className="h-4 w-4" /> View your package
        </button>
      )}
      <button
        type="button"
        onClick={onSend}
        disabled={empty}
        className={`group ${empty ? "mt-6" : "mt-2.5"} inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9B0B38] bg-fabric px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40`}
      >
        Send this estimate
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      {!empty && (
        <a
          href={whatsapp(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[14px] font-semibold text-[#0b2e17] transition-colors hover:bg-[#1fb457]"
        >
          <WhatsAppIcon /> Send on WhatsApp
        </a>
      )}
      <p className="mt-3 text-center text-[12px] leading-snug text-white/45">
        An estimate, not a final quote. We confirm the price after a free call.
      </p>
      {note && (
        <p className="mt-3 border-t border-white/10 pt-3 text-[12px] leading-snug text-white/45">{note}</p>
      )}
    </div>
  );
}

/** grid columns for a row of n choices */
const COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" };

/** A big photo card (service picker and "what are we building"). */
function PhotoCard({ on, onClick, img, title, hint, price }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`group relative block aspect-[16/9] overflow-hidden rounded-[18px] text-left ring-offset-2 ring-offset-[#e9f1f5] transition-[box-shadow] duration-300 sm:aspect-[4/3] ${
        on ? "ring-2 ring-[#9B0B38]" : "ring-0"
      }`}
    >
      <img
        src={photo(img)}
        alt=""
        loading="lazy"
        draggable={false}
        className="tdp-pb-img absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <span
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
          on ? "scale-100 bg-[#9B0B38] bg-fabric text-white" : "scale-90 bg-white/25 text-transparent"
        }`}
      >
        <CheckIcon className="h-4 w-4" strokeWidth={3} />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-4 text-white">
        <span className="block text-[17px] font-semibold tracking-[-0.01em]">{title}</span>
        <span className="mt-0.5 block text-[12.5px] leading-snug text-white/75">{hint}</span>
        {price && <span className={`${FONT_MONO} mt-2 block text-[11px] text-[#F6ECE7]`}>{price}</span>}
      </span>
    </button>
  );
}

const BR = "\n";

const pctText = (p, zero) =>
  p > 0 ? `+${Math.round(p * 100)}%` : p < 0 ? `Save ${Math.round(-p * 100)}%` : zero;

/**
 * Packages: a step-by-step price builder. First pick the service (website & software,
 * digital marketing or cyber security), then that service's steps follow. Each step fades up
 * as it scrolls in, a line on the left fills as you go, and the receipt on the right (a bar at
 * the bottom on phones) updates the moment anything is picked.
 */
export function PriceBuilder({ contactWith }) {
  const [trackId, setTrackId] = useState(null);
  const [c, setC] = useState({});
  const [sheet, setSheet] = useState(false); // phone: receipt opened from the bottom bar
  const [view, setView] = useState(false); // "View your package" open
  // reference number shown on the package picture and sent with the e-mail, so both match
  const refId = useMemo(() => {
    const d = new Date();
    const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    return `TDP-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }, []);
  const wrap = useRef(null);
  const rail = useRef(null);
  const steps = useRef([]);
  const [active, setActive] = useState(0);
  const [inside, setInside] = useState(false);
  const track = TRACKS.find((t) => t.id === trackId) || null;
  const est = useMemo(
    () => (track ? estimate(track, c) : { once: [], month: [], total: 0, monthTotal: 0, needs: [] }),
    [track, c],
  );
  const base = track ? chosenBase(track, c) : null;
  const count = 1 + (track ? track.steps.length : 0);
  const set = (k, v) => setC((p) => ({ ...p, [k]: v }));
  const flip = (k, id) =>
    setC((p) => ({ ...p, [k]: p[k].includes(id) ? p[k].filter((x) => x !== id) : [...p[k], id] }));

  const chooseTrack = (t) => {
    if (t.id !== trackId) {
      setTrackId(t.id);
      setC(startChoices(t));
    }
    setTimeout(() => steps.current[1]?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
  };

  // scroll: fill the progress line and light the step you're on
  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = 0;
      const w = wrap.current;
      if (!w) {
        return;
      }
      const r = w.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height - 120)));
      rail.current?.style.setProperty("--p", String(p));
      let a = 0;
      steps.current.forEach((el, i) => {
        if (el && el.isConnected && el.getBoundingClientRect().top < mid) {
          a = i;
        }
      });
      setActive(a);
      setInside(r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.4);
    };
    const on = () => {
      raf ||= requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [trackId]);

  const estimateText = () =>
    track
      ? [
          `Hi! I used the price calculator for ${track.name}:`,
          "",
          ...est.once.map(([k, v]) => `• ${k}: ${money(v)}`),
          ...est.month.map(([k, v]) => `• ${k}: ${money(v)} / month`),
          "",
          ...(est.total ? [`One-time estimate: ${money(est.total)}`] : []),
          ...(est.monthTotal ? [`Monthly: ${money(est.monthTotal)}`] : []),
        ].join(BR)
      : "";
  const send = () => {
    const lines = [
      ...est.once.map(([k, v]) => `• ${k}: ${money(v)}`),
      ...est.month.map(([k, v]) => `• ${k}: ${money(v)} / month`),
    ];
    setSheet(false);
    contactWith?.({
      needs: est.needs,
      message: "Hi! I used the price calculator. Could you confirm this estimate?",
      // the estimate travels separately so it always reaches our inbox, even if the message is edited
      quote: {
        ref: refId,
        service: track.name,
        lines,
        items: [
          ...est.once.map(([k, v]) => [k, money(v)]),
          ...est.month.map(([k, v]) => [k, `${money(v)} / month`]),
        ],
        total: est.total ? money(est.total) : "",
        monthly: est.monthTotal ? `${money(est.monthTotal)} / month` : "",
      },
    });
  };
  const reset = () => {
    if (track) {
      setC(startChoices(track));
    }
    steps.current[1]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const stepRef = (i) => (el) => (steps.current[i] = el);

  /** the choices of one step, drawn according to its kind */
  const body = (s) => {
    if (s.kind === "base") {
      return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {s.options.map((o) => (
            <PhotoCard
              key={o.id}
              on={c[s.id] === o.id}
              onClick={() => set(s.id, o.id)}
              img={o.photo}
              title={o.name}
              hint={o.hint}
              price={`from ${money(o.base)}`}
            />
          ))}
        </div>
      );
    }
    if (s.kind === "toggles") {
      return (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {s.options.map((o) => (
            <Toggle
              key={o.id}
              on={c[s.id]?.includes(o.id)}
              included={base?.includes?.includes(o.id)}
              onClick={() => flip(s.id, o.id)}
              title={o.name}
              hint={o.hint}
              price={o.per === "month" ? `${money(o.price)}/mo` : `+ ${money(o.price)}`}
            />
          ))}
        </div>
      );
    }
    // scale / pct: pick one
    return (
      <div className={`grid gap-3 ${COLS[s.options.length] || "sm:grid-cols-3"}`}>
        {s.options.map((o) => {
          let hint = o.hint;
          let right;
          if (s.kind === "scale") {
            if (o.sizes) {
              hint = o.sizes[base?.unit ?? 0];
            }
            right =
              s.applies === "base"
                ? base
                  ? money(base.base * o.factor)
                  : null
                : o.factor === 1
                  ? "Standard"
                  : `+${Math.round((o.factor - 1) * 100)}%`;
          } else {
            right = pctText(o.pct, s.on === "base" ? "Included" : "No extra cost");
          }
          return (
            <Choice
              key={o.id}
              on={c[s.id] === o.id}
              onClick={() => set(s.id, o.id)}
              title={o.name}
              hint={hint}
              right={right}
            />
          );
        })}
      </div>
    );
  };

  return (
    <section data-light="" className="relative bg-[var(--ice)] pb-24 pt-20 text-[#121214] sm:pt-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_380px] lg:gap-14 lg:px-8">
        <div ref={wrap} className="relative">
          {/* progress line */}
          <div
            ref={rail}
            aria-hidden="true"
            className="tdp-pb-rail absolute bottom-24 left-[13px] top-2 w-px bg-black/10 sm:left-[19px]"
          />
          <Step
            n={1}
            lit={active >= 0}
            title="What do you need?"
            sub="Pick a service. Its options follow below."
            stepRef={stepRef(0)}
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {TRACKS.map((t) => (
                <PhotoCard
                  key={t.id}
                  on={trackId === t.id}
                  onClick={() => chooseTrack(t)}
                  img={t.photo}
                  title={t.name}
                  hint={t.hint}
                />
              ))}
            </div>
          </Step>
          {track &&
            track.steps.map((s, i) => (
              <Step
                key={`${track.id}-${s.id}`}
                n={i + 2}
                lit={active >= i + 1}
                title={s.title}
                sub={
                  s.kind === "base" || s.applies !== "base" || base
                    ? s.sub
                    : "Pick a type above to see prices."
                }
                stepRef={stepRef(i + 1)}
              >
                {body(s)}
              </Step>
            ))}
        </div>

        {/* receipt (desktop: sticky on the right) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="mb-4 flex gap-1.5" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => (
                <span
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                    i <= active ? "bg-[#9B0B38] bg-fabric" : "bg-black/10"
                  }`}
                />
              ))}
            </div>
            {track && (
              <p className={`${FONT_MONO} mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8a8a90]`}>
                {track.name}
              </p>
            )}
            <Receipt
              est={est}
              note={track?.note}
              onSend={send}
              onReset={reset}
              waText={estimateText()}
              onView={() => {
                setSheet(false);
                setView(true);
              }}
            />
          </div>
        </aside>
      </div>

      {/* phones: a bar at the bottom with the total; tap to open the receipt */}
      <div
        className={`fixed inset-x-0 bottom-0 z-[60] p-3 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] lg:hidden ${
          (inside && track) || sheet ? "translate-y-0" : "translate-y-[120%]"
        }`}
      >
        {sheet ? (
          <div className="max-h-[78svh] overflow-auto rounded-[22px] shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.5)]">
            <Receipt
              est={est}
              note={track?.note}
              onSend={send}
              onReset={reset}
              waText={estimateText()}
              onView={() => {
                setSheet(false);
                setView(true);
              }}
            />
            <button
              type="button"
              onClick={() => setSheet(false)}
              className="mt-2 w-full rounded-full bg-white py-3 text-[14px] font-medium text-[#121214]"
            >
              Keep choosing
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setSheet(true)}
            className="flex w-full items-center justify-between gap-3 rounded-full bg-[#121214] py-2.5 pl-5 pr-2.5 text-left text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]"
          >
            <span>
              <span className={`${FONT_MONO} block text-[10px] uppercase tracking-[0.2em] text-white/50`}>
                Your estimate
              </span>
              <span className="block text-[18px] font-semibold tabular-nums">
                {est.total > 0 && money(est.total)}
                {est.monthTotal > 0 && (
                  <span className={est.total > 0 ? "text-[13px] font-normal text-[#F6ECE7]" : ""}>
                    {est.total > 0 ? " + " : ""}
                    {money(est.monthTotal)}/mo
                  </span>
                )}
                {!est.total && !est.monthTotal && money(0)}
              </span>
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-[#9B0B38] bg-fabric px-4 py-2.5 text-[13px] font-semibold text-white">
              Details <ChevronUpIcon className="h-4 w-4" />
            </span>
          </button>
        )}
      </div>
      {view && track && (
        <PackageView
          track={track}
          est={est}
          refId={refId}
          onClose={() => setView(false)}
          onSend={() => {
            setView(false);
            send();
          }}
        />
      )}
    </section>
  );
}
