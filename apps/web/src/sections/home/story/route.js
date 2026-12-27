import { gsap } from "./motion.js";

/*
 * The ball's journey. In every section it comes in from the side of the screen it left by, plays its
 * part and leaves again. A route is a list of legs; each leg has a length of time (`t`) and `at(f)`,
 * the place of the ball's middle when a part f (0-1) of the leg is done, and its size if that changes.
 */

/** Jump from a to b ([x, y]); `lift` = how much higher than a straight line it flies. */
export const hop = (a, b, lift, t = 1) => ({
  t,
  at: (f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f - 4 * lift * f * (1 - f)],
});

/** Fall from a to b, faster and faster. */
export const fall = (a, b, t = 1) => ({
  t,
  at: (f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f * f],
});

const curves = new Map();

/**
 * An SVG path as { len, at(f) }: its length, and the point [x, y] when a part f (0-1) of it is done.
 * Asking the browser for a point is slow (it made Home open late), so each path is measured once.
 */
export const curve = (d) => {
  if (!curves.has(d)) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const len = path.getTotalLength();
    const n = 240;
    const pts = Array.from({ length: n + 1 }, (_, i) => path.getPointAtLength((i / n) * len));
    const at = (f) => {
      const i = Math.min(n - 1, Math.floor(f * n));
      const k = f * n - i;
      return [pts[i].x + (pts[i + 1].x - pts[i].x) * k, pts[i].y + (pts[i + 1].y - pts[i].y) * k];
    };
    curves.set(d, { len, at });
  }
  return curves.get(d);
};

/** Roll along an SVG path. */
export const along = (d, t = 1) => ({ t, at: curve(d).at });

/** Just outside the left and right of the screen, in the units of a box that is `w` units wide. */
export const edges = (box, w = box.offsetWidth, room = 80) => {
  const r = box.getBoundingClientRect();
  const k = r.width / w;
  return [-r.left / k - room, (document.documentElement.clientWidth - r.left) / k + room];
};

/** Moves `ball` along the legs that `plan()` returns, following the scroll. Measured again on resize. */
export function travel(ball, plan, scrollTrigger) {
  const p = { v: 0 };
  let legs = [];
  let total = 1;
  const draw = () => {
    let left = p.v * total;
    let i = 0;
    while (i < legs.length - 1 && left > legs[i].t) {
      left -= legs[i++].t;
    }
    const [x, y, size = 1] = legs[i].at(Math.min(1, left / legs[i].t));
    ball.style.transform = `translate3d(${x}px,${y}px,0) scale(${size})`;
  };
  const measure = () => {
    legs = plan();
    total = legs.reduce((s, l) => s + l.t, 0);
    draw();
  };
  measure();
  gsap.to(p, {
    v: 1,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: { ...scrollTrigger, onRefresh: measure },
  });
  return () => {
    ball.style.transform = "";
  };
}
