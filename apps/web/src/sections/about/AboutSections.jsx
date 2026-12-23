import { useEffect, useRef, useState } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  PlusIcon,
  Code2,
  Megaphone,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { VALUES } from "../../data/home.js";
import { FAQ } from "../../data/faq.js";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { pageHref } from "../../lib/router.js";

/** Adds "in" to every [data-rv] inside the section once it scrolls into view. */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current ? [...ref.current.querySelectorAll("[data-rv]")] : [];
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/** A link to another page that switches pages in the app (and is a real link for Google). */
function PageLink({ to, go, className, children }) {
  return (
    <a
      href={pageHref(to)}
      onClick={(e) => {
        e.preventDefault();
        go?.(to);
      }}
      className={className}
    >
      {children}
    </a>
  );
}

/** About us, first screen: who we are. */
export function AboutIntro() {
  const ref = useReveal();
  return (
    <section ref={ref} className="tdp-ab tdp-ab-intro" aria-labelledby="tdp-ab-h1">
      <div className="tdp-ab-wrap">
        <p className="tdp-ab-eyebrow" data-rv="">
          About us · Who we are
        </p>
        <h1 id="tdp-ab-h1" className="tdp-ab-h1" data-rv="">
          We are <b className="tdp-name">The Dev<span className="tdp-name-tint">pers</span>.</b> <span>One team for everything tech.</span>
        </h1>
        <p className="tdp-ab-lead" data-rv="">
          A web and digital agency from Nepal. We design, build, market and protect businesses online, so
          owners can focus on running the business while we look after everything tech.
        </p>
        <ol className="tdp-ab-values">
          {VALUES.map((v, i) => (
            <li key={v.word} data-rv="" style={{ "--d": `${0.15 + i * 0.12}s` }}>
              <span className="n">0{i + 1}</span>
              <b>{v.word}</b>
              <span className="t">{v.desc}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    icon: Code2,
    title: "Build",
    text: "Business websites, web apps, online stores and mobile apps that are fast and easy to use.",
    tags: ["Websites", "Web apps", "Online stores", "Mobile apps"],
  },
  {
    icon: Palette,
    title: "Design & brand",
    text: "Logos, brand identities and UI/UX that make a business look as good as it is.",
    tags: ["UI/UX", "Logos", "Branding", "Motion & video"],
  },
  {
    icon: Megaphone,
    title: "Grow",
    text: "Digital marketing, SEO and content that bring the right customers to your door.",
    tags: ["Social media", "SEO", "Ads", "Content"],
  },
  {
    icon: ShieldCheck,
    title: "Protect",
    text: "Cyber security, cloud and hosting that keep your business safe and online.",
    tags: ["Cyber security", "Cloud", "Hosting", "Support"],
  },
];

/** What we do: four pillars. */
export function AboutWhatWeDo({ go }) {
  const ref = useReveal();
  return (
    <section ref={ref} className="tdp-ab tdp-ab-do" aria-labelledby="tdp-ab-do">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            What we do
          </p>
          <h2 id="tdp-ab-do" className="tdp-ab-h2" data-rv="">
            Build it, brand it, <span>grow it, protect it.</span>
          </h2>
        </div>
        <div className="tdp-ab-pillars">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <article key={p.title} className="tdp-ab-pillar" data-rv="" style={{ "--d": `${i * 0.1}s` }}>
                <span className="tdp-ab-picon">
                  <Icon strokeWidth={1.8} />
                </span>
                <span className="tdp-ab-pn">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul>
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <div data-rv="">
          <PageLink to="services" go={go} className="tdp-ab-btn">
            See all services
            <span>
              <ArrowRightIcon strokeWidth={2.5} />
            </span>
          </PageLink>
        </div>
      </div>
    </section>
  );
}

const BRAND_STEPS = [
  {
    title: "Listen",
    text: "We learn your business, your customers and the story only you can tell.",
  },
  {
    title: "Find the voice",
    text: "Name, logo, colours and words that sound like you and stand out from the rest.",
  },
  {
    title: "Design & build",
    text: "The brand comes to life across your website, social media and print.",
  },
  {
    title: "Launch & stay consistent",
    text: "We keep the look and voice the same everywhere, post after post, year after year.",
  },
];

/** How we build brands: four steps on a dotted line. */
export function AboutBrand() {
  const ref = useReveal();
  return (
    <section ref={ref} className="tdp-ab tdp-ab-brand" aria-labelledby="tdp-ab-brand">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            How we build brands
          </p>
          <h2 id="tdp-ab-brand" className="tdp-ab-h2" data-rv="">
            Every brand has a story. <span>We help you tell it.</span>
          </h2>
        </div>
        <ol className="tdp-ab-steps">
          {BRAND_STEPS.map((s, i) => (
            <li key={s.title} data-rv="" style={{ "--d": `${i * 0.14}s` }}>
              <span className="tdp-ab-dot">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Real client projects and what we did for them. */
const STORY_PICK = ["Bathnroom", "Herbsteak", "Lalit Clothing Brand", "Paperwork"];

export function AboutStories({ go }) {
  const ref = useReveal();
  const stories = STORY_PICK.map((n) => TESTIMONIALS.find((t) => t.name === n)).filter(Boolean);
  return (
    <section ref={ref} className="tdp-ab tdp-ab-stories" aria-labelledby="tdp-ab-stories">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            Brand stories
          </p>
          <h2 id="tdp-ab-stories" className="tdp-ab-h2" data-rv="">
            Businesses we have helped <span>tell their story.</span>
          </h2>
        </div>
        <div className="tdp-ab-cards">
          {stories.map((t, i) => (
            <PageLink key={t.name} to="works" go={go} className="tdp-ab-card">
              <span data-rv="" style={{ "--d": `${i * 0.1}s` }} className="tdp-ab-cardin">
                <span className="tdp-ab-cardtop">
                  <span className="tdp-ab-initial">{t.name[0]}</span>
                  <ArrowUpRightIcon className="tdp-ab-cardgo" />
                </span>
                <h3>{t.name}</h3>
                <span className="tdp-ab-kind">
                  {t.service} · {t.kind}
                </span>
                <p>{t.story}</p>
                {t.quote && <blockquote>“{t.quote}”</blockquote>}
              </span>
            </PageLink>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Q&A: what clients usually ask; an answer opens only when its question is clicked (one at a time). */
export function AboutFAQ({ go }) {
  const ref = useReveal();
  const [open, setOpen] = useState(-1); // all closed until a question is clicked
  return (
    <section ref={ref} className="tdp-ab tdp-ab-faq" aria-labelledby="tdp-ab-faq">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            Q&amp;A
          </p>
          <h2 id="tdp-ab-faq" className="tdp-ab-h2" data-rv="">
            Questions clients ask us <span>before they start.</span>
          </h2>
        </div>
        <ul className="tdp-ab-faqlist">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              // open/closed is an attribute, not a class: the class list also holds the scroll fade-in ("in")
              <li key={f.q} data-open={on ? "true" : "false"} data-rv="" style={{ "--d": `${Math.min(i, 5) * 0.06}s` }}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`tdp-faq-${i}`}
                    id={`tdp-faqq-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                  >
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="q">{f.q}</span>
                    <span className="i" aria-hidden="true">
                      <PlusIcon strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div id={`tdp-faq-${i}`} role="region" aria-labelledby={`tdp-faqq-${i}`} className="tdp-ab-ans">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="tdp-ab-cta" data-rv="">
          <p>
            Have a story to tell? <span>Let's build your brand.</span>
          </p>
          <div className="tdp-ab-ctabtns">
            <PageLink to="contact" go={go} className="tdp-ab-btn">
              Start a project
              <span>
                <ArrowRightIcon strokeWidth={2.5} />
              </span>
            </PageLink>
            <PageLink to="works" go={go} className="tdp-ab-btn ghost">
              See our work
            </PageLink>
          </div>
        </div>
      </div>
    </section>
  );
}
