import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";
import { HEADS } from "../../data/team.js";
import treeImg from "../../assets/images/team/tree.webp";

/** The tree photo's own size (its pixels); every spot below is in these units. */
const IMG = { w: 1400, h: 1046 };
/** Where the trunk splits: the lines to the heads start here. */
const FORK = [826, 712];
/** Each head's leaf node, and each team's leaf node, placed on the canopy. */
const SPOTS = {
  ceo: {
    head: [760, 150],
    teams: [
      [470, 95],
      [1060, 110],
      [900, 330],
    ],
  },
  cmo: {
    head: [300, 430],
    teams: [
      [120, 300],
      [105, 585],
      [330, 690],
      [575, 575],
    ],
  },
  cto: {
    head: [1180, 455],
    teams: [
      [1300, 320],
      [1290, 620],
      [1090, 700],
      [960, 520],
    ],
  },
};

/** When each part appears, as a share of the scroll through the section (0 → 1). */
const T = {
  grow: [0.0, 0.3],
  headLine: { ceo: [0.3, 0.42], cmo: [0.28, 0.4], cto: [0.29, 0.41] },
  team0: { ceo: 0.5, cmo: 0.46, cto: 0.48 },
  teamGap: 0.04,
  teamLen: 0.08,
};

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ramp = ([a, b], p) => clamp01((p - a) / (b - a));

/** A gently curved line from a to b. */
function curve([x1, y1], [x2, y2], bend = 0.15) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = x1 + dx / 2 - dy * bend;
  const cy = y1 + dy / 2 + dx * bend;
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
}

/** A leaf shape (points up), used for every node. */
function Leaf({ color, size }) {
  return (
    <svg viewBox="0 0 24 30" width={size} height={size * 1.25} aria-hidden="true" className="tdp-tt-leafsvg">
      <path
        d="M12 1C19 7 22 14 20 21C18.4 26.5 14.8 29 12 29C9.2 29 5.6 26.5 4 21C2 14 5 7 12 1Z"
        fill={color}
      />
      <path
        d="M12 6V28M12 13L16.5 9.5M12 18L7.5 14.5M12 23L16 20"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** One head's medallion: photo if there is one, initials otherwise. */
export function Medallion({ head, size = 64 }) {
  return (
    <span
      className="tdp-tt-medal"
      style={{ "--accent": head.accent, width: size, height: size, fontSize: size * 0.34 }}
    >
      {head.photo ? <img src={head.photo} alt="" draggable={false} /> : <span>{head.initials}</span>}
    </span>
  );
}

/**
 * Team tree: a real tree on a studio floor. As you scroll it rises out of the ground,
 * glowing lines run from the trunk to three leaf nodes (CEO, CMO, CTO) and on to a leaf
 * node for every team. Click a head for their profile.
 */
export function TeamTree() {
  const sec = useRef(null);
  const stage = useRef(null);
  const [open, setOpen] = useState(null);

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
      const g = ramp(T.grow, p);
      st.style.setProperty("--p", p.toFixed(4));
      st.style.setProperty("--grow", (1 - Math.pow(1 - g, 2.2)).toFixed(4));
      s.querySelectorAll("[data-span]").forEach((el) => {
        const [a, b] = el.dataset.span.split(",").map(Number);
        el.style.strokeDashoffset = String(1 - ramp([a, b], p));
      });
      s.querySelectorAll("[data-at]").forEach((el) => {
        el.classList.toggle("on", p >= Number(el.dataset.at));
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
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const pct = ([x, y]) => ({ left: `${(x / IMG.w) * 100}%`, top: `${(y / IMG.h) * 100}%` });
  const head = HEADS.find((h) => h.id === open);

  return (
    <section ref={sec} data-light="" className="tdp-tt relative" style={{ height: "320vh" }}>
      <div className="tdp-tt-studio sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <span aria-hidden="true" className="tdp-tt-softbox" />
        <span aria-hidden="true" className="tdp-tt-floor" />

        {/* heading */}
        <div className="tdp-tt-head relative z-[2] px-4 pt-24 text-center">
          <p className="tdp-tt-eyebrow">Our team</p>
          <h1 className="tdp-tt-title">
            Three heads. <span>One tree.</span>
          </h1>
        </div>

        {/* the tree */}
        <div className="tdp-tt-area relative z-[1] flex min-h-0 flex-1 flex-col items-center justify-end px-2 pb-[6svh]">
          <div
            ref={stage}
            className="tdp-tt-stage relative"
            style={{
              aspectRatio: `${IMG.w} / ${IMG.h}`,
              width: `min(98vw, calc((100svh - 230px) * ${IMG.w / IMG.h}))`,
            }}
          >
            <span aria-hidden="true" className="tdp-tt-shadow" />
            <img
              src={treeImg}
              alt="A tree, standing for our team"
              className="tdp-tt-tree"
              draggable={false}
            />

            {/* glowing lines: trunk → heads → teams */}
            <svg
              viewBox={`0 0 ${IMG.w} ${IMG.h}`}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {HEADS.map((h) => (
                <g key={h.id} style={{ "--accent": h.accent }}>
                  <path
                    d={curve(FORK, SPOTS[h.id].head, h.id === "ceo" ? 0.05 : h.id === "cmo" ? -0.12 : 0.12)}
                    pathLength="1"
                    className="tdp-tt-line head"
                    data-span={T.headLine[h.id].join(",")}
                  />
                  {SPOTS[h.id].teams.map((pt, i) => {
                    const a = T.team0[h.id] + i * T.teamGap;
                    return (
                      <path
                        key={i}
                        d={curve(SPOTS[h.id].head, pt, i % 2 ? 0.14 : -0.14)}
                        pathLength="1"
                        className="tdp-tt-line team"
                        data-span={`${a},${a + T.teamLen}`}
                      />
                    );
                  })}
                </g>
              ))}
            </svg>

            {/* head leaf nodes */}
            {HEADS.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setOpen(h.id)}
                className="tdp-tt-node"
                style={{ ...pct(SPOTS[h.id].head), "--accent": h.accent }}
                data-at={T.headLine[h.id][1] - 0.02}
                aria-label={`${h.name}, ${h.title}: open profile`}
              >
                <span className="tdp-tt-nodeleaf">
                  <Leaf color={h.accent} size={34} />
                </span>
                <Medallion head={h} size={58} />
                <span className="tdp-tt-label">
                  <span className="tdp-tt-name">{h.name}</span>
                  <span className="tdp-tt-role" style={{ color: h.accent }}>
                    {h.role}
                  </span>
                </span>
              </button>
            ))}

            {/* team leaf nodes */}
            {HEADS.map((h) =>
              h.teams.map((t, i) => (
                <span
                  key={t}
                  className="tdp-tt-team"
                  style={{ ...pct(SPOTS[h.id].teams[i]), "--accent": h.accent }}
                  data-at={(T.team0[h.id] + i * T.teamGap + T.teamLen - 0.02).toFixed(3)}
                >
                  <Leaf color={h.accent} size={14} />
                  {t}
                </span>
              )),
            )}
          </div>
          {/* phones: the teams sit under the tree instead of on it */}
          <div className="tdp-tt-mteams" aria-hidden="true">
            {HEADS.map((h) => (
              <div key={h.id} className="tdp-tt-mcol" style={{ "--accent": h.accent }}>
                <p className="tdp-tt-mrole" style={{ color: h.accent }}>
                  {h.role}
                </p>
                {h.teams.map((t, i) => (
                  <span
                    key={t}
                    className="tdp-tt-mteam"
                    data-at={(T.team0[h.id] + i * T.teamGap + T.teamLen - 0.02).toFixed(3)}
                  >
                    <Leaf color={h.accent} size={10} />
                    {t}
                  </span>
                ))}
              </div>
            ))}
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
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#98a2b3]">Leads</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {head.teams.map((t) => (
                  <span key={t} className="tdp-tt-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
