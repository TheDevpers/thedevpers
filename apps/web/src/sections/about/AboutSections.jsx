import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon, Code2, Megaphone, Palette, ShieldCheck } from "lucide-react";
import { VALUES } from "../../data/home.js";
import { TESTIMONIALS } from "../../data/testimonials.js";
import { DevHost } from "../../components/dev/DevHost.jsx";
import { DevWalk } from "../../components/dev/DevWalk.jsx";
import { pageHref } from "../../lib/router.js";

/** Adds "in" to every [data-rv] inside the section once it scrolls into view. */
export function useReveal() {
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
          About us
        </p>
        <h1 id="tdp-ab-h1" className="tdp-ab-h1" data-rv="">
          We are{" "}
          <b className="tdp-name">
            The Dev<span className="tdp-name-tint">pers</span>.
          </b>{" "}
          <span className="tdp-ab-sub">
            Creative thinking. Thoughtful design. Technology that brings ideas to life.
          </span>
        </h1>
        <p className="tdp-ab-lead" data-rv="">
          The Devpers brings creative and technical disciplines together to build brands and digital
          experiences that work as one. The goal is simple: understand the business, think carefully about the
          solution and create something that serves a real purpose.
        </p>
        <DevWalk
          className="tdp-ab-walk"
          size={(w) => (w < 700 ? 0.27 : 0.34)}
          lines={[
            "I am Dev. I work here too!",
            "Code, create, elevate. And I roll the ball.",
            "Scroll down to meet the team.",
            "Click me, I like to jump.",
          ]}
        />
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
    icon: Palette,
    title: "Design & brand",
    text: "Logos, brand identities and UI/UX that make a business look as good as it is.",
    tags: ["UI/UX", "Logos", "Branding", "Motion & video"],
  },
  {
    icon: Code2,
    title: "Build",
    text: "Business websites, web apps, online stores and mobile apps that are fast and easy to use.",
    tags: ["Websites", "Web apps", "Online stores", "Mobile apps"],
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
    text: "Cybersecurity, cloud and hosting that keep your business safe and online.",
    tags: ["Cybersecurity", "Cloud", "Hosting", "Support"],
  },
];

/** Our story, and what comes out of it: four pillars. */
export function AboutWhatWeDo({ go }) {
  const ref = useReveal();
  return (
    <section ref={ref} className="tdp-ab tdp-ab-do" aria-labelledby="tdp-ab-do">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            Our story
          </p>
          <h2 id="tdp-ab-do" className="tdp-ab-h2" data-rv="">
            The reason <span>behind the work.</span>
          </h2>
          <div className="tdp-ab-copy" data-rv="">
            <p>
              Your customers see your brand and your website in the same minute. If the two don&rsquo;t match,
              they stop and wonder.
            </p>
            <p>
              Too often, branding, design and development happen separately. The result can feel disconnected:
              a brand that looks one way and a website that communicates something else.
            </p>
            <p>
              The Devpers, a brand and web company from Nepal, was built around a different idea: creative
              direction and technical execution should work together from the beginning.
            </p>
            <p>
              That is why every project begins with the same question: what should people know this business
              for? The answer guides the logo, the words, the pages and the code.
            </p>
          </div>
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

const PRINCIPLES = [
  { title: "Clarity", text: "Make the complex easier to understand, for you and for your customers." },
  { title: "Purpose", text: "Every decision should solve a real problem. If it has no reason, it goes." },
  { title: "Consistency", text: "Create connected experiences, so everything feels like the same business." },
  { title: "Craft", text: "Pay attention to the details: speed, spelling, small screens, every button." },
  { title: "Collaboration", text: "Build through clear communication with the people who do the work." },
];

/** What we believe, and our five principles on a dotted line. */
export function AboutBrand() {
  const ref = useReveal();
  return (
    <section ref={ref} className="tdp-ab tdp-ab-brand" aria-labelledby="tdp-ab-brand">
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            Our principles
          </p>
          <h2 id="tdp-ab-brand" className="tdp-ab-h2" data-rv="">
            Good design should have a reason. <span>Good technology should have a purpose.</span>
          </h2>
          <div className="tdp-ab-copy" data-rv="">
            <p>Nothing here is created just because it looks impressive or uses the latest technology.</p>
            <p>
              Every decision should serve a purpose, whether that&rsquo;s helping a business communicate more
              clearly, making a website easier to use or creating a stronger experience for its customers.
            </p>
          </div>
        </div>
        <ol className="tdp-ab-steps">
          {PRINCIPLES.map((s, i) => (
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
            Businesses The Devpers <span>has worked with.</span>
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

/** The end of the page: Dev and two buttons. He is glad when the mouse is on one of them. */
export function AboutEnd({ go }) {
  const ref = useReveal();
  const dev = useRef(null);
  const glad = () => dev.current.do("cheer");
  return (
    <section ref={ref} className="tdp-ab tdp-ab-end" aria-label="Start a project">
      <div className="tdp-ab-wrap">
        <DevHost
          api={dev}
          className="tdp-ab-dev"
          size={0.36}
          hello="So, what is your story?"
          lines={["I like you already!", "My team is nice too. Write to them!", "Ready to build something?"]}
        />
        <div className="tdp-ab-cta" data-rv="">
          <div>
            <h2>
              Let&rsquo;s make something <span>meaningful.</span>
            </h2>
            <p>
              If you believe your business deserves a more thoughtful brand and digital experience, share what
              you&rsquo;re planning.
            </p>
          </div>
          <div className="tdp-ab-ctabtns" onMouseEnter={glad}>
            <PageLink to="contact" go={go} className="tdp-ab-btn">
              Work with us
              <span>
                <ArrowRightIcon strokeWidth={2.5} />
              </span>
            </PageLink>
            <PageLink to="works" go={go} className="tdp-ab-btn ghost">
              Explore our work
            </PageLink>
          </div>
        </div>
      </div>
    </section>
  );
}
