import { useEffect, useRef, useState } from "react";

const WORDS = [
  "Brand Identity",
  "Development",
  "Digital Marketing",
  "Brand Growth",
  "Websites",
  "SEO",
  "Branding",
  "Social Media",
  "Mobile Apps",
  "Logo Design",
  "Cyber Security",
  "Online Stores",
  "UI/UX Design",
  "Video Editing",
  "IT Support",
];
const EVERY = 2000; // a new word every 2 s
const LIFE = 4600; // how long each word stays (pop in, hold, fade out)
const FONT = '400 {S}px "Newsreader", Georgia, serif';

/**
 * Soft grey service words that pop up one by one around the hero, at random spots
 * that never touch the "The Devpers" frame, the logo/menu (top) or the row of shapes at the bottom (`floor`).
 * `active` = intro finished; `stage` / `frame` = refs to the hero stage and the name frame.
 */
export function HeroWords({ active, stage, frame, floor }) {
  const [words, setWords] = useState([]);
  const live = useRef([]);
  const idx = useRef(0);
  const ctx = useRef(null);

  useEffect(() => {
    if (!active) {
      return;
    }
    const measure = (text, size) => {
      ctx.current ||= document.createElement("canvas").getContext("2d");
      ctx.current.font = FONT.replace("{S}", size);
      return ctx.current.measureText(text).width;
    };
    const spawn = () => {
      const st = stage.current;
      const fr = frame.current;
      if (!st || !fr || window.scrollY > 40) {
        return;
      }
      const sb = st.getBoundingClientRect();
      const fb = fr.getBoundingClientRect();
      const W = sb.width;
      const H = sb.height;
      const small = W < 640;
      // keep-out zones (stage coordinates)
      const pad = 28; // px kept free around the name, phrase and buttons
      const no = [
        {
          l: fb.left - sb.left - pad,
          t: fb.top - sb.top - pad,
          r: fb.right - sb.left + pad,
          b: fb.bottom - sb.top + pad,
        },
      ];
      const top = small ? 84 : 100;
      const bottom = H - (floor.current?.offsetHeight ?? 0) * 1.5;
      const text = WORDS[idx.current++ % WORDS.length];
      const size = Math.round((small ? 16 : 22) + Math.random() * (small ? 7 : 14));
      const w = measure(text, size);
      const h = size * 1.2;
      const hit = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
      for (let k = 0; k < 60; k++) {
        const x = 16 + Math.random() * Math.max(1, W - w - 32);
        const y = top + Math.random() * Math.max(1, bottom - top - h);
        const box = { l: x, t: y, r: x + w, b: y + h };
        const others = live.current.map((o) => ({
          l: o.x - 24,
          t: o.y - 18,
          r: o.x + o.w + 24,
          b: o.y + o.h + 18,
        }));
        if (!no.concat(others).some((z) => hit(box, z))) {
          const wd = { id: `${Date.now()}-${k}`, text, size, x, y, w, h };
          live.current = [...live.current, wd];
          setWords(live.current);
          setTimeout(() => {
            live.current = live.current.filter((o) => o.id !== wd.id);
            setWords(live.current);
          }, LIFE);
          return;
        }
      }
    };
    const first = setTimeout(spawn, 600);
    const iv = setInterval(spawn, EVERY);
    return () => {
      clearTimeout(first);
      clearInterval(iv);
    };
  }, [active, stage, frame, floor]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      {words.map((w) => (
        <span
          key={w.id}
          className="tdp-hw absolute whitespace-nowrap"
          style={{ left: w.x, top: w.y, fontSize: w.size, animationDuration: `${LIFE}ms` }}
        >
          {w.text}
        </span>
      ))}
    </div>
  );
}
