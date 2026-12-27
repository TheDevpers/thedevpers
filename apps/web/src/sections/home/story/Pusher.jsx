import { useLayoutEffect, useRef } from "react";
import { Ball } from "./art.jsx";
import { gsap, ScrollTrigger, useScenes } from "./motion.js";
import { blend, CROUCH, drawRobot, DUST, FALL, LEAP, PUSH, SIT, STAND, WATCH } from "./robot.js";

/*
 * The robot on the first screen. Following the scroll, he pushes the ball off his stand, looks after
 * it, claps the dust off his hands, jumps down too and lands on top of the square frame of the next
 * section. There he sits and turns his head after the ball that flies through the frame.
 */

// the drawing: robot units (see robot.js) around the point under his hips
const [W, UP, DOWN] = [640, 620, 200];
// the stand and the gap next to it, in blocks of the hero's row (ROW in HomeHero.jsx)
const [START, EDGE, GAP] = [8.05, 10.55, 11.03];
const BALL = 0.86; // the ball, in blocks
const REACH = 233; // from his hips to the middle of the ball, in robot units
const STEP = 96; // one step, in robot units

const clamp = (v) => Math.min(1, Math.max(0, v));
/** How far v is between a and b, 0-1; `ease` starts and stops softly. */
const part = (v, a, b) => clamp((v - a) / (b - a || 1));
const ease = (f) => f * f * (3 - 2 * f);
const lerp = (a, b, f) => a + (b - a) * f;

/** Runs through [[time, pose], ...] softly. */
function pose(keys, v) {
  let i = 0;
  while (i < keys.length - 2 && v > keys[i + 1][0]) {
    i++;
  }
  return blend(keys[i][1], keys[i + 1][1], ease(part(v, keys[i][0], keys[i + 1][0])));
}

// parts of the time the page holds still
const T = { push: 0.44, gone: 0.6, clap: 0.66, clapped: 0.88 };
const HOLD = [
  [0, PUSH],
  [T.push, PUSH],
  [0.5, WATCH],
  [0.59, WATCH],
  [T.clap, DUST],
  [T.clapped, DUST],
  [0.93, STAND],
  [1, CROUCH],
];

/** The actors inside `el`: `measure` fits them to the screen, `draw` shows the moment at `now.s` px of scroll. */
function cast(el, wide) {
  const cv = el.querySelector(".hs-robot");
  const ball = el.querySelector(".hs-pushball");
  const c = cv.getContext("2d");
  const open = el.closest(".hs-open");
  const pin = el.closest(".hs-pin");
  const row = pin.querySelector(".hs-row");
  const frame = document.querySelector(".hs-framebox");
  const seen = frame.querySelector(".hs-ball"); // the ball he follows with his eyes
  const m = {}; // sizes, measured again on resize
  const now = { s: 0 }; // the scroll, smoothed
  const eyes = { x: 0, y: 0 };

  const measure = () => {
    const u = row.offsetHeight / 2;
    const vh = pin.offsetHeight;
    const hold = open.offsetHeight - vh;
    const k = (BALL * u) / 260;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.style.width = `${W * k}px`;
    cv.style.height = `${(UP + DOWN) * k}px`;
    cv.width = Math.ceil(W * k * dpr);
    cv.height = Math.ceil((UP + DOWN) * k * dpr);
    ball.style.width = `${BALL * u}px`;
    // his seat: the middle of the frame's top edge, measured from the first screen
    const f = frame.getBoundingClientRect();
    const o = open.getBoundingClientRect();
    const z = f.width / 660;
    const seat = [f.left - o.left + 330 * z, f.top - o.top - hold + 101 * z];
    const left = row.offsetLeft;
    Object.assign(m, {
      u,
      vh,
      hold,
      k,
      dpr,
      seat,
      left,
      floor: vh - u,
      drop: Math.max(200, seat[1] - vh * 0.78),
    });
  };

  const moveBall = (v) => {
    const { u, vh, left, floor } = m;
    const r = (BALL * u) / 2;
    const x0 = left + START * u;
    const x1 = left + (EDGE - 0.5) * u;
    const push = part(v, 0, T.push);
    let x = lerp(x0, x1, push);
    let y = floor - r;
    // over the rounded edge, then down the gap
    const f = part(v, T.push, T.gone);
    if (f > 0) {
      const a = Math.min(1, f / 0.45) * 1.35;
      x = x1 + (left + GAP * u - x1) * Math.min(1, Math.sin(a) / Math.sin(1.35));
      y += r * (1 - Math.cos(a)) + (vh - floor + r * 3) * Math.max(0, f - 0.2) ** 2 * 1.6;
    }
    ball.style.transform = `translate3d(${x - r}px,${y - r}px,0)`;
    return Math.min(x, x1);
  };

  const draw = (time) => {
    const { u, vh, hold, k, dpr, seat, left, floor, drop } = m;
    const v = part(now.s, 0, hold);
    const bx = moveBall(v);
    let p = pose(HOLD, v);
    let x = bx - REACH * k;
    let y = floor;
    const dust = [];
    if (v < T.push) {
      // walking: a foot stands still on the ground while the other one swings forward
      const way = (x - (left + START * u - REACH * k)) / k;
      const foot = (off, rest) => {
        const t = (((way / STEP + off) % 2) + 2) % 2;
        const g = ease(part(t, 1, 2));
        const at = t < 1 ? 48 - t * STEP : -48 + g * STEP;
        return [rest + at, t > 1 ? Math.sin(g * Math.PI) * 26 : 0, t > 1 ? (1 - g) * 0.5 : 0];
      };
      const go = ease(part(v, 0, 0.03)) * (1 - ease(part(v, T.push - 0.03, T.push)));
      p = blend(p, { ...p, footA: foot(0.95, -30), footB: foot(1.95, -30) }, go);
      p.hipY += Math.sin((way / STEP) * Math.PI * 2) * 4 * go;
    } else if (v > T.clap - 0.05 && v < T.clapped + 0.05) {
      // hands brush past each other, one up, one down, and dust flies off
      const on = ease(part(v, T.clap - 0.04, T.clap)) * (1 - ease(part(v, T.clapped, T.clapped + 0.04)));
      const beat = part(v, T.clap, T.clapped) * 3;
      const swing = Math.sin(beat * Math.PI * 2) * 34 * on;
      p.handA[1] += swing;
      p.handB[1] -= swing;
      p.head += swing * 0.0016;
      for (let i = 0; i < 18; i++) {
        const age = beat - (i % 6) * 0.5 - 0.12;
        if (age > 0 && age < 0.9) {
          const a = i * 2.4;
          const far = 26 + age * (80 + (i % 5) * 16);
          dust.push([
            Math.cos(a) * far,
            -196 + Math.sin(a) * far * 0.6 + age * 50,
            9 - age * 7,
            0.8 * (1 - age / 0.9) * on,
          ]);
        }
      }
    }
    const past = now.s - hold;
    const f = part(past, 0, drop);
    if (past > 0) {
      // the jump: up, over the gap and down with the page; in the end onto the frame
      const beat = Math.sin(time * 9);
      const flight = pose(
        [
          [0, CROUCH],
          [0.07, LEAP],
          [0.2, LEAP],
          [0.34, FALL],
          [0.9, FALL],
          [1, { ...SIT, hipY: -60, squash: 0 }],
        ],
        f,
      );
      const air = part(f, 0.05, 0.3) * (1 - part(f, 0.85, 1));
      flight.footA[1] += beat * 16 * air;
      flight.footB[1] -= beat * 16 * air;
      flight.handA[1] += beat * 14 * air;
      flight.handB[1] -= beat * 14 * air;
      flight.wag = beat * 0.1 * air;
      p = flight;
      const from = x;
      const gap = wide ? left + (GAP + 0.6) * u : x + 0.4 * u;
      x = lerp(lerp(from, gap, ease(part(f, 0.02, 0.24))), seat[0], ease(part(f, 0.62, 1)));
      const tall = 560 * k;
      if (wide) {
        y = lerp(floor, seat[1], f) - Math.sin(Math.PI * part(f, 0, 0.3)) * 0.55 * u;
      } else {
        // phones: down out of the screen, then in from the top, so he never covers the text
        const end = seat[1] - drop;
        const g = part(f, 0, 0.32);
        const h = part(f, 0.74, 1);
        const screen =
          h > 0
            ? lerp(-tall, end, h)
            : lerp(floor, vh + tall * 1.5, g * g) - Math.sin(Math.PI * Math.min(1, g * 1.6)) * u;
        y = screen + past;
        if (h > 0) {
          x = seat[0];
        }
      }
      const down = past - drop; // px since he landed
      if (down > 0) {
        [x, y] = seat;
        const bounce = Math.exp(-down / 45) * Math.cos(down / 22);
        p = blend(SIT, SIT, 0);
        p.squash = 0.13 * bounce * part(down, 0, 8);
        p.footA[0] += Math.sin(time * 1.9) * 7;
        p.footB[0] += Math.sin(time * 1.9 + 1.1) * 7;
        p.wag = bounce * 0.4 + Math.sin(time * 1.6) * 0.04;
        // he looks after the ball while it is near
        const b = seen.getBoundingClientRect();
        const s = cv.getBoundingClientRect();
        const dx = b.left + b.width / 2 - s.left - s.width / 2;
        const dy = b.top + b.height / 2 - s.top - (UP - 215) * k;
        const far = Math.hypot(dx, dy) || 1;
        const near = b.right > 0 && b.left < window.innerWidth ? 1 : 0;
        eyes.x += ((dx / Math.max(far, 90)) * near - eyes.x) * 0.14;
        eyes.y += ((dy / Math.max(far, 90)) * near - eyes.y) * 0.14;
        p.look = eyes.x * 0.95;
        p.lookY = eyes.y * 0.95;
        p.head = eyes.x * (0.1 + 0.2 * Math.max(0, eyes.y));
        p.lean = eyes.x * 0.1;
      }
    }
    // always a little alive
    p.hipY += Math.sin(time * 2.2) * 1.5;
    const wink = time % 3.7;
    const blink = wink < 0.16 ? Math.sin((wink / 0.16) * Math.PI) : 0;
    const e = k * dpr;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.setTransform(e, 0, 0, e, (W / 2) * e, UP * e);
    drawRobot(c, p, blink, dust);
    cv.style.transform = `translate3d(${x - (W / 2) * k}px,${y - UP * k}px,0)`;
  };

  return { m, now, measure, draw };
}

export function Pusher({ shown }) {
  const ref = useRef(null);
  useScenes(ref, ({ el, wide }) => {
    const { m, now, measure, draw } = cast(el, wide);
    measure();
    draw(0);
    gsap.to(now, {
      s: () => m.hold + m.drop + 400,
      ease: "none",
      scrollTrigger: {
        trigger: open,
        start: "top top",
        end: () => `+=${m.hold + m.drop + 400}`,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefreshInit: measure,
      },
    });
    const again = () => {
      measure();
      draw(gsap.ticker.time);
    };
    ScrollTrigger.addEventListener("refresh", again);
    // drawn every frame, but only while he is on the screen
    const tick = (time) => {
      const y = window.scrollY - m.hold;
      if (y < m.seat[1] + 200) {
        draw(time);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", again);
    };
  });
  // less motion asked for: he just stands there with his ball
  useLayoutEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const { measure, draw } = cast(ref.current, true);
    const show = () => {
      measure();
      draw(1);
    };
    show();
    window.addEventListener("resize", show);
    return () => window.removeEventListener("resize", show);
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className={`hs-actors ${shown ? "in" : ""}`}>
      <div className="hs-pushclip">
        <div className="hs-pushball">
          <Ball />
        </div>
      </div>
      <canvas className="hs-robot" />
    </div>
  );
}
