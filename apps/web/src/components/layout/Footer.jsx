import { BrandMark, MARK_MASK_STYLE } from "../brand/BrandMark.jsx";
import { logoWordmark } from "../brand/assets.js";
import { NavLink } from "../ui/NavLink.jsx";
import { NAV_LINKS } from "../../data/navigation.js";
import { CONTAINER, FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
/**
 * Full-height site footer: links, contact e-mail, TD icon + outlined wordmark that glows orange on hover.
 */
export function Footer({ go }) {
  return (
    <footer className="tdp-foot relative overflow-hidden border-t border-white/10">
      <div className={`${CONTAINER} grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]`}>
        <div>
          <NavLink to="home" go={go} className="inline-block" aria-label="TheDevPers home">
            <span
              role="img"
              aria-label="thedevpers — Code, Create, Elevate"
              className="block aspect-[488/99] h-11 bg-white"
              style={{
                ...MARK_MASK_STYLE,
                WebkitMaskImage: `url(${logoWordmark})`,
                maskImage: `url(${logoWordmark})`,
              }}
            />
          </NavLink>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
            Websites, apps and IT support for businesses that want to grow.
          </p>
          <p className="mt-4 select-all text-sm text-[#FFFFFF]">hello@thedevpers.com</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h4 className="text-sm font-semibold text-[#FFFFFF]">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                {
                  label: "Home",
                  to: "home",
                },
                ...NAV_LINKS.slice(0, 3),
              ].map((t) => (
                <li key={t.to}>
                  <NavLink
                    to={t.to}
                    go={go}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FFFFFF]"
                  >
                    {t.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#FFFFFF]">More</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.slice(3).map((t) => (
                <li key={t.to}>
                  <NavLink
                    to={t.to}
                    go={go}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FFFFFF]"
                  >
                    {t.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#FFFFFF]">Follow us</h4>
            <ul className="mt-4 space-y-2.5">
              {["LinkedIn", "GitHub", "Instagram", "X"].map((t) => (
                <li key={t}>
                  <a href="#" className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FFFFFF]">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="group select-none overflow-hidden px-[6vw] pb-[2vw] pt-4" aria-hidden="true">
        <div
          className={`${FONT_DISPLAY} whitespace-nowrap text-center text-[8.4vw] font-semibold leading-[1] tracking-[-0.05em] text-transparent transition-all duration-700 [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] tdp-footmark`}
        >
          {[<BrandMark mono={true} className="tdp-footicon" />, <span>The Devpers</span>]}
        </div>
      </div>
      <div className="border-t border-white/5">
        <div
          className={`${CONTAINER} flex flex-col items-center justify-between gap-3 py-6 text-xs text-[#A1A1AA] sm:flex-row`}
        >
          <span>© {new Date().getFullYear()} TheDevPers. All rights reserved.</span>
          <span className={`${FONT_MONO} tracking-[0.3em]`}>
            CODE <span className="text-[#CFE7EA]">•</span> CREATE <span className="text-[#CFE7EA]">•</span>{" "}
            ELEVATE
          </span>
        </div>
      </div>
    </footer>
  );
}
