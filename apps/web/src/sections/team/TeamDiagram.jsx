import { useEffect, useRef, useState } from "react";
import {
  ClipboardCheck,
  Clapperboard,
  Cloud,
  Code2,
  Handshake,
  HeartHandshake,
  PenTool,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { HEADS } from "../../data/team.js";
import { BrandMark } from "../../components/brand/BrandMark.jsx";

/** An icon for every specialist team. */
const ICONS = {
  "Client success": HeartHandshake,
  "Projects & delivery": ClipboardCheck,
  Partnerships: Handshake,
  "Social media": Share2,
  "SEO & ads": Search,
  "Content & video": Clapperboard,
  "Branding & design": PenTool,
  "Web development": Code2,
  "Apps & software": Smartphone,
  Cybersecurity: ShieldCheck,
  "Cloud & hosting": Cloud,
};

/**
 * The camera along the dotted line, as [scroll share, position in steps]. Head i sits at step i+1.
 * It starts on the bare line, slides to each head and rests there, then everything merges.
 */
const CAM = [
  [0.0, -1.6],
  [0.04, -1.6],
  [0.18, 1],
  [0.3, 1],
  [0.4, 2],
  [0.52, 2],
  [0.62, 3],
  [0.74, 3],
];
const MERGE = [0.74, 0.86];
const LOGO = [0.84, 0.93];
/** Where a click on a head scrolls to (the middle of its rest). */
const STOPS = [0.24, 0.46, 0.68];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ramp = ([a, b], p) => clamp01((p - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

function camAt(p) {
  for (let i = 1; i < CAM.length; i++) {
    const [p1, c1] = CAM[i];
    const [p0, c0] = CAM[i - 1];
    if (p <= p1) {
      return lerp(c0, c1, smooth(clamp01((p - p0) / Math.max(1e-6, p1 - p0))));
    }
  }
  return CAM[CAM.length - 1][1];
}

/** Sizes for the current screen. */
function layout(W, H) {
  const phone = W < 640;
  const R = phone ? 48 : Math.round(Math.min(112, Math.max(64, W * 0.07, H * 0.11)));
  const S = Math.round(W * (phone ? 0.5 : 0.36)); // gap between heads on the line
  const CW = phone ? Math.min(260, W - 80) : 260;
  const CH = phone ? 50 : 62;
  const GAP = phone ? 10 : 14;
  const LABEL = phone ? 64 : 84;
  const DROP = phone ? 34 : 48;
  const block = LABEL + 2 * R + DROP + 4 * CH + 3 * GAP;
  // room at the top: the logo + menu, and on smaller screens the About page's bar of titles too
  const BAR = window.innerWidth < 1024 ? 132 : phone ? 70 : 80;
  const lineY = Math.round(BAR + Math.max(0, (H - BAR - block) / 2) + LABEL + R);
  const cx = Math.round(W / 2);
  const top = lineY + R + DROP;
  // the teams of the head in the middle: a spine down from it, a box for each team
  const branches = HEADS.map((h) => {
    const cys = h.teams.map((_, j) => top + j * (CH + GAP) + CH / 2);
    const last = cys[cys.length - 1];
    const wires = [];
    let left;
    if (phone) {
      left = Math.round((W - CW) / 2 + 12);
      const spine = left - 16;
      wires.push(`M${cx} ${lineY + R} V${lineY + R + 16} H${spine} V${last}`);
      cys.forEach((cy) => wires.push(`M${spine} ${cy} H${left}`));
    } else {
      left = cx + 30;
      wires.push(`M${cx} ${lineY + R} V${last}`);
      cys.forEach((cy) => wires.push(`M${cx} ${cy} H${left}`));
    }
    return { left, cys, wires };
  });
  return { W, H, phone, R, S, CW, CH, lineY, cx, branches };
}

/**
 * Team page: a dotted line. Scrolling slides along it to each head in turn (the last one moves off
 * to the left as the next arrives); the head in the middle branches into its teams. At the end the
 * three heads merge into The Devpers logo.
 */
export function TeamDiagram() {
  const sec = useRef(null);
  const [L, setL] = useState(() => layout(window.innerWidth, window.innerHeight));
  // the diagram sizes itself to its own column (the About page has a list of titles beside it)
  const width = () => sec.current?.clientWidth || window.innerWidth;
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = 0;
      const s = sec.current;
      if (!s) {
        return;
      }
      const r = s.getBoundingClientRect();
      setP(Math.round(clamp01(-r.top / Math.max(1, r.height - window.innerHeight)) * 2000) / 2000);
    };
    const on = () => {
      raf ||= requestAnimationFrame(frame);
    };
    const size = () => {
      setL(layout(width(), window.innerHeight));
      on();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(sec.current);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", size);
      ro.disconnect();
    };
  }, []);

  const cam = camAt(p);
  const m = smooth(ramp(MERGE, p)); // 0 → 1 as the heads come together
  const logo = smooth(ramp(LOGO, p));
  const active = m === 0 ? HEADS.findIndex((_, i) => Math.abs(i + 1 - cam) < 0.04) : -1;
  const near = HEADS.reduce((b, _, i) => (Math.abs(i + 1 - cam) < Math.abs(b + 1 - cam) ? i : b), 0);
  const accent = HEADS[near].accent;
  const glow = m === 0 ? clamp01(1 - Math.abs(near + 1 - cam) * 2.5) : 0;

  const goTo = (i) => {
    const s = sec.current;
    const top = s.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + STOPS[i] * (s.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={sec} className="tdp-tl relative" style={{ height: "620vh" }} aria-label="Our team">
      <div
        className="tdp-tl-stage sticky top-0 h-[100svh] overflow-hidden"
        style={{ "--accent": accent, backgroundPositionX: `${-cam * L.S * 0.25}px` }}
      >
        {/* soft colour glow and a big role word behind the head in the middle */}
        {HEADS.map((h, i) => (
          <span
            key={h.id}
            className="tdp-tl-ghost"
            aria-hidden="true"
            style={{
              top: L.lineY,
              color: h.accent,
              opacity: m === 0 ? 0.26 * clamp01(1 - Math.abs(i + 1 - cam) * 2) : 0,
              transform: `translate(-50%, -50%) translateX(${(i + 1 - cam) * L.S * 0.5}px)`,
            }}
          >
            {h.role}
          </span>
        ))}

        <svg className="tdp-tl-svg" width={L.W} height={L.H} aria-hidden="true">
          {/* the dotted line: its dots travel with the camera */}
          <line
            x1="-20"
            y1={L.lineY}
            x2={L.W + 20}
            y2={L.lineY}
            className="tdp-tl-dots"
            style={{ strokeDashoffset: cam * L.S, opacity: 1 - m }}
          />
          {L.branches.map((b, i) =>
            b.wires.map((d, j) => (
              <path
                key={`${i}-${j}`}
                d={d}
                pathLength="1"
                className={`tdp-tl-wire ${active === i ? "on" : ""}`}
                style={{ "--accent": HEADS[i].accent, "--j": j }}
              />
            )),
          )}
        </svg>

        {HEADS.map((h, i) => {
          const d = i + 1 - cam; // steps from the middle
          const lineX = L.cx + d * L.S;
          const x = lerp(lineX, L.cx, m);
          const far = clamp01(Math.abs(d));
          const sc = lerp(1 - 0.28 * far, 0.55, m);
          const nodeOpacity = 1 - smooth(ramp([0.8, 0.88], p));
          const labelOpacity = (1 - far * 0.55) * (1 - m) * (L.phone && far > 0.5 ? 0 : 1);
          return (
            <div key={h.id}>
              <p
                className="tdp-tl-label"
                style={{
                  transform: `translate(${x}px, ${L.lineY - L.R * sc - (L.phone ? 14 : 22)}px) translate(-50%, -100%)`,
                  opacity: labelOpacity,
                  "--accent": h.accent,
                }}
              >
                <b>{h.name}</b>
                <span>{h.role}</span>
              </p>
              <button
                type="button"
                onClick={() => goTo(i)}
                tabIndex={m > 0.5 ? -1 : 0}
                aria-label={`${h.name}, ${h.title}`}
                className={`tdp-tl-node ${active === i ? "here" : ""} ${Math.abs(d) < 0.5 ? "lit" : ""}`}
                style={{
                  width: L.R * 2,
                  height: L.R * 2,
                  transform: `translate(${x - L.R}px, ${L.lineY - L.R}px) scale(${sc})`,
                  opacity: nodeOpacity,
                  pointerEvents: nodeOpacity < 0.3 ? "none" : undefined,
                  "--accent": h.accent,
                }}
              >
                {h.photo ? <img src={h.photo} alt="" draggable={false} /> : h.initials}
              </button>
              <ul
                className={`tdp-tl-teams ${active === i ? "on" : ""}`}
                aria-hidden={active !== i}
                style={{ "--accent": h.accent }}
              >
                {h.teams.map((t, j) => {
                  const Icon = ICONS[t];
                  return (
                    <li
                      key={t}
                      className="tdp-tl-team"
                      style={{
                        left: L.branches[i].left,
                        top: L.branches[i].cys[j] - L.CH / 2,
                        width: L.CW,
                        height: L.CH,
                        "--j": j,
                      }}
                    >
                      <span className="tdp-tl-icon">{Icon ? <Icon strokeWidth={2} /> : null}</span>
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {/* the merge: a flash ring, then the logo and its name */}
        <span
          className="tdp-tl-burst"
          aria-hidden="true"
          style={{
            top: L.lineY,
            opacity: m > 0.85 && logo < 1 ? 1 - logo : 0,
            transform: `translate(-50%, -50%) scale(${0.4 + logo * 2.2})`,
          }}
        />
        <div
          className="tdp-tl-brand"
          style={{
            top: L.lineY,
            opacity: logo,
            transform: `translate(-50%, -${L.R * 0.9}px) scale(${0.7 + 0.3 * logo})`,
          }}
          aria-hidden={logo < 0.5}
        >
          <span className="tdp-tl-brandmark" style={{ width: L.R * 2.1, height: L.R * 2.1 }}>
            <BrandMark mono={true} className="h-[56%] w-auto" />
          </span>
          <strong className="tdp-name">
            The Dev<span className="tdp-name-tint">pers</span>
          </strong>
          <span className="tdp-tl-brandline">Three heads. One team.</span>
        </div>

        <div className="tdp-tl-intro" style={{ top: L.lineY - 40, opacity: clamp01(1 - p * 25) }}>
          <h2>
            The people behind <span className="tdp-name-tint">The Devpers.</span>
          </h2>
          <p>
            One looks after clients, one after the brand, one after the technology. You can talk to each of
            them directly.
          </p>
        </div>
        <p className="tdp-tl-hint" style={{ top: L.lineY + 34, opacity: clamp01(1 - p * 25) }}>
          Scroll to meet the team
        </p>
      </div>
    </section>
  );
}
