import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MailIcon, PhoneIcon, XIcon } from "lucide-react";
import { HEADS, prettyPhone, telLink, waLink } from "../../data/team.js";
import { WhatsAppIcon } from "../../components/contact/SocialButtons.jsx";

/**
 * Tree layouts (in the SVG's own units). Wide screens get a broad crown, phones a tall one.
 * root = base of the trunk, fork = where it splits into the three main branches.
 */
const LAYOUTS = {
  wide: {
    W: 1200,
    H: 820,
    root: [600, 800],
    fork: [600, 520],
    heads: { ceo: [600, 175], cmo: [300, 335], cto: [900, 335] },
    teams: {
      ceo: [
        [395, 115],
        [805, 115],
        [600, 48],
      ],
      cmo: [
        [125, 205],
        [95, 345],
        [140, 490],
        [330, 565],
      ],
      cto: [
        [1075, 205],
        [1105, 345],
        [1060, 490],
        [870, 565],
      ],
    },
  },
  tall: {
    W: 700,
    H: 1080,
    root: [350, 1060],
    fork: [350, 760],
    heads: { ceo: [350, 305], cmo: [170, 560], cto: [530, 560] },
    teams: {
      ceo: [
        [140, 185],
        [555, 185],
        [350, 80],
      ],
      cmo: [
        [100, 420],
        [85, 745],
        [135, 860],
        [205, 975],
      ],
      cto: [
        [600, 420],
        [615, 745],
        [565, 860],
        [495, 975],
      ],
    },
  },
};

/** When each part grows, as a share of the scroll through the section (0 → 1). */
const T = {
  roots: [0.0, 0.1],
  trunk: [0.03, 0.25],
  branch: { ceo: [0.24, 0.4], cmo: [0.22, 0.38], cto: [0.22, 0.38] },
  head: { ceo: 0.38, cmo: 0.36, cto: 0.36 },
  twig0: { ceo: 0.44, cmo: 0.42, cto: 0.43 },
  twigGap: 0.05,
  twigLen: 0.12,
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ramp = ([a, b], p) => clamp01((p - a) / (b - a));

/** Small seeded random so the leaves sit in the same place on every visit. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A curved branch from a to b; `bend` pushes the middle sideways (+ right of travel). */
function curve([x1, y1], [x2, y2], bend = 0.18) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const nx = -dy * bend;
  const ny = dx * bend;
  return `M${x1} ${y1} C${x1 + dx * 0.25 + nx} ${y1 + dy * 0.35 + ny} ${x1 + dx * 0.7 + nx * 0.6} ${
    y1 + dy * 0.8 + ny * 0.6
  } ${x2} ${y2}`;
}

/** Point along the same curve (t 0..1), used to hang leaves on branches. */
function along([x1, y1], [x2, y2], bend, t) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const nx = -dy * bend;
  const ny = dx * bend;
  const p0 = [x1, y1];
  const p1 = [x1 + dx * 0.25 + nx, y1 + dy * 0.35 + ny];
  const p2 = [x1 + dx * 0.7 + nx * 0.6, y1 + dy * 0.8 + ny * 0.6];
  const p3 = [x2, y2];
  const u = 1 - t;
  const f = (i) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i];
  return [f(0), f(1)];
}

const LEAF = "M0 0 C5 -5.5 13 -6 20 0 C13 6 5 5.5 0 0Z";
const GREENS = ["#3E7D46", "#4F9550", "#5FA95B", "#2F6B3A", "#76B866"];

/** Everything the tree draws for one layout: paths, leaves, node spots. */
function buildTree(L) {
  const r = rng(7);
  const ids = ["ceo", "cmo", "cto"];
  const bends = { ceo: 0.06, cmo: -0.2, cto: 0.2 };
  const branches = ids.map((id) => ({
    id,
    d: curve(L.fork, L.heads[id], bends[id]),
    span: T.branch[id],
  }));
  const twigs = [];
  ids.forEach((id) =>
    L.teams[id].forEach((pt, i) => {
      const start = T.twig0[id] + i * T.twigGap;
      const bend = (i % 2 ? 1 : -1) * 0.16;
      twigs.push({
        id,
        i,
        d: curve(L.heads[id], pt, bend),
        d0: L.heads[id],
        span: [start, start + T.twigLen],
        end: pt,
        bend,
      });
    }),
  );
  const [rx, ry] = L.root;
  const roots = [
    `M${rx} ${ry - 10} C${rx - 40} ${ry - 4} ${rx - 80} ${ry + 6} ${rx - 150} ${ry + 14}`,
    `M${rx} ${ry - 10} C${rx + 40} ${ry - 4} ${rx + 80} ${ry + 6} ${rx + 150} ${ry + 14}`,
    `M${rx} ${ry - 12} C${rx - 20} ${ry} ${rx - 40} ${ry + 10} ${rx - 70} ${ry + 18}`,
    `M${rx} ${ry - 12} C${rx + 20} ${ry} ${rx + 40} ${ry + 10} ${rx + 70} ${ry + 18}`,
  ];
  const trunk = `M${rx} ${ry} C${rx - 18} ${ry - (ry - L.fork[1]) * 0.35} ${rx + 16} ${ry - (ry - L.fork[1]) * 0.7} ${
    L.fork[0]
  } ${L.fork[1]}`;

  // leaves: clusters at every team, and along the main branches
  const leaves = [];
  const add = (x, y, at, n, spread) => {
    for (let k = 0; k < n; k++) {
      const a = r() * Math.PI * 2;
      const d = spread * (0.35 + r() * 0.65);
      leaves.push({
        x: x + Math.cos(a) * d,
        y: y + Math.sin(a) * d * 0.75,
        rot: (a * 180) / Math.PI + (r() - 0.5) * 60,
        s: 0.8 + r() * 0.9,
        fill: GREENS[Math.floor(r() * GREENS.length)],
        at: at + r() * 0.08,
        sway: r() * 4,
      });
    }
  };
  twigs.forEach((t) => {
    add(t.end[0], t.end[1], t.span[1] - 0.04, 13, 58);
    const [mx, my] = along(t.d0, t.end, t.bend, 0.55);
    add(mx, my, t.span[0] + (t.span[1] - t.span[0]) * 0.55, 5, 26);
  });
  branches.forEach((b) => {
    [0.3, 0.45, 0.6, 0.75, 0.88].forEach((u) => {
      const [x, y] = along(L.fork, L.heads[b.id], bends[b.id], u);
      add(x, y, b.span[0] + (b.span[1] - b.span[0]) * u + 0.04, 7, 40);
    });
  });
  return { branches, twigs, roots, trunk, leaves };
}

/** One head's medallion: photo if there is one, initials otherwise. */
export function Medallion({ head, size = 64, className = "" }) {
  return (
    <span
      className={`tdp-tt-medal ${className}`}
      style={{ "--accent": head.accent, width: size, height: size, fontSize: size * 0.34 }}
    >
      {head.photo ? <img src={head.photo} alt="" draggable={false} /> : <span>{head.initials}</span>}
    </span>
  );
}

/** Contact buttons for one head. */
export function ContactRow({ head, dark = false }) {
  const b = `tdp-tt-btn ${dark ? "dark" : ""}`;
  return (
    <div className="flex flex-wrap gap-2">
      <a href={`mailto:${head.email}`} className={b}>
        <MailIcon className="h-4 w-4" /> Email
      </a>
      <a href={telLink(head.phone)} className={b}>
        <PhoneIcon className="h-4 w-4" /> {prettyPhone(head.phone)}
      </a>
      <a href={waLink(head.phone)} target="_blank" rel="noopener noreferrer" className={`${b} wa`}>
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}

/**
 * Team tree: as you scroll, roots spread, the trunk grows and splits into three branches,
 * one per head (CEO, CMO, CTO). Their medallions pop out, twigs grow to each team and leaves
 * unfold. Click a head for their profile and contact details.
 */
export function TeamTree() {
  const sec = useRef(null);
  const stage = useRef(null);
  const [tall, setTall] = useState(() => typeof window !== "undefined" && window.innerWidth < 760);
  const [open, setOpen] = useState(null);
  const L = tall ? LAYOUTS.tall : LAYOUTS.wide;
  const tree = useMemo(() => buildTree(L), [L]);

  useEffect(() => {
    const onResize = () => setTall(window.innerWidth < 760);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // scroll → grow
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const frame = () => {
      raf = 0;
      const s = sec.current;
      const st = stage.current;
      if (!s || !st) {
        return;
      }
      const r = s.getBoundingClientRect();
      const p = reduce ? 1 : clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
      st.style.setProperty("--p", p.toFixed(4));
      st.querySelectorAll("[data-span]").forEach((el) => {
        const [a, b] = el.dataset.span.split(",").map(Number);
        el.style.strokeDashoffset = String(1 - ramp([a, b], p));
      });
      st.querySelectorAll("[data-at]").forEach((el) => {
        const at = Number(el.dataset.at);
        el.classList.toggle("on", p >= at);
      });
    };
    const on = () => {
      raf ||= requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [tree]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const pct = ([x, y]) => ({ left: `${(x / L.W) * 100}%`, top: `${(y / L.H) * 100}%` });
  const head = HEADS.find((h) => h.id === open);

  return (
    <section ref={sec} data-light="" className="tdp-tt relative" style={{ height: tall ? "360vh" : "330vh" }}>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* heading */}
        <div className="tdp-tt-head relative z-[2] px-4 pt-24 text-center sm:pt-24">
          <p className="tdp-tt-eyebrow">Our team</p>
          <h1 className="tdp-tt-title">
            Three heads. <span>One tree.</span>
          </h1>
        </div>

        {/* the tree */}
        <div className="relative flex min-h-0 flex-1 items-end justify-center px-3 pb-3">
          <div
            ref={stage}
            className="tdp-tt-stage relative"
            style={{
              aspectRatio: `${L.W} / ${L.H}`,
              width: `min(96vw, calc((100svh - ${tall ? 190 : 200}px) * ${L.W / L.H}))`,
            }}
          >
            <svg viewBox={`0 0 ${L.W} ${L.H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
              {/* ground */}
              <ellipse
                cx={L.root[0]}
                cy={L.root[1] + 14}
                rx={L.W * 0.32}
                ry="14"
                className="tdp-tt-ground"
                data-at="0"
              />
              {tree.roots.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  pathLength="1"
                  className="tdp-tt-wood"
                  strokeWidth={i < 2 ? 7 : 4.5}
                  data-span={`${T.roots[0] + i * 0.015},${T.roots[1] + i * 0.015}`}
                />
              ))}
              {/* trunk: three strokes for a tapered, barky look */}
              <path
                d={tree.trunk}
                pathLength="1"
                className="tdp-tt-wood"
                strokeWidth="40"
                data-span={T.trunk.join(",")}
              />
              <path
                d={tree.trunk}
                pathLength="1"
                className="tdp-tt-wood mid"
                strokeWidth="22"
                data-span={`${T.trunk[0] + 0.01},${T.trunk[1]}`}
              />
              <path
                d={tree.trunk}
                pathLength="1"
                className="tdp-tt-bark"
                strokeWidth="3"
                data-span={`${T.trunk[0] + 0.03},${T.trunk[1]}`}
              />
              {tree.branches.map((b) => (
                <g key={b.id}>
                  <path
                    d={b.d}
                    pathLength="1"
                    className="tdp-tt-wood"
                    strokeWidth="18"
                    data-span={b.span.join(",")}
                  />
                  <path
                    d={b.d}
                    pathLength="1"
                    className="tdp-tt-wood mid"
                    strokeWidth="9"
                    data-span={`${b.span[0] + 0.01},${b.span[1]}`}
                  />
                </g>
              ))}
              {tree.twigs.map((t) => (
                <path
                  key={`${t.id}${t.i}`}
                  d={t.d}
                  pathLength="1"
                  className="tdp-tt-wood twig"
                  strokeWidth="5"
                  data-span={t.span.join(",")}
                />
              ))}
              {/* leaves */}
              {tree.leaves.map((l, i) => (
                <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)})`}>
                  <g className="tdp-tt-leaf" data-at={l.at.toFixed(3)} style={{ "--sway": `${l.sway}s` }}>
                    <path
                      d={LEAF}
                      fill={l.fill}
                      transform={`rotate(${l.rot.toFixed(0)}) scale(${l.s.toFixed(2)})`}
                    />
                  </g>
                </g>
              ))}
            </svg>

            {/* the three heads */}
            {HEADS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setOpen(h.id)}
                className="tdp-tt-node"
                style={pct(L.heads[h.id])}
                data-at={T.head[h.id]}
                aria-label={`${h.name}, ${h.title}: open profile`}
              >
                <Medallion head={h} size={tall ? 50 : 72} />
                <span className="tdp-tt-label">
                  <span className="tdp-tt-name">{h.name}</span>
                  <span className="tdp-tt-role" style={{ color: h.accent }}>
                    {h.role}
                  </span>
                </span>
              </button>
            ))}

            {/* the teams */}
            {HEADS.map((h) =>
              h.teams.map((t, i) => {
                const tw = tree.twigs.find((x) => x.id === h.id && x.i === i);
                return (
                  <span
                    key={t}
                    className="tdp-tt-team"
                    style={{ ...pct(L.teams[h.id][i]), "--accent": h.accent }}
                    data-at={(tw.span[1] - 0.03).toFixed(3)}
                  >
                    {t}
                  </span>
                );
              }),
            )}
          </div>
        </div>
        <p className="tdp-tt-hint">
          <span className="only-fine">Click</span>
          <span className="only-touch">Tap</span> a head to meet them
        </p>
      </div>

      {/* profile */}
      {head &&
        createPortal(
          <div className="tdp-tt-pop" role="dialog" aria-modal="true" aria-label={`${head.name} profile`}>
            <button
              type="button"
              aria-label="Close"
              className="tdp-tt-pop-bg"
              onClick={() => setOpen(null)}
            />
            <div className="tdp-tt-pop-card" style={{ "--accent": head.accent }}>
              <button type="button" aria-label="Close" className="tdp-tt-pop-x" onClick={() => setOpen(null)}>
                <XIcon className="h-4 w-4" />
              </button>
              <Medallion head={head} size={84} />
              <p
                className="mt-4 text-[12px] font-bold uppercase tracking-[0.18em]"
                style={{ color: head.accent }}
              >
                {head.title}
              </p>
              <h3 className="tdp-tt-pop-name">{head.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#475467]">{head.line}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {head.teams.map((t) => (
                  <span key={t} className="tdp-tt-chip">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <ContactRow head={head} />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
