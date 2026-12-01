import { Fragment, useEffect, useState } from "react";
import { XIcon } from "lucide-react";
import { MenuItem } from "./MenuItem.jsx";
import { MENU_ITEMS } from "../../data/navigation.js";
import { FONT_DISPLAY, FONT_SCRIPT, FONT_SERIF, GRADIENT_TEXT } from "../../lib/theme.js";
/**
 * Three-dot button that opens the full-screen glass menu.
 */
export function MenuNav({ page, go, hidden = false }) {
  const [o, r] = useState(false);
  useEffect(() => r(false), [page]);
  useEffect(() => {
    if (!o) {
      return;
    }
    const s = document.documentElement;
    s.style.overflow = "hidden";
    const u = (i) => i.key === "Escape" && r(false);
    window.addEventListener("keydown", u);
    return () => {
      s.style.overflow = "";
      window.removeEventListener("keydown", u);
    };
  }, [o]);
  const l = (s) => {
    r(false);
    go(s);
  };
  return (
    <Fragment>
      <button
        type="button"
        data-menu-ui=""
        onClick={() => r(true)}
        aria-label="Open menu"
        aria-expanded={o}
        className={`group fixed right-[max(1rem,env(safe-area-inset-right,0px))] top-[max(1rem,env(safe-area-inset-top,0px))] z-50 flex h-14 w-14 items-center justify-center gap-[5px] rounded-full border border-white/15 bg-white/[0.05] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D2D9] sm:right-6 sm:top-6 ${hidden || o ? "pointer-events-none scale-75 opacity-0" : "opacity-100"}`}
      >
        {[0, 1, 2].map((s) => (
          <span
            className={`h-[6px] w-[6px] rounded-full bg-white transition-all duration-500 ${s === 0 ? "group-hover:-translate-x-1" : s === 2 ? "group-hover:translate-x-1" : "group-hover:scale-125 group-hover:bg-[#DDF0EF]"}`}
            key={s}
          />
        ))}
      </button>
      <div
        data-menu-ui=""
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!o}
        className={`fixed inset-0 z-[90] flex flex-col border-white/15 bg-black/50 text-[#FFFFFF] backdrop-blur-2xl backdrop-saturate-150 transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${o ? "" : "pointer-events-none"}`}
        style={{
          clipPath: o ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
        }}
      >
        <div className="flex items-start justify-between px-4 pt-4 sm:px-6 sm:pt-5">
          <span className={`${FONT_SERIF} select-all text-base text-[#E4E4E7] sm:text-lg`}>
            hello@thedevpers.com
          </span>
          <button
            type="button"
            tabIndex={o ? 0 : -1}
            onClick={() => r(false)}
            className={`${FONT_SERIF} group flex items-center gap-2 text-lg uppercase tracking-wide text-[#F4F4F5] sm:text-xl`}
          >
            <XIcon
              className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90"
              strokeWidth={2.5}
            />
            Close
          </button>
        </div>
        <div
          className="mt-2 text-center"
          style={{
            opacity: o ? 1 : 0,
            transform: o ? "none" : "translateY(-20px)",
            transition: `all .8s cubic-bezier(.2,.8,.2,1) ${o ? 0.2 : 0}s`,
          }}
        >
          <button
            type="button"
            tabIndex={o ? 0 : -1}
            onClick={() => l("home")}
            className={`${FONT_DISPLAY} inline-block text-[clamp(2rem,5vw,3.6rem)] leading-none tracking-[-0.045em]`}
          >
            <span className="font-extralight">The</span>
            <span className="ml-[0.2em] font-semibold">
              <span className={GRADIENT_TEXT}>Dev</span>pers
            </span>
            <sup className="ml-1 align-super text-[0.3em] font-semibold">®</sup>
          </button>
        </div>
        <nav className="mt-[3vh] flex-1 overflow-y-auto px-2 sm:px-3">
          <ul className="relative">
            {MENU_ITEMS.map((s, u) => (
              <MenuItem item={s} index={u} open={o} active={page === s.to} onPick={l} key={s.to} />
            ))}
            <li
              aria-hidden="true"
              className="h-0 border-t-2 border-dashed border-[#DDF0EF]"
              style={{
                transform: o ? "scaleX(1)" : "scaleX(0)",
                transformOrigin: "left",
                transition: `transform 1s cubic-bezier(.2,.8,.2,1) ${o ? 0.6 : 0}s`,
              }}
            />
          </ul>
        </nav>
        <div
          className="flex items-end justify-between gap-4 px-4 pb-4 pt-6 sm:px-6 sm:pb-5"
          style={{
            opacity: o ? 1 : 0,
            transition: `opacity .6s ease ${o ? 0.7 : 0}s`,
          }}
        >
          <div>
            <div className={`${FONT_SCRIPT} text-lg leading-none text-[#E4E4E7]`}>(Privacy)</div>
            <div className="mt-1 text-[11px] font-bold uppercase tracking-wide">Privacy policy</div>
          </div>
          <div className={`${FONT_SERIF} hidden text-center text-base text-[#E4E4E7] sm:block`}>
            <span className={`${FONT_SCRIPT} mr-1 text-lg`}>2026©</span> Code. Create. Elevate.
          </div>
          <div className="text-right">
            <div className={`${FONT_SCRIPT} text-lg leading-none text-[#E4E4E7]`}>(Legal)</div>
            <div className="mt-1 text-[11px] font-bold uppercase tracking-wide">Terms & conditions</div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
