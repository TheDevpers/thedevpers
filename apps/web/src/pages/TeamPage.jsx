import { useEffect, useState } from "react";
import {
  AboutBrand,
  AboutEnd,
  AboutIntro,
  AboutStories,
  AboutWhatWeDo,
} from "../sections/about/AboutSections.jsx";
import { ClientTestimonials } from "../sections/portfolio/ClientTestimonials.jsx";
import { TestimonialModal } from "../sections/portfolio/TestimonialModal.jsx";
import { TeamDiagram } from "../sections/team/TeamDiagram.jsx";

/** The parts of the About page, in order: the list on the left jumps to them. */
const PARTS = [
  { id: "about-us", label: "About us" },
  { id: "the-team", label: "The team" },
  { id: "our-stories", label: "Our stories" },
  { id: "client-testimonials", label: "Client testimonials" },
];

/** Other pages ask to open a client's testimonial here (e.g. a click on the Works ring). */
export const OPEN_TESTIMONIAL_KEY = "tdp-open-testimonial";

/**
 * About us: a list of titles on the left (a bar along the top on smaller screens) and,
 * on plain black, who we are, the team, our stories and client testimonials.
 */
export function TeamPage({ go, contactWith }) {
  const [here, setHere] = useState(PARTS[0].id);
  const [open, setOpen] = useState(null);

  // which part is on screen
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = PARTS[0].id;
      PARTS.forEach((p) => {
        const el = document.getElementById(p.id);
        if (el && el.getBoundingClientRect().top <= line) {
          cur = p.id;
        }
      });
      setHere(cur);
    };
    const on = () => {
      raf ||= requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  // the bar of titles (smaller screens) scrolls sideways to keep the current one in view
  useEffect(() => {
    const nav = document.querySelector(".tdp-abx-nav");
    const a = nav?.querySelector("a.on");
    if (nav && a && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: Math.max(0, a.offsetLeft - 16), behavior: "smooth" });
    }
  }, [here]);

  // arriving from another page to see one client's testimonial
  useEffect(() => {
    const want = sessionStorage.getItem(OPEN_TESTIMONIAL_KEY);
    if (want === null) {
      return;
    }
    sessionStorage.removeItem(OPEN_TESTIMONIAL_KEY);
    const id = setTimeout(() => {
      document.getElementById("client-testimonials")?.scrollIntoView();
      setOpen(Number(want));
    }, 250);
    return () => clearTimeout(id);
  }, []);

  const jump = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="tdp-abx tdp-glow">
      <nav className="tdp-abx-nav" aria-label="On this page">
        <ol>
          {PARTS.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                onClick={jump(p.id)}
                className={here === p.id ? "on" : ""}
                aria-current={here === p.id ? "true" : undefined}
              >
                <span className="n">0{i + 1}</span>
                {p.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="tdp-abx-main">
        <div id="about-us" className="tdp-abx-part">
          <AboutIntro />
          <AboutWhatWeDo go={go} />
          <AboutBrand />
        </div>
        <div id="the-team" className="tdp-abx-part">
          <TeamDiagram />
        </div>
        <div id="our-stories" className="tdp-abx-part">
          <AboutStories go={go} />
        </div>
        <div id="client-testimonials" className="tdp-abx-part">
          <ClientTestimonials
            onOpen={setOpen}
            eyebrow="Client testimonials"
            className="tdp-abx-tm relative pb-24 pt-24 text-white sm:pt-28"
          />
        </div>
        <div className="tdp-abx-part">
          <AboutEnd go={go} />
        </div>
      </div>

      {open !== null && (
        <TestimonialModal
          index={open}
          onClose={() => setOpen(null)}
          onPick={setOpen}
          contactWith={contactWith}
        />
      )}
    </div>
  );
}
