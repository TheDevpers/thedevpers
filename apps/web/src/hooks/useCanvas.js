import { useEffect, useRef } from "react";
import { useInView } from "./useInView.js";
export function useCanvas(e) {
  const t = useRef(null);
  const a = useRef(e);
  a.current = e;
  const o = useInView(t, "0px");
  useEffect(() => {
    const r = t.current;
    if (!r) {
      return;
    }
    const l = r.getContext("2d");
    const s = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const u = (r.__state ||= {
      mouse: {
        x: -9999,
        y: -9999,
      },
    });
    let i = 0;
    let d = 0;
    let g = 0;
    const c = performance.now() - (u.elapsed || 0) * 1000;
    const x = () => {
      const A = r.getBoundingClientRect();
      const p = Math.min(window.devicePixelRatio || 1, 2);
      i = A.width;
      d = A.height;
      r.width = Math.max(1, Math.round(i * p));
      r.height = Math.max(1, Math.round(d * p));
      l.setTransform(p, 0, 0, p, 0, 0);
    };
    x();
    const v = new ResizeObserver(() => {
      x();
      if (s || !o) {
        a.current(l, i, d, u.elapsed || 0, u);
      }
    });
    v.observe(r);
    const h = (A) => {
      u.elapsed = (A - c) / 1000;
      a.current(l, i, d, u.elapsed, u);
      if (!s && o) {
        g = requestAnimationFrame(h);
      }
    };
    g = requestAnimationFrame(h);
    const w = (A) => {
      const p = r.getBoundingClientRect();
      u.mouse = {
        x: A.clientX - p.left,
        y: A.clientY - p.top,
      };
    };
    window.addEventListener("pointermove", w, {
      passive: true,
    });
    // mouse left the window, or the finger was lifted: nothing to react to
    const out = (A) => {
      if (A.type === "pointerleave" || A.pointerType !== "mouse") {
        u.mouse = { x: -9999, y: -9999 };
      }
    };
    const root = document.documentElement;
    root.addEventListener("pointerleave", out);
    window.addEventListener("pointerup", out);
    window.addEventListener("pointercancel", out);
    return () => {
      root.removeEventListener("pointerleave", out);
      window.removeEventListener("pointerup", out);
      window.removeEventListener("pointercancel", out);
      cancelAnimationFrame(g);
      v.disconnect();
      window.removeEventListener("pointermove", w);
    };
  }, [o]);
  return t;
}
