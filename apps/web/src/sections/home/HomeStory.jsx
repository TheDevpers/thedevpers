import { Fragment, useRef } from "react";
import { ArrowRightIcon } from "lucide-react";
import sitePhone from "../../assets/images/home/bathnroom-phone.webp";
import siteComputer from "../../assets/images/home/bathnroom-computer.webp";
import { whatsapp } from "../../data/contact.js";
import { PROCESS_STEPS } from "../../data/process.js";
import { RECENT_WORKS, RECENT_WORK_IMAGES, linkLabel, projectLink } from "../../data/projects.js";
import { SERVICES } from "../../data/services.js";
import { pageHref } from "../../lib/router.js";
import { Ball, Disc, Pinwheel, Plane, Ring, Stage, Tube } from "./story/art.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";

/** Shorthand for a scene that follows the scroll from `start` to `end`. */
const follow = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6 });

/* ---------- who we are: brackets, then a ball through a ring ---------- */

// what we do, in keywords only
const CRAFT = [
  ["Code", "Websites", "Web apps", "Mobile apps", "Online stores"],
  ["Create", "Brand identity", "Logos", "UI/UX", "Video"],
  ["Elevate", "SEO", "Social media", "Security", "Hosting"],
];
const THROUGH = "M20 60C120 130 200 210 300 300S470 470 640 520";

function About({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: follow(q(".hs-tag")[0], "top 98%", "top 55%") })
      .from(q(".hs-tag b:first-child"), { x: () => q(".hs-tag")[0].offsetWidth * 0.44 }, 0)
      .from(q(".hs-tag b:last-child"), { x: () => q(".hs-tag")[0].offsetWidth * -0.44 }, 0)
      .from(q(".hs-tag span"), { opacity: 0, scale: 0.86 }, 0.08);
    q(".hs-craft").forEach((row) => {
      const parts = gsap.utils.toArray(row.children);
      gsap.from(parts, {
        opacity: 0,
        x: (i) => (i ? 40 + i * 26 : -50),
        ease: "none",
        scrollTrigger: follow(row, "top 96%", "top 66%"),
      });
    });
    const ring = q(".hs-ringbox")[0];
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: follow(ring, "top 78%", "bottom 25%") })
      .to(q(".hs-ringbox .hs-ball"), { motionPath: { path: THROUGH }, duration: 1, immediateRender: true }, 0)
      .fromTo(q(".hs-ringturn"), { rotation: -14 }, { rotation: 16, duration: 1 }, 0);
  });
  return (
    <div ref={ref}>
      <p className="hs-tag">
        <b aria-hidden="true">{"{"}</b>
        <span>
          We design, build, market and protect businesses online, so you only ever talk to one team.
        </span>
        <b aria-hidden="true">{"}"}</b>
      </p>
      <section className="hs-sec hs-two" data-flow="">
        <Field kind="dots" />
        <div className="hs-text">
          <p className="hs-eb">About us</p>
          <h2>
            One team for <em>everything tech</em>
          </h2>
          <p>
            We&rsquo;re The Devpers, a small team of developers and designers in Nepal. We plan, design, build
            and look after your website, brand and IT.
          </p>
          <Go to="about" go={go}>
            Meet the team
          </Go>
        </div>
        <Stage w={660} h={620} className="hs-ringbox">
          <div className="hs-ringturn">
            <Ring w={660} h={620} rx={168} ry={222} r={46} tilt={35} />
            <Ball className="big" />
            <Ring w={660} h={620} rx={168} ry={222} r={46} tilt={35} front />
          </div>
        </Stage>
      </section>
      <section className="hs-sec hs-side" data-flow="">
        <dl>
          {CRAFT.map(([word, ...keys]) => (
            <div className="hs-craft" key={word}>
              <dt>{word}</dt>
              {keys.map((k) => (
                <dd key={k}>{k}</dd>
              ))}
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

/* ---------- websites: the ball rolls down a tube and falls onto the wheel ---------- */

const SLIDE =
  "M600 62V120A80 80 0 0 1 520 200H190A100 100 0 0 0 190 400H640A100 100 0 0 1 640 600H350A90 90 0 0 0 260 690V850";

function Build({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    const box = q(".hs-slide")[0];
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: follow(box, "top 72%", "bottom 12%") })
      .to(q(".hs-slide .hs-ball"), { motionPath: { path: SLIDE }, duration: 0.86, immediateRender: true }, 0)
      .to(q(".hs-slide .hs-ball"), { y: 1130, duration: 0.14, ease: "power1.in" }, 0.86);
  });
  return (
    <section ref={ref} className="hs-sec hs-two" data-flow="">
      <Field kind="nodes" />
      <div className="hs-text">
        <p className="hs-eb">Websites &amp; apps</p>
        <h2>
          Built around <em>your business</em>
        </h2>
        <p>
          A website that looks sharp, loads in a blink and turns visitors into enquiries. Web apps, online
          stores and phone apps too.
        </p>
        <dl className="hs-list">
          {SERVICES.slice(0, 5).map((s) => (
            <div key={s.code}>
              <dt>{s.title}</dt>
              <dd>{s.weeks}</dd>
            </div>
          ))}
        </dl>
        <div className="hs-btns">
          <Go to="services" go={go}>
            All services
          </Go>
          <Go to="packages" go={go} solid>
            See prices
          </Go>
        </div>
      </div>
      <Stage w={700} h={910} className="hs-slide">
        <Tube d={SLIDE} r={48} w={800} h={910} />
        <Ball className="big" />
      </Stage>
    </section>
  );
}

/* ---------- how we work: the wheel stays and spins while the steps go by ---------- */

function Steps({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el }) => {
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: follow(el, "top 60%", "bottom 40%") })
      .to(q(".hs-wheel"), { rotation: 900 });
    q(".hs-step").forEach((s) =>
      gsap.from(s, { opacity: 0.18, ease: "none", scrollTrigger: follow(s, "top 88%", "top 58%") }),
    );
  });
  return (
    <section ref={ref} className="hs-sec hs-two hs-steps" data-flow="">
      <div className="hs-text">
        <p className="hs-eb">How we work</p>
        <h2>
          Plan, design, <em>launch</em>
        </h2>
        <p>Nothing gets built until you approve it, and you see real progress every week.</p>
        <ol>
          {PROCESS_STEPS.map((s) => (
            <li className="hs-step" key={s.title}>
              <small>{s.when}</small>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
        <Go to="process" go={go}>
          See the full process
        </Go>
      </div>
      <div className="hs-spin" aria-hidden="true">
        <span className="hs-mark top">First call</span>
        <div className="hs-stick">
          <Pinwheel />
          <i />
        </div>
        <span className="hs-mark end">Live</span>
      </div>
    </section>
  );
}

/* ---------- any screen: a real client website goes from phone to computer ---------- */

function AnyScreen() {
  const ref = useRef(null);
  useScenes(ref, ({ q, el }) => {
    const box = q(".hs-screen")[0];
    // how far each side is closed when the screen is as narrow as a phone
    const shut = () => (box.offsetWidth - box.offsetHeight * 0.482) / 2;
    const wide = { v: 0 };
    const [left, right] = q(".hs-any > b");
    const draw = () => {
      const x = shut() * (1 - wide.v);
      box.style.clipPath = `inset(0 ${x}px round 22px)`;
      left.style.transform = `translate3d(${x}px,0,0)`;
      right.style.transform = `translate3d(${-x}px,0,0)`;
    };
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { ...follow(el, "top 35%", "bottom bottom"), onRefresh: draw },
      })
      .to(wide, { v: 1, duration: 0.6, ease: "sine.inOut", onUpdate: draw }, 0.14)
      .to(q(".hs-phone"), { opacity: 0, duration: 0.12 }, 0.16)
      .to({}, { duration: 0.2 });
    draw();
    return () => {
      box.style.clipPath = left.style.transform = right.style.transform = "";
    };
  });
  return (
    <section ref={ref} className="hs-anywrap" data-flow="">
      <div className="hs-anypin">
        <Field kind="nodes" />
        <h2 className="hs-any" aria-label="Any screen size">
          <b aria-hidden="true">Any</b>
          <span className="hs-screen">
            <img
              src={siteComputer}
              alt="Bathnroom's website on a computer"
              width="1440"
              height="810"
              decoding="async"
            />
            <img className="hs-phone" src={sitePhone} alt="" width="640" height="1329" decoding="async" />
          </span>
          <b aria-hidden="true">Size</b>
        </h2>
        <p>
          Every website we make is designed for phones, tablets and computers. This one is live:{" "}
          <a href={projectLink("Bathnroom")} target="_blank" rel="noopener noreferrer">
            {linkLabel(projectLink("Bathnroom"))}
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------- marketing: a paper plane, then a long tube ---------- */

const FLIGHT = "M-90 250C40 420 330 470 430 300C500 170 330 90 290 230C250 400 520 560 1420 700";
const WAVE =
  "M-90 330C120 330 250 130 380 180C510 230 330 330 180 370C50 405 60 570 220 570H470C650 570 630 710 500 760C330 825 230 900 320 985";

function Market({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    const sky = q(".hs-sky")[0];
    gsap
      .timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: follow(sky, "top 75%", "bottom 30%"),
      })
      .to(
        q(".hs-sky .hs-plane"),
        { motionPath: { path: FLIGHT, autoRotate: true }, immediateRender: true },
        0,
      )
      .fromTo(q(".hs-trail"), { strokeDashoffset: 160 }, { strokeDashoffset: -840 }, 0);
    gsap.to(q(".hs-wave .hs-ball"), {
      motionPath: { path: WAVE },
      immediateRender: true,
      ease: "none",
      scrollTrigger: follow(q(".hs-wave")[0], "top 70%", "bottom 35%"),
    });
  });
  return (
    <div ref={ref}>
      <section className="hs-sec hs-air" data-flow="">
        <Field kind="grid" />
        <div className="hs-text">
          <p className="hs-eb">Digital marketing</p>
          <h2>
            Get found. <em>Get chosen.</em>
          </h2>
        </div>
        <Stage w={1240} h={720} className="hs-sky">
          <svg viewBox="0 0 1240 720" width="1240" height="720">
            <path className="hs-trail" d={FLIGHT} pathLength="1000" />
          </svg>
          <Plane />
        </Stage>
      </section>
      <section className="hs-sec hs-two flip" data-flow="">
        <Stage w={700} h={1050} className="hs-wave">
          <Tube d={WAVE} r={62} w={900} h={1050} left={200} from={0.95} to={0.05} />
          <Ball className="huge" />
        </Stage>
        <div className="hs-text">
          <p className="hs-lead">
            SEO, social media, ads and video from one team, with a clear report every month.
          </p>
          <Go to="services" go={go}>
            See how it works
          </Go>
        </div>
      </section>
    </div>
  );
}

/* ---------- branding: turning rings ---------- */

function Brand({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el }) => {
    const tl = gsap.timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: follow(el, "top bottom", "bottom top"),
    });
    q(".hs-disc-ring").forEach((r, i) => tl.to(r, { rotation: (i % 2 ? -1 : 1) * (110 + i * 42) }, 0));
  });
  return (
    <section ref={ref} className="hs-sec hs-two" data-flow="">
      <Field kind="dots" />
      <div className="hs-text">
        <p className="hs-eb">Branding</p>
        <h2>
          A brand people <em>remember</em>
        </h2>
        <p>
          A logo that works small and in one colour, a few clear colours and fonts, and a voice that sounds
          like your business. The same everywhere.
        </p>
        <div className="hs-btns">
          <Go to="works" go={go}>
            See our brands
          </Go>
          <Go to="contact" go={go} solid>
            Get a quote
          </Go>
        </div>
      </div>
      <Disc />
    </section>
  );
}

/* ---------- our recent works: pictures pass the title at different speeds ---------- */

// where each picture sits: left %, top (screens), width %, speed (1 = normal, more = faster)
const SPOTS = [
  [6, 0.35, 27, 1.18],
  [66, 0.62, 25, 0.82],
  [36, 1.15, 26, 1.42],
  [4, 1.62, 25, 0.86],
  [67, 1.72, 27, 1.2],
];
// small drops that trail behind: left %, top %, speed
const DROPS = Array.from({ length: 16 }, (_, i) => [
  (i * 37 + 9) % 97,
  (i * 23 + 6) % 92,
  0.5 + ((i * 7) % 10) / 7,
]);

function Works({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el, wide }) => {
    const H = () => window.innerHeight;
    if (wide) {
      q(".hs-work").forEach((w, i) => {
        const far = (SPOTS[i][3] - 1) * 1.5;
        gsap.fromTo(
          w,
          { y: () => far * H() },
          {
            y: () => -far * H(),
            ease: "none",
            scrollTrigger: { ...follow(el, "top bottom", "bottom top"), invalidateOnRefresh: true },
          },
        );
      });
    }
    // the drops stretch with the speed of the scroll
    const drops = q(".hs-drop");
    const stretch = gsap.quickTo(drops, "scaleY", { duration: 0.5, ease: "power3" });
    drops.forEach((d, i) => {
      gsap.fromTo(
        d,
        { y: () => DROPS[i][2] * 0.7 * H() },
        {
          y: () => -DROPS[i][2] * 0.7 * H(),
          ease: "none",
          scrollTrigger: {
            ...follow(el, "top bottom", "bottom top"),
            invalidateOnRefresh: true,
            onUpdate: i ? undefined : (s) => stretch(1 + Math.min(7, Math.abs(s.getVelocity()) / 260)),
          },
        },
      );
    });
    const rest = () => stretch(1);
    window.addEventListener("scrollend", rest);
    return () => window.removeEventListener("scrollend", rest);
  });
  return (
    <section ref={ref} className="hs-works" data-flow="">
      {DROPS.map(([x, y], i) => (
        <i
          className="hs-drop"
          aria-hidden="true"
          style={{ left: `${x}%`, top: `${y}%`, "--i": i % 4 }}
          key={i}
        />
      ))}
      <div className="hs-workspin">
        <h2>
          Our recent <em>works</em>
        </h2>
        <p>Websites and brands we have made.</p>
        <Go to="works" go={go}>
          See them all
        </Go>
      </div>
      <div className="hs-worksgrid">
        {RECENT_WORKS.map(([name, , what], i) => {
          const live = projectLink(name);
          const [left, top, width] = SPOTS[i];
          return (
            <a
              className="hs-work"
              style={{ "--l": `${left}%`, "--t": `${top * 100}vh`, "--wd": `${width}%` }}
              href={live || pageHref("works")}
              {...(live ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={(e) => {
                if (!live) {
                  e.preventDefault();
                  go("works");
                }
              }}
              key={name}
            >
              <img src={RECENT_WORK_IMAGES[i]} alt="" decoding="async" draggable={false} />
              <b>{name}</b>
              <span>
                {what}
                {live && ` · ${linkLabel(live)} ↗`}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- security: two towers rise, then sink ---------- */

function Safe({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: follow(q(".hs-towers")[0], "top 85%", "bottom 5%"),
    });
    q(".hs-tower > i").forEach((t, i) => {
      tl.fromTo(t, { yPercent: 101 }, { yPercent: 0, duration: 0.36, ease: "power1.out" }, i * 0.07);
      tl.to(t, { yPercent: 101, duration: 0.28, ease: "power1.in" }, 0.68 - i * 0.05);
    });
  });
  return (
    <section ref={ref} className="hs-sec hs-two" data-flow="">
      <Field kind="grid" />
      <div className="hs-text">
        <p className="hs-eb">Security &amp; hosting</p>
        <h2>
          Safe, online <em>and quick</em>
        </h2>
        <p>
          We find the weak spots before attackers do, keep your website online on your busiest day, and back
          it up every night.
        </p>
        <Go to="services" go={go}>
          How we protect you
        </Go>
      </div>
      <div className="hs-towers" aria-hidden="true">
        {["square", "round"].map((k) => (
          <div className={`hs-tower ${k}`} key={k}>
            <i />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- the ball hops over the letters and becomes the full stop ---------- */

const LINES = ["Ready when", "you are"];

function Ready({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    const h = q(".hs-hop")[0];
    const ball = q(".hs-hop .hs-ball")[0];
    const chars = q(".hs-hop [data-c]");
    const stop = q(".hs-stop")[0];
    let at = []; // where the ball lands: [x, y] of each word's middle letters, then the full stop
    const measure = () => {
      const spots = chars.filter((c, i) => i % 3 === 1);
      at = [...spots, stop].map((c) => [
        c.offsetLeft + c.offsetWidth / 2,
        c === stop ? c.offsetTop + c.offsetHeight / 2 : c.offsetTop + c.offsetHeight * 0.16,
        c,
      ]);
      at.unshift([at[0][0] - 140, at[0][1] - 260, null]);
      draw(p.v);
    };
    const p = { v: 0 };
    const draw = (v) => {
      const x = v * (at.length - 1);
      const i = Math.min(at.length - 2, Math.floor(x));
      const f = x - i;
      const [a, b] = [at[i], at[i + 1]];
      const hop = i === 0 ? 0 : Math.sin(f * Math.PI) * h.offsetHeight * 0.26;
      const y = a[1] + (b[1] - a[1]) * (i === 0 ? f * f : f) - hop;
      ball.style.transform = `translate3d(${a[0] + (b[0] - a[0]) * f}px,${y}px,0) translate(-50%,-50%)`;
      // the letter it lands on dips under it
      at.forEach(([, , c], j) => {
        if (c && c !== stop) {
          c.style.transform = `translateY(${Math.max(0, 1 - Math.abs(x - j) * 4) * 0.09}em)`;
        }
      });
    };
    gsap.to(p, {
      v: 1,
      ease: "none",
      onUpdate: () => at.length && draw(p.v),
      scrollTrigger: { ...follow(h, "top 92%", "top 34%"), onRefresh: measure },
    });
    return () => {
      ball.style.transform = "";
      chars.forEach((c) => (c.style.transform = ""));
    };
  });
  return (
    <section ref={ref} className="hs-sec hs-ready" data-flow="">
      <Field kind="nodes" />
      <h2 className="hs-hop" aria-label="Ready when you are.">
        {LINES.map((l, i) => (
          <Fragment key={l}>
            <span aria-hidden="true" className="hs-line">
              {l.split("").map((c, j) =>
                c === " " ? (
                  " "
                ) : (
                  <span data-c="" key={j}>
                    {c}
                  </span>
                ),
              )}
              {i === LINES.length - 1 && <span className="hs-stop" />}
            </span>
          </Fragment>
        ))}
        <Ball />
      </h2>
      <p>Tell us what you need. We listen, give honest advice and send you a free quote.</p>
      <div className="hs-btns">
        <a className="hs-btn" href={whatsapp()} target="_blank" rel="noopener noreferrer">
          WhatsApp us
          <ArrowRightIcon />
        </a>
        <Go to="contact" go={go} solid>
          Get a free quote
        </Go>
      </div>
    </section>
  );
}

/* ---------- white: everything we do, as cards ---------- */

const CARDS = [
  ["Websites", "arches", "Business websites, web apps and phone apps, tested on every device."],
  ["Online stores", "switch", "Simple to browse and quick to check out, with orders and stock in one place."],
  ["Branding", "clover", "Logo, colours, fonts and a voice that look the same everywhere."],
  ["Marketing", "bars", "SEO, social media, ads and video that bring the right people to you."],
  ["Security", "lock", "Check-ups, fixes and monitoring that keep your business safe."],
  ["Hosting", "stack", "Fast, backed up every night and looked after by us."],
];

function Cards({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => {
    q(".hs-card").forEach((c, i) =>
      gsap.from(c, {
        opacity: 0,
        y: 70,
        duration: 0.8,
        ease: "power3.out",
        delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: c, start: "top 92%" },
      }),
    );
  });
  return (
    <section ref={ref} data-light="" data-flow="" className="hs-white">
      <Field kind="dots light" />
      <h2>Everything your business needs online</h2>
      <div className="hs-cards">
        {CARDS.map(([name, art, text]) => (
          <a
            className="hs-card"
            href={pageHref("services")}
            onClick={(e) => {
              e.preventDefault();
              go("services");
            }}
            key={name}
          >
            <b>
              <i>{"{"}</i>
              {name}
              <i>{"}"}</i>
            </b>
            <span className={`hs-ico ${art}`} aria-hidden="true">
              <u />
              <u />
              <u />
              <u />
            </span>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Home, below the first screen: one scroll through what we do (every scene follows the scroll). */
export function HomeStory({ go }) {
  return (
    <div className="hs">
      <div className="tdp-glow hs-dark">
        <About go={go} />
        <Build go={go} />
        <Steps go={go} />
        <AnyScreen />
        <Market go={go} />
        <Brand go={go} />
        <Works go={go} />
        <Safe go={go} />
        <Ready go={go} />
      </div>
      <Cards go={go} />
    </div>
  );
}
