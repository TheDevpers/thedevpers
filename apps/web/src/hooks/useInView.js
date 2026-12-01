import { useEffect, useState } from "react";
export function useInView(e, t = "120px", a = false) {
  const [o, r] = useState(false);
  useEffect(() => {
    const l = e.current;
    if (!l) {
      return;
    }
    const s = new IntersectionObserver(
      ([u]) => {
        if (u.isIntersecting) {
          r(true);
        } else if (!a) {
          r(false);
        }
      },
      {
        rootMargin: t,
      },
    );
    s.observe(l);
    return () => s.disconnect();
  }, [e, t, a]);
  return o;
}
