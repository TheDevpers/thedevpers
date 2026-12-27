import { useEffect } from "react";
/**
 * Makes each <section> in <main data-stack> sticky so the next one slides over it like a page.
 * A section with data-flow is left out: it just scrolls away.
 */
export function useStackedSections(e) {
  useEffect(() => {
    const t = document.querySelector("main[data-stack]");
    if (!t) {
      return;
    }
    const a = [...t.querySelectorAll(":scope > section, :scope > div > section")].filter(
      (d) => !d.hasAttribute("data-flow"),
    );
    const o = () => {
      const i = window.innerHeight;
      a.forEach((d) => {
        d.style.position = "sticky";
        d.style.top = `${Math.min(0, i - d.offsetHeight)}px`;
      });
      l();
    };
    let r = 0;
    const l = () => {
      r = 0;
      const i = window.innerHeight;
      a.forEach((d, g) => {
        const c = a[g + 1];
        let x = 0;
        if (c) {
          const v = d.getBoundingClientRect();
          const h = Math.max(1, Math.min(i, v.bottom) - Math.max(0, v.top));
          x = Math.min(1, Math.max(0, (Math.min(i, v.bottom) - c.getBoundingClientRect().top) / h));
        }
        // Light (white) sections don't fade: fading would let the dark page show through.
        d.style.opacity = x > 0 && !d.hasAttribute("data-light") ? String(Math.max(0, 1 - x * 1.35)) : "";
        d.style.visibility = x >= 0.99 ? "hidden" : "";
      });
    };
    const s = () => {
      r ||= requestAnimationFrame(l);
    };
    o();
    const u = new ResizeObserver(o);
    a.forEach((i) => u.observe(i));
    window.addEventListener("resize", o);
    window.addEventListener("scroll", s, {
      passive: true,
    });
    return () => {
      cancelAnimationFrame(r);
      u.disconnect();
      window.removeEventListener("resize", o);
      window.removeEventListener("scroll", s);
    };
  }, [e]);
}
