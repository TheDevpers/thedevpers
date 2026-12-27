import { useEffect, useRef, useState } from "react";
import { gsap } from "../../sections/home/story/motion.js";
import { BrandMark } from "../brand/BrandMark.jsx";

/**
 * Loading screen of the first visit to Home. Our three words rise and fade, then the icon with the
 * name under it; the name fades while the icon glides to the top and slides into the left corner,
 * exactly onto the real logo. `onDone` runs when the icon starts to slide: the page appears and the
 * navbar opens from the logo.
 */
export function Intro({ onDone }) {
  const root = useRef(null);
  const [gone, setGone] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const html = document.documentElement;
    const q = gsap.utils.selector(root.current);
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);
    let tl;
    let off = false;
    const play = () => {
      if (off || tl) {
        return;
      }
      const icon = q(".tdp-in-icon")[0];
      // where the icon ends: the real logo in the corner; where it starts: its place above the name
      const logo = document.querySelector(".tdp-homelogo");
      const mark = logo.querySelector("span");
      icon.style.left = `${logo.offsetLeft}px`;
      icon.style.top = `${logo.offsetTop + (logo.offsetHeight - mark.offsetHeight) / 2}px`;
      const spot = q(".tdp-in-spot")[0].getBoundingClientRect();
      const x = spot.left - icon.offsetLeft;
      const y = spot.top - icon.offsetTop;
      // drawn at its big size and made smaller on the way, so it is sharp from the start
      const small = mark.offsetHeight / icon.offsetHeight;
      const top = (window.innerWidth - mark.offsetWidth) / 2 - icon.offsetLeft;
      tl = gsap
        .timeline({ onComplete: () => setGone(true) })
        .set(icon, { x, y: y + 14, transformOrigin: "0 0" })
        .fromTo(
          q(".tdp-in-words"),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          0.25,
        )
        .to(q(".tdp-in-words"), { opacity: 0, y: -16, duration: 0.65, ease: "power2.in" }, 2.35)
        .to(icon, { opacity: 1, y, duration: 0.8, ease: "power2.out" }, 3.05)
        .fromTo(
          q(".tdp-in-name"),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          3.2,
        )
        .fromTo(q(".tdp-in-sub"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8 }, 3.45)
        // the name goes, the icon rises to the top
        .to(q(".tdp-in-name"), { opacity: 0, y: -14, duration: 0.55, ease: "power1.in" }, 5.2)
        .to(q(".tdp-in-sub"), { opacity: 0, y: -14, duration: 0.55, ease: "power1.in" }, 5.3)
        .to(icon, { x: top, y: 0, scale: small, duration: 0.85, ease: "power3.inOut" }, 5.3)
        // then slides to the left corner while the page appears
        .to(icon, { x: 0, duration: 0.95, ease: "power3.inOut" }, 6.15)
        .to(q(".tdp-in-bg"), { opacity: 0, duration: 0.9, ease: "power1.inOut" }, 6.35)
        .call(
          () => {
            html.style.overflow = "";
            done.current?.();
          },
          null,
          6.8,
        )
        .to({}, { duration: 0.7 }, 7.1); // the real logo has faded in underneath
    };
    // start with the right letters, but never wait long for them
    document.fonts?.ready.then(play);
    const late = setTimeout(play, 900);
    return () => {
      off = true;
      clearTimeout(late);
      tl?.kill();
      html.style.overflow = "";
    };
  }, []);

  if (gone) {
    return null;
  }
  return (
    <div ref={root} aria-hidden="true" className="tdp-in">
      <div className="tdp-in-bg" />
      <p className="tdp-in-words">
        <span>Code</span> <span>Create</span> <span>Elevate</span>
      </p>
      <div className="tdp-in-lockup">
        <span className="tdp-in-spot" />
        <p className="tdp-in-name">
          The Dev<span>pers</span>
        </p>
        <p className="tdp-in-sub">Brand &amp; web company</p>
      </div>
      <span className="tdp-in-icon">
        <BrandMark mono className="h-full w-auto" />
      </span>
    </div>
  );
}
