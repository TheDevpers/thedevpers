import { useLayoutEffect, useRef } from "react";
import { BALL, ease, lerp, painter, part, pose, talker, unit, wave } from "./actor.js";
import { Ball } from "./art.jsx";
import { Field } from "./Field.jsx";
import { Go } from "./Go.jsx";
import { gsap, ScrollTrigger, useScenes } from "./motion.js";
import { blend, CROUCH, FALL, HELLO, STAND } from "./robot.js";
import { edges } from "./route.js";
import { Speech } from "./Speech.jsx";

/*
 * The end of the story: the ball hops over the letters, becomes the dot of the question mark and rolls to Dev, who has
 * jumped down from the square frame (Pusher.jsx). They stay there together.
 */

const LINES = ["Have something", "worth building?"];
const SAY = [
  "Hello again! Tell me about your idea.",
  "Tell us what you need. The quote is free.",
  "I will keep the ball for you.",
];
const WORDS = 0.64; // the part of the scroll in which the ball is on the letters
const [IN, DOWN] = [0.3, 0.56]; // he falls in between these
const ASIDE = 256; // the ball's place next to him, in robot units

/** Sizes that hang on the screen: px for one robot unit, the ball's width and his place in the section. */
function room(el) {
  const u = unit(document.querySelector(".hs-row"));
  const spot = el.querySelector(".hs-spot");
  return { k: (BALL * u) / 260, d: BALL * u, x: spot.offsetLeft, y: spot.offsetTop };
}

export function Ready({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el }) => {
    const h = q(".hs-hop")[0];
    const ball = q(".hs-hop .hs-ball")[0];
    const chars = q(".hs-hop [data-c]");
    const stop = q(".hs-stop")[0];
    const robot = painter(q(".hs-robot")[0]);
    const talk = talker(q(".hs-speech")[0]);
    const p = { v: 0 };
    let at = []; // where the ball lands: [x, y] of each word's middle letters, then the full stop
    let m = {};
    let small = 1; // the ball's size on the letters; next to him it is as big as on the first screen
    let bx = 0; // the ball's middle, in the section
    let by = 0;
    const moveBall = () => {
      const x = part(p.v, 0, WORDS) * (at.length - 1);
      const i = Math.min(at.length - 2, Math.floor(x));
      const f = x - i;
      const [a, b] = [at[i], at[i + 1]];
      const up = i === 0 ? 0 : Math.sin(f * Math.PI) * h.offsetHeight * 0.26;
      let px = lerp(a[0], b[0], f);
      let py = lerp(a[1], b[1], i === 0 ? f * f : f) - up;
      // off the full stop, one bounce on the ground, then it rolls up to him
      const g = part(p.v, WORDS, 0.96);
      const size = lerp(small, 1, ease(part(g, 0, 0.55)));
      if (g > 0) {
        const end = [m.x + ASIDE * m.k - h.offsetLeft, m.y - m.d / 2 - h.offsetTop];
        const from = at[at.length - 1];
        const land = end[0] + m.d * 0.9;
        if (g < 0.55) {
          const t = g / 0.55;
          px = lerp(from[0], land, t);
          py = lerp(from[1], end[1], t * t) - Math.sin(Math.PI * t) * m.d * 0.5;
        } else {
          const t = (g - 0.55) / 0.45;
          px = lerp(land, end[0], ease(t));
          py = end[1] - Math.abs(Math.sin(Math.PI * Math.min(1, t * 1.6))) * m.d * 0.35 * (1 - t);
        }
      }
      ball.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%) scale(${size})`;
      stop.classList.toggle("on", p.v >= WORDS - 0.005);
      bx = px + h.offsetLeft;
      by = py + h.offsetTop;
      // the letter it lands on dips under it
      at.forEach(([, , c], j) => {
        if (c && c !== stop) {
          c.style.transform = `translateY(${Math.max(0, 1 - Math.abs(x - j) * 4) * 0.09}em)`;
        }
      });
    };
    const measure = () => {
      m = room(el);
      robot.fit(m.k);
      small = stop.offsetWidth / m.d;
      ball.style.width = `${m.d}px`;
      const spots = chars.filter((c, i) => i % 3 === 1);
      at = [...spots, stop].map((c) => [
        c.offsetLeft + c.offsetWidth / 2,
        c === stop ? c.offsetTop + c.offsetHeight / 2 : c.offsetTop + c.offsetHeight * 0.16,
        c,
      ]);
      at.unshift([edges(h)[0], at[0][1] - 200, null]); // in from the left
      moveBall();
    };
    const draw = (time) => {
      const { k, x, y } = m;
      const f = part(p.v, IN, DOWN);
      const down = part(p.v, DOWN, DOWN + 0.1);
      const said = talk(time, p.v > 0.9 ? SAY : null, x, y - 350 * k, 150 * k);
      let q = pose(
        [
          [0, FALL],
          [0.9, FALL],
          [1, CROUCH],
        ],
        f,
      );
      const beat = Math.sin(time * 9) * (1 - part(f, 0.8, 0.95));
      q.footA[1] += beat * 16;
      q.footB[1] -= beat * 16;
      q.handA[1] += beat * 14;
      q.handB[1] -= beat * 14;
      if (down > 0) {
        q = blend(q, STAND, ease(down));
        q.squash = 0.12 * Math.sin(Math.PI * Math.min(1, down * 1.4)) * (1 - down);
        // his eyes follow the ball until it lies next to him
        const [dx, dy] = [bx - x, by - (y - 340 * k)];
        const far = Math.max(Math.hypot(dx, dy), 90);
        q.look = (dx / far) * 0.7 * ease(down);
        q.lookY = (dy / far) * 0.9 * ease(down);
        q = blend(q, HELLO, said);
        wave(q, time, said);
      }
      // from above the screen, faster and faster
      robot.paint(q, x, y - (1 - f * f) * window.innerHeight * 1.1, time);
    };
    gsap.to(p, {
      v: 1,
      ease: "none",
      onUpdate: moveBall,
      scrollTrigger: { trigger: h, start: "top 92%", end: "top 12%", scrub: 0.6, onRefresh: measure },
    });
    measure();
    draw(0);
    let near = false;
    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        near = self.isActive;
      },
    });
    const tick = (time) => near && draw(time);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ball.style.transform = "";
      ball.style.width = "";
      stop.classList.remove("on");
      chars.forEach((c) => (c.style.transform = ""));
    };
  });
  // less motion asked for: he stands there with the ball
  useLayoutEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const el = ref.current;
    const robot = painter(el.querySelector(".hs-robot"));
    const ball = el.querySelector(".hs-hop .hs-ball");
    const h = el.querySelector(".hs-hop");
    el.querySelector(".hs-stop").classList.add("on");
    const show = () => {
      const { k, d, x, y } = room(el);
      robot.fit(k);
      robot.paint(blend(STAND, STAND, 0), x, y, 1);
      ball.style.width = `${d}px`;
      ball.style.transform = `translate(${x + ASIDE * k - h.offsetLeft - d / 2}px,${y - h.offsetTop - d}px)`;
    };
    show();
    window.addEventListener("resize", show);
    return () => window.removeEventListener("resize", show);
  }, []);
  return (
    <section ref={ref} className="hs-sec hs-ready" data-flow="">
      <Field kind="nodes" />
      <h2 className="hs-hop" aria-label="Have something worth building?">
        {LINES.map((l, i) => (
          <span aria-hidden="true" className="hs-line" key={l}>
            {l.split("").map((c, j) =>
              c === " " ? (
                " "
              ) : (
                <span
                  data-c={c === "?" ? undefined : ""}
                  className={c === "?" ? "hs-hook" : undefined}
                  key={j}
                >
                  {c}
                </span>
              ),
            )}
            {i === LINES.length - 1 && <span className="hs-stop" />}
          </span>
        ))}
        <Ball />
      </h2>
      <p className="hs-ask">
        Whether you&rsquo;re starting a new business, refreshing your identity or planning your next digital
        experience, let&rsquo;s talk about what you&rsquo;re working towards.
      </p>
      <div className="hs-btns">
        <Go to="contact" go={go} solid>
          Let&rsquo;s start a conversation
        </Go>
        <Go to="works" go={go}>
          Explore our work
        </Go>
      </div>
      <span className="hs-spot" />
      <canvas className="hs-robot" aria-hidden="true" />
      <div aria-hidden="true">
        <Speech />
      </div>
    </section>
  );
}
