import { drawRobot, blend } from "./robot.js";

/* What the robot's scenes share: small sums, his canvas and his speech bubble. */

// the drawing: robot units (see robot.js) around the point under his hips
const [W, UP, DOWN] = [640, 620, 200];
export const BALL = 0.86; // the ball, in units
/** Dev's and the ball's unit of size in px: a third more than one block of the hero's row. */
export const unit = (row) => row.offsetHeight / 2 / 0.75;

export const clamp = (v) => Math.min(1, Math.max(0, v));
/** How far v is between a and b, 0-1; `ease` starts and stops softly. */
export const part = (v, a, b) => clamp((v - a) / (b - a || 1));
export const ease = (f) => f * f * (3 - 2 * f);
export const lerp = (a, b, f) => a + (b - a) * f;

/** Runs through [[time, pose], ...] softly. */
export function pose(keys, v) {
  let i = 0;
  while (i < keys.length - 2 && v > keys[i + 1][0]) {
    i++;
  }
  return blend(keys[i][1], keys[i + 1][1], ease(part(v, keys[i][0], keys[i + 1][0])));
}

/** His canvas: `fit(k)` sets the size (px for one robot unit), `paint` draws him with his feet at (x, y). */
export function painter(cv) {
  const c = cv.getContext("2d");
  let k = 1;
  let dpr = 1;
  return {
    fit(size) {
      k = size;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.style.width = `${W * k}px`;
      cv.style.height = `${(UP + DOWN) * k}px`;
      cv.width = Math.ceil(W * k * dpr);
      cv.height = Math.ceil((UP + DOWN) * k * dpr);
    },
    paint(p, x, y, time, shine = 0) {
      p.hipY += Math.sin(time * 2.2) * 1.5; // always a little alive
      const wink = time % 3.7;
      const e = k * dpr;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, cv.width, cv.height);
      c.setTransform(e, 0, 0, e, (W / 2) * e, UP * e);
      drawRobot(c, p, wink < 0.16 ? Math.sin((wink / 0.16) * Math.PI) : 0, shine);
      cv.style.transform = `translate3d(${x - (W / 2) * k}px,${y - UP * k}px,0)`;
    },
  };
}

/** Waves with the hand on the right; `f` = how much of the pose is a wave already. */
export function wave(p, time, f) {
  const s = Math.sin(time * 9) * f;
  p.handB[0] += s * 20;
  p.handB[1] += Math.abs(s) * 6;
  p.handB[2] += s * 0.3;
}

const WAIT = 0.8; // seconds without scrolling before he speaks
const HOLD = 2.6; // how long a finished line stays
const PAUSE = 7; // after his last line, before he starts again

/**
 * His speech bubble. Call `say(time, lines, x, y, gap)` every frame: the lines are typed one after
 * the other while the page stands still, next to his head at (x, y). Without lines he is quiet.
 * Gives back how much he is speaking (0-1), for his pose.
 */
export function talker(el) {
  const [typed, rest] = el.children;
  let last = -1; // scroll position
  let still = 0; // since when the page stands still
  let now = null; // the lines he is saying
  let from = 0; // when he began them
  let shown = "";
  let f = 0;
  return (time, lines, x, y, gap) => {
    const s = window.scrollY;
    if (Math.abs(s - last) > 1.5 || !lines) {
      still = time;
    }
    last = s;
    const quiet = time - still < WAIT;
    if (quiet) {
      now = null;
    } else if (now !== lines) {
      now = lines;
      from = time;
    }
    let on = false;
    if (now) {
      let t = (time - from) % (now.reduce((a, l) => a + l.length * 0.035 + HOLD, 0) + PAUSE);
      const line = now.find((l) => {
        const long = l.length * 0.035 + HOLD;
        if (t < long) {
          return true;
        }
        t -= long;
        return false;
      });
      if (line) {
        on = true;
        const n = Math.min(line.length, Math.ceil(t / 0.035));
        const text = `${line.slice(0, n)}|${line.slice(n)}`;
        if (text !== shown) {
          shown = text;
          typed.textContent = line.slice(0, n);
          rest.textContent = line.slice(n);
        }
        // on the side of his head with more room
        const wide = document.documentElement.clientWidth;
        const at = x + el.offsetParent.getBoundingClientRect().left;
        const right = wide - at - gap - 14;
        const left = at - gap - 14;
        const side = right >= Math.min(190, left) ? 1 : -1;
        el.style.maxWidth = `${Math.min(270, side > 0 ? right : left)}px`;
        el.dataset.side = side > 0 ? "right" : "left";
        el.style.transform = `translate3d(${x + gap * side}px,${y}px,0) translate(${side > 0 ? 0 : -100}%,-100%)`;
      }
    }
    el.classList.toggle("on", on);
    f += ((on ? 1 : 0) - f) * 0.12;
    return f;
  };
}
