import { useRef } from "react";
import { HeroWords } from "./HeroWords.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";
import { Pusher } from "./story/Pusher.jsx";

/**
 * Home, first screen: what we do in a few lines and two buttons on the left, over a row of shapes that move with
 * the scroll. The page holds still (.hs-pin) while the robot pushes the ball off its stand. Waits for the loading screen (components/layout/Intro.jsx) while `playIntro` is true.
 */
export function HomeHero({ go, playIntro }) {
  const stage = useRef(null);
  const screen = useRef(null);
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
      .to(q(".hs-name"), { yPercent: -6 }, 0);
  });

  return (
    <div ref={stage} className="hs-open">
      <div className="hs-pin">
        <div ref={screen} className="hs-hero">
          {shown && <Field kind="nodes" />}
          <div className="absolute inset-0">
            <HeroWords active={shown} stage={screen} frame={nm} floor={row} />
          </div>
          <div className="hs-name">
            <div ref={nm} className={`hs-say ${shown ? "in" : ""}`}>
              <h1>
                Brand and website, <em>built as one.</em>
              </h1>
              <p>
                We shape brands and build digital experiences that help businesses stand out, connect with
                customers and grow online.
              </p>
              <p>
                From defining your identity to bringing it to life on the web, we make every part of your
                digital presence work together.
              </p>
              <p className="hs-small">Strategy. Identity. Digital experience.</p>
              <div className="hs-btns">
                <Go to="contact" go={go} solid>
                  Start a project
                </Go>
                <Go to="works" go={go}>
                  Explore our work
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
                ) : (
                  <span className={`hs-shape ${kind} ${move}`} />
                )}
              </span>
            ))}
          </div>
        </div>
        <Pusher shown={shown} />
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
  [5.5, 0, 2, 2, "flower", ""],
  [8.4, 1, 5.67, 1, "stand e", ""], // the robot's: story/Pusher.jsx knows its place
  [14.07, 1.4, 1.27, 0.6, "box", ""], // the ball bounces on it, then it is gone (Pusher.jsx)
  [15.34, 0, 1, 2, "arch g", "hs-r-down"],
  [16.34, 0, 1.5, 1, "leaf h", "hs-r-up"],
  [16.34, 1, 1.5, 1, "pill i", "hs-r-right"],
  [17.84, 0, 1, 2, "cup b", "hs-r-down"],
];
