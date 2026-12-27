import { BrandMark } from "../brand/BrandMark.jsx";
import { Wordmark } from "../brand/Wordmark.jsx";
import { EMAIL, EMAIL_2, PHONE, PHONE_TEL, instagramUrl, whatsapp } from "../../data/contact.js";
import { InstagramIcon } from "lucide-react";
import { WhatsAppIcon } from "../contact/SocialButtons.jsx";
import { NavLink } from "../ui/NavLink.jsx";
import { FOOTER_LINKS } from "../../data/navigation.js";
import { CONTAINER, FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
/**
 * Full-height site footer: links, contact e-mail, TD icon + outlined wordmark that glows burgundy on hover.
 */
export function Footer({ go }) {
  return (
    <footer className="tdp-foot tdp-glow relative overflow-hidden border-t border-white/10">
      <div className={`${CONTAINER} grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]`}>
        <div>
          <NavLink to="home" go={go} className="inline-block" aria-label="TheDevPers home">
            <Wordmark size={27} className="tdp-wordmark" />
          </NavLink>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
            Websites, apps and IT support for businesses that want to grow.
          </p>
          <p className="mt-4 text-sm text-[#FFFFFF]">
            <a href={`mailto:${EMAIL}`} className="tdp-hovercloth">
              {EMAIL}
            </a>
          </p>
          <p className="mt-1.5 text-sm text-[#FFFFFF]">
            <a href={`mailto:${EMAIL_2}`} className="tdp-hovercloth">
              {EMAIL_2}
            </a>
          </p>
          <p className="mt-1.5 text-sm text-[#FFFFFF]">
            <a href={PHONE_TEL} className="tdp-hovercloth">
              {PHONE}
            </a>
          </p>
          <p className="mt-4 flex gap-2.5">
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#25D366] hover:text-[#0b2e17]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            {instagramUrl() && (
              <a
                href={instagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#9B0B38] hover:bg-fabric hover:text-white"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h4 className="text-sm font-semibold text-[#FFFFFF]">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.slice(0, 4).map((t) => (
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
              {FOOTER_LINKS.slice(4).map((t) => (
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
              {[
                ["WhatsApp", whatsapp()],
                ["Instagram", instagramUrl()],
              ]
                .filter(([, href]) => href)
                .map(([t, href]) => (
                  <li key={t}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FFFFFF]"
                    >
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
          <BrandMark mono={true} className="tdp-footicon" />
          <span className="tdp-name">The Devpers</span>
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
