import { useState } from "react";
import { RepeatIcon, ShieldCheckIcon, TimerIcon } from "lucide-react";
import { BrandMark } from "../../components/brand/BrandMark.jsx";
import { ABOUT_VALUES } from "../../data/home.js";

/** The three card colours inside every pocket. Cards show a number and a clear label only. */
const CARD_LOOK = [
  { bg: "linear-gradient(155deg, #B8154A 0%, #7E082D 100%)", ink: "#ffffff", sub: "rgba(255,255,255,0.7)" },
  { bg: "linear-gradient(160deg, #26262c 0%, #0e0e10 100%)", ink: "#ffffff", sub: "rgba(255,255,255,0.55)" },
  { bg: "linear-gradient(160deg, #ffffff 0%, #EEF4F7 100%)", ink: "#1c1a17", sub: "rgba(28,26,23,0.5)" },
];

/** Closed: peeking out of the pocket, slightly fanned. */
const CLOSED = [
  { x: "-7%", y: "-12%", r: "-4deg" },
  { x: "1%", y: "-17%", r: "1.5deg" },
  { x: "8%", y: "-10%", r: "5deg" },
];

/**
 * Open: the three cards rise and line up side by side (no overlap), centred over the
 * whole row of pockets - so they never leave the row (or the screen on phones).
 * PITCH = distance between pocket centres, STEP = distance between cards, both measured
 * in card widths (a card is 78% of a pocket).
 */
const PITCH = 1.42;
const STEP = 1.08;
const openPos = (pocket, card) => ({
  x: `${((1 - pocket) * PITCH + (card - 1) * STEP) * 100}%`,
  y: card === 1 ? "-106%" : "-97%",
  r: "0deg", // upright so the labels render crisp
});

/**
 * About section: three felt pockets (Trust / Reliable / Consistency). Hover (or tap) a
 * pocket: its mouth opens, the other pockets dim, its three cards rise and line up so
 * each label reads clearly, and a little node network pops out.
 */
export function AboutValues({ show, compact = false }) {
  const [hover, setHover] = useState(-1);
  const [tap, setTap] = useState(-1);
  const [burst, setBurst] = useState([0, 0, 0]); // restarts the node burst each time
  const active = hover >= 0 ? hover : tap;

  const openAt = (i) => setBurst((b) => b.map((v, k) => (k === i ? v + 1 : v)));

  return (
    <div className={`tdp-vals ${compact ? "compact" : ""} ${active >= 0 ? "has-open" : ""}`}>
      <div className="tdp-vals-row">
        {ABOUT_VALUES.map((v, i) => {
          const open = active === i;
          return (
            <div
              key={v.word}
              role="button"
              tabIndex={0}
              aria-expanded={open}
              aria-label={`${v.word}: ${v.cards.join(", ")}`}
              className={`tdp-pk ${open ? "open" : ""}`}
              style={{ zIndex: open ? 3 : 1 }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  setHover(i);
                  openAt(i);
                }
              }}
              onPointerLeave={(e) => e.pointerType === "mouse" && setHover(-1)}
              onClick={(e) => {
                // touch / pen: tap to open, tap again to close
                if (e.nativeEvent.pointerType !== "mouse") {
                  setTap((t) => (t === i ? -1 : i));
                  if (tap !== i) {
                    openAt(i);
                  }
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTap((t) => (t === i ? -1 : i));
                  openAt(i);
                }
              }}
              onBlur={() => setTap((t) => (t === i ? -1 : t))}
            >
              <div className={`tdp-pk-in ${show ? "on" : ""}`} style={{ "--i": i }}>
                <div className="tdp-pk-stage">
                  <span className="tdp-pk-shadow" />
                  <div className="tdp-pk-back" />
                  <div className="tdp-pk-cards">
                    {v.cards.map((c, k) => {
                      const L = CARD_LOOK[(k + i) % CARD_LOOK.length];
                      const a = CLOSED[k];
                      const b = openPos(i, k);
                      return (
                        <div
                          key={c}
                          className="tdp-pk-card"
                          style={{
                            background: L.bg,
                            color: L.ink,
                            "--sub": L.sub,
                            "--x0": a.x,
                            "--y0": a.y,
                            "--r0": a.r,
                            "--x1": b.x,
                            "--y1": b.y,
                            "--r1": b.r,
                            "--d": `${open ? k * 60 : (2 - k) * 40}ms`,
                          }}
                        >
                          <span className="tdp-pk-num">{String(k + 1).padStart(2, "0")}</span>
                          <span className="tdp-pk-text">{c}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="tdp-pk-front">
                    <span className="tdp-pk-lip" />
                    <span className="tdp-pk-title">
                      {v.word}
                      <i>.</i>
                    </span>
                    <span className="tdp-pk-idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="tdp-pk-badges">
                      <span className="tdp-pk-badge dark">
                        <BrandMark mono={true} className="h-[11px] w-auto text-[#EA4C78]" />
                      </span>
                      <span className="tdp-pk-badge light">
                        {[ShieldCheckIcon, TimerIcon, RepeatIcon].map((Ic, k) =>
                          k === i ? <Ic key={k} className="h-[11px] w-[11px]" strokeWidth={2.4} /> : null,
                        )}
                      </span>
                    </span>
                  </div>
                  {open && (
                    // a small node network that pops out of the pocket
                    <svg key={burst[i]} className="tdp-pk-pop" viewBox="0 0 48 40" aria-hidden="true">
                      <g stroke="#C2184C" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
                        <line x1="8" y1="28" x2="22" y2="12" />
                        <line x1="22" y1="12" x2="40" y2="18" />
                        <line x1="22" y1="12" x2="28" y2="32" />
                        <line x1="8" y1="28" x2="28" y2="32" />
                      </g>
                      <circle cx="22" cy="12" r="5" fill="#C2184C" />
                      <circle cx="8" cy="28" r="3.6" fill="#121214" />
                      <circle cx="40" cy="18" r="3.6" fill="#121214" />
                      <circle cx="28" cy="32" r="4.2" fill="#ffffff" stroke="#121214" strokeWidth="1.4" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="tdp-vals-hint">
        <span className="hint-fine">Hover a card</span>
        <span className="hint-touch">Tap a card</span> to see what it means
      </p>
    </div>
  );
}
