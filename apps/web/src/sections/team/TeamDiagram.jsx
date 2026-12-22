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
  "Cyber security": ShieldCheck,
  "Cloud & hosting": Cloud,
};

/** Scroll share (0 → 1) where the line runs to each node; it rests on the node in between. */
const RUNS = [
  [0.02, 0.14],
  [0.36, 0.46],
  [0.68, 0.78],
];
/** Where a click on a node scrolls to (the middle of its rest). */
const STOPS = [0.24, 0.57, 0.9];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

/** Sizes and positions for the current screen. */
function layout(W, H) {
  const phone = W < 640;
  const R = phone ? 46 : Math.round(Math.min(112, Math.max(64, W * 0.07, H * 0.11)));
  const xs = (phone ? [0.18, 0.5, 0.82] : [0.2, 0.5, 0.8]).map((f) => Math.round(W * f));
  const CW = phone ? Math.min(260, W - 80) : 260;
  const CH = phone ? 50 : 62;
  const GAP = phone ? 10 : 14;
  const LABEL = phone ? 64 : 84;
  const DROP = phone ? 34 : 48;
  // centre the whole diagram (names, line, teams) in the screen below the logo bar
  const block = LABEL + 2 * R + DROP + 4 * CH + 3 * GAP;
  const BAR = phone ? 70 : 80;
  const lineY = Math.round(BAR + Math.max(0, (H - BAR - block) / 2) + LABEL + R);
  const top = lineY + R + DROP;
  const branches = HEADS.map((h, i) => {
    const x = xs[i];
    const cys = h.teams.map((_, j) => top + j * (CH + GAP) + CH / 2);
    const last = cys[cys.length - 1];
    let left;
    const wires = [];
    if (phone) {
      // the list sits in the middle; the wire drops, runs across to a spine, then into each team
      left = Math.round((W - CW) / 2 + 12);
      const spine = left - 16;
      const mid = lineY + R + 16;
      wires.push(`M${x} ${lineY + R} V${mid} H${spine} V${last}`);
      cys.forEach((cy) => wires.push(`M${spine} ${cy} H${left}`));
    } else {
      // a spine straight down from the node, teams to its right (left for the last node if needed)
      const right = x + 30 + CW <= W - 24;
      left = right ? x + 30 : x - 30 - CW;
      wires.push(`M${x} ${lineY + R} V${last}`);
      cys.forEach((cy) => wires.push(`M${x} ${cy} H${right ? left : left + CW}`));
    }
    return { left, cys, wires };
  });
  return { W, H, phone, R, lineY, xs, CW, CH, branches };
}

/**
 * Team page: one line across the screen with a big node for each head (CEO, CMO, CTO).
 * Scrolling runs the line to each node in turn; the node in focus branches into its teams.
 */
export function TeamDiagram() {
  const sec = useRef(null);
  const [L, setL] = useState(() => layout(window.innerWidth, window.innerHeight));
  const [fill, setFill] = useState(0);

  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = 0;
      const s = sec.current;
      if (!s) {
        return;
      }
      const r = s.getBoundingClientRect();
      const p = clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
      // 0..3: how far along the line we are, in nodes (2.5 = halfway from the 2nd to the 3rd)
      let f = 0;
      RUNS.forEach(([a, b], i) => {
        if (p >= a) {
          f = i + ease(clamp01((p - a) / (b - a)));
        }
      });
      setFill(Math.round(f * 1000) / 1000);
    };
    const on = () => {
      raf ||= requestAnimationFrame(frame);
    };
    const size = () => {
      setL(layout(window.innerWidth, window.innerHeight));
      on();
    };
    frame();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", size);
    };
  }, []);

  const active = fill >= 1 ? Math.min(2, Math.floor(fill + 0.001) - 1) : -1;
  // the lit part of the line: from the left edge to the next node
  const seg = Math.min(2, Math.floor(fill));
  const from = seg === 0 ? 0 : L.xs[seg - 1];
  const fillX = fill >= 3 ? L.xs[2] : from + (L.xs[seg] - from) * (fill - seg);

  const goTo = (i) => {
    const s = sec.current;
    const top = s.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + STOPS[i] * (s.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={sec} data-light="" className="tdp-tl relative" style={{ height: "420vh" }} aria-label="Our team">
      <div className="tdp-tl-stage sticky top-0 h-[100svh] overflow-hidden">
        <svg className="tdp-tl-svg" width={L.W} height={L.H} aria-hidden="true">
          <line x1="0" y1={L.lineY} x2={L.xs[2]} y2={L.lineY} className="tdp-tl-base" />
          <line x1="0" y1={L.lineY} x2={Math.max(0, fillX)} y2={L.lineY} className="tdp-tl-fill" />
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

        {HEADS.map((h, i) => (
          <div key={h.id}>
            <p
              className={`tdp-tl-label ${active === i ? "here" : ""}`}
              style={{ left: L.xs[i], top: L.lineY - L.R - (L.phone ? 14 : 22), "--accent": h.accent }}
            >
              <b>{h.name}</b>
              <span>{h.role}</span>
            </p>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${h.name}, ${h.title}`}
              className={`tdp-tl-node ${active === i ? "here" : ""} ${fill >= i + 1 ? "lit" : ""}`}
              style={{ left: L.xs[i] - L.R, top: L.lineY - L.R, width: L.R * 2, height: L.R * 2, "--accent": h.accent }}
            >
              {h.photo ? <img src={h.photo} alt="" draggable={false} /> : h.initials}
            </button>
            <ul className={`tdp-tl-teams ${active === i ? "on" : ""}`} aria-hidden={active !== i} style={{ "--accent": h.accent }}>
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
        ))}
      </div>
    </section>
  );
}
