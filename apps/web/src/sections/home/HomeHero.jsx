import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { tdMark } from "../../components/brand/assets.js";
import { FONT_DISPLAY, FONT_MONO, HERO_NAME_CLASS } from "../../lib/theme.js";
import { HeroWords } from "./HeroWords.jsx";
import { Ball } from "./story/art.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";
import { hop, travel } from "./story/route.js";

/**
 * Home, first screen. The loading screen (counter + Code/Create/Elevate, the TD icon drops and
 * bounces, Devpers slides in and pushes it aside), then the small name, our phrase and two buttons
 * over a row of shapes that move with the scroll.
 */
export function HomeHero({ go, playIntro, onDone }) {
  const stage = useRef(null);
  const nm = useRef(null);
  const row = useRef(null);
  const [mid, setMid] = useState(0); // loading: how far the middle of the screen is from the small name
  const [shown, setShown] = useState(!playIntro);
  const [ph, setPh] = useState(playIntro ? 0 : 9);
  const [cnt, setCnt] = useState(playIntro ? 0 : 10);
  const [dx, setDx] = useState(0);
  const dev = useRef(null);
  const IW = ["Code", "Create", "Elevate"];
  // While loading, the name plays big in the middle of the screen; then it shrinks into its place.
  useLayoutEffect(() => {
    if (!playIntro) {
      return;
    }
    const measure = () => {
      const s = stage.current.getBoundingClientRect();
      const l = nm.current.querySelector(".hs-label").getBoundingClientRect();
      setMid(s.top + s.height / 2 - (l.top + l.height / 2));
    };
    let on = true;
    measure();
    document.fonts?.ready.then(() => on && measure());
    return () => {
      on = false;
    };
  }, []);
  // Intro lockup: sizes measured from the real "Devpers" so the icon matches it.
  const [lock, setLock] = useState(null);
  const [enter, setEnter] = useState(false); // Devpers sliding in (ph 5)
  const icPush = useRef(null); // the icon's push layer (moved by the push physics below)
  useLayoutEffect(() => {
    if (!playIntro || !dev.current || ph !== 3) {
      return;
    }
    const r = dev.current.getBoundingClientRect();
    const dx0 = window.innerWidth / 2 - (r.left + r.width / 2);
    // Lockup = [icon][gap][Devpers], centred on screen.
    const ih = r.height * 0.74;
    const iw = (ih * 214) / 180;
    const gap = r.height * 0.24;
    const total = iw + gap + r.width;
    setDx(dx0 + total / 2 - r.width / 2);
    setLock({ iw, ih, iconX: -total / 2 + iw / 2, dy: r.top + r.height / 2 - window.innerHeight / 2 });
  }, [ph === 3]);
  // Devpers enters from the right (start off-screen, then glide in). The icon is pushed
  // by the real left edge of its "D": it can't move until the D touches it, then it's
  // carried along, keeps a little momentum, tips back and wobbles into place.
  useEffect(() => {
    if (ph !== 5 || !lock) {
      return;
    }
    const t1 = setTimeout(() => setEnter(true), 40);
    const el = icPush.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      if (el) {
        el.style.transform = `translateX(${lock.iconX}px)`;
      }
      return () => clearTimeout(t1);
    }
    const GAP = 3; // px between the D and the icon while pushing
    let x = 0; // icon offset from centre
    let v = 0;
    let rot = 0;
    let rv = 0;
    let sq = 1; // squash on impact (scaleX)
    let hit = false;
    let settle = 0; // frames since Devpers stopped
    let lastDev = null;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const d = dev.current;
      if (!d || !el) {
        return;
      }
      const devLeft = d.getBoundingClientRect().left;
      const rest = window.innerWidth / 2 + lock.iw / 2; // icon's right edge at x = 0
      const limit = devLeft - GAP - rest; // furthest right the icon may be
      const devV = lastDev === null ? 0 : devLeft - lastDev;
      lastDev = devLeft;
      const prev = x;
      x += v;
      v *= 0.9; // floor friction
      if (x > limit) {
        // the D is touching the icon: carry it along
        x = limit;
        v = Math.min(v, x - prev, devV);
        if (!hit) {
          hit = true;
          sq = 0.82; // squeeze on the first hit
        }
      }
      if (Math.abs(devV) < 0.3 && hit) {
        settle++;
      }
      if (settle > 4) {
        // Devpers has stopped: spring into the lockup spot
        v += (lock.iconX - x) * 0.07;
        v *= 0.86;
      }
      // tip back while moving, then wobble upright
      rv += (Math.max(-15, Math.min(15, v * 1.3)) - rot) * 0.22;
      rv *= 0.72;
      rot += rv;
      sq += (1 - sq) * 0.12;
      el.style.transform = `translateX(${x}px) rotate(${rot}deg) scale(${sq}, ${2 - sq})`;
    };
    raf = requestAnimationFrame(frame);
    return () => {
      clearTimeout(t1);
      cancelAnimationFrame(raf);
    };
  }, [ph, lock]);
  useEffect(() => {
    if (!playIntro) {
      onDone?.();
      return;
    }
    const de = document.documentElement;
    de.style.overflow = "hidden";
    window.scrollTo(0, 0);
    // 1-3: Code, Create, Elevate (slow) · 4: TD icon drops & bounces · 5: Devpers slides in
    // and pushes the icon left · 6: Devpers glides to its place on the home page.
    const T = [
      [400, 1],
      [1800, 2],
      [3200, 3],
      [4600, 4],
      [6050, 5],
      [7900, 6],
    ];
    const ts = T.map(([t, v]) => setTimeout(() => setPh(v), t));
    ts.push(setTimeout(() => setShown(true), 8300));
    ts.push(
      setTimeout(() => {
        de.style.overflow = "";
        setPh(9);
        onDone?.();
      }, 9400),
    );
    const t0 = performance.now() + 300;
    const iv = setInterval(() => {
      const c = Math.max(0, Math.min(10, Math.floor(((performance.now() - t0) / 7400) * 10)));
      setCnt(c);
      if (c >= 10) {
        clearInterval(iv);
      }
    }, 60);
    return () => {
      ts.forEach(clearTimeout);
      clearInterval(iv);
      de.style.overflow = "";
    };
  }, []);
  useScenes(stage, ({ q, el }) => {
    const tl = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
    });
    const u = () => q(".hs-row")[0].offsetHeight / 2; // one block of the row
    tl.to(q(".hs-flower"), { rotation: 270 }, 0)
      .to(q(".hs-r-left"), { x: () => -0.55 * u() }, 0)
      .to(q(".hs-r-right"), { x: () => 0.7 * u() }, 0)
      .to(q(".hs-r-up"), { y: () => -0.5 * u() }, 0)
      .to(q(".hs-r-down"), { y: () => 0.4 * u() }, 0)
      .to(q(".hs-name"), { yPercent: 16 }, 0);
    // the ball rolls off the short bar, bounces along the long one, hops over the arch and leaves
    return travel(
      q(".hs-hopper")[0],
      () => {
        const m = u();
        const P = (x, y) => [x * m, y * m];
        return [
          hop(P(0, 0), P(0.55, 0), 0, 0.7),
          hop(P(0.55, 0), P(1.7, 1), 0.35 * m, 1),
          hop(P(1.7, 1), P(2.6, 1), 0.3 * m, 0.7),
          hop(P(2.6, 1), P(3.3, 1), 0, 0.5),
          hop(P(3.3, 1), P(4.65, 0.2), 0.7 * m, 1.1),
          hop(P(4.65, 0.2), P(7.6, 0.2), 0.8 * m, 1.5),
        ];
      },
      { trigger: el, start: "top top", end: "bottom 28%", scrub: 0.6 },
    );
  });

  const chars = (txt, start, color, on = shown, base = 0.3, cls = "") =>
    txt.split("").map((c, i) => {
      const d = base + (start + i) * 0.07;
      return (
        <span
          className={`inline-block ${cls}`}
          style={{
            color,
            opacity: on ? 1 : 0,
            filter: on ? "none" : "blur(14px)",
            transform: on ? "none" : "translateY(0.25em)",
            transition: `opacity .9s ease ${d}s, filter .9s ease ${d}s, transform 1s cubic-bezier(.2,.8,.2,1) ${d}s`,
          }}
          key={start + i}
        >
          {c}
        </span>
      );
    });
  return (
    <div ref={stage} className="hs-hero">
      {ph >= 9 && <Field kind="grid" />}
      <div className="absolute inset-0">
        <HeroWords active={ph >= 9} stage={stage} frame={nm} floor={row} />
      </div>
      <div className={`hs-name ${playIntro && ph < 6 ? "mid" : ""}`} style={{ "--mid": `${mid}px` }}>
        <div ref={nm} className="hs-lead-in">
          <div className="hs-label">
            <h1
              aria-label="The Devpers"
              className={`tdp-name ${FONT_DISPLAY} ${HERO_NAME_CLASS} whitespace-nowrap font-bold text-[#FFFFFF]`}
              style={{ padding: "0.3em 0.4em" }}
            >
              <span aria-hidden="true">{chars("The", 0, "var(--tdp-nc,#FFFFFF)")}</span>
              <span
                ref={dev}
                aria-hidden="true"
                className="ml-[0.22em] inline-block"
                style={{
                  transform: ph === 5 ? `translateX(${enter ? dx : dx + window.innerWidth * 0.6}px)` : "none",
                  transition:
                    ph === 5 && enter
                      ? "transform .8s cubic-bezier(.45,0,.15,1)"
                      : ph >= 6
                        ? "transform 1.25s cubic-bezier(.75,0,.2,1)"
                        : "none",
                }}
              >
                {chars("Dev", 0, "var(--tdp-nc,#FFFFFF)", ph >= 5, 0)}
                {chars("pers", 3, undefined, ph >= 5, 0, "tdp-cloth")}
              </span>
            </h1>
          </div>
          <div className={`hs-say ${shown ? "in" : ""}`}>
            <p>
              Our name stays small, <em>so yours gets big.</em>
            </p>
            <div className="hs-btns">
              <Go to="about" go={go}>
                About us
              </Go>
              <Go to="services" go={go} solid>
                Services
              </Go>
            </div>
          </div>
        </div>
      </div>
      <div ref={row} aria-hidden="true" className={`hs-row ${shown ? "in" : ""}`}>
        {ROW.map(([x, y, w, h, kind, move], i) => (
          <span
            className="hs-cell"
            style={{ "--x": x, "--y": y, "--w": w, "--h": h, transitionDelay: `${0.5 + i * 0.06}s` }}
            key={i}
          >
            {kind === "flower" ? (
              <span className="hs-flower">
                <i />
                <i />
                <i />
                <i />
              </span>
            ) : kind === "ball" ? (
              <span className="hs-hopper">
                <Ball />
              </span>
            ) : (
              <span className={`hs-shape ${kind} ${move}`} />
            )}
          </span>
        ))}
      </div>
      {playIntro && ph < 9 && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {ph >= 4 && lock && (
            <div
              className={`tdp-ic ${ph >= 6 ? "out" : ""}`}
              style={{
                width: lock.iw,
                height: lock.ih,
                marginLeft: -lock.iw / 2,
                marginTop: -lock.ih / 2 + lock.dy,
                "--tdp-mark": `url(${tdMark})`,
              }}
            >
              <div ref={icPush} className="tdp-ic-push">
                <span className="tdp-ic-shadow" />
                <div className="tdp-ic-drop">
                  <span className="tdp-ic-shape" />
                </div>
              </div>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            {ph >= 1 && ph <= 3 && (
              <span
                className={`${FONT_DISPLAY} ${HERO_NAME_CLASS} block overflow-hidden whitespace-nowrap font-bold text-[#FFFFFF]`}
                style={{
                  padding: "0.3em 0.4em",
                }}
              >
                <span
                  className="block origin-bottom motion-safe:animate-[tdp-flip_1.15s_cubic-bezier(.2,.8,.2,1)_both]"
                  key={ph}
                >
                  {IW[ph - 1]}
                </span>
              </span>
            )}
          </div>
          <div
            className="absolute inset-x-0 bottom-8"
            style={{
              padding: "0 6vw",
              opacity: ph >= 6 ? 0 : 1,
              transition: "opacity .8s ease .3s",
            }}
          >
            <div
              className="flex items-end justify-between"
              style={{
                marginBottom: "10px",
              }}
            >
              <span className={`${FONT_MONO} text-[10px] uppercase tracking-[0.35em] text-[#A1A1AA]`}>
                Loading
              </span>
              <span
                className={`${FONT_DISPLAY} font-bold tabular-nums text-[#FFFFFF]`}
                style={{
                  fontSize: "clamp(1.6rem,4vw,2.6rem)",
                  lineHeight: 1,
                }}
              >
                {String(cnt).padStart(2, "0")}
                <span
                  className="text-[#71717A]"
                  style={{
                    fontSize: "0.45em",
                  }}
                >
                  {" "}
                  / 10
                </span>
              </span>
            </div>
            <div
              className="relative"
              style={{
                height: "22px",
              }}
            >
              {Array.from(
                {
                  length: 51,
                },
                (_, i) => (
                  <span
                    className="absolute bottom-0"
                    style={{
                      left: `${i * 2}%`,
                      width: "1px",
                      height: i % 5 === 0 ? "14px" : "6px",
                      marginLeft: "-0.5px",
                      background: i / 5 <= cnt ? "#9B0B38" : "rgba(255,255,255,0.22)",
                      transition: "background .25s",
                    }}
                    key={i}
                  />
                ),
              )}
              {Array.from(
                {
                  length: 11,
                },
                (_, i) => (
                  <span
                    className={`${FONT_MONO} absolute`}
                    style={{
                      left: `${i * 10}%`,
                      top: "-14px",
                      transform: "translateX(-50%)",
                      fontSize: "9px",
                      color: i <= cnt ? "#FFFFFF" : "#71717A",
                      transition: "color .25s",
                    }}
                    key={"n" + i}
                  >
                    {i}
                  </span>
                ),
              )}
              <span
                className="absolute bottom-0 left-0"
                style={{
                  height: "1px",
                  width: "100%",
                  background: "rgba(255,255,255,0.12)",
                }}
              />
              <span
                className="absolute bottom-0 left-0"
                style={{
                  height: "2px",
                  width: ph >= 1 ? "100%" : "0%",
                  background: "#9B0B38",
                  boxShadow: "0 0 12px rgba(155, 11, 56,0.7)",
                  transition: "width 3s linear",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** The row of shapes: [column, row, width, height, shape, how it moves], in blocks. */
const ROW = [
  [0, 0, 1, 2, "arch a", "hs-r-up"],
  [1, 0, 1, 2, "cup b", "hs-r-down"],
  [2, 1, 2, 1, "pill c", "hs-r-left"],
  [2, 0, 1, 1, "leaf d", "hs-r-up"],
  [4.15, 0, 2, 2, "flower", ""],
  [6.3, 0, 2, 1, "pill e", "hs-r-left"],
  [7.3, 1, 4, 1, "pill f", "hs-r-right"],
  [6.95, -1, 1, 1, "ball", ""],
  [11.5, 0, 1, 2, "arch g", "hs-r-down"],
  [12.5, 0, 1.5, 1, "leaf h", "hs-r-up"],
  [12.5, 1, 1.5, 1, "pill i", "hs-r-right"],
];
