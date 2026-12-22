import { useCallback, useEffect, useRef, useState } from "react";
import { ContactSheet } from "./components/contact/ContactSheet.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { HomeLogo } from "./components/layout/HomeLogo.jsx";
import { MenuNav } from "./components/layout/MenuNav.jsx";
import { BrandCursor } from "./components/ui/BrandCursor.jsx";
import { PageCurtain } from "./components/layout/PageCurtain.jsx";
import { useStackedSections } from "./hooks/useStackedSections.js";
import { getPageFromHash } from "./lib/router.js";
import { HomePage } from "./pages/HomePage.jsx";
import { PackagesPage } from "./pages/PackagesPage.jsx";
import { PortfolioPage } from "./pages/PortfolioPage.jsx";
import { ProcessPage } from "./pages/ProcessPage.jsx";
import { TeamPage } from "./pages/TeamPage.jsx";
import { ServicesPage } from "./pages/ServicesPage.jsx";
/**
 * Root component: hash-based page switching with the curtain transition, menu, footer.
 * The home intro plays only on a fresh visit to the home page.
 */
export function App() {
  const [e, t] = useState(getPageFromHash);
  const [a, o] = useState(
    () => getPageFromHash() !== "home" || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const r = useCallback(() => o(true), []);
  // Leaving Home before its intro finishes: show the logo and menu anyway.
  useEffect(() => {
    if (e !== "home") {
      o(true);
    }
  }, [e]);
  useStackedSections(e);
  const [l, s] = useState(null);
  const [u, i] = useState(null);
  const d = useRef(false);
  useEffect(() => {
    const v = () => t(getPageFromHash());
    window.addEventListener("popstate", v);
    window.addEventListener("hashchange", v);
    return () => {
      window.removeEventListener("popstate", v);
      window.removeEventListener("hashchange", v);
    };
  }, []);
  const g = useCallback(
    (v) => {
      if (v === e) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
        return;
      }
      if (d.current) {
        return;
      }
      const h = () => {
        t(v);
        try {
          window.history.pushState(null, "", `#${v}`);
        } catch {}
        window.scrollTo(0, 0);
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        h();
        return;
      }
      d.current = true;
      s("in");
      setTimeout(() => {
        h();
        s("out");
        setTimeout(() => {
          s(null);
          d.current = false;
        }, 980);
      }, 790);
    },
    [e],
  );
  const c = useCallback(
    (v) => {
      i({
        ...v,
        at: Date.now(),
      });
      g("contact");
    },
    [g],
  );
  return (
    <div className="min-h-screen overflow-x-clip bg-[#040506] font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] text-[#F4F4F5] antialiased selection:bg-[#DDF0EF]/40 selection:text-white">
      {/* phones: soft blur behind the logo + menu so content never collides with them */}
      <div aria-hidden="true" className="tdp-topfade" />
      <HomeLogo go={g} hidden={!a} />
      <MenuNav page={e} go={g} hidden={!a} />
      <BrandCursor />
      <main data-stack="" className="relative z-[1]" key={e}>
        {
          {
            home: <HomePage go={g} contactWith={c} playIntro={!a} onIntroDone={r} />,
            services: <ServicesPage go={g} contactWith={c} />,
            works: <PortfolioPage go={g} contactWith={c} />,
            process: <ProcessPage go={g} />,
            packages: <PackagesPage go={g} contactWith={c} />,
            team: <TeamPage />,
            contact: <ContactSheet go={g} full={true} prefill={u} />,
          }[e]
        }
      </main>
      <div className="relative z-[1]">
        <Footer go={g} />
      </div>
      <PageCurtain phase={l} />
    </div>
  );
}
