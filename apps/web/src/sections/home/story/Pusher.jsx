import { useLayoutEffect, useRef } from "react";
import { BALL, ease, lerp, painter, part, pose, talker, unit, wave } from "./actor.js";
import { Ball } from "./art.jsx";
import { gsap, ScrollTrigger, useScenes } from "./motion.js";
import { blend, CROUCH, FALL, HELLO, LEAP, PUSH, SIT, STAND, WATCH, WIPE } from "./robot.js";
import { fall, hop } from "./route.js";
import { Speech } from "./Speech.jsx";

/*
 * Dev, the robot, on the first screen. Following the scroll, he pushes the ball off his stand (it
 * bounces off a box and over the arch, out on the right), wipes his hands clean, jumps down too and sits on top
 * of the square frame of the next section. He looks after the ball that flies through the frame, then
 * jumps off again; Ready.jsx is where he lands. While the page stands still he talks.
 */

// the stand, the gap next to it and the arch, in blocks of the hero's row (ROW in HomeHero.jsx)
const [START, EDGE, GAP, ARCH] = [10.73, 14.07, 14.71, 15.84];
const BOX = 0.45; // height of the box in the gap, in units (as all sizes below: actor.js)
const PRESS = 0.5; // how flat the ball presses it
const REACH = 233; // from his hips to the middle of the ball, in robot units
const STEP = 96; // one step, in robot units

// parts of the time the page holds still
const T = { push: 0.42, gone: 0.8, wipe: 0.64, wiped: 0.88 };
const HOLD = [
  [0, PUSH],
  [T.push, PUSH],
  [0.47, WATCH],
  [0.56, WATCH],
  [T.wipe, WIPE],
  [T.wiped, WIPE],
  [0.94, STAND],
  [1, CROUCH],
];
const SEATED = { ...SIT, handB: [142, -150, -1.1], look: 0 };

const SAY = {
  hello: [
    "Hello, I am Dev from The\u00a0Devpers.",
    "Welcome to The\u00a0Devpers!",
    "We design, build and market brands online.",
    "Scroll down, I will push the ball.",
  ],
  clean: ["All clean!", "Now I jump after it. Keep scrolling."],
  seat: [
    "Nice view from up here!",
    "We are one team for your website, brand and IT.",
    "See you further down!",
  ],
};

/** The actors inside `el`: `measure` fits them to the screen, `draw` shows the moment at `now.s` px of scroll. */
function cast(el, wide) {
  const ball = el.querySelector(".hs-pushball");
  const figure = el.querySelector(".hs-robot");
  const robot = painter(figure);
  const talk = talker(el.querySelector(".hs-speech"));
  const open = el.closest(".hs-open");
  const pin = el.closest(".hs-pin");
  const row = pin.querySelector(".hs-row");
  const box = pin.querySelector(".hs-shape.box");
  const frame = document.querySelector(".hs-framebox");
  const seen = frame.querySelector(".hs-ball"); // the ball he follows with his eyes
  const m = {}; // sizes, measured again on resize
  const now = { s: 0 }; // the scroll, smoothed
  const eyes = { x: 0, y: 0, in: 0 };

  const measure = () => {
    const u = unit(row);
    const block = row.offsetHeight / 2;
    const vh = pin.offsetHeight;
    const hold = open.offsetHeight - vh;
    const k = (BALL * u) / 260;
    robot.fit(k);
    ball.style.width = `${BALL * u}px`;
    // his seat: the middle of the frame's top edge, measured from the first screen
    const f = frame.getBoundingClientRect();
    const o = open.getBoundingClientRect();
    const z = f.width / 660;
    const seat = [f.left - o.left + 330 * z, f.top - o.top - hold + 101 * z];
    const left = row.offsetLeft;
    const drop = Math.max(200, seat[1] - vh * 0.78);
    // he jumps off when his seat is this far up the screen
    const off = seat[1] - vh * 0.4;
    // the ball: off the stand, down the gap, up over the arch and out on the right
    const r = (BALL * u) / 2;
    const floor = vh - block;
    const [edge, gap, arch] = [EDGE, GAP, ARCH].map((b) => left + b * block);
    const x1 = edge - 0.5 * u;
    const sink = (0.4 * block * hold * 0.7) / (hold + vh); // the arch slides down a little (HomeHero.jsx)
    const legs = [
      {
        t: 0.32,
        at: (f) => {
          const a = f * 1.35;
          return [lerp(x1, gap, Math.sin(a) / Math.sin(1.35)), floor - r * Math.cos(a)];
        },
      },
      fall([gap, floor - r * Math.cos(1.35)], [gap, vh - BOX * u - r], 0.2),
      { t: 0.2, at: (f) => [gap, vh - BOX * u * (1 - PRESS * Math.sin((f * Math.PI) / 2)) - r] },
      hop([gap, vh - BOX * u * (1 - PRESS) - r], [arch, vh - 2 * block - r + sink], 0.55 * u, 0.7),
      hop([arch, vh - 2 * block - r + sink], [left + 20.3 * block, vh - 2.4 * block], 0.75 * u, 0.9),
    ];
    Object.assign(m, { u, block, vh, hold, k, seat, left, floor, drop, off, legs, r, x1 });
  };

  const moveBall = (v) => {
    const { block, left, floor, legs, r, x1 } = m;
    let x = lerp(left + START * block, x1, part(v, 0, T.push));
    let y = floor - r;
    let flat = 1;
    if (v > T.push) {
      let t = part(v, T.push, T.gone) * legs.reduce((s, l) => s + l.t, 0);
      // the box: pressed down, springs back, then it is gone
      const hit = t - legs[0].t - legs[1].t;
      flat = 1 - PRESS * Math.sin((part(hit, 0, 0.2) * Math.PI) / 2);
      flat = lerp(flat, 1.2, ease(part(hit, 0.2, 0.28))) * (1 - ease(part(hit, 0.28, 0.42)));
      const leg = legs.find((l, i) => t <= l.t || i === legs.length - 1 || ((t -= l.t), false));
      [x, y] = leg.at(Math.min(1, t / leg.t));
    }
    ball.style.transform = `translate3d(${x - r}px,${y - r}px,0)`;
    if (flat !== m.flat) {
      m.flat = flat;
      box.style.transform = `scaleY(${flat})`;
    }
    return Math.min(x, x1);
  };

  const draw = (time) => {
    const { u, block, vh, hold, k, seat, left, floor, drop, off } = m;
    const v = part(now.s, 0, hold);
    const past = now.s - hold;
    const landed = past - drop; // px since he landed
    const away = past - off; // px since he jumped off again
    const on = el.classList.contains("in");
    const bx = moveBall(v);
    let p = pose(HOLD, v);
    let x = bx - REACH * k;
    let y = floor;
    let shine = 0;
    let lines = null;
    if (on && v < T.push - 0.02) {
      lines = SAY.hello;
    } else if (v > T.wipe && v < T.wiped) {
      lines = SAY.clean;
    } else if (landed > 30 && away < 0) {
      lines = SAY.seat;
    }
    const seated = landed > 0 || (v > 0.6 && v < 0.91);
    const said = talk(
      time,
      lines,
      landed > 0 ? seat[0] : x,
      (landed > 0 ? seat[1] : y) - (seated ? 250 : 350) * k,
      150 * k,
    );
    if (v < T.push) {
      // walking: a foot stands still on the ground while the other one swings forward
      const way = (x - (left + START * block - REACH * k)) / k;
      const foot = (o, rest) => {
        const t = (((way / STEP + o) % 2) + 2) % 2;
        const g = ease(part(t, 1, 2));
        const at = t < 1 ? 48 - t * STEP : -48 + g * STEP;
        return [rest + at, t > 1 ? Math.sin(g * Math.PI) * 26 : 0, t > 1 ? (1 - g) * 0.5 : 0];
      };
      const go = ease(part(v, 0, 0.03)) * (1 - ease(part(v, T.push - 0.03, T.push)));
      p = blend(p, { ...p, footA: foot(0.95, -30), footB: foot(1.95, -30) }, go);
      p.hipY += Math.sin((way / STEP) * Math.PI * 2) * 4 * go;
      // he lets go of the ball, turns to you and waves
      p = blend(p, HELLO, said);
      wave(p, time, said);
    } else if (v > T.wipe - 0.05 && v < T.wiped + 0.05 && past <= 0) {
      // rubbing his hands with the cloth
      const f = ease(part(v, T.wipe - 0.04, T.wipe)) * (1 - ease(part(v, T.wiped, T.wiped + 0.04)));
      const beat = part(v, T.wipe, T.wiped) * 4 + said * time * 0.9;
      const rub = Math.sin(beat * Math.PI * 2) * f;
      p.handB[0] += rub * 12;
      p.handB[1] -= rub * 14;
      p.handA[1] += rub * 8;
      p.head += rub * 0.03;
      shine = f * part(v, T.wipe + 0.06, T.wipe + 0.1) * (0.5 + 0.5 * Math.sin(beat * Math.PI * 4));
    }
    if (past > 0) {
      // the jump: up, over the gap and down with the page; in the end onto the frame
      const f = part(past, 0, drop);
      const beat = Math.sin(time * 9);
      const kick = (q, air) => {
        q.footA[1] += beat * 16 * air;
        q.footB[1] -= beat * 16 * air;
        q.handA[1] += beat * 14 * air;
        q.handB[1] -= beat * 14 * air;
        q.wag = beat * 0.1 * air;
      };
      p = pose(
        [
          [0, CROUCH],
          [0.07, LEAP],
          [0.2, LEAP],
          [0.34, FALL],
          [0.86, FALL],
          [1, { ...SIT, hipY: -60 }],
        ],
        f,
      );
      kick(p, part(f, 0.05, 0.3) * (1 - part(f, 0.8, 0.95)));
      const gap = wide ? left + GAP * block + 0.6 * u : x + 0.4 * u;
      x = lerp(lerp(x, gap, ease(part(f, 0.02, 0.24))), seat[0], ease(part(f, 0.62, 1)));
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
      if (landed > 0) {
        [x, y] = seat;
        const bounce = Math.exp(-landed / 45) * Math.cos(landed / 22);
        p = blend(SIT, SEATED, said);
        wave(p, time, said);
        p.squash = 0.13 * bounce * part(landed, 0, 8);
        p.footA[2] += Math.sin(time * 1.9) * 0.08;
        p.footB[2] += Math.sin(time * 1.9 + 1.1) * 0.08;
        p.wag = bounce * 0.4 + Math.sin(time * 1.6) * 0.04;
        // he looks after the ball while it is near
        const b = seen.getBoundingClientRect();
        const s = pin.getBoundingClientRect();
        const dx = b.left + b.width / 2 - s.left - x;
        const dy = b.top + b.height / 2 - s.top - y + 215 * k;
        const far = Math.hypot(dx, dy) || 1;
        const near = b.right > 0 && b.left < window.innerWidth ? 1 : 0;
        eyes.x += ((dx / Math.max(far, 90)) * near - eyes.x) * 0.2;
        eyes.y += ((dy / Math.max(far, 90)) * near - eyes.y) * 0.2;
        // in the hole under him: he bends down over the edge to see it go through
        const f = frame.getBoundingClientRect();
        const mid = b.left + b.width / 2 - f.left - f.width / 2;
        const under = near * ease(1 - part(Math.abs(mid), 0.08 * f.width, 0.5 * f.width));
        eyes.in += (under - eyes.in) * 0.2;
        p.look = eyes.x * 0.8;
        p.lookY = eyes.y * (0.95 + 0.45 * eyes.in);
        p.head = eyes.x * (0.1 + 0.16 * Math.max(0, eyes.y)) + (mid / f.width) * 0.9 * eyes.in;
        p.lean = eyes.x * 0.08 + (mid / f.width) * 0.5 * eyes.in;
        p.bow = eyes.in;
        p.wag += eyes.in * Math.sin(time * 14) * 0.12;
      }
      if (away > 0) {
        // off the frame: up, then down in front of it and out of the screen, on his way to Ready.jsx
        const g = part(away, 0, vh * 0.7);
        p = pose(
          [
            [0, p],
            [0.14, { ...CROUCH, squash: 0.06 }],
            [0.24, LEAP],
            [0.4, LEAP],
            [0.56, FALL],
            [1, FALL],
          ],
          g,
        );
        kick(p, part(g, 0.24, 0.4));
        const air = part(g, 0.18, 1);
        const top = seat[1] - off;
        y = past + lerp(top - Math.max(0, away) * (1 - part(g, 0.1, 0.3)), vh + tall * 1.3, air * air);
        y -= Math.sin(Math.PI * Math.min(1, air * 1.7)) * u * 0.9;
        x -= ease(air) * u * (wide ? 1.1 : 0.4);
      }
    }
    // once he has fallen out of the screen he is gone, or he would wait further down the page
    figure.style.visibility = away > vh * 0.72 ? "hidden" : "";
    robot.paint(p, x, y, time, shine);
  };

  return { m, now, measure, draw };
}

export function Pusher({ shown }) {
  const ref = useRef(null);
  useScenes(ref, ({ el, wide }) => {
    const { m, now, measure, draw } = cast(el, wide);
    measure();
    draw(0);
    const end = () => m.hold + m.off + m.vh;
    gsap.to(now, {
      s: end,
      ease: "none",
      scrollTrigger: {
        trigger: el.closest(".hs-open"),
        start: "top top",
        end: () => `+=${end()}`,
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
      if (window.scrollY < end() + 200) {
        draw(time);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", again);
    };
  });
  // less motion asked for: he stands there with his ball and says hello
  useLayoutEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const { measure, draw } = cast(ref.current, true);
    const show = () => {
      measure();
      // a few seconds at once: until his first line is written out
      for (let t = 1; t < 3.4; t += 0.05) {
        draw(t);
      }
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
      <Speech />
    </div>
  );
}
