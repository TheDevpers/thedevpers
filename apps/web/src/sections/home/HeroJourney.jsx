import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { VALUES } from "../../data/home.js";
import { SERVICES } from "../../data/services.js";
import { tdMark } from "../../components/brand/assets.js";
import { easeInOutCubic } from "../../lib/math.js";
import { CONTAINER, FONT_DISPLAY, FONT_MONO, HERO_NAME_CLASS } from "../../lib/theme.js";
import { AboutValues } from "./AboutValues.jsx";
import { HeroWords } from "./HeroWords.jsx";
import { drawName, loadFabric, readLetters, sizeCanvas } from "./nameZoom.js";
import { CARD_FOLLOW, SERVICE_IMAGES, layoutServiceCards } from "./serviceCards.js";
/**
 * Home page scroll story in one sticky stage:
 * intro (counter + Code/Create/Elevate, TD icon drops & bounces, Devpers slides in and pushes it aside) -> name in a rectangle -> rectangle opens into
 * About us (paper, typewriter) -> name glides to centre while the What we do cards scroll past
 * -> name zooms in from its middle until the screen becomes the ink colour (Our recent works).
 */
/**
 * About block design size (px), scaled as one piece to fit the screen. Wide screens use the
 * desktop left/right design; narrow phones (< 700px) use the same design in one column so
 * the text stays readable.
 */
const ABOUT = { wide: [1200, 660], narrow: [420, 940] };

export function HeroJourney({ playIntro, onDone, go }) {
  const wld = useRef(null);
  const wldIn = useRef(null);
  const hole = useRef(null);
  const zoomCv = useRef(null); // the name while it zooms in (see nameZoom.js)
  const letters = useRef(null);
  const sv = useRef([]);
  const svS = useRef({
    cur: [],
    tgt: [],
    raf: 0,
    lay: null,
  });
  const nmTop = useRef(null);
  const nmBot = useRef(null);
  const mfade = useRef(null);
  const grain = useRef(null);
  const glow = useRef(null);
  const tg = useRef(null);
  const sec = useRef(null);
  const stage = useRef(null);
  const nm = useRef(null);
  const nmLayer = useRef(null);
  const frame = useRef(null);
  const layer = useRef(null);
  const inner = useRef(null);
  const cue = useRef(null);
  const hwords = useRef(null); // popping service words (hero only)
  const aboutBox = useRef(null); // About block: one fixed design scaled to the screen
  const [shown, setShown] = useState(!playIntro);
  const [rev, setRev] = useState(false);
  const revR = useRef(false);
  const [el, setEl] = useState(0);
  const totR = useRef(0);
  const endR = useRef(1000000000);
  useEffect(() => {
    if (!rev) {
      setEl(0);
      if (sec.current) {
        sec.current.dataset.typed = "0";
      }
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEl(1000000000);
      return;
    }
    let r = 0;
    const t0 = performance.now() + 150;
    const f = (now) => {
      const e = Math.max(0, now - t0);
      setEl(e);
      if (e < endR.current + 50) {
        r = requestAnimationFrame(f);
      } else if (sec.current) {
        sec.current.dataset.typed = "1";
        window.dispatchEvent(new Event("scroll"));
      }
    };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [rev]);
  const [ph, setPh] = useState(playIntro ? 0 : 9);
  const [cnt, setCnt] = useState(playIntro ? 0 : 10);
  const [dx, setDx] = useState(0);
  const dev = useRef(null);
  const IW = ["Code", "Create", "Elevate"];
  // Intro lockup: sizes measured from the real "Devpers" so the icon matches it.
  const [lock, setLock] = useState(null);
  const [enter, setEnter] = useState(false); // Devpers sliding in (ph 5)
  const icPush = useRef(null); // the icon's push layer (moved by the push physics below)
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 699px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 699px)");
    const f = () => setNarrow(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const f = () => setWide(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  useLayoutEffect(() => {
    if (!playIntro || !dev.current || ph !== 3) {
      return;
    }
    const r = dev.current.getBoundingClientRect();
    const dx0 = window.innerWidth / 2 - (r.left + r.width / 2);
    // Lockup = [icon][gap][Devpers], centred on screen.
    const ih = r.height * 0.74;
    const iw = (ih * 214) / 180;
    const gap = r.height * 0.24;
    const total = iw + gap + r.width;
    setDx(dx0 + total / 2 - r.width / 2);
    setLock({ iw, ih, iconX: -total / 2 + iw / 2, dy: r.top + r.height / 2 - window.innerHeight / 2 });
  }, [ph === 3]);
  // Devpers enters from the right (start off-screen, then glide in). The icon is pushed
  // by the real left edge of its "D": it can't move until the D touches it, then it's
  // carried along, keeps a little momentum, tips back and wobbles into place.
  useEffect(() => {
    if (ph !== 5 || !lock) {
      return;
    }
    const t1 = setTimeout(() => setEnter(true), 40);
    const el = icPush.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      if (el) {
        el.style.transform = `translateX(${lock.iconX}px)`;
      }
      return () => clearTimeout(t1);
    }
    const GAP = 3; // px between the D and the icon while pushing
    let x = 0; // icon offset from centre
    let v = 0;
    let rot = 0;
    let rv = 0;
    let sq = 1; // squash on impact (scaleX)
    let hit = false;
    let settle = 0; // frames since Devpers stopped
    let lastDev = null;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const d = dev.current;
      if (!d || !el) {
        return;
      }
      const devLeft = d.getBoundingClientRect().left;
      const rest = window.innerWidth / 2 + lock.iw / 2; // icon's right edge at x = 0
      const limit = devLeft - GAP - rest; // furthest right the icon may be
      const devV = lastDev === null ? 0 : devLeft - lastDev;
      lastDev = devLeft;
      const prev = x;
      x += v;
      v *= 0.9; // floor friction
      if (x > limit) {
        // the D is touching the icon: carry it along
        x = limit;
        v = Math.min(v, x - prev, devV);
        if (!hit) {
          hit = true;
          sq = 0.82; // squeeze on the first hit
        }
      }
      if (Math.abs(devV) < 0.3 && hit) {
        settle++;
      }
      if (settle > 4) {
        // Devpers has stopped: spring into the lockup spot
        v += (lock.iconX - x) * 0.07;
        v *= 0.86;
      }
      // tip back while moving, then wobble upright
      rv += (Math.max(-15, Math.min(15, v * 1.3)) - rot) * 0.22;
      rv *= 0.72;
      rot += rv;
      sq += (1 - sq) * 0.12;
      el.style.transform = `translateX(${x}px) rotate(${rot}deg) scale(${sq}, ${2 - sq})`;
    };
    raf = requestAnimationFrame(frame);
    return () => {
      clearTimeout(t1);
      cancelAnimationFrame(raf);
    };
  }, [ph, lock]);
  useEffect(() => {
    if (!playIntro) {
      onDone?.();
      return;
    }
    const de = document.documentElement;
    de.style.overflow = "hidden";
    window.scrollTo(0, 0);
    // 1-3: Code, Create, Elevate (slow) · 4: TD icon drops & bounces · 5: Devpers slides in
    // and pushes the icon left · 6: Devpers glides to its place on the home page.
    const T = [
      [400, 1],
      [1800, 2],
      [3200, 3],
      [4600, 4],
      [6050, 5],
      [7900, 6],
    ];
    const ts = T.map(([t, v]) => setTimeout(() => setPh(v), t));
    ts.push(setTimeout(() => setShown(true), 8300));
    ts.push(
      setTimeout(() => {
        de.style.overflow = "";
        setPh(9);
        onDone?.();
      }, 9400),
    );
    const t0 = performance.now() + 300;
    const iv = setInterval(() => {
      const c = Math.max(0, Math.min(10, Math.floor(((performance.now() - t0) / 7400) * 10)));
      setCnt(c);
      if (c >= 10) {
        clearInterval(iv);
      }
    }, 60);
    return () => {
      ts.forEach(clearTimeout);
      clearInterval(iv);
      de.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    const cl = (v) => Math.min(1, Math.max(0, v));
    let raf = 0;
    let box = null;
    let nmIdle = 0;
    let past = false; // scrolled beyond the zoom: nothing here can change any more
    const touch = window.matchMedia("(hover: none)").matches;
    loadFabric();
    const update = () => {
      raf = 0;
      if (!box || !sec.current) {
        return;
      }
      const r = sec.current.getBoundingClientRect();
      const px = -r.top;
      const p = cl(px / (box.H * 2));
      const q = cl((px - box.H * 2.5) / (box.H * 1.5));
      const zs = svS.current.lay ? box.H * 3.75 + svS.current.lay.trackH + box.H * 0.4 : 1000000000;
      const z = cl((px - zs) / (box.H * 1.6));
      if (z >= 1 && past) {
        return;
      }
      past = z >= 1;
      const g = easeInOutCubic(cl(p / 0.72));
      const { W, H, w, h } = box;
      const x0 = (W - w) / 2;
      const y0 = (H - h) / 2;
      const L = x0 * (1 - g);
      const T = y0 * (1 - g);
      const Wd = w + (W - w) * g;
      const Ht = h + (H - h) * g;
      const rad = (1 - g) * 10;
      const clip = `inset(${T}px ${W - L - Wd}px ${H - T - Ht}px ${L}px round ${rad}px)`;
      Object.assign(frame.current.style, {
        left: L + "px",
        top: T + "px",
        width: Wd + "px",
        height: Ht + "px",
        borderRadius: rad + "px",
        opacity: String(1 - cl((g - 0.88) / 0.12)),
      });
      if (hwords.current) {
        hwords.current.style.opacity = String(1 - cl(g / 0.12));
      }
      layer.current.style.clipPath = clip;
      layer.current.style.webkitClipPath = clip;
      nmLayer.current.style.clipPath = clip;
      nmLayer.current.style.webkitClipPath = clip;
      const t = easeInOutCubic(cl((p - 0.04) / 0.62));
      const t2 = easeInOutCubic(cl((q - 0.05) / 0.9));
      const s1 = 1 + (box.s - 1) * t;
      {
        const S0 = s1 + (box.s2 - s1) * t2;
        const tx = box.dx * t * (1 - t2);
        const ty = box.dy * t * (1 - t2) + box.dy2 * t2;
        if (!hole.current && p >= 1) {
          hole.current = findHole();
          letters.current = readLetters(nm.current);
        }
        const hl = hole.current;
        const zooming = !!hl && z > 0;
        nm.current.style.visibility = zooming ? "hidden" : "";
        zoomCv.current.style.display = zooming && z < 1 ? "block" : "none";
        if (!zooming) {
          nm.current.style.transformOrigin = "50% 50%";
          nm.current.style.transform = `translate(${tx}px,${ty}px) scale(${S0})`;
          nm.current.style.willChange = "transform";
          // when scrolling stops, drop the hint so the browser redraws the text sharp
          clearTimeout(nmIdle);
          nmIdle = setTimeout(() => nm.current && (nm.current.style.willChange = "auto"), 160);
          if (wld.current) {
            wld.current.style.opacity = "0";
          }
        } else {
          const hx = hl.x;
          const hy = hl.y;
          const t1x = tx + (1 - S0) * (w / 2 - hx);
          const t1y = ty + (1 - S0) * (h / 2 - hy);
          const Px = (W - w) / 2 + hx + t1x;
          const Py = (H - h) / 2 + hy + t1y;
          const K = Math.max(1, (Math.hypot(W, H) * 1.15) / (hl.r * S0));
          const Sz = S0 * Math.pow(K, Math.pow(z, 1.1));
          const e2 = easeInOutCubic(cl(z / 0.5));
          const Tx = t1x + (W / 2 - Px) * e2;
          const Ty = t1y + (H / 2 - Py) * e2;
          if (z < 1) {
            drawName(
              zoomCv.current,
              letters.current,
              W,
              (W - w) / 2 + hx + Tx - Sz * hx,
              (H - h) / 2 + hy + Ty - Sz * hy,
              Sz,
            );
          }
          if (wld.current) {
            wld.current.style.opacity = String(cl((z - 0.9) / 0.1));
          }
        }
      }
      const a = cl((p - 0.38) / 0.3) * (1 - cl(q / 0.3));
      inner.current.style.opacity = String(a);
      inner.current.style.transform = `translateY(${-cl(q / 0.5) * 90}px)`;
      inner.current.style.pointerEvents = q > 0.3 ? "none" : "";
      const S = svS.current;
      const lay = S.lay;
      {
        const tT0 = lay ? cl((px - box.H * 3.75) / lay.trackH) : 0;
        const st =
          (p >= 1 && q <= 0 && sec.current.dataset.typed === "1") || (tT0 >= 1 && z <= 0) || z >= 1
            ? "rest"
            : "anim";
        if (sec.current.dataset.state !== st) {
          sec.current.dataset.state = st;
        }
      }
      if (lay) {
        const tT = cl((px - box.H * 3.75) / lay.trackH);
        const tgt = box.H - tT * lay.trackH;
        const snap = px < box.H * 3.6;
        lay.items.forEach((it, i) => {
          S.tgt[i] = tgt + it.cy;
          if (snap || S.cur[i] == null) {
            S.cur[i] = S.tgt[i];
          }
        });
        S.raf ||= requestAnimationFrame(svTick);
      }
      const zf = 1 - cl(z / 0.22);
      sv.current.forEach((o) => {
        if (o && o.blk) {
          o.blk.style.opacity = String(zf);
          o.blk.style.pointerEvents = z > 0.05 ? "none" : "";
        }
      });
      const nmY = box.H / 2 + box.dy2;
      const nh = (box.h * box.s2) / 2;
      const lo = cl((q - 0.55) / 0.45) * (1 - cl(z / 0.12));
      if (nmTop.current) {
        Object.assign(nmTop.current.style, {
          top: nmY - nh - 22 + "px",
          opacity: String(lo),
        });
      }
      if (nmBot.current) {
        Object.assign(nmBot.current.style, {
          top: nmY + nh + 10 + "px",
          opacity: String(lo),
        });
      }
      if (mfade.current) {
        mfade.current.style.opacity = String(lay && lay.mob ? lo : 0);
      }
      const lt = cl((g - 0.3) / 0.5);
      const mx = (x, y) => Math.round(x + (y - x) * lt);
      const wq = cl(q / 0.7);
      const wm = (x, y) => Math.round(x + (y - x) * wq);
      // About background: near-white paper (was a warm cream 231,227,216)
      layer.current.style.background = `rgb(${wm(mx(10, 247), 255)},${wm(mx(11, 246), 255)},${wm(mx(12, 243), 255)})`;
      if (glow.current) {
        glow.current.style.opacity = String(1 - lt);
      }
      if (grain.current) {
        grain.current.style.opacity = String(lt * (1 - wq));
      }
      nm.current.style.setProperty("--tdp-nc", `rgb(${mx(255, 18)},${mx(255, 18)},${mx(255, 20)})`);
      frame.current.style.borderColor = `rgba(${mx(255, 0)},${mx(255, 0)},${mx(255, 0)},${0.35 - lt * 0.2})`;
      document.documentElement.classList.toggle(
        "tdp-light",
        lt > 0.5 && z < 0.6 && r.bottom > 90 && !!document.querySelector("main [data-tdp-portal]"),
      );
      if (a > 0.6 && !revR.current) {
        revR.current = true;
        setRev(true);
      } else if (a < 0.1 && revR.current) {
        revR.current = false;
        setRev(false);
      }
      if (cue.current) {
        cue.current.style.opacity = String(1 - cl(p / 0.05));
      }
    };
    const layoutSV = (W, H) => {
      const lay = layoutServiceCards(W, H);
      svS.current.lay = lay;
      sec.current.style.height = H * 3.75 + lay.trackH + H * 0.4 + H * 1.6 + H * 0.45 + H + "px";
      lay.items.forEach((it, i) => {
        const o = sv.current[i];
        if (!o || !o.card) {
          return;
        }
        Object.assign(o.card.style, {
          left: it.cx + "px",
          top: "0px",
          width: it.cw + "px",
          height: it.ch + "px",
        });
        Object.assign(o.lab.style, {
          left: it.lx + "px",
          top: (lay.mob ? it.ch * 0.08 : it.ch * 0.12) + "px",
          width: it.lw + "px",
          textAlign: it.align,
        });
        {
          const top = lay.mob ? it.ch * 0.08 : it.ch * 0.12;
          const ls = [...o.lab.querySelectorAll(".tdp-inf > div")];
          ls.forEach((d) => (d.style.display = ""));
          for (let x = ls.length - 1; x >= 1 && top + o.lab.offsetHeight > it.ch; x--) {
            ls[x].style.display = "none";
          }
        }
        if (o.tag) {
          Object.assign(o.tag.style, {
            left: (it.align === "right" && !lay.mob ? it.cx + it.cw - 120 : it.cx) + "px",
            width: "120px",
            textAlign: it.align === "right" && !lay.mob ? "right" : "left",
            top: "-22px",
          });
        }
        if (o.blob) {
          Object.assign(o.blob.style, {
            left: it.cx - (lay.mob ? 10 : W * 0.035) + "px",
            top: it.ch - (lay.mob ? 55 : 70) + "px",
          });
        }
      });
    };
    const svTick = () => {
      const S = svS.current;
      S.raf = 0;
      if (!S.lay || !box) {
        return;
      }
      let busy = false;
      let mk = 0;
      S.lay.items.forEach((it, i) => {
        const o = sv.current[i];
        if (!o || !o.blk) {
          return;
        }
        const d = S.tgt[i] - S.cur[i];
        S.cur[i] += d * CARD_FOLLOW[i];
        const v = S.tgt[i] - S.cur[i];
        if (Math.abs(v) > 0.4) {
          busy = true;
        } else {
          S.cur[i] = S.tgt[i];
        }
        const av = Math.min(60, Math.abs(v));
        const k = Math.min(9, av * 0.22);
        if (av > 0.4) {
          o.blk.style.transform = `translate3d(0,${S.cur[i]}px,0)`;
          o.card.style.transform = `perspective(900px) rotateX(${Math.max(-18, Math.min(18, v * 0.12))}deg) skewY(${Math.max(-6, Math.min(6, v * 0.05))}deg) scaleY(${1 + av * 0.003})`;
        } else {
          // settled: flat and on a whole pixel, so the card text is sharp
          o.blk.style.transform = `translate(0px,${Math.round(S.cur[i])}px)`;
          o.card.style.transform = "none";
        }
        o.card.style.filter = k > 0.4 && !touch ? "url(#tdp-rgb)" : "none";
        mk = Math.max(mk, k);
        const y = S.cur[i];
        o.lab.classList.toggle("on", y < box.H * 0.82 && y > -it.ch);
        if (o.tag) {
          o.tag.classList.toggle("on", y < box.H * 0.82 && y > -it.ch);
        }
      });
      const fo = document.querySelectorAll("#tdp-rgb feOffset");
      if (fo.length) {
        const d = Number.isFinite(mk) ? mk : 0; // the first frame can have no speed yet
        fo[0].setAttribute("dx", String(d));
        fo[1].setAttribute("dx", String(-d));
      }
      if (busy) {
        S.raf = requestAnimationFrame(svTick);
      }
    };
    const findHole = () => {
      try {
        const pe = dev.current && dev.current.children[2];
        if (!pe) {
          return null;
        }
        const cs = getComputedStyle(pe);
        const fs = parseFloat(cs.fontSize);
        const FS = 240;
        const Wc = 360;
        const Hc = 420;
        const cv = document.createElement("canvas");
        cv.width = Wc;
        cv.height = Hc;
        const x = cv.getContext("2d", {
          willReadFrequently: true,
        });
        x.font = `${cs.fontWeight} ${FS}px ${cs.fontFamily}`;
        x.textBaseline = "alphabetic";
        const m = x.measureText(pe.textContent);
        const asc = m.fontBoundingBoxAscent;
        const des = m.fontBoundingBoxDescent;
        if (!asc) {
          return null;
        }
        const B = 40 + asc;
        x.fillStyle = "#000";
        x.fillText(pe.textContent, 30, B);
        const d = x.getImageData(0, 0, Wc, Hc).data;
        const ink = (k) => d[k * 4 + 3] > 128;
        const L = new Int16Array(Wc * Hc);
        const R = new Int16Array(Wc * Hc);
        const U = new Int16Array(Wc * Hc);
        const Dn = new Int16Array(Wc * Hc);
        for (let y = 0; y < Hc; y++) {
          for (let xx = 0; xx < Wc; xx++) {
            const k = y * Wc + xx;
            L[k] = ink(k) ? (xx ? L[k - 1] : 0) + 1 : 0;
            U[k] = ink(k) ? (y ? U[k - Wc] : 0) + 1 : 0;
          }
          for (let xx = Wc - 1; xx >= 0; xx--) {
            const k = y * Wc + xx;
            R[k] = ink(k) ? (xx < Wc - 1 ? R[k + 1] : 0) + 1 : 0;
          }
        }
        for (let y = Hc - 1; y >= 0; y--) {
          for (let xx = 0; xx < Wc; xx++) {
            const k = y * Wc + xx;
            Dn[k] = ink(k) ? (y < Hc - 1 ? Dn[k + Wc] : 0) + 1 : 0;
          }
        }
        let best = -1;
        let bx = 0;
        let by = 0;
        for (let k = 0; k < Wc * Hc; k++) {
          if (!L[k]) {
            continue;
          }
          const v = Math.min(L[k], R[k], U[k], Dn[k]);
          if (v > best) {
            best = v;
            bx = k % Wc;
            by = (k / Wc) | 0;
          }
        }
        if (best < 3) {
          return null;
        }
        const sc = fs / FS;
        const nmE = nm.current;
        const oldT = nmE.style.transform;
        nmE.style.transform = "none";
        const rg = document.createRange();
        rg.selectNodeContents(pe);
        const pr2 = rg.getBoundingClientRect();
        const nr2 = nmE.getBoundingClientRect();
        nmE.style.transform = oldT;
        const k2 = pr2.height / ((asc + des) * sc);
        return {
          x: pr2.left - nr2.left + (bx - 30) * sc,
          y: pr2.top - nr2.top + (by - (B - asc)) * sc * k2,
          r: best * sc * 0.85,
        };
      } catch (e) {
        return null;
      }
    };
    const measure = () => {
      if (!stage.current || !nm.current) {
        return;
      }
      hole.current = null;
      past = false;
      const W = stage.current.clientWidth;
      const H = stage.current.clientHeight;
      const w = nm.current.offsetWidth;
      const h = nm.current.offsetHeight;
      if (aboutBox.current) {
        // The About design (wide 1200x660, or narrow 420x880 on phones) is fitted to the screen.
        const [aw, ah] = ABOUT[window.matchMedia("(max-width: 699px)").matches ? "narrow" : "wide"];
        const k = Math.min(1.3, W / aw, H / ah);
        // zoom (not a scale transform) so text is laid out and drawn sharp at its real size
        aboutBox.current.style.zoom = String(k);
      }
      const sr = stage.current.getBoundingClientRect();
      const pr = tg.current ? tg.current.getBoundingClientRect() : null;
      box = {
        W,
        H,
        w,
        h,
        s2: Math.min(0.95, (W < 760 ? W * 0.6 : W * 0.24) / w),
        dy2: W < 760 ? Math.max(H * 0.19, 150) - H / 2 : 0,
        dx: pr ? pr.left - sr.left + pr.width / 2 - W / 2 : 0,
        dy: pr ? pr.top - sr.top + pr.height / 2 - H / 2 : 0,
        s: pr ? pr.width / w : 1,
      };
      sizeCanvas(zoomCv.current, W, H);
      layoutSV(W, H);
      update();
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage.current);
    ro.observe(nm.current);
    if (aboutBox.current) {
      ro.observe(aboutBox.current); // re-fit when it switches between the wide and narrow design
    }
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    window.addEventListener("resize", measure);
    return () => {
      document.documentElement.classList.remove("tdp-light");
      cancelAnimationFrame(raf);
      cancelAnimationFrame(svS.current.raf);
      svS.current.raf = 0;
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);
  // Once the page is resting, draw the zoomed name once, invisibly: the graphics card prepares the
  // big letters now instead of stuttering the first time someone scrolls through the zoom.
  useEffect(() => {
    if (ph < 9) {
      return;
    }
    let r = 0;
    const id = setTimeout(() => {
      const cv = zoomCv.current;
      const h1 = nm.current;
      if (!cv || !h1 || cv.style.display === "block") {
        return;
      }
      const l = readLetters(h1);
      const W = stage.current.clientWidth;
      cv.style.opacity = "0";
      cv.style.display = "block";
      const steps = [0.4, 1.2, 3, 7];
      const next = () => {
        const s = steps.shift();
        if (s && window.scrollY < window.innerHeight * 3) {
          drawName(cv, l, W, W / 2 - (h1.offsetWidth * s) / 2, 0, s);
          r = requestAnimationFrame(next);
          return;
        }
        cv.style.opacity = "";
        if (window.scrollY < window.innerHeight * 3) {
          cv.style.display = "none";
        }
      };
      r = requestAnimationFrame(next);
    }, 1500);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(r);
    };
  }, [ph]);
  const TC = (txt, col, st, base = 0) =>
    txt.split("").map((ch, x) => (
      <span
        className="tdp-tc"
        style={{
          "--c": col,
          animationDelay: base + x * st + "ms",
        }}
        key={x}
      >
        {ch}
      </span>
    ));
  const chars = (txt, start, color, on = shown, base = 0.3, cls = "") =>
    txt.split("").map((c, i) => {
      const d = base + (start + i) * 0.07;
      return (
        <span
          className={`inline-block ${cls}`}
          style={{
            color,
            opacity: on ? 1 : 0,
            filter: on ? "none" : "blur(14px)",
            transform: on ? "none" : "translateY(0.25em)",
            transition: `opacity .9s ease ${d}s, filter .9s ease ${d}s, transform 1s cubic-bezier(.2,.8,.2,1) ${d}s`,
          }}
          key={start + i}
        >
          {c}
        </span>
      );
    });
  return (
    <div
      ref={sec}
      data-tdp-portal=""
      className="relative"
      style={{
        height: "700vh",
      }}
    >
      <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={layer}
          className="absolute inset-0"
          style={{
            background: "#0A0B0C",
            clipPath: "inset(50%)",
            opacity: shown ? 1 : 0,
            transition: "opacity 1.1s ease .9s",
          }}
        >
          {/* burgundy glow behind the hero; fades out as the page turns white */}
          <div ref={glow} aria-hidden="true" className="tdp-glow absolute inset-0" />
          {[
            <div
              ref={grain}
              aria-hidden="true"
              className="tdp-paper pointer-events-none absolute inset-0"
              style={{
                opacity: 0,
              }}
            />,
            <div
              ref={inner}
              className="relative flex h-full items-center justify-center"
              style={{
                opacity: 0,
              }}
            >
              <div
                ref={aboutBox}
                className={`shrink-0 ${narrow ? "flex flex-col justify-center px-[22px] pt-[60px]" : "grid grid-cols-[580px_1fr] items-center gap-[56px] px-[52px]"}`}
                style={{
                  width: ABOUT[narrow ? "narrow" : "wide"][0],
                  height: ABOUT[narrow ? "narrow" : "wide"][1],
                }}
              >
                <div>
                  <span
                    ref={tg}
                    aria-hidden="true"
                    className={`${FONT_DISPLAY} block w-fit whitespace-nowrap font-bold leading-none tracking-[-0.045em]`}
                    style={{
                      visibility: "hidden",
                      padding: "0.3em 0.4em",
                      marginLeft: "-0.55em", // nudged a little to the left
                      fontSize: narrow ? "44px" : "58px",
                    }}
                  >
                    <span>The</span>
                    <span className="ml-[0.22em] inline-block">Devpers</span>
                  </span>
                  <div style={{ marginTop: narrow ? 96 : 104 }}>
                    <AboutValues show={rev} compact={narrow} />
                  </div>
                </div>
                {(() => {
                  let k = 0;
                  let acc = 0;
                  const tot = totR.current;
                  const Ty = (txt, c, dt) =>
                    txt.split("").map((ch) => {
                      const i = k++;
                      acc += dt;
                      const t = acc;
                      const on = rev && el >= t;
                      const cur = on && (el < t + dt || i === tot - 1);
                      return (
                        <span
                          className={(on ? "tdp-ch tdp-ch-on" : "tdp-ch") + (cur ? " tdp-cur" : "")}
                          style={{
                            "--c": c,
                          }}
                          key={i}
                        >
                          {ch}
                        </span>
                      );
                    });
                  const fin = () => {
                    totR.current = k;
                    endR.current = acc;
                    return null;
                  };
                  return (
                    <div style={{ marginTop: narrow ? 34 : 0 }}>
                      <div
                        className={`${FONT_MONO} flex items-center gap-3 text-[11px] uppercase tracking-[0.3em]`}
                        style={{
                          color: "#6E685C",
                        }}
                      >
                        <span
                          style={{
                            display: "inline-block",
                            width: "2.5rem",
                            height: "1px",
                            background: "#8F0B36",
                            opacity: rev ? 1 : 0,
                            transition: "opacity .4s",
                          }}
                        />
                        <span>{Ty("About us", "#6E685C", 45)}</span>
                      </div>
                      <h2
                        className={`${FONT_DISPLAY} mt-4 text-balance ${narrow ? "text-[30px]" : "text-[46px]"} font-bold leading-[1.08] tracking-tight`}
                        style={{
                          color: "#1C1A17",
                        }}
                      >
                        {Ty("One team for everything ", "#1C1A17", 32)}
                        {Ty("tech.", "#8F0B36", 32)}
                      </h2>
                      <p
                        className={`mt-5 max-w-[440px] leading-relaxed ${narrow ? "text-[15px]" : "text-[17px]"}`}
                        style={{
                          color: "#4A463E",
                        }}
                      >
                        {Ty(
                          "We're The Devpers — a small team of developers and designers. We plan, design, build and look after your website, app and IT, so you only ever talk to one team.",
                          "#4A463E",
                          8,
                        )}
                      </p>
                      <div className="mt-8 space-y-5">
                        {VALUES.map((l) => (
                          <div
                            className="flex items-baseline gap-4 pb-5"
                            style={{
                              borderBottom: "1px solid rgba(60,50,35,0.14)",
                            }}
                            key={l.word}
                          >
                            <span
                              className={`${FONT_DISPLAY} shrink-0 whitespace-nowrap ${narrow ? "w-24 text-[18px]" : "w-28 text-[24px]"} font-bold`}
                              style={{
                                color: "#1C1A17",
                              }}
                            >
                              {Ty(l.word, "#1C1A17", 34)}
                              {Ty(".", "#8F0B36", 34)}
                            </span>
                            <span
                              className={narrow ? "text-[13.5px]" : "text-[16px]"}
                              style={{
                                color: "#5A554B",
                              }}
                            >
                              {Ty(l.desc, "#5A554B", 9)}
                            </span>
                          </div>
                        ))}
                      </div>
                      {fin()}
                    </div>
                  );
                })()}
              </div>
            </div>,
          ]}
        </div>
        {SERVICES.slice(0, 8).map((b, i) => {
          const lines = [b.sub, `${b.kind} \u00B7 ${b.weeks}`, ...b.steps.slice(0, 3).map((z) => z[0])];
          return (
            <div
              ref={(el) => {
                (sv.current[i] = sv.current[i] || {}).blk = el;
              }}
              className="absolute inset-x-0 top-0"
              style={{
                height: 0,
                transform: "translate3d(0,200vh,0)",
              }}
              key={b.code}
            >
              <div
                ref={(el) => {
                  (sv.current[i] = sv.current[i] || {}).tag = el;
                }}
                className={`${FONT_MONO} absolute text-[10px] uppercase tracking-[0.2em]`}
                style={{
                  color: "#1C1A17",
                }}
              >
                {TC(b.code, "#1C1A17", 40)}
              </div>
              <div
                ref={(el) => {
                  (sv.current[i] = sv.current[i] || {}).card = el;
                }}
                role="button"
                tabIndex={0}
                aria-label={`${b.title}: show details`}
                aria-describedby={`tdp-sv-i${i}`}
                onMouseEnter={() => sv.current[i]?.lab?.classList.add("hov")}
                onMouseLeave={() => sv.current[i]?.lab?.classList.remove("hov")}
                onClick={() => sv.current[i]?.lab?.classList.toggle("hov")}
                onKeyDown={(ev) =>
                  (ev.key === "Enter" || ev.key === " ") &&
                  (ev.preventDefault(), sv.current[i]?.lab?.classList.toggle("hov"))
                }
                className="tdp-svc absolute cursor-pointer overflow-hidden"
                style={{
                  background: "#ECECE9",
                  transformOrigin: "50% 50%",
                }}
              >
                {SERVICE_IMAGES[i] ? (
                  <img
                    src={SERVICE_IMAGES[i]}
                    alt={b.title}
                    className="tdp-svimg h-full w-full"
                    draggable={false}
                    style={{
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                    style={{
                      background:
                        "repeating-linear-gradient(135deg,rgba(0,0,0,.035) 0 1px,transparent 1px 9px)",
                      border: "1px dashed rgba(0,0,0,.18)",
                    }}
                  >
                    <span
                      className={`${FONT_MONO} text-[10px] uppercase tracking-[0.25em]`}
                      style={{
                        color: "#8E8E88",
                      }}
                    >
                      Image
                    </span>
                    <span
                      className={`${FONT_MONO} mt-1 text-[10px] uppercase tracking-[0.25em]`}
                      style={{
                        color: "#B0B0AA",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
              </div>
              <div
                ref={(el) => {
                  (sv.current[i] = sv.current[i] || {}).lab = el;
                }}
                className="tdp-svl pointer-events-none absolute"
              >
                <h3
                  className={`${FONT_DISPLAY} font-bold uppercase`}
                  style={{
                    color: "#111",
                    fontSize: "clamp(0.95rem,1.45vw,1.45rem)",
                    lineHeight: 1.02,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {TC(b.title, "#111", 28, 120)}
                </h3>
                <div
                  id={`tdp-sv-i${i}`}
                  className={`tdp-inf ${FONT_MONO} mt-3 text-[10px] uppercase tracking-[0.18em]`}
                  style={{
                    color: "#2A2824",
                    lineHeight: 1.9,
                  }}
                >
                  {(() => {
                    let acc = 0;
                    return lines.map((ln, x) => {
                      const el = <div key={x}>{TC(ln, "#2A2824", 16, acc)}</div>;
                      acc += ln.length * 16 + 60;
                      return el;
                    });
                  })()}
                </div>
              </div>
              {i === 0 && (
                <button
                  ref={(el) => {
                    (sv.current[i] = sv.current[i] || {}).blob = el;
                  }}
                  type="button"
                  data-no-burst=""
                  onClick={() => go?.("services")}
                  className={`${FONT_MONO} tdp-blob absolute flex flex-col items-center justify-center text-[10px] uppercase tracking-[0.12em]`}
                  style={{
                    width: "118px",
                    height: "108px",
                    color: "#111",
                  }}
                >
                  <svg viewBox="0 0 118 108" className="absolute inset-0 h-full w-full">
                    <path
                      d="M60 3C88 2 114 22 115 52c1 30-20 52-50 53C33 106 6 88 3 58 0 30 26 4 60 3z"
                      fill="rgba(255,255,255,.92)"
                      stroke="#111"
                      strokeWidth="1"
                    />
                  </svg>
                  <ArrowRightIcon
                    className="relative"
                    style={{
                      width: "28px",
                      height: "20px",
                      strokeWidth: 1.3,
                    }}
                  />
                  <span className="relative mt-1">View services</span>
                </button>
              )}
            </div>
          );
        })}
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{
            position: "absolute",
          }}
        >
          <filter id="tdp-rgb" x="-15%" y="-5%" width="130%" height="110%" colorInterpolationFilters="sRGB">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="r"
            />
            <feOffset in="r" dx="0" result="ro" />
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="g"
            />
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="b"
            />
            <feOffset in="b" dx="0" result="bo" />
            <feBlend in="ro" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="bo" mode="screen" />
          </filter>
        </svg>
        <div
          ref={mfade}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0"
          style={{
            height: "33%",
            opacity: 0,
            background: "linear-gradient(#fff 62%,rgba(255,255,255,0))",
          }}
        />
        <div
          ref={nmTop}
          aria-hidden="true"
          className={`${FONT_MONO} pointer-events-none absolute inset-x-0 text-center text-[10px] uppercase tracking-[0.35em]`}
          style={{
            opacity: 0,
            color: "#6B6760",
          }}
        >
          ( What we do )
        </div>
        <div
          ref={nmBot}
          aria-hidden="true"
          className={`${FONT_MONO} pointer-events-none absolute inset-x-0 text-center text-[10px] uppercase tracking-[0.35em]`}
          style={{
            opacity: 0,
            color: "#6B6760",
          }}
        >
          08 services — <span className="only-fine">hover</span>
          <span className="only-touch">tap</span> a card
        </div>
        <div
          ref={wld}
          aria-hidden="true"
          className="tdp-glow pointer-events-none absolute inset-0"
          style={{
            opacity: 0,
            zIndex: 5,
          }}
        />
        <div ref={hwords} className="pointer-events-none absolute inset-0">
          <HeroWords active={ph >= 9} stage={stage} frame={frame} />
        </div>
        <div ref={nmLayer} className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <h1
            ref={nm}
            aria-label="The Devpers"
            className={`tdp-name ${FONT_DISPLAY} ${HERO_NAME_CLASS} whitespace-nowrap font-bold text-[#FFFFFF]`}
            style={{
              padding: "0.3em 0.4em",
              transformOrigin: "50% 50%",
            }}
          >
            <span aria-hidden="true">{chars("The", 0, "var(--tdp-nc,#FFFFFF)")}</span>
            <span
              ref={dev}
              aria-hidden="true"
              className="ml-[0.22em] inline-block"
              style={{
                transform: ph === 5 ? `translateX(${enter ? dx : dx + window.innerWidth * 0.6}px)` : "none",
                transition:
                  ph === 5 && enter
                    ? "transform .8s cubic-bezier(.45,0,.15,1)"
                    : ph >= 6
                      ? "transform 1.25s cubic-bezier(.75,0,.2,1)"
                      : "none",
              }}
            >
              {chars("Dev", 0, "var(--tdp-nc,#FFFFFF)", ph >= 5, 0)}
              {chars("pers", 3, undefined, ph >= 5, 0, "tdp-cloth")}
            </span>
          </h1>
          <canvas
            ref={zoomCv}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            style={{ display: "none" }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? "none" : "scale(0.94)",
            transition: "opacity 1.1s ease .9s, transform 1.3s cubic-bezier(.2,.8,.2,1) .9s",
          }}
        >
          <div
            ref={frame}
            className="absolute"
            style={{
              border: "1.5px solid rgba(255,255,255,0.35)",
              boxShadow: "0 0 40px -18px rgba(155, 11, 56,0.55)",
            }}
          />
        </div>
        {playIntro && ph < 9 && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {ph >= 4 && lock && (
              <div
                className={`tdp-ic ${ph >= 6 ? "out" : ""}`}
                style={{
                  width: lock.iw,
                  height: lock.ih,
                  marginLeft: -lock.iw / 2,
                  marginTop: -lock.ih / 2 + lock.dy,
                  "--tdp-mark": `url(${tdMark})`,
                }}
              >
                <div ref={icPush} className="tdp-ic-push">
                  <span className="tdp-ic-shadow" />
                  <div className="tdp-ic-drop">
                    <span className="tdp-ic-shape" />
                  </div>
                </div>
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              {ph >= 1 && ph <= 3 && (
                <span
                  className={`${FONT_DISPLAY} ${HERO_NAME_CLASS} block overflow-hidden whitespace-nowrap font-bold text-[#FFFFFF]`}
                  style={{
                    padding: "0.3em 0.4em",
                  }}
                >
                  <span
                    className="block origin-bottom motion-safe:animate-[tdp-flip_1.15s_cubic-bezier(.2,.8,.2,1)_both]"
                    key={ph}
                  >
                    {IW[ph - 1]}
                  </span>
                </span>
              )}
            </div>
            <div
              className="absolute inset-x-0 bottom-8"
              style={{
                padding: "0 6vw",
                opacity: ph >= 6 ? 0 : 1,
                transition: "opacity .8s ease .3s",
              }}
            >
              <div
                className="flex items-end justify-between"
                style={{
                  marginBottom: "10px",
                }}
              >
                <span className={`${FONT_MONO} text-[10px] uppercase tracking-[0.35em] text-[#A1A1AA]`}>
                  Loading
                </span>
                <span
                  className={`${FONT_DISPLAY} font-bold tabular-nums text-[#FFFFFF]`}
                  style={{
                    fontSize: "clamp(1.6rem,4vw,2.6rem)",
                    lineHeight: 1,
                  }}
                >
                  {String(cnt).padStart(2, "0")}
                  <span
                    className="text-[#71717A]"
                    style={{
                      fontSize: "0.45em",
                    }}
                  >
                    {" "}
                    / 10
                  </span>
                </span>
              </div>
              <div
                className="relative"
                style={{
                  height: "22px",
                }}
              >
                {Array.from(
                  {
                    length: 51,
                  },
                  (_, i) => (
                    <span
                      className="absolute bottom-0"
                      style={{
                        left: `${i * 2}%`,
                        width: "1px",
                        height: i % 5 === 0 ? "14px" : "6px",
                        marginLeft: "-0.5px",
                        background: i / 5 <= cnt ? "#9B0B38" : "rgba(255,255,255,0.22)",
                        transition: "background .25s",
                      }}
                      key={i}
                    />
                  ),
                )}
                {Array.from(
                  {
                    length: 11,
                  },
                  (_, i) => (
                    <span
                      className={`${FONT_MONO} absolute`}
                      style={{
                        left: `${i * 10}%`,
                        top: "-14px",
                        transform: "translateX(-50%)",
                        fontSize: "9px",
                        color: i <= cnt ? "#FFFFFF" : "#71717A",
                        transition: "color .25s",
                      }}
                      key={"n" + i}
                    >
                      {i}
                    </span>
                  ),
                )}
                <span
                  className="absolute bottom-0 left-0"
                  style={{
                    height: "1px",
                    width: "100%",
                    background: "rgba(255,255,255,0.12)",
                  }}
                />
                <span
                  className="absolute bottom-0 left-0"
                  style={{
                    height: "2px",
                    width: ph >= 1 ? "100%" : "0%",
                    background: "#9B0B38",
                    boxShadow: "0 0 12px rgba(155, 11, 56,0.7)",
                    transition: "width 3s linear",
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {ph >= 9 && (
          <div
            ref={cue}
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
            style={{
              transition: "opacity .3s",
            }}
          >
            <span className={`${FONT_MONO} text-[10px] uppercase tracking-[0.35em] text-[#A1A1AA]`}>
              Scroll
            </span>
            <span className="relative h-10 w-px overflow-hidden bg-white/10">
              <span className="absolute inset-0 bg-gradient-to-b from-[#DDF0EF] to-[#5E8D97] motion-safe:animate-[tdp-scrollcue_2.2s_ease-in-out_infinite]" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
