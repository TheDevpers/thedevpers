import { useRef } from "react";
import { HeroWords } from "./HeroWords.jsx";
import { Ball } from "./story/art.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";
import { hop, travel } from "./story/route.js";

/**
 * Home, first screen: the small name, our phrase and two buttons over a row of shapes that move with
 * the scroll. Waits for the loading screen (components/layout/Intro.jsx) while `playIntro` is true.
 */
export function HomeHero({ go, playIntro }) {
  const stage = useRef(null);
  const nm = useRef(null);
  const row = useRef(null);
  const shown = !playIntro;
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

  return (
    <div ref={stage} className="hs-hero">
      {shown && <Field kind="grid" />}
      <div className="absolute inset-0">
        <HeroWords active={shown} stage={stage} frame={nm} floor={row} />
      </div>
      <div className="hs-name">
        <div ref={nm} className={`hs-say ${shown ? "in" : ""}`}>
          <h1 aria-label="The Devpers" className="tdp-name">
            The Dev<span className="tdp-name-end">pers</span>
          </h1>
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
