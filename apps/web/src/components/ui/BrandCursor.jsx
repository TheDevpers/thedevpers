import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const HOT = "a, button, [role='button'], [role='tab'], input, select, textarea, label, summary";

/**
 * Site-wide cursor: an burgundy dot that follows the mouse exactly, with a "The Devpers" tag that
 * trails just behind it. Grows over anything clickable. Only on devices with a real mouse.
 */
export function BrandCursor() {
  const el = useRef(null);
  const tag = useRef(null);
  const fine = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    if (!fine) {
      return;
    }
    const html = document.documentElement;
    html.classList.add("tdp-brandcursor");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    const loop = () => {
      raf = 0;
      tx += (x - tx) * (reduce ? 1 : 0.22);
      ty += (y - ty) * (reduce ? 1 : 0.22);
      if (el.current) {
        el.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (tag.current) {
        tag.current.style.transform = `translate3d(${tx - x}px, ${ty - y}px, 0)`;
      }
      if (Math.abs(x - tx) > 0.3 || Math.abs(y - ty) > 0.3) {
        raf = requestAnimationFrame(loop);
      }
    };
    const kick = () => {
      raf ||= requestAnimationFrame(loop);
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      el.current?.classList.add("on");
      el.current?.classList.toggle("hot", !!e.target.closest?.(HOT));
      kick();
    };
    const leave = () => el.current?.classList.remove("on");
    const down = () => el.current?.classList.add("down");
    const up = () => el.current?.classList.remove("down");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("tdp-brandcursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [fine]);

  if (!fine) {
    return null;
  }
  return createPortal(
    <div ref={el} className="tdp-brandcur" aria-hidden="true">
      <span className="tdp-brandcur-dot" />
      <span ref={tag} className="tdp-brandcur-tag tdp-name">
        The Devpers
      </span>
    </div>,
    document.body,
  );
}
