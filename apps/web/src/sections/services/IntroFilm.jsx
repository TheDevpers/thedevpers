import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Motion-graphics intro played inside the Services white card (real photos only):
 *  1 hands  (white)  a dotted line draws across with serif text riding it; a hand made of
 *                    black dots (traced from a real photo) assembles from the left, a second
 *                    dotted hand assembles from the right; a spark where they meet.
 *  2 type   (black)  kinetic typography: big words slam in one after another through masks,
 *                    an burgundy sweep line, ending on "One team, start to finish."
 *  3 cards  (white)  real photo cards fly in one by one from different directions, land in
 *                    a 3D ring and orbit under "comes together as".
 *  4 final  (white)  "why work with us?" / a bold promise types, holds, then the film loops.
 */
const FILES = import.meta.glob("../../assets/images/services/photos/*.{jpg,png}", {
  eager: true,
  import: "default",
});
const asset = (n) => FILES[`../../assets/images/services/photos/${n}`];
const RING = [
  "01-business-websites.jpg",
  "02-web-apps.jpg",
  "03-online-stores.jpg",
  "04-mobile-apps.jpg",
  "05-ui-ux-design.jpg",
  "06-cloud-hosting.jpg",
  "07-digital-marketing.jpg",
  "08-cyber-security.jpg",
  "09-seo.jpg",
  "10-animation-motion.jpg",
  "11-video-editing.jpg",
  "x2-design-system.jpg",
].map(asset);

const WORDS = ["Ideas.", "Design.", "Code.", "Launch.", "Growth."];
const CARD_GAP = 330; // ms between cards arriving
const LABEL = "comes together as";
const LINE_A = "why work with us?";
const LINE_B = "We build it like it's our own.";
const ACCENT = "our own."; // the end of LINE_B is set in burgundy
const T = { hands: 0, type: 5200, cards: 10200, ringOut: 17400, final: 17900 }; // ms

/** Plays the film on a loop: when one run ends, a fresh run starts from the first scene. */
export function IntroFilmLoop() {
  const [run, setRun] = useState(0);
  const next = useCallback(() => setRun((r) => r + 1), []);
  return <IntroFilm key={run} onDone={next} />;
}

export function IntroFilm({ onDone }) {
  const root = useRef(null);
  const wrap = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999 }); // pointer inside the card (px)
  const [t, setT] = useState(0); // elapsed ms (coarse, for scene switches)
  const [typed, setTyped] = useState([0, 0, 0]); // label, line A, line B
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // scene clock
  useEffect(() => {
    if (reduce) {
      setT(T.final + 9999);
      setTyped([LABEL.length, LINE_A.length, LINE_B.length]);
      return;
    }
    const t0 = performance.now();
    const id = setInterval(() => {
      const e = performance.now() - t0;
      setT(e);
      if (e > T.final + 6800) {
        clearInterval(id);
        onDone?.(); // replay from the start
      }
    }, 100);
    return () => clearInterval(id);
  }, [reduce, onDone]);

  // typewriters
  useEffect(() => {
    if (reduce) {
      return;
    }
    const timers = [];
    const type = (slot, text, start, speed) => {
      for (let i = 1; i <= text.length; i++) {
        timers.push(
          setTimeout(() => setTyped((v) => v.map((x, k) => (k === slot ? i : x))), start + i * speed),
        );
      }
    };
    type(0, LABEL, T.cards + RING.length * CARD_GAP + 200, 60);
    type(1, LINE_A, T.final + 200, 48);
    type(2, LINE_B, T.final + 200 + LINE_A.length * 48 + 450, 70);
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const scene = t < T.type ? "hands" : t < T.cards ? "type" : t < T.final ? "cards" : "final";

  // pointer: the photo ring tilts toward it, the dotted hand's dots move away from it
  const onMove = (e) => {
    const el = root.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    // pointer in the stage's own (unscaled) pixels
    mouse.current = { x: x * el.offsetWidth, y: y * el.offsetHeight };
    if (wrap.current) {
      wrap.current.style.setProperty("--ty", `${(x - 0.5) * 46}deg`);
      wrap.current.style.setProperty("--tx", `${(0.5 - y) * 22}deg`);
    }
  };
  const onLeave = () => {
    mouse.current = { x: -9999, y: -9999 };
    wrap.current?.style.setProperty("--ty", "0deg");
    wrap.current?.style.setProperty("--tx", "0deg");
  };
  const bDone = typed[2] > 0;
  const allIn = RING.length * CARD_GAP;

  return (
    <div
      ref={root}
      className="tdp-film overflow-hidden"
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {/* 1 — hands (white background, black hands) */}
      <div className={`tdp-film-hands ${scene === "hands" ? "on" : ""}`}>
        <svg className="tdp-film-line" viewBox="0 0 1000 560" preserveAspectRatio="none">
          <defs>
            <mask id="tdp-film-reveal">
              <path
                className="tdp-film-draw"
                pathLength="1"
                d="M-20 520 C 160 500, 260 360, 420 330 S 700 360, 760 250 S 900 120, 1020 140"
                fill="none"
                stroke="#fff"
                strokeWidth="24"
              />
            </mask>
          </defs>
          <path
            d="M-20 520 C 160 500, 260 360, 420 330 S 700 360, 760 250 S 900 120, 1020 140"
            fill="none"
            stroke="#121214"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="0.1 13"
            mask="url(#tdp-film-reveal)"
          />
        </svg>
        <p className="tdp-film-quote">
          every great brand
          <br />
          starts with a single touch.
        </p>
        <DotHand play={scene === "hands"} mouse={mouse} src="hand-left.png" side="left" />
        <DotHand play={scene === "hands"} mouse={mouse} src="hand-right.png" side="right" delay={1100} />
        <span className="tdp-film-spark" />
      </div>

      {/* 2 — kinetic typography (black) */}
      <div className={`tdp-film-type ${scene === "type" ? "on" : ""}`}>
        {scene === "type" && (
          <div className="tdp-kt">
            <div className="tdp-kt-stage">
              {WORDS.map((w, i) => (
                <span key={w} className="tdp-kt-mask">
                  <span
                    className={`tdp-kt-word ${i === WORDS.length - 1 ? "last" : ""}`}
                    style={{ "--i": i }}
                  >
                    {w}
                  </span>
                </span>
              ))}
            </div>
            <span className="tdp-kt-sweep" />
            <span className="tdp-kt-count">
              {WORDS.map((_, i) => (
                <i key={i} style={{ "--i": i }} />
              ))}
            </span>
            <p className="tdp-kt-tail">One team, start to finish.</p>
          </div>
        )}
      </div>

      {/* 3 — real photo cards arrive one by one, then orbit */}
      <div className={`tdp-film-white ${scene === "cards" || scene === "final" ? "on" : ""}`}>
        <div
          ref={wrap}
          className={`tdp-film-ring-wrap ${scene === "cards" ? "on" : ""} ${t >= T.ringOut ? "out" : ""}`}
        >
          <div className="tdp-film-tilt">
            <div className="tdp-film-ring" style={{ "--spin-delay": `${allIn}ms` }}>
              {RING.map((src, i) => {
                const ang = (i * 137.5 * Math.PI) / 180; // each card from its own direction
                return (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    draggable={false}
                    className="tdp-film-card"
                    style={{
                      "--a": `${(360 / RING.length) * i}deg`,
                      "--d": `${i * CARD_GAP}ms`,
                      "--y": `${((i * 37) % 5) * 14 - 28}px`,
                      "--fx": `${Math.cos(ang) * 900}px`,
                      "--fy": `${Math.sin(ang) * 520}px`,
                      "--fr": `${(i % 2 ? 1 : -1) * (20 + i * 4)}deg`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <p className={`tdp-film-turns ${scene === "cards" && t < T.ringOut && typed[0] > 0 ? "on" : ""}`}>
          {LABEL.slice(0, typed[0])}
          <span className="tdp-touch-caret" />
        </p>
      </div>

      {/* 4 — final lines */}
      <div className={`tdp-film-final ${scene === "final" ? "on" : ""}`}>
        <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
          <p className="tdp-touch-a">
            {LINE_A.slice(0, typed[1])}
            {!bDone && <span className="tdp-touch-caret" />}
          </p>
          <p className="tdp-film-bold" style={{ opacity: bDone ? 1 : 0 }}>
            {LINE_B.slice(0, Math.min(typed[2], LINE_B.length - ACCENT.length))}
            <span className="tdp-cloth">
              {LINE_B.slice(LINE_B.length - ACCENT.length, Math.max(typed[2], LINE_B.length - ACCENT.length))}
            </span>
            {bDone && <span className="tdp-touch-caret" />}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * A hand drawn in dots, traced from a real photo: dark pixels become black dots. The dots
 * fly in from scattered positions on their own side and settle into the hand.
 */
function DotHand({ play, mouse, src, side, delay = 0 }) {
  const cv = useRef(null);
  useEffect(() => {
    const c = cv.current;
    if (!c) {
      return;
    }
    const ctx = c.getContext("2d");
    let raf = 0;
    let pts = [];
    let t0 = 0;
    let alive = true;
    const img = new Image();
    img.src = asset(src);
    const size = () => {
      const r = { width: c.offsetWidth, height: c.offsetHeight };
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.max(1, r.width * dpr);
      c.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return r;
    };
    const built = { w: 0, h: 0 };
    const W = 240;
    // read the photo once: every dot's place in the picture and its size
    const trace = () => {
      const s = document.createElement("canvas");
      s.width = W;
      s.height = Math.round((img.height / img.width) * W);
      const sc = s.getContext("2d");
      sc.drawImage(img, 0, 0, W, s.height);
      const d = sc.getImageData(0, 0, W, s.height).data;
      for (let y = 0; y < s.height; y += 2) {
        for (let x = 0; x < W; x += 2) {
          const i = (y * W + x) * 4;
          if (d[i + 3] > 90) {
            pts.push({
              u: x,
              v: y,
              r: 0.5 + (1 - d[i] / 255) * 1.05, // darker = bigger dot
              fx: side === "right" ? 1.2 + Math.random() * 0.6 : -(0.2 + Math.random() * 0.6),
              fy: Math.random(),
              dl: Math.random() * 500,
              push: 0,
            });
          }
        }
      }
      return s.height;
    };
    let H = 0;
    // fit the dots to the size of the stage
    const build = () => {
      const r = size();
      built.w = r.width;
      built.h = r.height;
      const k = r.width / W;
      const oy = (r.height - H * k) / 2;
      for (const p of pts) {
        p.x = p.u * k;
        p.y = oy + p.v * k;
        p.sx = p.fx * r.width;
        p.sy = p.fy * r.height;
      }
    };
    let still = false; // nothing moved in the last frame
    let lx = 0;
    let ly = 0;
    const draw = (now) => {
      if (!alive) {
        return;
      }
      raf = requestAnimationFrame(draw);
      if (!t0) {
        t0 = now;
      }
      if (c.offsetWidth !== built.w || c.offsetHeight !== built.h) {
        build(); // the stage changed shape (card shrinking): refit the dots
        still = false;
      }
      ctx.fillStyle = "#121214";
      // pointer position in this canvas
      const mx = (mouse?.current.x ?? -9999) - c.offsetLeft;
      const my = (mouse?.current.y ?? -9999) - c.offsetTop;
      if (still && mx === lx && my === ly) {
        return; // the picture is already on screen
      }
      lx = mx;
      ly = my;
      still = now - t0 > 2700 + delay; // every dot has landed
      ctx.clearRect(0, 0, built.w, built.h);
      for (const p of pts) {
        const e = Math.min(1, Math.max(0, (now - t0 - 900 - delay - p.dl) / 1300));
        const q = 1 - Math.pow(1 - e, 3);
        let x = p.sx + (p.x - p.sx) * q;
        let y = p.sy + (p.y - p.sy) * q;
        // dots scatter away from the cursor and ease back
        const dx = x - mx;
        const dy = y - my;
        const d = Math.hypot(dx, dy);
        const want = d < 80 && d > 0 ? (1 - d / 80) * 26 : 0;
        if (Math.abs(want - p.push) > 0.05) {
          p.push += (want - p.push) * 0.18;
          still = false;
        }
        if (p.push > 0.05 && d > 0) {
          x += (dx / d) * p.push;
          y += (dy / d) * p.push;
        }
        ctx.globalAlpha = 0.25 + q * 0.75;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!play) {
        cancelAnimationFrame(raf);
      }
    };
    img.onload = () => {
      H = trace();
      build();
      if (play) {
        raf = requestAnimationFrame(draw);
      }
    };
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [play, src, side, delay]);
  return <canvas ref={cv} className={`tdp-film-hand-dots ${side}`} />;
}
