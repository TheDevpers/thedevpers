import { useEffect, useRef } from "react";
import { ease, painter, part, pose } from "../../sections/home/story/actor.js";
import { Ball } from "../../sections/home/story/art.jsx";
import { blend, CROUCH, FALL, HELLO, LEAP, PUSH, STAND } from "../../sections/home/story/robot.js";
import { Speech } from "../../sections/home/story/Speech.jsx";
import { MOVES, walk } from "./moves.js";
import { bubble, calm, onScreen, pointer } from "./play.js";

const REACH = 233; // from his hips to the middle of the ball, in robot units (as in story/Pusher.jsx)
const SPEED = 190; // robot units a second
const REST = 4.2; // how long he stops at each end

/**
 * Dev rolls his ball along the bottom of this box: to one end, there he stops, says one of his
 * `lines`, jumps over the ball and rolls it back. Click him and he cheers. `size` as in DevHost.
 */
export function DevWalk({ size, lines, from = 0, className = "" }) {
  const ref = useRef(null);
  const given = useRef({});
  given.current = { size, lines };
  useEffect(() => {
    const el = ref.current;
    const cv = el.querySelector(".hs-robot");
    const robot = painter(cv);
    const talk = bubble(el.querySelector(".hs-speech"));
    const ball = el.querySelector(".hs-ball");
    const mouse = pointer();
    let k = 1;
    let w = 1;
    let h = 1;
    let d = 1;
    let dir = 1;
    let x = null; // the middle of the ball, px
    let state = "push"; // push -> rest -> over -> push
    let since = 0;
    let line = 0;
    let way = 0;
    let cheer = 0;
    let face = 0;
    const measure = () => {
      const old = w;
      w = el.offsetWidth;
      h = el.offsetHeight;
      const s = given.current.size;
      k = typeof s === "function" ? s(w) : s;
      d = 225 * k;
      robot.fit(k);
      ball.style.width = `${d}px`;
      x = x === null ? w * (from + 0.35 * (1 - from)) : (x * w) / old;
    };
    const go = (to, time) => {
      state = to;
      since = time;
    };
    const say = () => talk.say(given.current.lines[line++ % given.current.lines.length]);
    const frame = (time, dt) => {
      since ||= time;
      const t = time - since;
      const edge = [w * from + (REACH + 90) * k, w - (REACH + 90) * k];
      let p;
      let up = 0;
      let at = x - dir * REACH * k;
      if (state === "push") {
        if (!cheer) {
          x += dir * SPEED * k * dt;
          way += SPEED * dt;
        }
        face += (0 - face) * Math.min(1, dt * 10);
        p = walk(blend(PUSH, PUSH, 0), way);
        if ((dir > 0 && x >= edge[1]) || (dir < 0 && x <= edge[0])) {
          go("rest", time);
          say();
        }
      } else if (state === "rest") {
        face += (1 - face) * Math.min(1, dt * 7);
        p = blend(PUSH, HELLO, face);
        p.handB[0] += Math.sin(time * 9) * 20 * face;
        if (mouse.moved) {
          const r = el.getBoundingClientRect();
          const dx = (mouse.x - r.left - at) * dir; // he is mirrored when he faces left
          const dy = mouse.y - r.top - h + 340 * k;
          const far = Math.max(Math.hypot(dx, dy), 120);
          p.look += (dx / far) * 0.6 * face;
          p.lookY += (dy / far) * 0.6 * face;
        }
        if (t > REST) {
          go("over", time);
        }
      } else {
        // over the ball, and on the other side he turns round
        const f = part(t, 0, 0.95);
        p = pose(
          [
            [0, STAND],
            [0.2, CROUCH],
            [0.36, LEAP],
            [0.62, LEAP],
            [0.8, FALL],
            [0.92, CROUCH],
            [1, STAND],
          ],
          f,
        );
        const g = part(f, 0.24, 0.88);
        up = Math.sin(Math.PI * g) * 330;
        at = x - dir * REACH * k * (1 - 2 * g);
        if (f >= 1) {
          dir = -dir;
          face = 1;
          go("push", time);
        }
      }
      if (cheer) {
        const f = (time - cheer) / MOVES.cheer[0];
        if (f >= 1) {
          cheer = 0;
        } else {
          const a = MOVES.cheer[1](Math.max(0, f), 0);
          p = blend(p, a.p, ease(Math.min(1, f * 6, (1 - f) * 6)));
          up = a.up;
        }
      }
      robot.paint(p, at, h - up * k, time);
      cv.style.transform += ` scaleX(${dir})`;
      ball.style.transform = `translate3d(${x - d / 2}px,${h - d}px,0)`;
      talk.draw(time, at, h - (350 + up) * k, 140 * k);
    };
    const poke = () => {
      if (state !== "over" && !cheer) {
        cheer = performance.now() / 1000;
        say();
      }
    };
    measure();
    const resize = new ResizeObserver(() => {
      measure();
      if (calm()) {
        frame(1, 0);
      }
    });
    resize.observe(el);
    const stop = onScreen(el, frame);
    cv.addEventListener("click", poke);
    return () => {
      stop();
      mouse.stop();
      resize.disconnect();
      cv.removeEventListener("click", poke);
    };
  }, [from]);
  return (
    <div ref={ref} aria-hidden="true" className={`dv ${className}`}>
      <Ball />
      <canvas className="hs-robot" />
      <Speech />
    </div>
  );
}
