import { useEffect, useRef } from "react";
import { tdMark } from "../../components/brand/assets.js";
import { NavLink } from "../../components/ui/NavLink.jsx";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { useInView } from "../../hooks/useInView.js";
import { clamp01, easeInOutCubic, lerp } from "../../lib/math.js";
import { FONT_DISPLAY, FONT_MONO, FONT_SERIF } from "../../lib/theme.js";
import { photo } from "../services/servicePhotos.js";

/** The ring: our 7 clients, with what we do in between (12 cards, each a real photo). */
const C = (k) => ({ client: k, t: TESTIMONIALS[k], img: photo(TESTIMONIALS[k].photo) });
const W = (word, img) => ({ word, img: photo(img) });
const RING = [
  C(0),
  W("Websites", "01c"),
  C(1),
  C(2),
  W("Marketing", "x3-analytics"),
  C(3),
  W("Design", "05-ui-ux-design"),
  C(4),
  C(5),
  W("SEO", "09-seo"),
  C(6),
  W("Video", "11-video-editing"),
];
const RING_SLOTS = RING.length;

/** Front face of a ring card: a photo with its label (a client, or one of our services). */
function RingFace({ c }) {
  return (
    <div className="tdp-rc-face absolute inset-0 overflow-hidden rounded-[0.6em] bg-[#15110E] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] ring-1 ring-white/10 [backface-visibility:hidden] [opacity:var(--f,1)]">
      <img
        src={c.img}
        alt=""
        draggable={false}
        className="tdp-rc-img absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="tdp-rc-shade absolute inset-0 bg-black" />
      <span className="tdp-rc-label absolute inset-x-0 bottom-0 p-[0.6em] text-white">
        <span className={`${FONT_MONO} block text-[0.24em] uppercase tracking-[0.2em] text-white/70`}>
          {c.t ? c.t.kind : "We do"}
        </span>
        <span className="mt-[0.15em] block text-[0.62em] font-semibold leading-[1.05] tracking-[-0.02em]">
          {c.t ? c.t.name : c.word}
        </span>
      </span>
    </div>
  );
}

/**
 * Works page hero: 3D ring of client cards; scroll to rotate, click a client to open their testimonial.
 */
export function PortfolioRing({ go, onOpen }) {
  const t = useRef(null);
  const a = useRef(null);
  const o = useRef(null);
  const r = useRef(null);
  const l = useRef(null);
  const s = useRef([]);
  const u = useInView(t, "0px");
  const i = RING;
  const c = useRef(false);
  useEffect(() => {
    const v = t.current;
    const h = a.current;
    const w = o.current;
    if (!v || !h || !w) {
      return;
    }
    const A = RING_SLOTS;
    const p = 360 / A;
    const f = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = {
      R: 1000,
      P: 600,
      o: 900,
      start: -1.7,
    };
    let L = v.__auto || 0;
    let y = performance.now();
    let C = 0;
    // cards light up only when the mouse really moves, never because the page scrolled under it
    let hot = false;
    let mouse = { x: -1, y: -1 };
    const heat = (on) => {
      if (on !== hot) {
        hot = on;
        w.classList.toggle("hot", on);
      }
    };
    const P = () => {
      const X = h.clientWidth;
      const re = h.clientHeight;
      const Ze = X < 640 ? X * 1.75 : X * 0.95;
      const ue = Ze * 0.6;
      const Ae = Ze * 0.9;
      const Fe = Ze * 2 * Math.sin(Math.PI / A) * 0.9;
      const be = Fe * 1.3;
      Object.assign(m, {
        R: Ze,
        P: ue,
        o: Ae,
        start: X < 640 ? -2.2 : -1.7,
      });
      h.style.perspective = `${ue}px`;
      s.current.forEach((ye) => {
        if (ye) {
          Object.assign(ye.style, {
            width: `${Fe}px`,
            height: `${be}px`,
            marginLeft: `${-Fe / 2}px`,
            marginTop: `${-be / 2}px`,
            fontSize: `${Fe / 7}px`,
          });
        }
      });
    };
    const F = () => {
      const X = v.getBoundingClientRect();
      return clamp01(-X.top / Math.max(1, X.height - window.innerHeight));
    };
    const k = (X) => {
      const { R, P: Ze, o: ue } = m;
      const Ae = F();
      const Fe = Math.min(50, Math.max(0, X - y));
      y = X;
      const be = easeInOutCubic(clamp01((Ae - 0.02) / 0.5));
      const ye = clamp01((Ae - 0.52) / 0.48);
      if (!f && !(c.current && hot)) {
        L -= Fe * 0.008;
      }
      v.__auto = L;
      const so = L - ye * 150 - be * 40;
      const uo = lerp(m.start * R, Ze - ue, be);
      const io = (_, Pe, ut = "") => {
        if (_) {
          _.style.opacity = String(Pe);
          _.style.pointerEvents = Pe > 0.5 ? "auto" : "none";
          if (ut) {
            _.style.transform = ut;
          }
        }
      };
      io(r.current, 1 - clamp01(Ae / 0.03));
      // the line at the bottom: gone before the projects push the ring up
      const gone = clamp01((h.clientHeight - v.getBoundingClientRect().bottom) / (h.clientHeight * 0.14));
      io(l.current, clamp01((be - 0.85) / 0.15) * (1 - gone));
      if (be < 1) {
        const _ = lerp(-22, 0, be);
        const Pe = lerp(-9, 0, be);
        w.style.transform = `translateZ(${uo}px) rotateX(${_}deg) rotateZ(${Pe}deg) rotateY(${so}deg)`;
        const ut = Math.sin((_ * Math.PI) / 180);
        const ea = Math.cos((_ * Math.PI) / 180);
        const me = Math.sin((Pe * Math.PI) / 180);
        s.current.forEach((qe, Ue) => {
          if (!qe) {
            return;
          }
          const Lr = ((Ue * p + so) * Math.PI) / 180;
          const yr = -R * Math.sin(Lr);
          const Ne = -R * Math.cos(Lr);
          const Je = yr * me;
          const Sa = uo + Je * ut + Ne * ea;
          const He = clamp01((Ze - R * 0.55 - Sa) / (R * 0.25));
          qe.style.transform = `rotateY(${Ue * p}deg) translateZ(${-R}px)`;
          qe.style.setProperty("--f", String(He));
          qe.style.pointerEvents = "none";
          qe.style.visibility = He > 0 ? "visible" : "hidden";
        });
      } else {
        w.style.transform = "none";
        s.current.forEach((_, Pe) => {
          if (!_) {
            return;
          }
          const ut = Pe * p + so;
          const ea = (ut * Math.PI) / 180;
          const me = uo - R * Math.cos(ea);
          const qe = clamp01((Ze - R * 0.55 - me) / (R * 0.25));
          _.style.transform = `translate3d(${-R * Math.sin(ea)}px, 0px, ${me}px) rotateY(${ut}deg)`;
          _.style.setProperty("--f", String(qe));
          _.style.pointerEvents = qe > 0.6 ? "auto" : "none";
          _.style.visibility = qe > 0 ? "visible" : "hidden";
        });
      }
    };
    const b = (X) => {
      k(X);
      C = requestAnimationFrame(b);
    };
    P();
    k(performance.now());
    if (u) {
      C = requestAnimationFrame(b);
    }
    const E = () => {
      heat(false);
      k(performance.now());
    };
    const M = (e) => {
      if (e.pointerType === "mouse" && (e.clientX !== mouse.x || e.clientY !== mouse.y)) {
        mouse = { x: e.clientX, y: e.clientY };
        heat(true);
      }
    };
    v.addEventListener("pointermove", M, { passive: true });
    window.addEventListener("scroll", E, {
      passive: true,
    });
    const j = new ResizeObserver(() => {
      P();
      k(performance.now());
    });
    j.observe(h);
    return () => {
      cancelAnimationFrame(C);
      window.removeEventListener("scroll", E);
      v.removeEventListener("pointermove", M);
      heat(false);
      j.disconnect();
    };
  }, [u]);
  const x = "underline decoration-[#9B0B38] decoration-2 underline-offset-[6px] tdp-hovercloth";
  return (
    <section
      ref={t}
      data-flow=""
      className="tdp-onnodes tdp-glow relative z-[1] text-[#FFFFFF]"
      style={{
        height: "320vh",
      }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={a}
          className="absolute inset-0"
          style={{
            perspectiveOrigin: "50% 50%",
          }}
        >
          {/* the ring sits a little above centre so the line at the bottom never covers it */}
          <div ref={o} className="tdp-ring absolute left-1/2 top-[42%] h-0 w-0 [transform-style:preserve-3d]">
            {i.map((v, h) => (
              <div
                ref={(w) => (s.current[h] = w)}
                role={v.t ? "button" : undefined}
                tabIndex={v.t ? 0 : -1}
                aria-label={v.t ? `Open ${v.t.name} testimonial` : v.word}
                onClick={() => v.t && onOpen?.(v.client)}
                onKeyDown={(w) =>
                  v.t && (w.key === "Enter" || w.key === " ") && (w.preventDefault(), onOpen?.(v.client))
                }
                onMouseEnter={() => (c.current = true)}
                onMouseLeave={() => (c.current = false)}
                className={`tdp-rc absolute left-0 top-0 outline-none [transform-style:preserve-3d] focus-visible:[&>div:first-child]:ring-4 focus-visible:[&>div:first-child]:ring-[#9B0B38] ${v.t ? "cursor-pointer" : ""}`}
                key={v.t ? v.t.name : v.word}
              >
                <RingFace c={v} />
                <div className="tdp-rc-face absolute inset-0 flex items-center justify-center rounded-[0.6em] border border-white/10 bg-[#15110E] [backface-visibility:hidden] [opacity:var(--f,1)] [transform:rotateY(180deg)]">
                  <img src={tdMark} alt="" className="h-[2.1em] w-auto" draggable="false" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div
          ref={r}
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className={`${FONT_MONO} text-[10px] uppercase tracking-[0.35em] text-[#A1A1AA]`}>
            Scroll to explore
          </span>
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="absolute inset-0 bg-gradient-to-b from-[#FFE2CC] to-[#9B0B38] motion-safe:animate-[tdp-scrollcue_2.2s_ease-in-out_infinite]" />
          </span>
        </div>
        <div
          ref={l}
          className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-4 pb-8 pt-16 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-10"
          style={{
            opacity: 0,
          }}
        >
          <p
            className={`${FONT_SERIF} max-w-2xl text-[clamp(1.25rem,2.2vw,1.9rem)] leading-tight text-[#FFFFFF]`}
          >
            We build products for{" "}
            <NavLink to="contact" go={go} className={x}>
              founders
            </NavLink>
            , online stores for{" "}
            <NavLink to="services" go={go} className={x}>
              brands
            </NavLink>{" "}
            and systems for{" "}
            <NavLink to="packages" go={go} className={x}>
              growing teams
            </NavLink>
            . Or just{" "}
            <NavLink to="contact" go={go} className={x}>
              talk to us
            </NavLink>
            .
          </p>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <span
              className={`${FONT_MONO} flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#9B0B38] bg-fabric motion-safe:animate-pulse" />{" "}
              <span className="only-fine">Click</span>
              <span className="only-touch">Tap</span> a client to hear their story
            </span>
            <span className="flex items-baseline gap-2">
              <span className={`${FONT_DISPLAY} text-3xl font-semibold tabular-nums sm:text-4xl`}>
                {TESTIMONIALS.length}
              </span>
              <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]`}>
                Happy clients
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
