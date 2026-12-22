import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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

/** An icon for every specialist team (falls back to a plain dot). */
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

/** Scroll share (0 → 1) where the overview ends and each head gets the stage. */
const OVERVIEW_END = 0.14;
const STEP = (1 - OVERVIEW_END) / HEADS.length;

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/** Position of el's box inside the board, ignoring CSS transforms (so moving cards don't skew wires). */
function box(el, board) {
  let x = 0;
  let y = 0;
  let n = el;
  while (n && n !== board) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/** Right-angle wire that drops from (x1,y1), runs across at midY, then drops into (x2,y2). */
const elbow = (x1, y1, x2, y2, midY) => `M${x1} ${y1} V${midY} H${x2} V${y2}`;

function Avatar({ head }) {
  return (
    <span className="tdp-td-avatar" style={{ "--accent": head.accent }}>
      {head.photo ? <img src={head.photo} alt="" draggable={false} /> : head.initials}
    </span>
  );
}

/**
 * Team page: an architecture-style diagram. The Devpers sits at the top with wires to three
 * profile cards (CEO, CMO, CTO) side by side. Scrolling hands the stage to each head in turn;
 * wires run from that head down to a node for every specialist team they lead.
 */
export function TeamDiagram() {
  const sec = useRef(null);
  const board = useRef(null);
  const root = useRef(null);
  const cards = useRef([]);
  const groups = useRef([]);
  const [focus, setFocus] = useState(-1);
  const [shown, setShown] = useState(0);
  const [geo, setGeo] = useState(null);

  /* scroll: draw the top wires, show the cards, pick the head in focus (cards/focus live in state so re-renders keep them) */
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
      s.style.setProperty("--p", p.toFixed(4));
      s.querySelectorAll("[data-span]").forEach((el) => {
        const [a, b] = el.dataset.span.split(",").map(Number);
        el.style.strokeDashoffset = String(1 - clamp01((p - a) / (b - a)));
      });
      setShown(HEADS.filter((_, i) => p >= 0.03 + i * 0.02).length);
      setFocus(p < OVERVIEW_END ? -1 : Math.min(HEADS.length - 1, Math.floor((p - OVERVIEW_END) / STEP)));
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
  }, []);

  /* measure where every wire goes */
  const measure = useCallback(() => {
    const b = board.current;
    const rt = root.current;
    if (!b || !rt) {
      return;
    }
    const r = box(rt, b);
    const rx = r.x + r.w / 2;
    const ry = r.y + r.h;
    const cardBoxes = cards.current.map((c) => box(c, b));
    const topY = Math.min(...cardBoxes.map((c) => c.y));
    const mid = ry + (topY - ry) / 2;
    const top = cardBoxes.map((c) => elbow(rx, ry, c.x + c.w / 2, c.y, mid));
    const lanes = HEADS.map((_, i) => {
      const c = cardBoxes[i];
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h;
      const nodes = [...(groups.current[i]?.querySelectorAll(".tdp-td-node") ?? [])].map((n) => box(n, b));
      if (!nodes.length) {
        return [];
      }
      const firstTop = Math.min(...nodes.map((n) => n.y));
      const oneRow = nodes.every((n) => Math.abs(n.y - firstTop) < 4);
      const busY = cy + (firstTop - cy) / 2;
      if (oneRow) {
        return nodes.map((n) => elbow(cx, cy, n.x + n.w / 2, n.y, busY));
      }
      // stacked list (phones): a spine down the left side with a stub into each node
      const spineX = Math.min(...nodes.map((n) => n.x)) - 14;
      return nodes.map((n) => `M${cx} ${cy} V${busY} H${spineX} V${n.y + n.h / 2} H${n.x}`);
    });
    setGeo({ w: b.offsetWidth, h: b.offsetHeight, top, lanes, dots: cardBoxes.map((c) => [c.x + c.w / 2, c.y + c.h]) });
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (board.current) {
      ro.observe(board.current);
    }
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  /** Click a head: scroll to the part of the page where they have the stage. */
  const goTo = (i) => {
    const s = sec.current;
    if (!s) {
      return;
    }
    const top = s.getBoundingClientRect().top + window.scrollY;
    const run = s.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (OVERVIEW_END + STEP * (i + 0.45)) * run, behavior: "smooth" });
  };

  const lead = focus >= 0 ? HEADS[focus] : null;

  return (
    <section ref={sec} data-light="" className="tdp-td relative" style={{ height: "430vh" }} aria-label="Our team">
      <div className="tdp-td-stage sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <header className="tdp-td-head">
          <p className="tdp-td-eyebrow">Our team</p>
          <h1 className="tdp-td-title">
            Three heads. <span>One team.</span>
          </h1>
          <div className="tdp-td-steps" role="tablist" aria-label="Heads">
            {HEADS.map((h, i) => (
              <button
                key={h.id}
                type="button"
                role="tab"
                aria-selected={focus === i}
                onClick={() => goTo(i)}
                className={focus === i ? "on" : ""}
                style={{ "--accent": h.accent }}
              >
                <i>0{i + 1}</i> {h.role}
              </button>
            ))}
          </div>
        </header>

        <div className="tdp-td-wrap">
          <div ref={board} className={`tdp-td-board ${focus >= 0 ? "focused" : ""}`}>
            {geo && (
              <svg className="tdp-td-wires" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
                {geo.top.map((d, i) => (
                  <path
                    key={`t${i}`}
                    d={d}
                    pathLength="1"
                    className="tdp-td-wire top"
                    data-span={`${0.01 + i * 0.015},${0.07 + i * 0.015}`}
                  />
                ))}
                {geo.lanes.map((paths, i) =>
                  paths.map((d, j) => (
                    <path
                      key={`l${i}-${j}`}
                      d={d}
                      pathLength="1"
                      className={`tdp-td-wire lane ${focus === i ? "on" : ""}`}
                      style={{ "--accent": HEADS[i].accent, "--j": j }}
                    />
                  )),
                )}
                {geo.dots.map(([x, y], i) => (
                  <circle
                    key={`d${i}`}
                    cx={x}
                    cy={y}
                    r="4.5"
                    className={`tdp-td-port ${focus === i ? "on" : ""}`}
                    style={{ "--accent": HEADS[i].accent }}
                  />
                ))}
              </svg>
            )}

            <div ref={root} className="tdp-td-root">
              <span className="tdp-td-rootdot" />
              The Devpers
            </div>

            <div className="tdp-td-cards">
              {HEADS.map((h, i) => (
                <button
                  key={h.id}
                  ref={(el) => (cards.current[i] = el)}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${h.name}, ${h.title}`}
                  className={`tdp-td-card ${i < shown ? "on" : ""} ${focus === i ? "here" : ""}`}
                  style={{ "--accent": h.accent }}
                >
                  <span className="tdp-td-role">{h.role}</span>
                  <Avatar head={h} />
                  <span className="tdp-td-name">{h.name}</span>
                  <span className="tdp-td-jobtitle">{h.title}</span>
                  <span className="tdp-td-line">{h.line}</span>
                </button>
              ))}
            </div>

            <div className="tdp-td-lane">
              {HEADS.map((h, i) => (
                <div
                  key={h.id}
                  ref={(el) => (groups.current[i] = el)}
                  className={`tdp-td-group ${focus === i ? "on" : ""}`}
                  aria-hidden={focus !== i}
                  style={{ "--accent": h.accent }}
                >
                  <ul className="tdp-td-nodes">
                    {h.teams.map((t, j) => {
                      const Icon = ICONS[t];
                      return (
                        <li key={t} className="tdp-td-node" style={{ "--j": j }}>
                          <span className="tdp-td-icon">{Icon ? <Icon strokeWidth={2} /> : null}</span>
                          {t}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="tdp-td-caption">
                    <b>{h.teams.length} specialist teams</b> under the {h.role}
                    <span className="tdp-td-captionline"> · {h.line}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className={`tdp-td-hint ${lead ? "gone" : ""}`}>Scroll to meet each head</p>
      </div>
    </section>
  );
}
