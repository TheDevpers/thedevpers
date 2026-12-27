import { useEffect, useRef } from "react";
import { useInView } from "./useInView.js";
/** Draws every frame while on screen: draw(ctx, width, height, seconds, state). state.mouse is the mouse inside it. */
export function useCanvas(e, sharp = 2) {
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
    let at = null; // the mouse on the screen
    const c = performance.now() - (u.elapsed || 0) * 1000;
    const x = () => {
      const A = r.getBoundingClientRect();
      const p = Math.min(window.devicePixelRatio || 1, sharp);
      i = A.width;
      d = A.height;
      r.width = Math.max(1, Math.round(i * p));
      r.height = Math.max(1, Math.round(d * p));
      l.setTransform(p, 0, 0, p, 0, 0);
    };
    x();
    const v = new ResizeObserver(() => {
      x();
      if (i && d && (s || !o)) {
        a.current(l, i, d, u.elapsed || 0, u);
      }
    });
    v.observe(r);
    const h = (A) => {
      u.elapsed = (A - c) / 1000;
      if (at) {
        // read again every frame: the page also moves under a mouse that stands still
        const p = r.getBoundingClientRect();
        u.mouse = { x: at[0] - p.left, y: at[1] - p.top };
      }
      if (i && d) {
        a.current(l, i, d, u.elapsed, u); // no size = the page is being closed
      }
      if (!s && o) {
        g = requestAnimationFrame(h);
      }
    };
    g = requestAnimationFrame(h);
    const w = (A) => {
      at = [A.clientX, A.clientY];
    };
    window.addEventListener("pointermove", w, {
      passive: true,
    });
    // mouse left the window, or the finger was lifted: nothing to react to
    const out = (A) => {
      if (A.type === "pointerleave" || A.pointerType !== "mouse") {
        at = null;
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
