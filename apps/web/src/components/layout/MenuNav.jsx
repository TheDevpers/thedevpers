import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, InstagramIcon, XIcon } from "lucide-react";
import { EMAIL, EMAIL_2, PHONE, PHONE_TEL, instagramUrl, whatsapp } from "../../data/contact.js";
import { MENU_ITEMS } from "../../data/navigation.js";
import { pageHref } from "../../lib/router.js";
import { photo } from "../../sections/services/servicePhotos.js";
import { FONT_MONO } from "../../lib/theme.js";
import { WhatsAppIcon } from "../contact/SocialButtons.jsx";

/**
 * "Menu" button and the menu: a strip across the top of the screen that slides in from the
 * right. Each page name is set in big, plain letters (burgundy on hover). The page below is blurred and dimmed (click it to close). The TD logo stays
 * in its corner above the strip, with room kept for it.
 */
export function MenuNav({ page, go, hidden = false }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(null); // the page whose dropdown is open
  // mouse/trackpad: resting on a page name opens its dropdown (a short wait avoids flicker)
  const hoverT = useRef(0);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hoverTo = (to) => {
    if (!canHover) {
      return;
    }
    clearTimeout(hoverT.current);
    hoverT.current = setTimeout(() => setMore(to), 160);
  };
  useEffect(() => () => clearTimeout(hoverT.current), []);
  useEffect(() => setOpen(false), [page]);
  useEffect(() => {
    if (!open) {
      setMore(null);
    }
  }, [open]);
  // on small screens the dropdown may open below the fold: bring it into view
  useEffect(() => {
    if (!more) {
      return;
    }
    const el = document.getElementById("tdp-mn-more");
    const box = el?.closest(".tdp-mn");
    if (!el || !box) {
      return;
    }
    const reveal = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom > window.innerHeight) {
        box.scrollTo({ top: box.scrollTop + Math.min(r.top - 70, r.bottom - window.innerHeight + 12), behavior: "smooth" });
      }
    };
    // once the strip has finished opening (with a timer as a fallback)
    const onEnd = (ev) => ev.target === el && reveal();
    el.addEventListener("transitionend", onEnd);
    const id = setTimeout(reveal, 900);
    return () => {
      clearTimeout(id);
      el.removeEventListener("transitionend", onEnd);
    };
  }, [more]);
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
        className={`group fixed right-[max(1rem,env(safe-area-inset-right,0px))] top-[max(1rem,env(safe-area-inset-top,0px))] z-50 flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 hover:border-[#9B0B38] hover:bg-[#9B0B38] hover:bg-fabric hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6ECE7] sm:right-6 sm:top-6 ${hidden || open ? "pointer-events-none scale-75 opacity-0" : "opacity-100"}`}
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
        className={`tdp-mn fixed inset-x-0 top-0 z-[90] flex max-h-[100svh] flex-col overflow-y-auto tdp-glow-still text-white ${open ? "on" : ""}`}
      >
        {/* top row: room for the TD logo on the left, close on the right */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-black py-4 pl-[76px] pr-4 sm:py-5 sm:pl-[104px] sm:pr-6">
          <span className={`${FONT_MONO} text-[11px] uppercase tracking-[0.26em] text-white/45`}>Menu</span>
          <button
            type="button"
            tabIndex={t}
            onClick={() => setOpen(false)}
            className="group flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:border-[#9B0B38] hover:bg-[#9B0B38] hover:bg-fabric hover:text-white"
          >
            <XIcon
              className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90"
              strokeWidth={2.5}
            />
            Close
          </button>
        </div>

        {/* pages: big plain letters */}
        <nav className="px-4 pb-6 sm:px-6 sm:pb-8">
          <ul className="tdp-mn-row flex flex-wrap items-end gap-x-[clamp(1.2rem,2.6vw,3rem)] gap-y-3">
            {MENU_ITEMS.map((item, i) => {
              const here = page === item.to;
              return (
                <li
                  key={item.to}
                  className="tdp-mn-item flex items-start gap-2"
                  style={{ "--i": i }}
                  onMouseEnter={() => hoverTo(item.more ? item.to : null)}
                  onMouseLeave={() => clearTimeout(hoverT.current)}
                >
                  <a
                    href={pageHref(item.to)}
                    tabIndex={t}
                    onClick={(ev) => {
                      ev.preventDefault();
                      pick(item.to);
                    }}
                    aria-current={here ? "page" : undefined}
                    title={item.blurb}
                    className={`tdp-mn-link group relative flex items-start gap-1 text-left outline-none ${here ? "here" : ""}`}
                  >
                    <span className="tdp-mn-word">
                      {item.label}
                    </span>
                  </a>
                  {item.more && (
                    <button
                      type="button"
                      tabIndex={t}
                      onClick={() => setMore((m) => (m === item.to ? null : item.to))}
                      aria-expanded={more === item.to}
                      aria-controls="tdp-mn-more"
                      aria-label={`More about ${item.label}`}
                      className={`tdp-mn-drop ${more === item.to ? "on" : ""}`}
                    >
                      <ChevronDownIcon strokeWidth={2.5} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* dropdown: a second strip with two photos and what the page is about */}
        <div id="tdp-mn-more" className={`tdp-mn-more ${more ? "on" : ""}`} aria-hidden={!more}>
          <div className="tdp-mn-more-in">
            {MENU_ITEMS.filter((m) => m.more).map((m) => (
              <div key={m.to} className={`tdp-mn-panel ${more === m.to ? "on" : ""}`} aria-hidden={more !== m.to}>
                <img src={photo(m.more.photos[0])} alt="" className="tdp-mn-ph l" loading="lazy" draggable={false} />
                <div className="tdp-mn-copy">
                  <p className="tdp-mn-eyebrow">{m.label}</p>
                  <p className="tdp-mn-title">{m.more.title}</p>
                  <p className="tdp-mn-text">{m.more.text}</p>
                  <ul className="tdp-mn-points">
                    {m.more.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <a
                    href={pageHref(m.to)}
                    tabIndex={more === m.to ? 0 : -1}
                    onClick={(ev) => {
                      ev.preventDefault();
                      pick(m.to);
                    }}
                    className="tdp-mn-go"
                  >
                    Go to {m.label}
                    <span>
                      <ArrowRightIcon strokeWidth={2.5} />
                    </span>
                  </a>
                </div>
                <img src={photo(m.more.photos[1])} alt="" className="tdp-mn-ph r" loading="lazy" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        {/* contacts */}
        <div className="tdp-mn-foot flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 px-4 py-3.5 text-[13.5px] sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-white/75">
            <a href={`mailto:${EMAIL}`} tabIndex={t} className="tdp-hovercloth">
              {EMAIL}
            </a>
            <a href={`mailto:${EMAIL_2}`} tabIndex={t} className="tdp-hovercloth">
              {EMAIL_2}
            </a>
            <a href={PHONE_TEL} tabIndex={t} className="tdp-hovercloth">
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#9B0B38] hover:bg-fabric hover:text-white"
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
