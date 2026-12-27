import { useEffect, useState } from "react";
import { BrandMark } from "../brand/BrandMark.jsx";
import { pageHref } from "../../lib/router.js";

/**
 * Plain TD logo fixed in the top-left corner of every page; clicking it goes home.
 * Turns dark over light sections (see menu.css) and burgundy on hover.
 * Fades out once the footer reaches the top of the screen, so it never doubles up
 * with the footer's own logo.
 */
export function HomeLogo({ go, hidden = false }) {
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const f = document.querySelector("footer");
      // the logo sits in the top ~100px: hide it as soon as the footer gets there
      // (not under the navbar: it always keeps its logo)
      setOverFooter(
        !!f && f.getBoundingClientRect().top < 110 && !window.matchMedia("(min-width: 1000px)").matches,
      );
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  const off = hidden || overFooter;
  return (
    <a
      href={pageHref("home")}
      data-menu-ui=""
      aria-label="The Devpers — go to home page"
      aria-hidden={overFooter || undefined}
      tabIndex={overFooter ? -1 : undefined}
      onClick={(e) => {
        e.preventDefault();
        go("home");
      }}
      className={`tdp-homelogo fixed left-[max(1rem,env(safe-area-inset-left,0px))] top-[max(1rem,env(safe-area-inset-top,0px))] z-50 flex h-12 items-center text-white transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6ECE7] sm:left-6 sm:top-6 ${off ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <BrandMark mono={true} className="h-9 w-auto" />
    </a>
  );
}
