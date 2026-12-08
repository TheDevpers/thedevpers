import { Fragment, useEffect, useState } from "react";
import { InstagramIcon, XIcon } from "lucide-react";
import { EMAIL, PHONE, PHONE_TEL, instagramUrl, whatsapp } from "../../data/contact.js";
import { MENU_ITEMS } from "../../data/navigation.js";
import { FONT_MONO } from "../../lib/theme.js";
import { photo } from "../../sections/services/servicePhotos.js";
import { WhatsAppIcon } from "../contact/SocialButtons.jsx";

/**
 * "Menu" button and the menu: a strip across the top of the screen that slides in from the
 * right. Each page name is set in big letters filled with a photo (the picture shows through
 * the letters). The page below is blurred and dimmed (click it to close). The TD logo stays
 * in its corner above the strip, with room kept for it.
 */
export function MenuNav({ page, go, hidden = false }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [page]);
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("tdp-menu-open", open);
    if (!open) {
      return;
    }
    html.style.overflow = "hidden";
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      html.style.overflow = "";
      html.classList.remove("tdp-menu-open");
      window.removeEventListener("keydown", k);
    };
  }, [open]);
  const pick = (to) => {
    setOpen(false);
    go(to);
  };
  const t = open ? 0 : -1;

  return (
    <Fragment>
      <button
        type="button"
        data-menu-ui=""
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className={`group fixed right-[max(1rem,env(safe-area-inset-right,0px))] top-[max(1rem,env(safe-area-inset-top,0px))] z-50 flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 hover:border-[#FF7A1A]/60 hover:bg-[#FF7A1A]/15 hover:text-[#FFB27A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A1A] sm:right-6 sm:top-6 ${hidden || open ? "pointer-events-none scale-75 opacity-0" : "opacity-100"}`}
      >
        Menu
      </button>

      {/* blurred page behind (click to close) */}
      <div
        data-menu-ui=""
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`tdp-mn-veil fixed inset-0 z-[88] ${open ? "on" : ""}`}
      />

      {/* the menu: a strip across the top that slides in from the right */}
      <div
        data-menu-ui=""
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`tdp-mn fixed inset-x-0 top-0 z-[90] flex max-h-[100svh] flex-col overflow-y-auto bg-[#0c0c0e] text-white ${open ? "on" : ""}`}
      >
        {/* top row: room for the TD logo on the left, close on the right */}
        <div className="flex items-center justify-between gap-4 py-4 pl-[76px] pr-4 sm:py-5 sm:pl-[104px] sm:pr-6">
          <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.26em] text-white/45`}>Menu</span>
          <button
            type="button"
            tabIndex={t}
            onClick={() => setOpen(false)}
            className="group flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:border-[#FF7A1A] hover:text-[#FFB27A]"
          >
            <XIcon
              className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90"
              strokeWidth={2.5}
            />
            Close
          </button>
        </div>

        {/* pages: big letters filled with a photo */}
        <nav className="px-4 pb-6 sm:px-6 sm:pb-8">
          <ul className="tdp-mn-row flex flex-wrap items-end gap-x-[clamp(1.2rem,2.6vw,3rem)] gap-y-3">
            {MENU_ITEMS.map((item, i) => {
              const here = page === item.to;
              return (
                <li key={item.to} className="tdp-mn-item" style={{ "--i": i }}>
                  <button
                    type="button"
                    tabIndex={t}
                    onClick={() => pick(item.to)}
                    aria-current={here ? "page" : undefined}
                    title={item.blurb}
                    className={`tdp-mn-link group relative flex items-start gap-1 text-left outline-none ${here ? "here" : ""}`}
                  >
                    <span className="tdp-mn-word" style={{ backgroundImage: `url(${photo(item.photo)})` }}>
                      {item.label}
                    </span>
                    {item.count && (
                      <span className={`${FONT_MONO} mt-1 text-[11px] text-[#FFB27A]`}>({item.count})</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* contacts */}
        <div className="tdp-mn-foot flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 px-4 py-3.5 text-[13.5px] sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-white/75">
            <a href={`mailto:${EMAIL}`} tabIndex={t} className="hover:text-[#FF7A1A]">
              {EMAIL}
            </a>
            <a href={PHONE_TEL} tabIndex={t} className="hover:text-[#FF7A1A]">
              {PHONE}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={t}
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#25D366] hover:text-[#0b2e17]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            {instagramUrl() && (
              <a
                href={instagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={t}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#FF7A1A] hover:text-[#121214]"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
}
