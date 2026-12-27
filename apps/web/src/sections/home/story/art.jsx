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

/** A tilted ring, round like a tyre. `front`: only the half that passes in front of the ball. */
export function Ring({ w, h, rx, ry, r, tilt, front = false }) {
  const paint = useRef(null);
  paint.current ||= (ctx, k) => {
    const cx = (w / 2) * k;
    const cy = (h / 2) * k;
    const a = (tilt * Math.PI) / 180;
    const stops = [0.05, 0.3, 0.62, 0.95, 0.62, 0.3, 0.05];
    const N = 34;
    for (let i = 0; i < N; i++) {
      const e = i / (N - 1); // 0 = dark edge, 1 = lit crest
      const g = ctx.createConicGradient(a - 1, cx, cy);
      stops.forEach((s, j) => {
        const base = mix(ramp(s), [16, 0, 22], 0.5 * (1 - e));
        g.addColorStop(j / (stops.length - 1), css(mix(base, [255, 214, 190], 0.26 * e * e)));
      });
      ctx.strokeStyle = g;
      ctx.lineWidth = 2 * r * k * Math.sqrt(1 - e * e * 0.985);
      const off = r * k * 0.42 * e; // the light comes from the top left
      ctx.beginPath();
      ctx.ellipse(cx - off * 0.7, cy - off, rx * k, ry * k, a, 0, Math.PI * 2);
      ctx.stroke();
    }
  };
  return <Drawing w={w} h={h} paint={paint.current} className={front ? "hs-front" : ""} />;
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

/** Rings of short rounded bars; each ring turns at its own speed. */
export function Disc() {
  const rings = [236, 200, 164, 128, 92, 56, 22];
  return (
    <div className="hs-disc">
      {rings.map((r, i) => {
        const n = Math.max(2, Math.round(r / 26));
        const len = 360 / n;
        return (
          <svg viewBox="-260 -260 520 520" className="hs-disc-ring" key={r}>
            {Array.from({ length: n }, (_, j) => {
              const a0 = ((j * len + i * 23) * Math.PI) / 180;
              const a1 = a0 + (len * Math.PI) / 180 - 38 / r; // leaves a gap for the round ends
              const P = (a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
              const big = a1 - a0 > Math.PI ? 1 : 0;
              const c = ramp(((j / n) * 1.0 + i * 0.13) % 1);
              return (
                <g key={j} fill="none" strokeLinecap="round">
                  <path
                    d={`M${P(a0)}A${r} ${r} 0 ${big} 1 ${P(a1)}`}
                    stroke={css(mix(c, [10, 0, 16], 0.35))}
                    strokeWidth="30"
                  />
                  <path d={`M${P(a0)}A${r} ${r} 0 ${big} 1 ${P(a1)}`} stroke={css(c)} strokeWidth="21" />
                  <path
                    d={`M${P(a0)}A${r} ${r} 0 ${big} 1 ${P(a1)}`}
                    stroke={css(mix(c, [255, 255, 255], 0.4))}
                    strokeWidth="7"
                  />
                </g>
              );
            })}
          </svg>
        );
      })}
    </div>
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
