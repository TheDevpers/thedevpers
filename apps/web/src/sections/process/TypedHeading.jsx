import { useEffect, useRef, useState } from "react";

/**
 * Heading that types itself out (burgundy cursor, letters flash burgundy) when it
 * scrolls into view — the same effect as "Our recent works" on the home page.
 * Reuses the .tdp-rwch styles from typed-heading.css.
 */
export function TypedHeading({ text, as: Tag = "h2", className = "", speed = 55 }) {
  const el = useRef(null);
  const N = text.length;
  const [n, setN] = useState(0);
  useEffect(() => {
    const node = el.current;
    if (!node) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(N);
      return;
    }
    let iv = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(iv);
        if (e.isIntersecting) {
          let c = 0;
          setN(0);
          iv = setInterval(() => {
            c++;
            setN(c);
            if (c >= N) {
              clearInterval(iv);
            }
          }, speed);
        } else {
          setN(N);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      clearInterval(iv);
    };
  }, [N, speed]);
  return (
    <Tag ref={el} className={className} aria-label={text}>
      {(() => {
        // Keep each word together so the heading wraps between words on small screens.
        let i = -1;
        const cls = (k) =>
          (k < n ? "tdp-rwch on" : "tdp-rwch") +
          (k === Math.min(n, N) - 1 || (n === 0 && k === 0) ? " cur" : "");
        return text.split(" ").map((word, w, all) => {
          const chars = word.split("").map((ch) => {
            i++;
            return (
              <span aria-hidden="true" key={i} className={cls(i)}>
                {ch}
              </span>
            );
          });
          const out = (
            <span key={`w${w}`} className="inline-block whitespace-nowrap">
              {chars}
            </span>
          );
          if (w < all.length - 1) {
            i++;
            return [
              out,
              <span aria-hidden="true" key={`s${w}`} className={cls(i).replace("tdp-rwch", "tdp-rwsp")}>
                {" "}
              </span>,
            ];
          }
          return out;
        });
      })()}
    </Tag>
  );
}
