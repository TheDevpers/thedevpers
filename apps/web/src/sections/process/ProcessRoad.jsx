import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { CONTAINER } from "../../lib/theme.js";
import { ProcessCard } from "./ProcessCard.jsx";

const ORANGE = "#FF7A1A";
const DEG = 180 / Math.PI;

/** Shortest signed difference between two angles in degrees. */
const angDiff = (a, b) => ((((b - a) % 360) + 540) % 360) - 180;

/**
 * Night ride through the process: a winding road through four square step cards.
 * A classic motorcycle rides it as you scroll. Its headlight is the only light:
 * it swings onto the card you hover, or the step you've scrolled to, and the
 * cards behind fade back into the dark.
 */
export function ProcessRoad({ steps }) {
  const lg = useMediaQuery("(min-width: 1024px)");
  const wrap = useRef(null);
  const slots = useRef([]);
  const road = useRef(null);
  const bike = useRef(null);
  const beam = useRef(null);
  const beamGrad = useRef(null);
  const pool = useRef(null);
  const hover = useRef(-1);
  const [geo, setGeo] = useState(null);
  const [lit, setLit] = useState(-1);

  const RW = lg ? 84 : 44; // road width (px)
  const SCALE = lg ? 1.5 : 0.8; // bike size

  // Build the road through the real card positions.
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) {
      return;
    }
    const measure = () => {
      const box = el.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const cx = lg ? w / 2 : 34;
      const amp = lg ? Math.min(110, w * 0.08) : 7;
      const cards = slots.current.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, size: r.width };
      });
      // Desktop: the road leans toward each card (even cards sit on the left).
      const marks = cards.map((c, i) => ({ x: cx + (i % 2 === 0 ? -1 : 1) * amp, y: c.y }));
      const last = marks[marks.length - 1];
      const endY = Math.min(h - 30, last.y + (lg ? 230 : 150));
      const pts = [{ x: cx, y: 0 }, ...marks, { x: last.x, y: endY }];
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const k = (b.y - a.y) * 0.5;
        d += ` C${a.x} ${a.y + k} ${b.x} ${b.y - k} ${b.x} ${b.y}`;
      }
      setGeo({ w, h, d, marks, cards, end: { x: last.x, y: endY } });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [lg, steps.length]);

  // Ride loop: follow scroll smoothly, steer, aim the headlight.
  useEffect(() => {
    const p = road.current;
    const el = wrap.current;
    if (!geo || !p || !el) {
      return;
    }
    const L = p.getTotalLength();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let curL = null;
    let curA = null;
    let curSpread = 60;
    let curLen = 200;
    let shown = -2;
    let raf = 0;

    const lengthAtY = (y) => {
      let lo = 0;
      let hi = L;
      for (let i = 0; i < 22; i++) {
        const mid = (lo + hi) / 2;
        if (p.getPointAtLength(mid).y < y) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      return lo;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const secBottom = el.parentElement.getBoundingClientRect().bottom;
      // Start when the road reaches 55% of the screen, reach the finish line as
      // the section's bottom reaches the screen bottom.
      const startTop = vh * 0.55;
      const endTop = top + (vh - secBottom);
      const prog = Math.min(1, Math.max(0, (startTop - top) / Math.max(1, startTop - endTop)));
      const tl = lengthAtY(prog * geo.end.y);
      curL = curL === null || reduce ? tl : curL + (tl - curL) * 0.16;

      const pt = p.getPointAtLength(curL);
      const a = p.getPointAtLength(Math.max(0, curL - 4));
      const b = p.getPointAtLength(Math.min(L, curL + 4));
      const roadA = Math.atan2(b.y - a.y, b.x - a.x) * DEG; // direction of travel

      // Which card gets the light: the hovered one, else the step the bike is at.
      let target = hover.current;
      if (target < 0) {
        let best = -1;
        let bestD = Infinity;
        geo.marks.forEach((m, i) => {
          const dd = Math.abs(m.y - pt.y);
          if (dd < bestD) {
            bestD = dd;
            best = i;
          }
        });
        const reach = (geo.cards[best]?.size ?? 400) * (lg ? 0.62 : 0.55);
        target = bestD < reach ? best : -1;
        // Past the last step (riding to the finish line): keep the last card lit.
        if (pt.y >= geo.marks[geo.marks.length - 1].y) {
          target = geo.marks.length - 1;
        }
      }
      if (target !== shown) {
        shown = target;
        setLit(target);
      }

      // Steer: turn the bike to face the lit card, else follow the road.
      let wantA = roadA;
      let wantLen = lg ? 260 : 150;
      let wantSpread = lg ? 70 : 34;
      if (target >= 0) {
        const c = geo.cards[target];
        const aim = Math.atan2(c.y - pt.y, c.x - pt.x) * DEG;
        const dA = angDiff(roadA, aim);
        wantA = roadA + dA;
        wantLen = Math.max(140, Math.hypot(c.x - pt.x, c.y - pt.y));
        wantSpread = c.size * 0.42;
      }
      curA = curA === null || reduce ? wantA : curA + angDiff(curA, wantA) * 0.12;
      curLen += (wantLen - curLen) * 0.12;
      curSpread += (wantSpread - curSpread) * 0.12;

      const rad = curA / DEG;
      const fx = Math.cos(rad);
      const fy = Math.sin(rad);
      bike.current?.setAttribute(
        "transform",
        `translate(${pt.x} ${pt.y}) rotate(${curA - 90}) scale(${SCALE})`,
      );

      // Headlight cone from the lamp toward the target.
      const hx = pt.x + fx * 34 * SCALE;
      const hy = pt.y + fy * 34 * SCALE;
      const ex = hx + fx * curLen;
      const ey = hy + fy * curLen;
      const nx = -fy;
      const ny = fx;
      beam.current?.setAttribute(
        "d",
        `M${hx + nx * 5} ${hy + ny * 5} L${ex + nx * curSpread} ${ey + ny * curSpread} Q${ex + fx * curSpread * 0.35} ${ey + fy * curSpread * 0.35} ${ex - nx * curSpread} ${ey - ny * curSpread} L${hx - nx * 5} ${hy - ny * 5} Z`,
      );
      const g = beamGrad.current;
      if (g) {
        g.setAttribute("x1", hx);
        g.setAttribute("y1", hy);
        g.setAttribute("x2", ex);
        g.setAttribute("y2", ey);
      }
      pool.current?.setAttribute("transform", `translate(${pt.x + fx * 50} ${pt.y + fy * 50})`);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [geo, lg, SCALE]);

  return (
    <section className="relative bg-[#040506] pb-24 pt-10 lg:pb-32 lg:pt-16">
      <div ref={wrap} className={`${CONTAINER} relative`}>
        {geo && (
          <svg
            aria-hidden="true"
            width={geo.w}
            height={geo.h}
            viewBox={`0 0 ${geo.w} ${geo.h}`}
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <defs>
              <linearGradient
                id="tdp-road-fade"
                x1="0"
                y1="0"
                x2="0"
                y2={geo.h}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset={Math.min(0.2, 160 / geo.h)} stopColor="#fff" stopOpacity="1" />
                <stop offset="1" stopColor="#fff" stopOpacity="1" />
              </linearGradient>
              <mask
                id="tdp-road-mask"
                maskUnits="userSpaceOnUse"
                x="-200"
                y="0"
                width={geo.w + 400}
                height={geo.h}
              >
                <rect x="-200" y="0" width={geo.w + 400} height={geo.h} fill="url(#tdp-road-fade)" />
              </mask>
              <linearGradient
                ref={beamGrad}
                id="tdp-beam"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0" stopColor="#FFF1C9" stopOpacity="0.75" />
                <stop offset="0.35" stopColor="#FFD08A" stopOpacity="0.32" />
                <stop offset="1" stopColor="#FF9A4D" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="tdp-pool">
                <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.22" />
                <stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Road (fades in from the dark at the top) */}
            <g mask="url(#tdp-road-mask)">
              <path
                d={geo.d}
                fill="none"
                stroke="rgba(255,122,26,0.05)"
                strokeWidth={RW + 70}
                strokeLinecap="round"
              />
              <path d={geo.d} fill="none" stroke="#1d1d21" strokeWidth={RW + 16} strokeLinecap="round" />
              <path d={geo.d} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={RW} />
              <path ref={road} d={geo.d} fill="none" stroke="#141417" strokeWidth={RW - 8} />
              <path d={geo.d} fill="none" stroke="#1a1a1e" strokeWidth={RW - 30} />
              {/* centre line + cat's-eye studs between the dashes */}
              <path
                d={geo.d}
                fill="none"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth={lg ? 4 : 2.5}
                strokeDasharray={lg ? "28 26" : "14 14"}
              />
              <path
                d={geo.d}
                fill="none"
                stroke="#FFB27A"
                strokeOpacity="0.55"
                strokeWidth={lg ? 5 : 3}
                strokeLinecap="round"
                strokeDasharray={lg ? "0.1 54" : "0.1 28"}
                strokeDashoffset={lg ? -41 : -21}
              />
              {/* Finish line */}
              <g transform={`translate(${geo.end.x - (RW - 8) / 2} ${geo.end.y - 10})`}>
                {Array.from({ length: 20 }).map((_, i) => {
                  const n = 10;
                  const s = (RW - 8) / n;
                  const col = i % n;
                  const row = Math.floor(i / n);
                  return (
                    <rect
                      key={i}
                      x={col * s}
                      y={row * s}
                      width={s}
                      height={s}
                      fill={(col + row) % 2 === 0 ? "#f4f4f5" : "#141417"}
                    />
                  );
                })}
              </g>
              {/* Step milestones */}
              {geo.marks.map((m, i) => (
                <g key={i} transform={`translate(${m.x} ${m.y})`}>
                  <circle
                    r={lg ? 17 : 11}
                    fill={i === lit ? ORANGE : "#121214"}
                    stroke={i === lit ? "#FFD08A" : "rgba(255,255,255,0.3)"}
                    strokeWidth="2"
                    style={{ transition: "fill .5s, stroke .5s" }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={lg ? 14 : 10}
                    fontWeight="700"
                    fill={i === lit ? "#121214" : "rgba(255,255,255,0.7)"}
                    style={{ fontFamily: "Unbounded, sans-serif", transition: "fill .5s" }}
                  >
                    {i + 1}
                  </text>
                </g>
              ))}
            </g>

            {/* Light: glow around the bike + headlight beam */}
            <ellipse ref={pool} rx={lg ? 170 : 80} ry={lg ? 170 : 80} fill="url(#tdp-pool)" />
            <path ref={beam} fill="url(#tdp-beam)" style={{ mixBlendMode: "screen" }} />

            {/* Classic cruiser motorcycle, top-down, front facing +y */}
            <g ref={bike}>
              <ellipse cx="3" cy="4" rx="16" ry="44" fill="rgba(0,0,0,0.6)" />
              {/* tyres */}
              <rect x="-4.5" y="-47" width="9" height="22" rx="4.5" fill="#0b0b0d" />
              <rect x="-4.5" y="27" width="9" height="22" rx="4.5" fill="#0b0b0d" />
              {/* rear mudguard + tail lamp */}
              <rect x="-5.5" y="-45" width="11" height="17" rx="5.5" fill="#2a2a2f" />
              <rect x="-3.5" y="-48" width="7" height="3" rx="1.5" fill="#E0322B" />
              {/* frame + engine + chrome cylinders */}
              <rect x="-7" y="-28" width="14" height="52" rx="7" fill="#242428" />
              <rect x="-13" y="2" width="5" height="12" rx="2" fill="#C9C9CE" />
              <rect x="8" y="2" width="5" height="12" rx="2" fill="#C9C9CE" />
              <rect x="-14" y="-10" width="4" height="16" rx="2" fill="#8E8E95" />
              {/* saddle */}
              <rect x="-8" y="-27" width="16" height="17" rx="7" fill="#5A3A26" />
              <rect x="-6" y="-25" width="12" height="2" rx="1" fill="#7A5236" />
              {/* rider: shoulders, arms, helmet */}
              <ellipse cx="0" cy="-12" rx="15" ry="8" fill="#1c1c20" />
              <path
                d="M-12 -10 L-19 21 M12 -10 L19 21"
                stroke="#1c1c20"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="0" cy="-6" r="7.5" fill="#0f0f11" />
              <path d="M-6 -3 Q0 3 6 -3" stroke="#3a3a40" strokeWidth="2.5" fill="none" />
              <rect x="-1" y="-13" width="2" height="9" rx="1" fill={ORANGE} />
              {/* teardrop tank */}
              <path d="M0 4 C9 4 10 12 8 20 C6 25 -6 25 -8 20 C-10 12 -9 4 0 4 Z" fill={ORANGE} />
              <path d="M-3 8 C-1 7 1 7 3 8" stroke="#FFE3CC" strokeWidth="1.2" fill="none" />
              {/* handlebar, grips, mirrors */}
              <path
                d="M-21 20 Q0 15 21 20"
                stroke="#D4D4D8"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <rect x="-24" y="18" width="6" height="4" rx="2" fill="#0b0b0d" />
              <rect x="18" y="18" width="6" height="4" rx="2" fill="#0b0b0d" />
              <circle cx="-15" cy="15" r="2.5" fill="#D4D4D8" />
              <circle cx="15" cy="15" r="2.5" fill="#D4D4D8" />
              {/* round headlamp */}
              <circle cx="0" cy="30" r="6" fill="#D4D4D8" />
              <circle cx="0" cy="30" r="4.3" fill="#FFF6D8" />
            </g>
          </svg>
        )}

        <ol className="relative space-y-20 lg:space-y-28">
          {steps.map((step, i) => {
            const left = i % 2 === 0;
            return (
              <li
                key={step.title}
                className="relative grid pl-[4.5rem] lg:grid-cols-[minmax(0,1fr)_minmax(320px,26vw)_minmax(0,1fr)] lg:pl-0"
              >
                <div
                  className={`w-full max-w-[480px] ${left ? "lg:col-start-1 lg:justify-self-end" : "lg:col-start-3 lg:justify-self-start"}`}
                >
                  <ProcessCard
                    ref={(el) => (slots.current[i] = el)}
                    step={step}
                    index={i}
                    lit={lit === i}
                    side={lg ? (left ? "right" : "left") : "left"}
                    onHover={() => (hover.current = i)}
                    onLeave={() => (hover.current = -1)}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
