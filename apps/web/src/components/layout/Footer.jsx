import { Wordmark } from "../brand/Wordmark.jsx";
import { EMAIL, EMAIL_2, instagramUrl, whatsapp } from "../../data/contact.js";
import { InstagramIcon } from "lucide-react";
import { WhatsAppIcon } from "../contact/SocialButtons.jsx";
import { FooterMark } from "./FooterMark.jsx";
import { Phones } from "../ui/Phones.jsx";
import { NavLink } from "../ui/NavLink.jsx";
import { FOOTER_LINKS, LEGAL_LINKS } from "../../data/navigation.js";
import { SERVICE_GROUPS } from "../../data/serviceGroups.js";
import { CONTAINER } from "../../lib/theme.js";
/**
 * Full-height site footer: links, contact e-mail, and the big outlined name with Dev and the ball on it (FooterMark).
 */
export function Footer({ go }) {
  return (
    <footer className="tdp-foot tdp-glow relative overflow-hidden border-t border-white/10">
      <div className={`${CONTAINER} grid gap-8 lg:gap-12 lg:grid-cols-[1.2fr_2fr]`}>
        <div>
          <NavLink to="home" go={go} className="inline-block" aria-label="TheDevPers home">
            <Wordmark size={27} className="tdp-wordmark" />
          </NavLink>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A1A1AA]">
            The Devpers brings brand strategy, creative thinking and technology together to help businesses
            build meaningful digital experiences.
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
            <Phones className="tdp-hovercloth" />
          </p>
          <p className="mt-4 hidden gap-2.5 sm:flex">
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#9B0B38] hover:text-white"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            )}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          <div>
            <h4 className="text-sm font-semibold text-[#FFFFFF]">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((t) => (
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
            <h4 className="text-sm font-semibold text-[#FFFFFF]">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_GROUPS.map((t) => (
                <li key={t.id}>
                  <NavLink
                    to="services"
                    part={t.id}
                    go={go}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-[#FFFFFF]"
                  >
                    {t.name}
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
      <FooterMark />
      <div className="border-t border-white/5">
        <div
          className={`${CONTAINER} flex flex-col items-center justify-between gap-2 py-4 text-xs text-[#A1A1AA] sm:flex-row`}
        >
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            <span className="w-full text-center sm:w-auto">
              © {new Date().getFullYear()} The Devpers. All rights reserved.
            </span>
            {LEGAL_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} go={go} className="py-1 underline-offset-4 hover:underline">
                {l.label}
              </NavLink>
            ))}
          </p>
          <span className="text-sm text-white">Brand and website, built as one.</span>
        </div>
      </div>
    </footer>
  );
}
