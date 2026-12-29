import { useRef } from "react";
import bathnroomBrand from "../../assets/images/projects/bathnroom-branding.webp";
import hangrBrand from "../../assets/images/projects/hangr-branding.webp";
import sahujiBrand from "../../assets/images/projects/sahuji-branding.webp";
import tapariBrand from "../../assets/images/projects/tapari-branding.webp";
import searchPhoto from "../../assets/images/services/photos/09-seo.jpg";
import sitePhone from "../../assets/images/home/bathnroom-phone.webp";
import siteComputer from "../../assets/images/home/bathnroom-computer.webp";
import { PROCESS_STEPS } from "../../data/process.js";
import { RECENT_WORKS, RECENT_WORK_IMAGES, linkLabel, projectLink } from "../../data/projects.js";
import { SERVICES } from "../../data/services.js";
import { pageHref } from "../../lib/router.js";
import { Ball, Frame, Pinwheel, Plane, Stage, throughHole, Tube } from "./story/art.jsx";
import { Field } from "./story/Field.jsx";
import { Go } from "./story/Go.jsx";
import { gsap, useScenes } from "./story/motion.js";
import { Ready } from "./story/Ready.jsx";
import { along, edges, fall, hop, travel } from "./story/route.js";

/** Shorthand for a scene that follows the scroll from `start` to `end`. */
const follow = (trigger, start, end) => ({ trigger, start, end, scrub: 0.6 });

/** The rows of big words come in from both sides, following the scroll. */
function slideIn(q) {
  q(".hs-craft").forEach((row) => {
    const parts = gsap.utils.toArray(row.children);
    gsap.from(parts, {
      opacity: 0,
      x: (i) => (i ? 40 + i * 26 : -50),
      ease: "none",
      scrollTrigger: follow(row, "top 96%", "top 66%"),
    });
  });
}

/* ---------- who we are: brackets, then the ball flies through a square frame ---------- */

// what we do, in keywords only
const CRAFT = [
  ["Code", "Websites", "Web apps", "Mobile apps", "Online stores"],
  ["Create", "Brand identity", "Logos", "UI/UX", "Video"],
  ["Elevate", "SEO", "Social media", "Security", "Hosting"],
];

function About() {
  const ref = useRef(null);
  const turn = useRef(null);
  useScenes(ref, ({ q }) => {
    gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: follow(q(".hs-tag")[0], "top 98%", "top 55%") })
      .from(q(".hs-tag b:first-child"), { x: () => q(".hs-tag")[0].offsetWidth * 0.44 }, 0)
      .from(q(".hs-tag b:last-child"), { x: () => q(".hs-tag")[0].offsetWidth * -0.44 }, 0)
      .from(q(".hs-tag span"), { opacity: 0, scale: 0.86 }, 0.08);
    slideIn(q);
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
        // it rolls out under the picture, or under the text where that is longer
        const r = box.getBoundingClientRect();
        const text = q(".hs-two .hs-text")[0].getBoundingClientRect();
        const low = Math.max(690, ((text.bottom - r.top) * 660) / r.width + 70);
        const hole = (z) => {
          const [x, y, size] = throughHole(a.v, z);
          return [330 + x, 310 + y, size];
        };
        return [
          // a bow onto the line through the hole, along it, then down behind the frame
          {
            t: 0.8,
            at: (f) => {
              const [x, y, size] = hole(330);
              const [x2, y2] = hole(300);
              const far = (R - x) / (x - x2); // the same line, longer, at the side of the screen
              const g = 1 - f;
              return [x + (R - x) * g, y + (y - y2) * far * g - 190 * g * g, size];
            },
          },
          { t: 1.4, at: (f) => hole(330 - 690 * f) },
          {
            t: 0.9,
            at: (f) => {
              const [x, y, size] = hole(-360);
              return [
                x + (20 - x) * Math.sin((f * Math.PI) / 2),
                y + (low - y) * f * f,
                size + (1 - size) * f,
              ];
            },
          },
          hop([20, low], [L, low], 26, 2.6),
        ];
      },
      follow(box, "top 78%", "bottom 38%"),
    );
  });
  return (
    <div ref={ref}>
      <p className="hs-tag">
        <b aria-hidden="true">{"{"}</b>
        <span>Branding and websites are not separate jobs. They are one connected experience.</span>
        <b aria-hidden="true">{"}"}</b>
      </p>
      <section className="hs-sec hs-two" data-flow="">
        <Field kind="dots" />
        <div className="hs-text">
          <p className="hs-eb">About us</p>
          <h2>
            Good businesses deserve a presence that <em>reflects their potential.</em>
          </h2>
          <p>
            A business is more than a name, a logo or a website. It&rsquo;s the way people recognise it,
            understand it and experience it.
          </p>
          <p>
            At The Devpers, creative thinking and technical execution come together to help businesses build a
            more consistent and meaningful presence.
          </p>
          <p>
            Brand strategy, visual identity and digital development are connected, so what your business
            communicates and what your customers experience feel like parts of the same story.
          </p>
        </div>
        <Stage w={660} h={620} className="hs-framebox">
          <Frame w={660} h={620} turn={turn} start={0.8}>
            <Ball />
          </Frame>
        </Stage>
      </section>
      <section className="hs-sec hs-side" data-flow="">
        <div className="hs-text hs-intro">
          <p className="hs-eb">Services</p>
          <h2>
            Everything starts with understanding <em>what your business needs.</em>
          </h2>
          <p>
            Whether you&rsquo;re building something new or improving what already exists, the right creative
            and technical thinking moves your business forward.
          </p>
        </div>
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

/* ---------- service 2, websites: the ball rolls down a tube and falls onto the screen below ---------- */

const SLIDE =
  "M600 62V120A80 80 0 0 1 520 200H190A100 100 0 0 0 190 400H640A100 100 0 0 1 640 600H350A90 90 0 0 0 260 690V850";

function Build({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, wide }) => {
    const box = q(".hs-slide")[0];
    // in from the left, down the tube, off the screen of the next scene and out on the right
    return travel(
      q(".hs-slide .hs-ball")[0],
      () => {
        const [L, R] = edges(box, 700);
        const r = box.getBoundingClientRect();
        const k = r.width / 700;
        // the screen of the next scene, where it is before that scene stands still
        const [wrap, pin, screen] = [".hs-anywrap", ".hs-anypin", ".hs-any > :first-child"].map((c) =>
          document.querySelector(c).getBoundingClientRect(),
        );
        const target = wide ? document.querySelector(".hs-screen").getBoundingClientRect() : screen;
        const top = wrap.top + target.top - pin.top;
        const land = [(target.left + target.width / 2 - r.left) / k, (top - r.top) / k - 46];
        return [
          hop([L, wide ? -40 : 0], [600, 62], wide ? 130 : 40, 1.5),
          along(SLIDE, 6),
          fall([260, 850], land, 1.1),
          hop(land, [R, land[1] - 60], 150, 1.2),
        ];
      },
      follow(box, "top 96%", "bottom 16%"),
    );
  });
  return (
    <section ref={ref} className="hs-sec hs-two" data-flow="">
      <Field kind="nodes" />
      <div className="hs-text">
        <p className="hs-eb">Website &amp; Digital Experience</p>
        <h2>
          Turn your brand into a <em>digital experience.</em>
        </h2>
        <p>
          Your website should do more than exist online. It should communicate your value, make information
          easy to understand and give customers a reason to take the next step.
        </p>
        <p>
          Websites and digital experiences, designed and developed around your business and the people you
          want to reach.
        </p>
        <dl className="hs-list">
          {SERVICES.slice(0, 5).map((s) => (
            <div key={s.code}>
              <dt>{s.title}</dt>
              <dd>{s.weeks}</dd>
            </div>
          ))}
        </dl>
        <Go to="services" part="website-development" go={go}>
          Explore digital development
        </Go>
      </div>
      <Stage w={700} h={910} className="hs-slide">
        <Tube d={SLIDE} r={48} w={800} h={910} />
        <Ball className="big" />
      </Stage>
    </section>
  );
}

/* ---------- how we work: the wheel stays and spins while the steps go by ---------- */

/** How far the wheel turns, and when (0-1) the ball lands on it: a petal points up then. One for each step. */
const TURN = 1080;
const HITS = PROCESS_STEPS.map((_, i) => (135 + i * 180) / TURN);
const PETAL = 130 * Math.SQRT2; // from the middle of the wheel to the tip of a petal (art.jsx)

function Steps({ go }) {
  const ref = useRef(null);
  useScenes(ref, ({ q, el, wide }) => {
    const when = follow(el, "top 66%", "bottom 34%");
    const wheel = q(".hs-wheel")[0];
    const tl = gsap
      .timeline({ defaults: { ease: "none" }, scrollTrigger: when })
      .to(wheel, { rotation: TURN, duration: 1 }, 0);
    // the wheel gives way a little each time the ball lands on it
    HITS.forEach((t) =>
      tl
        .to(wheel, { y: wide ? 12 : 5, duration: 0.014, ease: "power2.out" }, t)
        .to(wheel, { y: 0, duration: 0.04, ease: "power1.inOut" }, t + 0.014),
    );
    q(".hs-step").forEach((s) =>
      gsap.from(s, { opacity: 0.18, ease: "none", scrollTrigger: follow(s, "top 88%", "top 58%") }),
    );
    // in from the right, one bounce for every step, and back out on the right
    const stick = q(".hs-stick")[0];
    const ball = q(".hs-stick .hs-ball")[0];
    return travel(
      ball,
      () => {
        const R = edges(stick)[1];
        const size = wheel.clientWidth;
        // a petal points straight up at every hit: that is what he lands on
        const top = [
          stick.offsetWidth / 2,
          stick.offsetHeight / 2 - (size * PETAL) / 280 - ball.offsetWidth / 2,
        ];
        // as high as the wheel leaves room for under the menu, once it stands still
        const free = parseFloat(getComputedStyle(stick).top) + top[1] - ball.offsetWidth / 2 - 72;
        const lift = wide ? Math.max(26, Math.min(size * 0.3, free)) : 58;
        const gap = HITS[1] - HITS[0];
        const side = [R, top[1] - lift * 0.4];
        return [
          hop(side, top, lift * 0.8, HITS[0]),
          ...HITS.slice(1).map(() => hop(top, top, lift, gap)),
          hop(top, side, lift, 1 - HITS.at(-1)),
        ];
      },
      when,
    );
  });
  return (
    <section ref={ref} id="how-we-work" className="hs-sec hs-two hs-steps" data-flow="">
      <div className="hs-text">
        <p className="hs-eb">Our process</p>
        <h2>
          Thoughtful work starts with <em>a clear process.</em>
        </h2>
        <p>
          Better outcomes come from understanding the problem before jumping into the solution. Every project
          follows a considered process, shaped around its goals and requirements.
        </p>
        <ol>
          {PROCESS_STEPS.map((s, i) => (
            <li className="hs-step" key={s.title}>
              <small>Step 0{i + 1}</small>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
        <Go to="contact" go={go}>
          Start with a free call
        </Go>
      </div>
      <div className="hs-spin" aria-hidden="true">
        <span className="hs-mark top">Discover</span>
        <div className="hs-stick">
          <Pinwheel />
          <Ball />
          <i />
        </div>
        <span className="hs-mark end">Deliver</span>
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
      follow(el, "top 14%", "bottom 104%"),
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
          Every website is designed for phones, tablets and computers. This one is live:{" "}
          <a href={projectLink("Bathnroom")} target="_blank" rel="noopener noreferrer">
            {linkLabel(projectLink("Bathnroom"))}
          </a>
        </p>
      </div>
    </section>
  );
}

/* ---------- marketing: a paper plane, then the ball climbs the bars ---------- */

const FLIGHT = "M-90 170C40 300 330 340 430 215C500 120 330 60 290 160C250 290 520 400 1420 470";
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
          <p className="hs-eb">Growth &amp; Technology</p>
          <h2>
            Keep building <em>beyond the launch.</em>
          </h2>
        </div>
        <Stage w={1240} h={480} className="hs-sky">
          <svg viewBox="0 0 1240 480" width="1240" height="480">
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
              As your business evolves, your digital needs evolve too. Additional creative and technical
              services help you maintain, improve and expand your digital presence.
            </p>
            <p>
              From digital marketing and software development to cybersecurity, there is support for what
              comes next.
            </p>
            <Go to="services" go={go}>
              Explore our capabilities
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
        <p className="hs-eb">Brand Identity</p>
        <h2>
          Build a brand <em>people recognise.</em>
        </h2>
        <p>
          Define how your business looks, communicates and stands apart. From positioning and visual identity
          to the details that make a brand consistent, build a foundation your business can grow with.
        </p>
        <Go to="services" part="branding" go={go}>
          Explore branding
        </Go>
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
  [3, 0.3, 24, 1.18],
  [73, 0.5, 24, 0.86],
  [37, 1.12, 26, 1.3],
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
          Work that brings ideas into <em>the real world.</em>
        </h2>
        <p>
          Every project begins with a different challenge. Explore how different ideas, businesses and digital
          experiences took shape through design and development.
        </p>
        <Go to="works" go={go}>
          View all projects
        </Go>
      </div>
      <div className="hs-worksgrid">
        {RECENT_WORKS.slice(0, SPOTS.length).map(([name, type, , field, line], i) => {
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
              <small>
                {field} · {type}
              </small>
              <span>
                {line}
                {live && ` · ${linkLabel(live)} ↗`}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- the team: two towers rise, then sink ---------- */

function Team({ go }) {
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
        <p className="hs-eb">The team</p>
        <h2>
          A little about the people <em>behind the work.</em>
        </h2>
        <p>
          The Devpers brings together creative thinking, design and technology to help businesses build
          meaningful digital experiences.
        </p>
        <p>
          It starts with understanding how a business works, finding ways to improve how it presents itself
          and turning ideas into things people can actually use.
        </p>
        <Go to="about" go={go}>
          Get to know us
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

/* ---------- why us: five points, in the same rows as the keywords of About ---------- */

const POINTS = [
  [
    "Connected thinking",
    "Brand strategy, identity and website development are considered together rather than treated as unrelated tasks.",
  ],
  [
    "Business understanding",
    "The people you\u2019re trying to reach and the goals you\u2019re trying to achieve come before any creative decision.",
  ],
  [
    "Creative meets technical",
    "Design thinking and development come together, helping turn ideas into functioning digital experiences.",
  ],
  [
    "Direct collaboration",
    "Clear communication and collaboration continue throughout the project, so decisions and expectations remain understood.",
  ],
  [
    "Beyond the deliverable",
    "Your digital presence can continue to develop after the initial project is complete.",
  ],
];

function Why() {
  const ref = useRef(null);
  useScenes(ref, ({ q }) => slideIn(q));
  return (
    <section ref={ref} className="hs-sec hs-side hs-why" data-flow="">
      <Field kind="dots" />
      <div className="hs-text hs-intro">
        <p className="hs-eb">Why The Devpers</p>
        <h2>
          Different disciplines. <em>One connected direction.</em>
        </h2>
        <p>The strongest digital experiences come from bringing the right thinking together.</p>
      </div>
      <dl>
        {POINTS.map(([title, text]) => (
          <div className="hs-craft" key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Home, below the first screen: one scroll through what we do (every scene follows the scroll). */
export function HomeStory({ go }) {
  return (
    <div className="hs">
      <div className="tdp-glow hs-dark">
        <About />
        {/* services */}
        <Brand go={go} />
        <Build go={go} />
        <AnyScreen />
        <Market go={go} />
        <Works go={go} />
        <Steps go={go} />
        <Why />
        <Team go={go} />
        <Ready go={go} />
      </div>
    </div>
  );
}
