import { Fragment, useRef } from "react";
import { ArrowRightIcon } from "lucide-react";
import bathnroomBrand from "../../assets/images/projects/bathnroom-branding.webp";
import hangrBrand from "../../assets/images/projects/hangr-branding.webp";
import sahujiBrand from "../../assets/images/projects/sahuji-branding.webp";
import tapariBrand from "../../assets/images/projects/tapari-branding.webp";
import searchPhoto from "../../assets/images/services/photos/09-seo.jpg";
import sitePhone from "../../assets/images/home/bathnroom-phone.webp";
import siteComputer from "../../assets/images/home/bathnroom-computer.webp";
import { whatsapp } from "../../data/contact.js";
import { PROCESS_STEPS } from "../../data/process.js";
import { RECENT_WORKS, RECENT_WORK_IMAGES, linkLabel, projectLink } from "../../data/projects.js";
import { SERVICES } from "../../data/services.js";
import { pageHref } from "../../lib/router.js";
import { Ball, Frame, Pinwheel, Plane, Stage, Tube } from "./story/art.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";
import { along, edges, fall, hop, travel } from "./story/route.js";

/** Shorthand for a scene that follows the scroll from `start` to `end`. */
const follow = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6 });

/* ---------- who we are: brackets, then the ball flies through a square frame ---------- */

// what we do, in keywords only
const CRAFT = [
  ["Code", "Websites", "Web apps", "Mobile apps", "Online stores"],
  ["Create", "Brand identity", "Logos", "UI/UX", "Video"],
  ["Elevate", "SEO", "Social media", "Security", "Hosting"],
];

function About({ go }) {
  const ref = useRef(null);
  const turn = useRef(null);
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
    const box = q(".hs-framebox")[0];
    const a = { v: 1.12 };
    gsap.to(a, {
      v: 0.5,
      ease: "none",
      onUpdate: () => turn.current(a.v),
      scrollTrigger: follow(box, "top bottom", "bottom top"),
    });
    // in from the right, through the frame, out on the left below the text
    // (the robot sits on the frame by then and looks after it: story/Pusher.jsx)
    return travel(
      q(".hs-framebox .hs-ball")[0],
      () => {
        const [L, R] = edges(box, 660);
        return [
          along(`M${R} -20C${R - 160} 40 500 150 345 300S190 640 20 690`, 3),
          hop([20, 690], [L, 690], 26, 2),
        ];
      },
      follow(box, "top 62%", "bottom 34%"),
    );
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
        <Stage w={660} h={620} className="hs-framebox">
          <Frame w={660} h={620} turn={turn} start={0.8}>
            <Ball />
          </Frame>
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
  useScenes(ref, ({ q, wide }) => {
    const box = q(".hs-slide")[0];
    // in from the left, down the tube, off the wheel below and out on the right
    return travel(
      q(".hs-slide .hs-ball")[0],
      () => {
        const [L, R] = edges(box, 700);
        const r = box.getBoundingClientRect();
        const k = r.width / 700;
        const w = document.querySelector(".hs-spin").getBoundingClientRect();
        const wheel = [(w.left + w.width / 2 - r.left) / k, (w.top - r.top) / k - 30];
        return [
          hop([L, wide ? -40 : 0], [600, 62], wide ? 130 : 40, 1.5),
          along(SLIDE, 6),
          fall([260, 850], wheel, 0.9),
          hop(wheel, [R, wheel[1] - 60], 150, 1.1),
        ];
      },
      follow(box, "top 96%", "bottom 4%"),
    );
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
  useScenes(ref, ({ q, el, wide: big }) => {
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
    // the ball hops over "Size", the screen and "Any" while the screen grows under it
    const pin = q(".hs-anypin")[0];
    const place = (e) => {
      let [x, y] = [e.offsetWidth / 2, 0];
      for (let n = e; n && n !== pin; n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return [x, y];
    };
    const stop = travel(
      q(".hs-anyball")[0],
      () => {
        const W = pin.offsetWidth;
        const r = big ? 34 : 22;
        const word = (e) => [place(e)[0], place(e)[1] + e.offsetHeight * 0.2 - r];
        const [l, m, s] = [word(left), place(box), word(right)];
        if (!big) {
          return [hop([W + 60, l[1] - 40], l, 40), hop(l, [-60, l[1] - 40], 60)];
        }
        const half = box.offsetWidth / 2;
        // where the edge of the screen is right now: the words and the landings move with it
        const now = () => half - shut() * (1 - wide.v);
        const spots = [
          () => [W + 80, s[1] - 60],
          () => [s[0] - shut() * (1 - wide.v), s[1]],
          () => [m[0] + now() * 0.5, m[1] - r],
          () => [m[0] - now() * 0.5, m[1] - r],
          () => [l[0] + shut() * (1 - wide.v), l[1]],
          () => [-80, l[1] - 60],
        ];
        return spots
          .slice(1)
          .map((to, i) => ({ t: 1, at: (f) => hop(spots[i](), to(), i % 4 ? 70 : 100).at(f) }));
      },
      follow(el, "top 30%", "bottom 104%"),
    );
    return () => {
      stop();
      box.style.clipPath = left.style.transform = right.style.transform = "";
    };
  });
  return (
    <section ref={ref} className="hs-anywrap" data-flow="">
      <div className="hs-anypin">
        <Field kind="nodes" />
        <Ball className="hs-anyball" />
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

/* ---------- marketing: a paper plane, then the ball climbs the bars ---------- */

const FLIGHT = "M-90 250C40 420 330 470 430 300C500 170 330 90 290 230C250 400 520 560 1420 700";
// the bars the ball climbs: name, height, colours
const BARS = [
  ["SEO", 118, "#4a8fd6, #3a4fae"],
  ["Social", 200, "#8f7fd0, #5f4bb0"],
  ["Ads", 282, "#c01c58, #7e082d"],
  ["Video", 372, "#e0352f, #9b0b38"],
  ["Growth", 470, "#ff8a4c, #e0352f"],
];

function Market({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, wide }) => {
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
    // the bars rise one after the other; the ball climbs them and jumps out over the text
    const box = q(".hs-grow")[0];
    const when = wide
      ? follow(q(".hs-growwrap")[0], "top 45%", "bottom 96%")
      : follow(box, "top 82%", "top 8%");
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: when });
    q(".hs-bar i").forEach((b, i) =>
      tl.fromTo(b, { yPercent: 101 }, { yPercent: 0, duration: 0.24, ease: "power2.out" }, 0.02 + i * 0.1),
    );
    tl.fromTo(q(".hs-photo img"), { scale: 1.25 }, { scale: 1, duration: 1 }, 0);
    return travel(
      q(".hs-grow .hs-ball")[0],
      () => {
        const [L, R] = edges(box, 700);
        const spots = BARS.map(([, h], i) => [i * 145 + 60, 640 - h - 46]);
        return [
          hop([L, 420], [L, 420], 0, 1.1), // waits for the first bar
          hop([L, 420], spots[0], 60),
          ...spots.slice(1).map((to, i) => hop(spots[i], to, 70)),
          hop(spots[4], [R, wide ? -120 : 60], wide ? 70 : 50, 1.5),
        ];
      },
      when,
    );
  });
  return (
    <div ref={ref}>
      <section className="hs-sec hs-air" data-flow="">
        <Field kind="nodes" />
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
      <section className="hs-growwrap" data-flow="">
        <div className="hs-sec hs-two flip">
          <Stage w={700} h={640} className="hs-grow">
            <div className="hs-photo">
              <img src={searchPhoto} alt="" width="1100" height="733" decoding="async" />
            </div>
            {BARS.map(([name, h, tint], i) => (
              <div className="hs-bar" style={{ left: i * 145, height: h }} key={name}>
                <i style={{ background: `linear-gradient(${tint})` }}>{name}</i>
              </div>
            ))}
            <Ball />
          </Stage>
          <div className="hs-text">
            <p className="hs-lead">
              SEO, social media, ads and video from one team, with a clear report every month.
            </p>
            <Go to="services" go={go}>
              See how it works
            </Go>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- branding: the ball hits a pile of brand boards and they fly apart ---------- */

// picture, then where it ends up: left, top, turn
const BOARDS = [
  [bathnroomBrand, 0, 30, -4],
  [sahujiBrand, 266, 232, 3],
  [hangrBrand, 6, 344, -2],
  [tapariBrand, 256, 508, 3],
];

function Brand({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el }) => {
    const box = q(".hs-boards")[0];
    const when = follow(box, "top 88%", "top 6%");
    const tl = gsap.timeline({ scrollTrigger: when });
    q(".hs-board").forEach((b, i) => {
      const [, x, y, turn] = BOARDS[i];
      // a tidy pile in the middle until the ball lands on it
      tl.fromTo(
        b,
        { x: 134 - x + i * 5, y: 236 - y - i * 7, rotation: i * 2 - 3 },
        { x: 0, y: 0, rotation: turn, duration: 0.5, ease: "back.out(1.3)" },
        0.42 + (3 - i) * 0.02,
      );
    });
    tl.to({}, { duration: 0.02 }, 0.98);
    return travel(
      q(".hs-boards .hs-ball")[0],
      () => {
        const R = edges(box, 660)[1];
        const pile = [345, 168];
        return [
          hop([R, 10], pile, 120, 0.42),
          hop(pile, [R, -60], 190, 0.36),
          fall([R, -60], [R, -60], 0.22),
        ];
      },
      when,
    );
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
      <Stage w={660} h={820} className="hs-boards">
        {BOARDS.map(([src, x, y, turn]) => (
          <div className="hs-board" style={{ left: x, top: y, rotate: `${turn}deg` }} key={src}>
            <img src={src} alt="" width="1120" height="840" decoding="async" />
          </div>
        ))}
        <Ball />
      </Stage>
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
  useScenes(ref, ({ q, wide }) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: follow(q(".hs-towers")[0], "top 85%", "bottom 5%"),
    });
    q(".hs-tower > i").forEach((t, i) => {
      tl.fromTo(t, { yPercent: 101 }, { yPercent: 0, duration: 0.36, ease: "power1.out" }, i * 0.07);
      tl.to(t, { yPercent: 101, duration: 0.28, ease: "power1.in" }, 0.68 - i * 0.05);
    });
    // in from the right, over both towers, out on the left above the text
    const box = q(".hs-towers")[0];
    return travel(
      q(".hs-towers .hs-ball")[0],
      () => {
        const [L, R] = edges(box);
        const r = q(".hs-towers .hs-ball")[0].offsetWidth / 2;
        const [a, b] = q(".hs-tower").map((t) => [t.offsetLeft + t.offsetWidth / 2, t.offsetTop - r]);
        const away = [L, wide ? -110 : -20];
        return [
          hop([R, 60], [R, 60], 0, 1.9), // waits until the towers stand
          hop([R, 60], b, wide ? 110 : 60, 1),
          hop(b, a, 60, 0.8),
          hop(a, away, wide ? 50 : 30, 1.2),
          hop(away, away, 0, 2.6),
        ];
      },
      follow(box, "top 85%", "bottom 5%"),
    );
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
        <Ball />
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
      at.unshift([edges(h)[0], at[0][1] - 200, null]); // in from the left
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
