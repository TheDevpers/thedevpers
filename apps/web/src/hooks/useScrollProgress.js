import { useEffect, useState } from "react";
export function useScrollProgress(e, t = "pin") {
  const [a, o] = useState(0);
  useEffect(() => {
    let r = 0;
    const l = () => {
      r = 0;
      const u = e.current;
      if (!u) {
        return;
      }
      const i = u.getBoundingClientRect();
      const d = window.innerHeight;
      const g = t === "pin" ? -i.top / Math.max(1, i.height - d) : (d * 0.6 - i.top) / Math.max(1, i.height);
      o(Math.min(1, Math.max(0, g)));
    };
    const s = () => {
      r ||= requestAnimationFrame(l);
    };
    l();
    window.addEventListener("scroll", s, {
      passive: true,
    });
    window.addEventListener("resize", s);
    return () => {
      cancelAnimationFrame(r);
      window.removeEventListener("scroll", s);
      window.removeEventListener("resize", s);
    };
  }, [e, t]);
  return a;
}
