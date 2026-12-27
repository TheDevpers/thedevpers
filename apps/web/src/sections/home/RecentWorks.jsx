import { Fragment, useEffect, useRef, useState } from "react";
import { EMAIL, EMAIL_2, PHONE, PHONE_TEL } from "../../data/contact.js";
import { ArrowRightIcon } from "lucide-react";
import { pageHref } from "../../lib/router.js";
import { RECENT_WORKS, RECENT_WORK_IMAGES, linkLabel, projectLink } from "../../data/projects.js";
/**
 * "Our recent works": typed title (pinned while the tiles scroll under it), 4-column project grid (hover dims the others, burgundy
 * "Open" circle follows the cursor), "See it all" button and the scattering "Curious to see more?" text.
 */
export function RecentWorks({ go }) {
  const ttl = useRef(null);
  const [tn, setTn] = useState(0);
  const sec = useRef(null);
  const dot = useRef(null);
  const cards = useRef([]);
  const cta = useRef(null);
  const words = useRef([]);
  const trail = useRef(null);
  const [hov, setHov] = useState(-1);
  const [seen, setSeen] = useState([]);
  const pin = useRef(null);
  const head = useRef(null);
  // Fade the pinned title out as the last row of tiles reaches it, so it never
  // gets pushed up under the fixed logo / Menu button on the way to Contact.
  useEffect(() => {
    const p = pin.current;
    const h = head.current;
    if (!p || !h) {
      return;
    }
    const upd = () => {
      const vh = window.innerHeight;
      // Distance left before the title would be pushed up by the end of the tiles...
      const room = p.getBoundingClientRect().bottom - h.offsetHeight;
      // ...or before this section stops and Contact starts sliding over it.
      const left = sec.current ? sec.current.getBoundingClientRect().bottom - vh : room;
      const fade = Math.min(1, Math.max(0, Math.min(room, left) / (vh * 0.35)));
      h.style.opacity = String(fade);
      h.style.visibility = fade === 0 ? "hidden" : "";
    };
    upd();
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    return () => {
      window.removeEventListener("scroll", upd);
      window.removeEventListener("resize", upd);
    };
  }, []);
  useEffect(() => {
    const el = ttl.current;
    if (!el) {
      return;
    }
    const N = 16;
    let iv = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTn(N);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(iv);
        if (e.isIntersecting) {
          let c = 0;
          setTn(0);
          iv = setInterval(() => {
            c++;
            setTn(c);
            if (c >= N) {
              clearInterval(iv);
            }
          }, 85);
        } else {
          // Leave the full title in place, so a pinned/fading title is never blank.
          setTn(N);
        }
      },
      {
        threshold: 0.6,
      },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(iv);
    };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            const i = +e.target.dataset.i;
            setSeen((v) => (v.includes(i) ? v : [...v, i]));
          }
        }),
      {
        threshold: 0.18,
      },
    );
    cards.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = dot.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    let tx = -200;
    let ty = -200;
    let x = -200;
    let y = -200;
    let r = 0;
    const mv = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      r ||= requestAnimationFrame(tick);
    };
    // runs only while the circle is catching up with the mouse
    const tick = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      el.style.transform = `translate(${x - 60}px,${y - 60}px)`;
      r = Math.hypot(tx - x, ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("mousemove", mv, {
      passive: true,
    });
    return () => {
      cancelAnimationFrame(r);
      window.removeEventListener("mousemove", mv);
    };
  }, []);
  useEffect(() => {
    const box = cta.current;
    const cv = trail.current;
    if (!box || !cv) {
      return;
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const red = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let pts = [];
    let r = 0;
    let inside = false;
    const size = () => {
      const b = box.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = b.width * dpr;
      cv.height = b.height * dpr;
      cv.style.width = b.width + "px";
      cv.style.height = b.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const mv = (e) => {
      const b = box.getBoundingClientRect();
      const mx = e.clientX - b.left;
      const my = e.clientY - b.top;
      inside = mx >= 0 && my >= 0 && mx <= b.width && my <= b.height;
      if (inside && fine && !red) {
        pts.push({
          x: mx,
          y: my,
          a: 1,
        });
        r ||= requestAnimationFrame(tick);
      }
      words.current.forEach((w) => {
        if (!w) {
          return;
        }
        if (!inside || red) {
          w.style.transform = "";
          return;
        }
        const wr = w.getBoundingClientRect();
        const cx = wr.left + wr.width / 2 - b.left;
        const cy = wr.top + wr.height / 2 - b.top;
        const dx = cx - mx;
        const dy = cy - my;
        const dd = Math.hypot(dx, dy);
        const f = Math.max(0, 1 - dd / 170);
        w.style.transform =
          f > 0
            ? `translate(${(dx / dd) * f * 34 || 0}px,${(dy / dd) * f * 26 || 0}px) rotate(${(dx > 0 ? 1 : -1) * f * 6}deg)`
            : "";
      });
    };
    const lv = () => {
      words.current.forEach((w) => w && (w.style.transform = ""));
    };
    const tick = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pts.forEach((p) => (p.a -= 0.035));
      pts = pts.filter((p) => p.a > 0).slice(-60);
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const o = pts[i - 1];
        ctx.strokeStyle = `rgba(155, 11, 56,${p.a * 0.9})`;
        ctx.lineWidth = p.a * 26 + 4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      r = pts.length ? requestAnimationFrame(tick) : 0; // rests when the trail has faded
    };
    window.addEventListener("mousemove", mv, {
      passive: true,
    });
    box.addEventListener("mouseleave", lv);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(r);
      window.removeEventListener("mousemove", mv);
      box.removeEventListener("mouseleave", lv);
      window.removeEventListener("resize", size);
    };
  }, []);
  let wi = 0;
  const W_ = (t) =>
    t.split(" ").map((w, x, a) => {
      const i = wi++;
      return (
        <Fragment key={i}>
          <span ref={(el) => (words.current[i] = el)} className="tdp-rww">
            {w}
          </span>
          {x < a.length - 1 ? " " : ""}
        </Fragment>
      );
    });
  return (
    <section
      ref={sec}
      className="tdp-glow relative"
      style={{
        color: "#fff",
      }}
    >
      <div
        className="pb-24"
        style={{
          paddingLeft: "max(16px,1.35vw)",
          paddingRight: "max(16px,1.35vw)",
        }}
      >
        <div ref={pin} className="tdp-rwpin">
          <div ref={head} className="tdp-glow tdp-rwhead">
            <h2 ref={ttl} className="tdp-rwh" aria-label="Our recent works">
              {"Our recent works".split("").map((ch, i) => (
                <span
                  aria-hidden="true"
                  className={
                    (i < tn ? "tdp-rwch on" : "tdp-rwch") +
                    (i === Math.min(tn, 16) - 1 || (tn === 0 && i === 0) ? " cur" : "")
                  }
                  key={i}
                >
                  {ch}
                </span>
              ))}
            </h2>
          </div>
          <div className="tdp-rwg" onMouseLeave={() => setHov(-1)}>
            {RECENT_WORKS.map(([t, cat, kind], i) => {
              const live = projectLink(t);
              return (
                <a
                  ref={(el) => (cards.current[i] = el)}
                  data-i={i}
                  href={live || pageHref("works")}
                  {...(live ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={
                    live
                      ? `${t}: visit ${linkLabel(live)} (opens in a new tab)`
                      : `${t}, ${cat}: open project`
                  }
                  onClick={(ev) => {
                    if (live) {
                      return; // open the live website
                    }
                    ev.preventDefault();
                    go?.("works");
                  }}
                  onMouseEnter={() => setHov(i)}
                  onFocus={() => setHov(i)}
                  onBlur={() => setHov(-1)}
                  className={
                    "tdp-rwc" +
                    (hov === i ? " on" : "") +
                    (hov >= 0 && hov !== i ? " off" : "") +
                    (seen.includes(i) ? " in" : "")
                  }
                  style={{
                    transitionDelay: seen.includes(i) ? `${(i % 4) * 0.08}s` : "0s",
                  }}
                  key={t}
                >
                  <div className="tdp-rwi">
                    {RECENT_WORK_IMAGES[i] ? (
                      <img src={RECENT_WORK_IMAGES[i]} alt="" loading="lazy" draggable={false} />
                    ) : (
                      <div className="tdp-rwph">
                        <span>Image</span>
                        <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                    )}
                    <span className="tdp-rwsh" />
                    <span className="tdp-rwgh" aria-hidden="true">
                      {t}
                    </span>
                  </div>
                  <div className="tdp-rwt">
                    <div className="a">{t}</div>
                    <div className="b">
                      {cat} · {kind}
                      {live && <span className="tdp-rwlink"> · {linkLabel(live)} ↗</span>}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
        <div ref={cta} className="tdp-rwcta">
          <canvas ref={trail} aria-hidden="true" className="tdp-rwtrail" />
          <button type="button" data-no-burst="" onClick={() => go?.("works")} className="tdp-rwall">
            See it all{" "}
            <ArrowRightIcon
              style={{
                width: "14px",
                height: "14px",
              }}
            />
          </button>
          <p className="tdp-rwq">
            {W_("Curious to see more?")}
            <br />
            {W_("Or maybe to see yourself here?")}
            <br />
            {W_("Say hello at:")}
            <br />
            <a href={`mailto:${EMAIL}`} className="tdp-rwmail">
              {W_(EMAIL)}
            </a>
            <br />
            <a href={`mailto:${EMAIL_2}`} className="tdp-rwmail">
              {W_(EMAIL_2)}
            </a>
            <br />
            <a href={PHONE_TEL} className="tdp-rwmail">
              {W_(PHONE)}
            </a>
          </p>
        </div>
      </div>
      <div ref={dot} aria-hidden="true" className={"tdp-rwdot" + (hov >= 0 ? " on" : "")}>
        <span>Open</span>
      </div>
    </section>
  );
}
