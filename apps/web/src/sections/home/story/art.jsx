import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";

/*
 * The shapes of the home page. Everything is drawn once (the tubes on a canvas); while scrolling
 * the browser only moves finished pictures, which keeps it smooth.
 */

/** The logo's colours, in order. */
const RAMP = ["#4a8fd6", "#8f7fd0", "#a01048", "#d42a34", "#ff5a1f"].map((h) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = (c) => `rgb(${c.map(Math.round).join(" ")})`;
/** Colour at t (0 to 1) along the logo's gradient. */
const ramp = (t) => {
  const x = Math.min(1, Math.max(0, t)) * (RAMP.length - 1);
  const i = Math.min(RAMP.length - 2, Math.floor(x));
  return mix(RAMP[i], RAMP[i + 1], x - i);
};

const Scale = createContext(1);

/** A drawing area with a fixed design size (w x h) that scales to the width it is given. */
export function Stage({ w, h, className = "", children }) {
  const box = useRef(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setS(box.current.clientWidth / w);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div
      ref={box}
      aria-hidden="true"
      className={`hs-stage ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <div className="hs-stage-in" style={{ width: w, height: h, transform: `scale(${s})` }}>
        <Scale.Provider value={s}>{children}</Scale.Provider>
      </div>
    </div>
  );
}

/** Draws on a canvas of w x h design pixels (starting `left` pixels earlier), sharp at the size it is shown. */
function Drawing({ w, h, left = 0, paint, className = "" }) {
  const cv = useRef(null);
  const s = useContext(Scale);
  useEffect(() => {
    const c = cv.current;
    const k = s * Math.max(1.5, Math.min(2, window.devicePixelRatio || 1));
    c.width = Math.ceil(w * k);
    c.height = Math.ceil(h * k);
    // painted by the processor straight away, so nothing is left to draw when it scrolls into view
    paint(c.getContext("2d", { willReadFrequently: true }), k);
  }, [s, w, h, paint]);
  return <canvas ref={cv} className={`hs-draw ${className}`} style={{ left: -left, width: w, height: h }} />;
}

/**
 * A fat, softly shaded tube along the path `d` (radius r). It is made of many circles, each lit
 * from above; the colour travels through the logo's gradient from `from` to `to`.
 */
export function Tube({ d, r, w, h, left = 0, from = 0, to = 1 }) {
  const paint = useRef(null);
  paint.current ||= (ctx, k) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const len = path.getTotalLength();
    const R = Math.ceil(r * k);
    const dot = document.createElement("canvas");
    dot.width = dot.height = R * 2 + 2;
    const g = dot.getContext("2d");
    const n = Math.ceil((len * k) / 1.5);
    let last = -1;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const step = Math.floor(t * 160);
      if (step !== last) {
        last = step;
        const c = from + (to - from) * t;
        const l = g.createLinearGradient(R * 0.5, 0, R * 1.3, R * 2);
        l.addColorStop(0, css(mix(ramp(c - 0.12), [255, 255, 255], 0.2)));
        l.addColorStop(0.45, css(ramp(c)));
        l.addColorStop(1, css(mix(ramp(c + 0.22), [20, 0, 24], 0.22)));
        g.clearRect(0, 0, dot.width, dot.height);
        g.fillStyle = l;
        g.beginPath();
        g.arc(R + 1, R + 1, R, 0, Math.PI * 2);
        g.fill();
      }
      const p = path.getPointAtLength(t * len);
      ctx.drawImage(dot, (p.x + left) * k - R - 1, p.y * k - R - 1);
    }
  };
  return <Drawing w={w} h={h} left={left} paint={paint.current} />;
}

/* The square frame: a flat box with sharp corners, turned in space. Half sizes in design pixels. */
const OUT = 225;
const IN = 138;
const DEEP = 44;
const PITCH = -0.2; // seen a little from above
const FAR = 1500;
// corners clockwise from the top left, and each one's place on the logo's gradient
const CORNERS = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];
const SIDES = [
  [0, 1, 0, 0.3], // top
  [1, 2, 0.3, 0.62], // right
  [2, 3, 0.62, 0.95], // bottom
  [3, 0, 0.95, 0], // left: the near side, drawn over the ball
];

/** The straight line through the middle of the hole of a frame turned by `angle`: `z` before (+) or
 * behind (-) it gives [x, y, size], from the middle of the drawing. */
export function throughHole(angle, z) {
  const z1 = -z * Math.cos(angle);
  const f = FAR / (FAR + z1 * Math.cos(PITCH));
  return [z * Math.sin(angle) * f, -z1 * Math.sin(PITCH) * f, f];
}

function paintFrame(ctx, k, w, h, angle, near) {
  const [cy, sy, cp, sp] = [Math.cos(angle), Math.sin(angle), Math.cos(PITCH), Math.sin(PITCH)];
  const at = (c, half, z) => {
    const x = CORNERS[c][0] * half;
    const y = CORNERS[c][1] * half;
    const x1 = x * cy + z * sy;
    const z1 = x * sy - z * cy;
    const y1 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const f = FAR / (FAR + z2);
    return [(w / 2 + x1 * f) * k, (h / 2 + y1 * f) * k, z2];
  };
  const faces = [];
  SIDES.forEach(([a, b, from, to], i) => {
    if ((i === 3) !== near) {
      return;
    }
    const add = (pts, dark) => {
      const q = pts.map(([c, half, z]) => at(c, half, z));
      faces.push({ q, dark, from, to, z: q.reduce((s, v) => s + v[2], 0) / 4 });
    };
    // each face: along one edge, back along the other
    add(
      [
        [a, OUT, DEEP],
        [b, OUT, DEEP],
        [b, IN, DEEP],
        [a, IN, DEEP],
      ],
      0,
    );
    add(
      [
        [a, OUT, -DEEP],
        [b, OUT, -DEEP],
        [b, IN, -DEEP],
        [a, IN, -DEEP],
      ],
      0.5,
    );
    add(
      [
        [a, OUT, DEEP],
        [b, OUT, DEEP],
        [b, OUT, -DEEP],
        [a, OUT, -DEEP],
      ],
      i === 0 ? -0.3 : 0.42,
    );
    add(
      [
        [a, IN, DEEP],
        [b, IN, DEEP],
        [b, IN, -DEEP],
        [a, IN, -DEEP],
      ],
      i === 2 ? 0.2 : 0.58,
    );
  });
  ctx.clearRect(0, 0, w * k, h * k);
  ctx.lineJoin = "round";
  faces
    .sort((m, n) => n.z - m.z)
    .forEach(({ q, dark, from, to }) => {
      const g = ctx.createLinearGradient(...q[0].slice(0, 2), ...q[1].slice(0, 2));
      [0, 0.5, 1].forEach((t) => {
        const c = ramp(from + (to - from) * t);
        g.addColorStop(t, css(dark < 0 ? mix(c, [255, 255, 255], -dark) : mix(c, [16, 0, 22], dark)));
      });
      ctx.fillStyle = ctx.strokeStyle = g;
      ctx.lineWidth = 1; // closes the hairline between two faces
      ctx.beginPath();
      q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
}

/** A square frame with sharp corners. `turn.current(angle)` turns it; `children` pass through it. */
export function Frame({ w, h, turn, start = 1, children }) {
  const back = useRef(null);
  const front = useRef(null);
  const angle = useRef(start);
  const s = useContext(Scale);
  useLayoutEffect(() => {
    const k = s * Math.max(1.5, Math.min(2, window.devicePixelRatio || 1));
    const both = [back.current, front.current].map((c) => {
      c.width = Math.ceil(w * k);
      c.height = Math.ceil(h * k);
      return c.getContext("2d");
    });
    turn.current = (a) => {
      angle.current = a;
      both.forEach((ctx, i) => paintFrame(ctx, k, w, h, a, i === 1));
    };
    turn.current(angle.current);
  }, [s, w, h, turn]);
  const size = { width: w, height: h };
  return (
    <>
      <canvas ref={back} className="hs-draw" style={size} />
      {children}
      <canvas ref={front} className="hs-draw hs-front" style={size} />
    </>
  );
}

/** The ball that travels down the page. */
export const Ball = ({ className = "" }) => <span className={`hs-ball ${className}`} />;

/** Four petals that spin while the steps go by. */
export function Pinwheel() {
  const petal = "M0 0A130 130 0 0 1 130 -130V0Z";
  const fills = ["url(#hsA)", "url(#hsB)", "url(#hsC)", "url(#hsD)"];
  return (
    <svg viewBox="-140 -140 280 280" className="hs-wheel">
      <defs>
        {[
          ["hsA", "#4a8fd6", "#8f7fd0"],
          ["hsB", "#8f7fd0", "#a01048"],
          ["hsC", "#9b0b38", "#d42a34"],
          ["hsD", "#d42a34", "#ff5a1f"],
        ].map(([id, a, b]) => (
          <linearGradient id={id} key={id} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
      </defs>
      {fills.map((f, i) => (
        <path d={petal} fill={f} transform={`rotate(${i * 90})`} key={f} />
      ))}
    </svg>
  );
}

/** The paper plane, pointing right. */
export const Plane = ({ className = "" }) => (
  <svg viewBox="0 0 120 84" className={`hs-plane ${className}`}>
    <path d="M118 42 2 4l26 34z" fill="#fff" />
    <path d="M118 42 28 38 2 4z" fill="#e9d9f2" />
    <path d="M118 42 28 38l-6 26z" fill="#8f7fd0" />
    <path d="M118 42 22 64l-14 14z" fill="#ff5a1f" />
    <path d="M118 42 36 58 22 64z" fill="#9b0b38" />
  </svg>
);
