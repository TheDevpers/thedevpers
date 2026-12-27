import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContactSheet } from "./components/contact/ContactSheet.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { HomeLogo } from "./components/layout/HomeLogo.jsx";
import { DevBot } from "./components/layout/DevBot.jsx";
import { Intro } from "./components/layout/Intro.jsx";
import { MenuNav } from "./components/layout/MenuNav.jsx";
import { PageCurtain } from "./components/layout/PageCurtain.jsx";
import { useStackedSections } from "./hooks/useStackedSections.js";
import { getPage as getPageFromHash, pageHref } from "./lib/router.js";
import { SEO, pageUrl } from "./data/seo.js";
import { HomePage } from "./pages/HomePage.jsx";
import { PackagesPage } from "./pages/PackagesPage.jsx";
import { PortfolioPage } from "./pages/PortfolioPage.jsx";
import { ProcessPage } from "./pages/ProcessPage.jsx";
import { TeamPage } from "./pages/TeamPage.jsx";
import { ServicesPage } from "./pages/ServicesPage.jsx";
/**
 * Root component: page switching (real addresses like /services/; #services from disk) with the curtain transition, menu, footer.
 * The home intro plays only on a fresh visit to the home page.
 */
export function App() {
  const [e, t] = useState(getPageFromHash);
  const [a, o] = useState(
    () => getPageFromHash() !== "home" || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [intro, setIntro] = useState(!a); // the loading screen (stays a moment longer than `a`)
  const r = useCallback(() => o(true), []);
  // Leaving Home before its intro finishes: show the logo and menu anyway.
  useEffect(() => {
    if (e !== "home") {
      o(true);
      setIntro(false);
    }
  }, [e]);
  // Home's dark sections have the loading screen's colour (burgundy.css)
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("tdp-athome", e === "home");
  }, [e]);
  useStackedSections(e);
  // each page's own title, description and canonical address (for search engines and tabs)
  useEffect(() => {
    const m = SEO[e] ?? SEO.home;
    document.title = m.title;
    const set = (sel, attr, val) => document.querySelector(sel)?.setAttribute(attr, val);
    set('meta[name="description"]', "content", m.description);
    set('link[rel="canonical"]', "href", pageUrl(e));
    set('meta[property="og:title"]', "content", m.title);
    set('meta[property="og:description"]', "content", m.description);
    set('meta[property="og:url"]', "content", pageUrl(e));
  }, [e]);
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
      window.dispatchEvent(new Event("tdp:leave")); // stops a page that is still gliding
      const h = () => {
        t(v);
        try {
          window.history.pushState(null, "", pageHref(v));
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
    <div className="min-h-screen overflow-x-clip tdp-glow font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] text-[#F4F4F5] antialiased selection:bg-[#DDF0EF]/40 selection:text-white">
      {/* phones: soft blur behind the logo + menu so content never collides with them */}
      <div aria-hidden="true" className="tdp-topfade" />
      <HomeLogo go={g} hidden={!a} />
      <MenuNav page={e} go={g} hidden={!a} />
      <DevBot go={g} hidden={!a} />
      <main data-stack="" className="relative z-[1]" key={e}>
        {/* pages whose design has no visible main heading still get one for search engines and screen readers */}
        {e === "contact" && <h1 className="sr-only">{SEO[e].heading}</h1>}
        {
          {
            home: <HomePage go={g} contactWith={c} playIntro={!a} />,
            services: <ServicesPage go={g} contactWith={c} />,
            works: <PortfolioPage go={g} contactWith={c} />,
            process: <ProcessPage go={g} />,
            packages: <PackagesPage go={g} contactWith={c} />,
            about: <TeamPage go={g} contactWith={c} />,
            contact: <ContactSheet go={g} full={true} prefill={u} />,
          }[e]
        }
      </main>
      <div className="relative z-[1]">
        <Footer go={g} />
      </div>
      {intro && e === "home" && <Intro onDone={r} />}
      <PageCurtain phase={l} />
    </div>
  );
}
