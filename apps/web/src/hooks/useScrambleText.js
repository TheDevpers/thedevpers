import { useEffect, useState } from "react";
export function useScrambleText(e, t = 200) {
  const [a, o] = useState(e);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const r = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+<>/";
    let l = 0;
    let s;
    const u = setTimeout(() => {
      s = setInterval(() => {
        l += 1;
        const i = Math.floor(l / 2);
        o(
          e
            .split("")
            .map((d, g) => (d === " " || g < i ? d : r[Math.floor(Math.random() * r.length)]))
            .join(""),
        );
        if (i >= e.length) {
          clearInterval(s);
        }
      }, 40);
    }, t);
    return () => {
      clearTimeout(u);
      clearInterval(s);
    };
  }, [e, t]);
  return a;
}
