import { useEffect, useState } from "react";
export function useMediaQuery(e) {
  const [t, a] = useState(() => typeof window !== "undefined" && window.matchMedia(e).matches);
  useEffect(() => {
    const o = window.matchMedia(e);
    const r = () => a(o.matches);
    r();
    o.addEventListener("change", r);
    return () => o.removeEventListener("change", r);
  }, [e]);
  return t;
}
