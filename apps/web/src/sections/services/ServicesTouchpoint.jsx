import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRightIcon } from "lucide-react";
import { SERVICES } from "../../data/services.js";
import { easeInOutCubic } from "../../lib/math.js";
import { FONT_MONO } from "../../lib/theme.js";
import { IntroFilmLoop } from "./IntroFilm.jsx";
import { ServiceCase } from "./ServiceCase.jsx";

import { SERVICE_PHOTOS, photo } from "./servicePhotos.js";
/** small photo chips that settle around the white card once it lands */
const CHIPS = ["x1-macbook", "x3-analytics", "x2-design-system", "x4-clapperboard", "x5-team", "09-seo"].map(
  photo,
);

/**
 * Masonry layout: which service sits in which column, and each tile's height
 * (as a multiple of the column width). "card" = the white typewriter card.
 */
const LAYOUT_WIDE = [
  [
    [0, 1.02],
    [3, 1.0],
    [6, 1.22],
    [9, 0.96],
  ],
  [
    ["card", 0.56],
    [1, 1.16],
    [4, 1.0],
    [7, 1.12],
  ],
  [
    [2, 0.58],
    [5, 1.26],
    [8, 1.0],
    [10, 1.16],
  ],
];
const LAYOUT_NARROW = [
  [
    [0, 1.25],
    [2, 1.05],
    [4, 1.3],
    [6, 1.05],
    [8, 1.25],
    [10, 1.05],
  ],
  [
    [1, 1.05],
    [3, 1.3],
    [5, 1.05],
    [7, 1.25],
    [9, 1.1],
  ],
];
/** extra top offset of each column at rest (the side columns sit lower than the card) */
const COL_DROP_WIDE = [0.32, 0, 0.32];
/** gentle parallax once the grid is scrolling (px of shift per px scrolled) */
const PARALLAX_WIDE = [0.06, -0.04, 0.1];

/**
 * Services: a white card fills the screen and types its line; scrolling shrinks it into
 * the middle tile of a three-column photo grid while the heading appears
 * behind it and the side columns rise in. Then the 11 service tiles scroll with a gentle
 * parallax. Clicking a tile opens the service details.
 */
export function ServicesTouchpoint({ contactWith }) {
  const sec = useRef(null);
  const stick = useRef(null);
  const slot = useRef(null);
  const panel = useRef(null);
  const head = useRef(null);
  const cols = useRef([]);
  const chips = useRef(null);
  const [geo, setGeo] = useState(null);
  const [open, setOpen] = useState(null);

  // measure: column width, intro scroll distance
  useLayoutEffect(() => {
    const m = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const narrow = W < 700;
      const pad = narrow ? 16 : Math.min(100, Math.max(24, W * 0.05));
      const gap = narrow ? 12 : 24;
      const layout = narrow ? LAYOUT_NARROW : LAYOUT_WIDE;
      const n = layout.length;
      const colW = (W - pad * 2 - gap * (n - 1)) / n;
      setGeo({ W, H, narrow, pad, gap, colW, layout, intro: Math.round(H * (narrow ? 0.95 : 1.15)) });
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  // scroll-driven intro + parallax
  useEffect(() => {
    if (!geo) {
      return;
    }
    let raf = 0;
    const cl = (v) => Math.min(1, Math.max(0, v));
    const frame = () => {
      raf = 0;
      const s = sec.current;
      const sl = slot.current;
      const st = stick.current;
      const pn = panel.current;
      if (!s || !sl || !st || !pn) {
        return;
      }
      const y = -s.getBoundingClientRect().top; // px scrolled into the section
      const p = cl(y / geo.intro);
      const e = easeInOutCubic(p);
      const extra = Math.max(0, y - geo.intro);
      // parallax for the columns once the grid scrolls
      const par = geo.narrow ? [0, 0] : PARALLAX_WIDE;
      cols.current.forEach((c, i) => {
        if (!c) {
          return;
        }
        const rise =
          i === (geo.narrow ? -1 : 1)
            ? 0
            : (1 - e) * geo.H * (geo.narrow ? 0.5 : 0.85) * (i === 2 ? 1.15 : 1);
        c.style.transform = `translate3d(0, ${rise + extra * par[i]}px, 0)`;
        c.style.opacity = String(geo.narrow ? 0.25 + e * 0.75 : cl(e * 1.4));
      });
      // the white card: full screen -> its slot in the grid
      const sr = sl.getBoundingClientRect();
      const tr = st.getBoundingClientRect();
      const inset = geo.narrow ? 10 : 16;
      const full = { x: inset, y: inset - tr.top, w: geo.W - inset * 2, h: geo.H - inset * 2 };
      const shift = geo.narrow ? 0 : extra * PARALLAX_WIDE[1];
      const to = { x: sr.left - tr.left, y: sr.top - tr.top + shift, w: sr.width, h: sr.height };
      // once the intro is over the card simply sits in its slot
      const L = (a, b) => a + (b - a) * e;
      const top = p < 1 ? L(full.y, to.y) : to.y;
      Object.assign(pn.style, {
        left: `${L(full.x, to.x)}px`,
        top: `${top}px`,
        width: `${L(full.w, to.w)}px`,
        height: `${L(full.h, to.h)}px`,
        borderRadius: `${L(geo.narrow ? 16 : 12, 12)}px`,
      });
      pn.style.setProperty("--k", String(e)); // text size + chips read this
      // the intro film keeps its full-screen layout and is scaled to the card's width
      const cw = L(full.w, to.w);
      const fs = cw / full.w;
      pn.style.setProperty("--fs", String(fs));
      pn.style.setProperty("--fw", `${full.w}px`);
      pn.style.setProperty("--fh", `${L(full.h, to.h) / fs}px`);
      if (head.current) {
        head.current.style.opacity = String(cl((e - 0.25) / 0.6));
        head.current.style.transform = `translateY(${(1 - e) * 40}px)`;
      }
      if (chips.current) {
        chips.current.style.opacity = String(cl((e - 0.7) / 0.3));
      }
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geo]);

  if (!geo) {
    return <section className="h-[100svh]" />;
  }
  const { layout, colW, gap, pad, narrow, intro } = geo;
  const drops = narrow ? layout.map(() => 0) : COL_DROP_WIDE;
  const colH = layout.map((c, i) => drops[i] * colW + c.reduce((t, [, r]) => t + r * colW + gap, 0));
  const gridH = Math.max(...colH);
  const headH = narrow ? 330 : Math.max(330, geo.H * 0.43);
  const contentH = headH + (narrow ? colW * 2 * 1.3 + gap : 0) + gridH + 60;

  const cardH = narrow ? colW * 2 * 1.3 : 0.56 * colW;

  return (
    <section ref={sec} data-light="" className="tdp-touch relative" style={{ height: contentH + intro }}>
      <div ref={stick} className="sticky top-0 overflow-hidden" style={{ height: contentH }}>
        {/* sky */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[100svh] tdp-touch-sky" />
        {/* headline */}
        <div
          ref={head}
          className="tdp-touch-head relative z-[1] mx-auto text-center text-white"
          style={{
            paddingTop: narrow ? 92 : Math.max(96, geo.H * 0.13),
            height: headH,
            opacity: 0,
            paddingLeft: pad,
            paddingRight: pad,
          }}
        >
          <h1>The right thinking behind every digital decision.</h1>
          <p>
            From building a recognisable brand to developing the technology that brings it to life: connected
            creative and technical services that help businesses create and improve their digital presence.
          </p>
        </div>
        {/* grid */}
        <div className="relative z-[2]" style={{ paddingLeft: pad, paddingRight: pad }}>
          {narrow && <div ref={slot} style={{ height: cardH, marginBottom: gap }} />}
          <div className="flex items-start" style={{ gap }}>
            {layout.map((col, ci) => (
              <div
                key={ci}
                ref={(el) => (cols.current[ci] = el)}
                className="flex min-w-0 flex-1 flex-col will-change-transform"
                style={{ gap, paddingTop: drops[ci] * colW }}
              >
                {col.map(([k, r]) =>
                  k === "card" ? (
                    <div key="card" ref={slot} style={{ height: r * colW }} />
                  ) : (
                    <Tile key={k} i={k} h={r * colW} narrow={narrow} onOpen={setOpen} />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
        {/* the white card (moves from full screen into its slot) */}
        <div
          ref={panel}
          className="tdp-touch-card absolute z-[3] overflow-hidden bg-white shadow-[0_30px_80px_-40px_rgba(20,40,50,0.45)]"
        >
          <div
            ref={chips}
            className="pointer-events-none absolute inset-0"
            style={{ opacity: 0 }}
            aria-hidden="true"
          >
            {CHIPS.map((src, i) => (
              <img key={src} src={src} alt="" className={`tdp-touch-chip c${i}`} draggable={false} />
            ))}
          </div>
          <IntroFilmLoop />
        </div>
      </div>
      {open !== null &&
        createPortal(
          <ServiceCase
            index={open}
            onClose={() => setOpen(null)}
            onPick={(k) => setOpen(k)}
            contactWith={contactWith}
          />,
          document.body,
        )}
    </section>
  );
}

/** One service tile: real photo, title top-left, details + arrow at the bottom. */
function Tile({ i, h, narrow, onOpen }) {
  const s = SERVICES[i];
  return (
    <button
      type="button"
      onClick={() => onOpen(i)}
      className="tdp-st group relative block w-full overflow-hidden text-left"
      style={{ height: h, borderRadius: narrow ? 12 : 10 }}
      aria-label={`${s.title}: ${s.sub}. Open details`}
    >
      <span className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]">
        {SERVICE_PHOTOS[i].map((src, k) => (
          <img
            key={src}
            src={src}
            alt=""
            loading="lazy"
            draggable={false}
            className="tdp-st-img absolute inset-0 h-full w-full object-cover"
            style={{ animationDelay: `${k * 4.5 - (i % 5) * 1.7}s`, "--px": `${(i % 2 ? -1 : 1) * 3}%` }}
          />
        ))}
      </span>
      <span aria-hidden="true" className="tdp-st-shade absolute inset-0" />
      <span
        className="absolute left-0 top-0 p-4 font-semibold leading-[1.05] tracking-[-0.02em] text-white sm:p-7"
        style={{
          fontSize: narrow ? 17 : "clamp(1.4rem,2.1vw,2.2rem)",
          textShadow: "0 1px 18px rgba(0,0,0,.25)",
        }}
      >
        {s.title}
      </span>
      <span className="tdp-st-more absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
        <span className="min-w-0">
          <span
            className={`${FONT_MONO} tdp-st-code block text-[10px] uppercase tracking-[0.22em] text-white/70`}
          >
            {s.code} · {s.kind}
          </span>
          <span className="tdp-st-sub mt-1 block text-[13px] font-medium text-white sm:text-[15px]">
            {s.sub}
          </span>
        </span>
        <span className="tdp-st-go flex h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-[#121214]">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </span>
    </button>
  );
}
