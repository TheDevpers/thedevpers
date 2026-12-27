import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
// phones: the address bar sliding away must not rebuild every scene
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger };

const KEYS = new Set(["Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", " ", "Tab"]);
const MOVES = "(prefers-reduced-motion: no-preference)";

/**
 * The page glides to where you scroll instead of jumping there (mouse wheel and trackpad; phones
 * keep their own smooth scrolling). It moves the real scrollbar, so everything else on the page
 * works as usual.
 */
export function useSmoothScroll(on) {
  useEffect(() => {
    if (!on || !window.matchMedia(MOVES).matches) {
      return;
    }
    const lenis = new Lenis({
      lerp: 0.09,
      // the menu and pop-ups scroll by themselves
      prevent: (node) => !!node.closest?.("[data-menu-ui], [role=dialog]"),
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // another page is opening: let go of the scrollbar, so that page starts at its top
    let left = false;
    const leave = () => {
      left = true;
      lenis.stop();
    };
    window.addEventListener("tdp:leave", leave);
    // the keyboard and the scrollbar take over from a glide at once
    const yieldTo = (e) => {
      if (
        !left &&
        (e.type === "keydown" ? KEYS.has(e.key) : e.clientX >= document.documentElement.clientWidth)
      ) {
        lenis.stop();
        lenis.start();
      }
    };
    window.addEventListener("keydown", yieldTo);
    window.addEventListener("pointerdown", yieldTo);
    return () => {
      window.removeEventListener("tdp:leave", leave);
      window.removeEventListener("keydown", yieldTo);
      window.removeEventListener("pointerdown", yieldTo);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [on]);
}

/**
 * Scroll animations of one block. `build({ q, el, wide })` makes them: q finds elements inside the
 * block. Rebuilt when the layout changes between phone and computer, removed with the block, and
 * left out for people who ask their device for less motion.
 */
export function useScenes(ref, build) {
  const make = useRef(build);
  make.current = build;
  useLayoutEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add({ move: MOVES, wide: "(min-width: 768px)" }, (c) => {
      if (c.conditions.move) {
        return make.current({ el, wide: c.conditions.wide, q: gsap.utils.selector(el) });
      }
    });
    return () => mm.revert();
  }, [ref]);
}
