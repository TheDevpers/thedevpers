import { useEffect, useRef } from "react";
import { ease, lerp, painter, part, pose, talker, wave } from "../../sections/home/story/actor.js";
import { Ball } from "../../sections/home/story/art.jsx";
import { blend, CROUCH, FALL, HELLO, STAND } from "../../sections/home/story/robot.js";
import { Speech } from "../../sections/home/story/Speech.jsx";

/*
 * The big name at the end of every page: the TD icon and "The Devpers" in one drawing, so they always
 * stand on the same line, outlined in the colours of the blocks on Home. When it comes into view, Dev
 * jumps down onto the letters, the ball rolls up to him, and he says goodbye.
 */

// the drawing: letters of 200, standing on BASE; the icon is as tall as a capital
const [X, W, H] = [-3, 1246, 204];
const BASE = 150;
const CAP = 137;
const ROOF = BASE - 94; // top of the small letters: there he stands
const NAME = 211; // where the name begins
const MARK =
  "M60 2.12L113.66 2.12C150.51 2.12 183.96 33.52 183.96 76.89C183.96 115.55 156.91 144.86 116.76 144.86L102.47 144.86Q101.67 144.86 101.67 144.06L101.67 126.13Q101.67 125.33 102.47 125.33L116.60 125.33C145.65 125.33 163.68 104.23 163.68 75.60C163.68 43.17 138.47 19.80 110.63 19.80L19.76 19.80Q18.96 19.80 18.96 20.60L18.96 34.08Q18.96 34.88 19.76 34.88L105.93 34.88C122.16 34.88 132.76 42.60 140.45 52.89Q140.75 53.29 139.85 53.29L53.79 53.29Q52.99 53.29 52.99 54.09L52.99 177.16Q52.99 177.96 52.19 177.96L33.29 177.96Q32.49 177.96 32.49 177.16L32.49 54.09Q32.49 53.29 31.69 53.29L0.80 53.29Q0.00 53.29 0.00 52.49L0.00 2.92Q0.00 2.12 0.80 2.12ZM69.25 120L69.25 71.02Q69.25 70.22 70.05 70.22L88.78 70.22Q89.58 70.22 89.58 71.02L89.58 158.99Q89.58 159.79 90.38 159.79L123.86 159.79C165.85 159.79 196.24 124.03 196.24 80.72C196.24 56.52 186.37 34.53 176.06 22.85Q175.74 21.66 176.33 21.96C198.13 32.26 214.01 60.40 214.01 89.76C214.01 138.30 173.88 177.96 125.32 177.96L70.05 177.96Q69.25 177.96 69.25 177.16Z";
const SCALE = CAP / 175.84;
// the blocks of the first screen, from the top down
const BLOCKS = {
  sky: ["#b9d8f6", "#4a8fd6", "#5a6fd0"],
  lilac: ["#cfc6f2", "#8f7fd0", "#7a62c4"],
  red: ["#e2404a", "#c01c42", "#9b0b38"],
  orange: ["#ffb28c", "#ff5a1f", "#d42a34"],
};
const LETTERS = [
  ["T", "sky"],
  ["h", "lilac"],
  ["e", "orange"],
  [" ", "red"],
  ["D", "red"],
  ["e", "orange"],
  ["v", "sky"],
  ["p", "red"],
  ["e", "red"],
  ["r", "lilac"],
  ["s", "orange"],
];

const SAY = [
  "Thank you for visiting The\u00a0Devpers!",
  "Any question? Click my face at the top.",
  "See you soon!",
];
const [HE, IT] = [905, 256]; // his place on the letters; the ball's place next to him in robot units
const LAND = 0.75; // seconds he falls
const ROLL = [0.9, 2.5]; // the ball comes in

export function FooterMark() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const robot = painter(el.querySelector(".hs-robot"));
    const talk = talker(el.querySelector(".hs-speech"));
    const ball = el.querySelector(".hs-ball");
    const name = el.querySelector("svg");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let m = {};
    const measure = () => {
      const s = el.offsetWidth / W;
      const d = s * (window.innerWidth < 768 ? 160 : 118); // the ball
      const k = d / 260;
      const x = (HE - X) * s;
      const left = el.getBoundingClientRect().left;
      m = { d, k, x, y: ROOF * s, end: x + IT * k, out: document.documentElement.clientWidth - left + d };
      robot.fit(k);
      ball.style.width = `${d}px`;
    };
    // t = seconds since he began
    const draw = (t, time) => {
      const { d, k, x, y, end, out } = m;
      const f = part(t, 0, LAND);
      const down = part(t, LAND, LAND + 0.45);
      // the ball: in from the right with two bounces, then it rolls to a stop
      const r = part(t, ...ROLL);
      const go = 1 - (1 - r) ** 2.2;
      const bx = lerp(out, end, go);
      const by =
        y -
        d / 2 -
        Math.abs(Math.cos(Math.min(1, r / 0.8) * Math.PI * 2.5)) * d * 1.1 * (1 - part(r, 0, 0.8)) ** 1.3;
      ball.style.transform = `translate3d(${bx - d / 2}px,${by - d / 2}px,0)`;
      ball.style.opacity = t > ROLL[0] ? 1 : 0;
      const said = still ? 0 : talk(time, t > ROLL[1] + 0.2 ? SAY : null, x, y - 350 * k, 150 * k);
      let q = pose(
        [
          [0, FALL],
          [0.88, FALL],
          [1, CROUCH],
        ],
        f,
      );
      const kick = Math.sin(time * 9) * (1 - part(f, 0.75, 0.95));
      q.footA[1] += kick * 16;
      q.footB[1] -= kick * 16;
      q.handA[1] += kick * 14;
      q.handB[1] -= kick * 14;
      if (down > 0) {
        q = blend(q, STAND, ease(down));
        q.squash = 0.14 * Math.sin(Math.PI * Math.min(1, down * 1.4)) * (1 - down);
        // he looks after the ball until it lies next to him
        const eyes = ease(down) * (1 - ease(part(t, ROLL[1], ROLL[1] + 0.6)));
        const [dx, dy] = [bx - x, by - (y - 340 * k)];
        const far = Math.max(Math.hypot(dx, dy), 60);
        q.look = (dx / far) * 0.7 * eyes;
        q.lookY = (dy / far) * 0.8 * eyes;
        q = blend(q, HELLO, said);
        wave(q, time, said);
      }
      robot.paint(q, x, y - (1 - f * f) * window.innerHeight, time);
      // the letters give way a little under him
      const dip = Math.sin(Math.PI * part(t, LAND, LAND + 0.3)) * 5;
      name.style.transform = dip ? `translateY(${dip}px)` : "";
    };
    measure();
    let from = 0;
    let raf = 0;
    const tick = (ms) => {
      const time = ms / 1000;
      from ||= time;
      draw(time - from, time);
      raf = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      measure();
      if (still) {
        draw(99, 1);
      }
    });
    resize.observe(el);
    // begins when the name is on the screen, and again the next time
    const seen = new IntersectionObserver(
      ([e]) => {
        if (still) {
          return;
        }
        if (e.intersectionRatio >= 0.8 && !raf) {
          from = 0;
          raf = requestAnimationFrame(tick);
        } else if (!e.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          draw(0, 0);
        }
      },
      { threshold: [0, 0.8] },
    );
    seen.observe(name);
    draw(still ? 99 : 0, 1);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      resize.disconnect();
    };
  }, []);
  return (
    <div aria-hidden="true" className="tdp-footmark">
      <div ref={ref}>
        <svg viewBox={`${X} 0 ${W} ${H}`}>
          <defs>
            {Object.entries(BLOCKS).map(([id, [a, b, c]]) => (
              <linearGradient
                key={id}
                id={`foot-${id}`}
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={BASE - CAP}
                y2={BASE}
              >
                <stop stopColor={a} />
                <stop offset="0.5" stopColor={b} />
                <stop offset="1" stopColor={c} />
              </linearGradient>
            ))}
            <linearGradient id="foot-mark" x1="0" x2="1" y1="0" y2="0.6">
              <stop stopColor="#4a8fd6" />
              <stop offset="0.35" stopColor="#8f7fd0" />
              <stop offset="0.65" stopColor="#c01c42" />
              <stop offset="1" stopColor="#ff5a1f" />
            </linearGradient>
          </defs>
          <path
            d={MARK}
            transform={`translate(0 ${BASE - CAP - 2.12 * SCALE}) scale(${SCALE})`}
            stroke="url(#foot-mark)"
            style={{ strokeWidth: 5 / SCALE }}
          />
          <text x={NAME} y={BASE}>
            {LETTERS.map(([l, block], i) => (
              <tspan key={i} stroke={`url(#foot-${block})`}>
                {l}
              </tspan>
            ))}
          </text>
        </svg>
        <Ball />
        <canvas className="hs-robot" />
        <Speech />
      </div>
    </div>
  );
}
