import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { MARK_MASK_STYLE } from "../../components/brand/BrandMark.jsx";
import { logoWordmark } from "../../components/brand/assets.js";
import { Eyebrow } from "../../components/ui/Eyebrow.jsx";
import { SERVICES, SERVICE_COUNT } from "../../data/services.js";
import { useInView } from "../../hooks/useInView.js";
import { clamp01, lerp } from "../../lib/math.js";
import { CONTAINER, FONT_DISPLAY, FONT_MONO, GRADIENT_TEXT } from "../../lib/theme.js";
import { BookCover } from "./BookCover.jsx";
import { BookSpine } from "./BookSpine.jsx";
import { ServiceDetail } from "./ServiceDetail.jsx";
import { Wafer } from "./Wafer.jsx";
export const spineColors = (e) => ({
  bg: SERVICES[e % SERVICES.length].color,
  fg: "#0A0D0E",
});
/**
 * Services page: a balanced bookshelf of the 8 services; hover shows the wafer, click dives into the book.
 */
export function ServiceShelf({ contactWith }) {
  const t = SERVICES.length;
  const a = useRef(null);
  const o = useRef(null);
  const r = useRef([]);
  const l = useRef([]);
  const s = useRef(null);
  const u = useRef(0);
  const [i, d] = useState(0);
  const [g, c] = useState(false);
  const [x, v] = useState(null);
  const [h, w] = useState(null);
  const [A, p] = useState(null);
  const f = useInView(a, "0px");
  const m = () => {
    const F = a.current;
    if (!F) {
      return 0;
    }
    const k = F.getBoundingClientRect();
    return clamp01(-k.top / Math.max(1, k.height - window.innerHeight));
  };
  const L = useCallback(
    (F) => {
      const k = a.current;
      if (!k) {
        return;
      }
      const b = k.getBoundingClientRect().top + window.scrollY;
      const E = k.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: b + (E * Math.max(0, Math.min(t - 1, F))) / (t - 1),
        behavior: "smooth",
      });
    },
    [t],
  );
  useEffect(() => {
    const F = o.current;
    if (!F) {
      return;
    }
    const k = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let b = 0;
    const E = () => {
      const ue = m() * (t - 1);
      u.current = k ? ue : lerp(u.current, ue, 0.12);
      if (Math.abs(u.current - ue) < 0.001) {
        u.current = ue;
      }
      const Ae = u.current;
      const Fe = F.clientWidth;
      const be = Fe < 640;
      const ye = Math.min(be ? Fe * 0.5 : Fe * 0.2, (F.clientHeight * 0.74) / 1.18, 300);
      const so = ye * 1.18;
      const uo = ye * 0.16;
      const io = ye + uo * 2;
      const _ = SERVICE_COUNT;
      const Pe = Math.max(
        be ? ye * 0.17 : ye * 0.15,
        Math.min(ye * 0.26, (Fe * 0.94 - io) / ((_ - 1) * 1.85)),
      );
      const ut = Pe * 0.85;
      const ea = be ? 700 : Math.max(1300, Fe * 1.05);
      const me = Array.from(
        {
          length: _,
        },
        (Ne, Je) => {
          const Sa = ((((Je - Ae) % _) + _ + _ / 2 + 0.5) % _) - _ / 2 - 0.5;
          return {
            k: Je,
            d: Sa,
            w: Pe + ut + (io - Pe - ut) * Math.max(0, 1 - Math.abs(Sa)),
          };
        },
      ).sort((Ne, Je) => Ne.d - Je.d);
      let qe = 0;
      me.forEach((Ne) => {
        Ne.c = qe + Ne.w / 2;
        qe += Ne.w;
      });
      let Ue = 0;
      while (Ue < me.length - 2 && me[Ue + 1].d <= 0) {
        Ue++;
      }
      const Lr = me[Ue].c + (me[Ue + 1].c - me[Ue].c) * (-me[Ue].d / (me[Ue + 1].d - me[Ue].d));
      me.forEach(({ k: Ne, d: Je, c: Sa }) => {
        const He = r.current[Ne];
        if (!He) {
          return;
        }
        const $l = Math.max(0, 1 - Math.abs(Je));
        const en = Sa - Lr;
        const Bu = Math.asin(Math.max(-0.95, Math.min(0.95, en / ea)));
        const Vc = -ea * (1 - Math.cos(Bu));
        const jc = (1 - $l) * 90 * (Je < 0 ? -1 : 1);
        He.style.setProperty("--w", `${ye}px`);
        He.style.setProperty("--h", `${so}px`);
        He.style.setProperty("--d", `${Pe}px`);
        He.style.fontSize = `${ye / 9}px`;
        const Xc = -((ye - Pe) / 2) * (1 - $l);
        He.style.transform = `translate3d(${en}px, 0, ${Vc + Xc + $l * 30}px) rotateY(${(-Bu * 180) / Math.PI + jc}deg)`;
        He.style.zIndex = String(100 - Math.round(Math.abs(Je) * 4));
        const Ru = clamp01((_ / 2 + 0.5 - Math.abs(Je + 0.5)) / 0.5);
        He.style.opacity = String(Ru);
        He.style.visibility = Ru <= 0 || Math.abs(en) > Fe * 0.75 ? "hidden" : "visible";
      });
      if (s.current) {
        s.current.style.left = `${(Ae / (t - 1)) * 100}%`;
      }
      const yr = Math.round(Ae);
      d((Ne) => (Ne === yr ? Ne : yr));
    };
    const j = () => {
      E();
      b = requestAnimationFrame(j);
    };
    E();
    if (f) {
      b = requestAnimationFrame(j);
    }
    let X = 0;
    const re = () => {
      clearTimeout(X);
      X = setTimeout(() => {
        const ue = m();
        if (ue <= 0 || ue >= 1) {
          return;
        }
        const Ae = ue * (t - 1);
        if (Math.abs(Ae - Math.round(Ae)) > 0.04) {
          L(Math.round(Ae));
        }
      }, 200);
    };
    const Ze = (ue) => {
      if (A === null && !(m() <= 0) && !(m() >= 1)) {
        if (ue.key === "ArrowRight") {
          L(Math.round(u.current) + 1);
        }
        if (ue.key === "ArrowLeft") {
          L(Math.round(u.current) - 1);
        }
      }
    };
    window.addEventListener("scroll", re, {
      passive: true,
    });
    window.addEventListener("keydown", Ze);
    return () => {
      cancelAnimationFrame(b);
      clearTimeout(X);
      window.removeEventListener("scroll", re);
      window.removeEventListener("keydown", Ze);
    };
  }, [f, t, L, A]);
  const y = (F) => {
    if (F !== i) {
      L(F % t);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      p(F);
      return;
    }
    v(F);
    setTimeout(() => {
      const b = l.current[F];
      const E = b
        ? b.getBoundingClientRect()
        : {
            left: innerWidth / 2 - 100,
            top: innerHeight / 2 - 100,
            width: 200,
          };
      w({
        x: E.left + E.width / 2,
        y: E.top + E.width / 2,
        size: E.width,
        i: F,
        go: false,
      });
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          w(
            (j) =>
              j && {
                ...j,
                go: true,
              },
          ),
        ),
      );
      setTimeout(() => {
        p(F);
        v(null);
      }, 1350);
      setTimeout(() => w(null), 2450);
    }, 650);
  };
  const C = SERVICES[i];
  const P = spineColors(i);
  return (
    <section
      ref={a}
      className="relative"
      style={{
        height: `calc(100vh + ${(t - 1) * 30}vh)`,
      }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className={`${CONTAINER} relative z-[120] pt-24 sm:pt-28`}>
          <Eyebrow>Services</Eyebrow>
          <h1
            className={`${FONT_DISPLAY} mt-3 text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl`}
          >
            Our shelf of <span className={GRADIENT_TEXT}>services.</span>
          </h1>
        </div>
        <div
          ref={o}
          className="relative flex-1"
          style={{
            perspective: "1600px",
            perspectiveOrigin: "50% 30%",
          }}
        >
          <div className="absolute inset-x-0 top-[86%] h-0 [transform-style:preserve-3d]">
            {Array.from(
              {
                length: SERVICE_COUNT,
              },
              (F, k) => {
                const b = SERVICES[k % t];
                const E = k === i;
                return (
                  <div
                    ref={(j) => (r.current[k] = j)}
                    role="button"
                    tabIndex={0}
                    data-no-burst=""
                    aria-label={E ? `Open ${b.title}` : `Show ${b.title}`}
                    onClick={() => y(k)}
                    onKeyDown={(j) => (j.key === "Enter" || j.key === " ") && (j.preventDefault(), y(k))}
                    onMouseEnter={() => E && c(true)}
                    onMouseLeave={() => c(false)}
                    className="absolute left-1/2 top-0 cursor-pointer outline-none [transform-style:preserve-3d] focus-visible:[&_.tdp-cover]:ring-4 focus-visible:[&_.tdp-cover]:ring-[#CFE7EA]"
                    style={{
                      width: "var(--w)",
                      height: "var(--h)",
                      marginLeft: "calc(var(--w) / -2)",
                      marginTop: "calc(var(--h) / -1)",
                    }}
                    key={`${b.code}-${k}`}
                  >
                    <div
                      ref={(j) => (l.current[k] = j)}
                      className="absolute left-[6%] top-[6%] w-[88%] transition-transform duration-[650ms] ease-[cubic-bezier(.2,.8,.2,1)]"
                      style={{
                        transform: `translateZ(calc(var(--d) / 2 - 2px)) translateX(${x === k ? "78%" : E && g ? "26%" : "0%"}) rotate(${x === k ? 220 : E && g ? 60 : 0}deg)`,
                        visibility: E && (g || x === k) ? "visible" : "hidden",
                      }}
                    >
                      <Wafer book={b} />
                    </div>
                    <div
                      className="tdp-cover absolute inset-0 rounded-[0.25em] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.9)] [backface-visibility:hidden]"
                      style={{
                        transform: "translateZ(calc(var(--d) / 2))",
                      }}
                    >
                      <BookCover book={b} i={k % t} />
                    </div>
                    <div
                      className="absolute inset-0 rounded-[0.25em] [backface-visibility:hidden]"
                      style={{
                        transform: "rotateY(180deg) translateZ(calc(var(--d) / 2))",
                        background: spineColors(k % t).bg,
                      }}
                    />
                    <div
                      className="absolute left-1/2 top-0 h-full [backface-visibility:hidden]"
                      style={{
                        width: "var(--d)",
                        marginLeft: "calc(var(--d) / -2)",
                        transform: "rotateY(-90deg) translateZ(calc(var(--w) / 2))",
                      }}
                    >
                      <BookSpine book={b} i={k % t} />
                    </div>
                    <div
                      className="absolute left-1/2 top-0 h-full [backface-visibility:hidden]"
                      style={{
                        width: "var(--d)",
                        marginLeft: "calc(var(--d) / -2)",
                        transform: "rotateY(90deg) translateZ(calc(var(--w) / 2))",
                        visibility: E ? "hidden" : "visible",
                      }}
                    >
                      <BookSpine book={b} i={k % t} />
                    </div>
                  </div>
                );
              },
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-[-10%] top-[86%] h-16 rounded-[50%/100%_100%_0_0] border-t border-dashed border-white/25 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),transparent)]" />
        </div>
        <div className="relative z-[120] pb-6 sm:pb-8">
          <div className={`${CONTAINER} flex items-center justify-between gap-4`}>
            <button
              type="button"
              onClick={() => L(i - 1)}
              aria-label="Previous service"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <div className="min-w-0 text-center">
              <div
                className={`${FONT_MONO} flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#A1A1AA]`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    background: P.bg,
                  }}
                />
                {C.code} — {C.kind}
              </div>
              <div className={`${FONT_DISPLAY} mt-1.5 truncate text-lg font-semibold text-white sm:text-xl`}>
                {C.title}
              </div>
              <div className="mt-0.5 truncate text-sm text-[#A1A1AA]">{C.sub}</div>
            </div>
            <button
              type="button"
              onClick={() => L(i + 1)}
              aria-label="Next service"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#E6F4F3]"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
          <div className={`${CONTAINER} relative mt-4`}>
            <div className="relative flex h-8 items-end justify-between">
              {Array.from(
                {
                  length: (t - 1) * 6 + 1,
                },
                (F, k) => (
                  <span className={`w-px ${k % 6 === 0 ? "h-4 bg-white/50" : "h-2 bg-white/20"}`} key={k} />
                ),
              )}
              <span
                ref={s}
                className="absolute bottom-0 h-7 w-0.5 -translate-x-1/2 rounded-full bg-[#CFE7EA] shadow-[0_0_10px_#CFE7EA]"
              />
            </div>
            <div className="mt-1 flex justify-between">
              {SERVICES.map((F, k) => (
                <button
                  type="button"
                  data-no-burst=""
                  onClick={() => L(k)}
                  className={`${FONT_MONO} w-0 text-center text-[10px] transition-colors ${k === i ? "text-white" : "text-[#71717A] hover:text-white"}`}
                  key={F.code}
                >
                  <span className="-ml-2 inline-block w-4">{String(k + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>
          <p
            className={`${FONT_MONO} mt-3 text-center text-[10px] uppercase tracking-[0.3em] text-[#71717A]`}
          >
            Scroll to browse · click the book to open
          </p>
        </div>
      </div>
      {h &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[95]"
            style={{
              opacity: A !== null ? 0 : 1,
              transition: "opacity .5s ease .5s",
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                left: h.x - h.size / 2,
                top: h.y - h.size / 2,
                width: h.size,
                height: h.size,
                background: SERVICES[h.i].color,
                transform: `scale(${h.go ? (Math.hypot(innerWidth, innerHeight) * 2.1) / h.size : 0.5})`,
                transition: "transform .75s cubic-bezier(.7,0,.2,1)",
              }}
            />
            <div
              className="absolute"
              style={{
                left: h.x - h.size / 2,
                top: h.y - h.size / 2,
                width: h.size,
                transform: h.go ? "scale(1.3) rotate(200deg)" : "none",
                opacity: h.go ? 0 : 1,
                transition: "transform .6s cubic-bezier(.2,.8,.2,1), opacity .4s ease .15s",
              }}
            >
              <Wafer book={SERVICES[h.i]} />
            </div>
            {h.go && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  role="img"
                  aria-label="The Devpers"
                  className="block aspect-[488/99] w-[min(70vw,440px)] bg-[#0A0D0E] motion-safe:animate-[tdp-logo-in_.8s_.3s_cubic-bezier(.2,.8,.2,1)_both]"
                  style={{
                    ...MARK_MASK_STYLE,
                    WebkitMaskImage: `url(${logoWordmark})`,
                    maskImage: `url(${logoWordmark})`,
                  }}
                />
              </div>
            )}
          </div>,
          document.body,
        )}
      {A !== null &&
        createPortal(
          <ServiceDetail index={A} onClose={() => p(null)} onPick={(F) => p(F)} contactWith={contactWith} />,
          document.body,
        )}
    </section>
  );
}
