import { useCallback, useEffect, useRef, useState } from "react";
import { ContactSheet } from "./components/contact/ContactSheet.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { HomeLogo } from "./components/layout/HomeLogo.jsx";
import { DevBot } from "./components/layout/DevBot.jsx";
import { Intro } from "./components/layout/Intro.jsx";
import { MenuNav } from "./components/layout/MenuNav.jsx";
import { LIFT, PageCurtain, REST, SWAP } from "./components/layout/PageCurtain.jsx";
import { useStackedSections } from "./hooks/useStackedSections.js";
import { getPage as getPageFromHash, pageHref } from "./lib/router.js";
import { SEO, pageUrl, postSeo } from "./data/seo.js";
import { postOf } from "./data/journal.js";
import { ArticlePage } from "./pages/ArticlePage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { JournalPage } from "./pages/JournalPage.jsx";
import { LegalPage } from "./pages/LegalPage.jsx";
import { PackagesPage } from "./pages/PackagesPage.jsx";
import { PortfolioPage } from "./pages/PortfolioPage.jsx";
import { TeamPage } from "./pages/TeamPage.jsx";
import { ServicesPage } from "./pages/ServicesPage.jsx";
/** Is the visitor looking at a white part of the page? (the middle of the screen decides) */
function onWhite() {
  const main = document.querySelector("main[data-stack]");
  const x = window.innerWidth / 2;
  const at = [0.35, 0.5, 0.65].map((y) =>
    document
      .elementsFromPoint(x, window.innerHeight * y)
      .find((el) => main.contains(el) || el.closest(".tdp-foot")),
  );
  return at.filter((el) => el?.closest("[data-light]")).length > 1;
}

/**
 * Root component: page switching (real addresses like /services/; #services from disk) with the curtain transition, menu, footer.
 * The home intro plays only on a fresh visit to the home page.
 */
export function App() {
  const [e, t] = useState(getPageFromHash);
  const post = postOf(e);
  const section = e.split("/")[0]; // "journal" for its articles too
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
  useStackedSections(e);
  // each page's own title, description and canonical address (for search engines and tabs)
  useEffect(() => {
    const article = postOf(e);
    const m = article ? postSeo(article) : (SEO[e] ?? SEO.home);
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
  /** The change from this page to `to` behind the curtain; `swap` puts the new page in place. */
  const travel = useCallback(
    (to, swap) => {
      window.dispatchEvent(new Event("tdp:leave")); // stops a page that is still gliding
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        swap();
        return;
      }
      d.current = true;
      s({ from: e, to, white: !onWhite() });
      setTimeout(() => {
        swap();
        // two frames later the new page is built and drawn, however long that took (Home is a big one)
        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            setTimeout(() => {
              s((trip) => ({ ...trip, lift: true }));
              setTimeout(() => {
                s(null);
                d.current = false;
              }, LIFT);
            }, REST),
          ),
        );
      }, SWAP);
    },
    [e],
  );
  // the browser's own back and forward buttons: the same change, back to where the visitor was
  useEffect(() => {
    const v = (ev) => {
      const to = getPageFromHash();
      if (d.current || to === e) {
        return; // a running change reads the address itself when it swaps
      }
      const y = ev.state?.y ?? 0;
      travel(to, () => {
        t(getPageFromHash());
        setTimeout(() => window.scrollTo({ top: y, behavior: "instant" }), 60);
      });
    };
    window.addEventListener("popstate", v);
    window.addEventListener("hashchange", v);
    return () => {
      window.removeEventListener("popstate", v);
      window.removeEventListener("hashchange", v);
    };
  }, [e, travel]);
  // we scroll ourselves (or the old page would jump before the curtain); a reload keeps its place
  useEffect(() => {
    const by = (mode) => () => (window.history.scrollRestoration = mode);
    const auto = by("auto");
    by("manual")();
    window.addEventListener("pagehide", auto);
    return () => {
      window.removeEventListener("pagehide", auto);
      auto();
    };
  }, []);
  const g = useCallback(
    (v, part) => {
      const show = (behavior) => document.getElementById(part)?.scrollIntoView({ behavior });
      if (v === e) {
        if (part) {
          show("smooth");
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      if (d.current) {
        return;
      }
      travel(v, () => {
        try {
          window.history.replaceState({ y: window.scrollY }, "");
          window.history.pushState(null, "", pageHref(v));
        } catch {
          /* opened from disk in a strict browser: the address just stays */
        }
        t(v);
        window.scrollTo({ top: 0, behavior: "instant" });
        if (part) {
          setTimeout(() => show("instant"), 80); // the new page is in place, still behind the curtain
        }
      });
    },
    [e, travel],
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
      <MenuNav page={section} go={g} hidden={!a} />
      <DevBot page={e} go={g} contactWith={c} hidden={!a} />
      <main data-stack="" className="relative z-[1]" key={e}>
        {/* pages whose design has no visible main heading still get one for search engines and screen readers */}
        {e === "contact" && <h1 className="sr-only">{SEO[e].heading}</h1>}
        {
          {
            home: <HomePage go={g} contactWith={c} playIntro={!a} />,
            services: <ServicesPage go={g} contactWith={c} />,
            works: <PortfolioPage go={g} contactWith={c} />,
            packages: <PackagesPage go={g} contactWith={c} />,
            about: <TeamPage go={g} contactWith={c} />,
            contact: <ContactSheet go={g} full={true} prefill={u} />,
            privacy: <LegalPage page="privacy" go={g} />,
            terms: <LegalPage page="terms" go={g} />,
            journal: post ? <ArticlePage post={post} go={g} /> : <JournalPage go={g} />,
          }[section]
        }
      </main>
      <div className="relative z-[1]">
        <Footer go={g} />
      </div>
      {intro && e === "home" && <Intro onDone={r} />}
      <PageCurtain trip={l} />
    </div>
  );
}
