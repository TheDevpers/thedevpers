import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon, XIcon } from "lucide-react";
import { ask, FIRST, HELLO } from "../../data/dev.js";
import { pageHref } from "../../lib/router.js";
import { SWAP } from "./PageCurtain.jsx";

/** Dev's face, drawn in code, in the colours of the robot on Home (home/story/robot.js). His eyes follow the mouse (see DevBot) and blink. */
function Robot({ id }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="tdp-dev-face">
      <defs>
        <linearGradient id={id} x1="0.3" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#ff8450" />
          <stop offset="0.45" stopColor="#fc5018" />
          <stop offset="1" stopColor="#d2380a" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <rect x="22.5" y="5" width="3" height="8" />
        <circle className="tdp-dev-bulb" cx="24" cy="5" r="3.6" />
        <rect x="1" y="21" width="5" height="12" rx="2.5" />
        <rect x="42" y="21" width="5" height="12" rx="2.5" />
        <rect x="5" y="11" width="38" height="32" rx="12" />
      </g>
      <rect x="10" y="17" width="28" height="20" rx="8" fill="#0b0b0d" />
      <g className="tdp-dev-eyes" fill="#fff6f0">
        <rect x="16" y="22" width="5" height="9" rx="2.5" />
        <rect x="27" y="22" width="5" height="9" rx="2.5" />
      </g>
    </svg>
  );
}

/** Dev, the robot in the top right corner: a button and a small chat (what he knows: data/dev.js). */
export function DevBot({ page, go, contactWith, hidden = false }) {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([{ ...HELLO, chips: FIRST }]);
  const [busy, setBusy] = useState(false);
  const [ticked, setTicked] = useState([]); // price questions where several answers fit
  const quiz = useRef(null); // where the visitor is in the price questions
  const root = useRef(null);
  const button = useRef(null);
  const field = useRef(null);
  const list = useRef(null);
  const wait = useRef(0);
  const been = useRef([]); // the pages before this one, for "go back"
  const now = useRef(page);
  useEffect(() => {
    if (now.current !== page) {
      been.current.push(now.current);
      now.current = page;
    }
  }, [page]);

  useEffect(() => () => clearTimeout(wait.current), []);
  // the eyes look at the mouse
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    let raf = 0;
    let ev;
    const look = () => {
      raf = 0;
      const r = button.current.getBoundingClientRect();
      const dx = ev.clientX - r.left - 24;
      const dy = ev.clientY - r.top - r.height / 2;
      const far = Math.max(Math.hypot(dx, dy), 60);
      root.current.style.setProperty("--ex", `${((dx / far) * 3).toFixed(2)}px`);
      root.current.style.setProperty("--ey", `${((dy / far) * 2.5).toFixed(2)}px`);
    };
    const move = (e) => {
      ev = e;
      raf ||= requestAnimationFrame(look);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  useEffect(() => {
    if (!open) {
      return;
    }
    // no keyboard popping up on phones
    if (window.matchMedia("(hover: hover)").matches) {
      field.current.focus({ preventScroll: true });
    }
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current.focus({ preventScroll: true });
      }
    };
    const away = (e) => !root.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
    };
  }, [open]);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [log, busy]);

  /** Takes the visitor to a page, a section of it, or the top or bottom of this one. */
  const travel = ({ to, part, scroll }) => {
    if (window.innerWidth < 1000) {
      setOpen(false); // on phones the chat would cover the page
    }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = calm ? "auto" : "smooth";
    if (scroll) {
      const screen = window.innerHeight * 0.85;
      const top = {
        top: 0,
        up: window.scrollY - screen,
        down: window.scrollY + screen,
        bottom: document.documentElement.scrollHeight,
      }[scroll];
      window.scrollTo({ top, behavior });
      return;
    }
    if (to !== page) {
      go(to);
    }
    if (part) {
      // a new page is put in place behind the curtain
      const show = (how) => document.getElementById(part)?.scrollIntoView({ behavior: how });
      wait.current = setTimeout(() => show(to === page ? behavior : "auto"), to === page ? 0 : SWAP + 80);
    }
  };

  const send = (text, pick) => {
    const q = text.trim();
    if (!q || busy) {
      return;
    }
    setLog((l) => [...l, { me: true, text: q }]);
    setTicked([]);
    setBusy(true);
    wait.current = setTimeout(() => {
      const a = ask(q, page, quiz.current, pick);
      quiz.current = a.quiz ?? null;
      if (a.go?.back) {
        const to = been.current.pop();
        a.go = to && { to };
        a.text = to ? "Going back." : "This is the first page you opened, so there is nothing to go back to.";
      }
      setLog((l) => [...l, a]);
      setBusy(false);
      if (a.go) {
        wait.current = setTimeout(() => travel(a.go), 700); // time to read his answer
      }
    }, 550);
  };

  return (
    <div ref={root} data-menu-ui="" className={`tdp-dev ${hidden ? "shut" : ""} ${busy ? "busy" : ""}`}>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Dev, our robot helper"
        className="tdp-dev-btn"
      >
        <Robot id="tdp-dev-a" />
        <span>Dev</span>
      </button>
      {open && (
        <section role="dialog" aria-label="Chat with Dev" className="tdp-dev-box">
          <header>
            <Robot id="tdp-dev-b" />
            <p>
              <b>Dev</b>
              <span>The robot of The Devpers</span>
            </p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <XIcon />
            </button>
          </header>
          <div ref={list} className="tdp-dev-log" aria-live="polite" data-lenis-prevent="">
            {log.map((m, i) => (
              <div key={i} className={m.me ? "me" : "it"}>
                <p>{m.text}</p>
                {m.links?.length > 0 && (
                  <div className="tdp-dev-links">
                    {m.links.map((k) =>
                      k.href ? (
                        <a key={k.label} href={k.href} target="_blank" rel="noopener noreferrer">
                          {k.label}
                        </a>
                      ) : (
                        <a
                          key={k.label}
                          href={pageHref(k.to)}
                          onClick={(e) => {
                            e.preventDefault();
                            setOpen(false);
                            if (k.prefill) {
                              contactWith(k.prefill);
                            } else {
                              travel(k);
                            }
                          }}
                        >
                          {k.label}
                        </a>
                      ),
                    )}
                  </div>
                )}
                {m.chips && i === log.length - 1 && !busy && (
                  <div className="tdp-dev-links ask">
                    {m.chips.map((c, n) => {
                      const on = ticked.includes(n);
                      return m.many ? (
                        <button
                          key={c}
                          type="button"
                          aria-pressed={on}
                          onClick={() =>
                            setTicked(on ? ticked.filter((x) => x !== n) : [...ticked, n].sort())
                          }
                        >
                          {c}
                        </button>
                      ) : (
                        <button key={c} type="button" onClick={() => send(c)}>
                          {c}
                        </button>
                      );
                    })}
                    {m.many && (
                      <button
                        type="button"
                        className="next"
                        onClick={() =>
                          send(ticked.map((n) => m.chips[n]).join(", ") || "Nothing extra", ticked)
                        }
                      >
                        {ticked.length ? "Next" : "Nothing extra"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="it">
                <p className="tdp-dev-dots" aria-label="Dev is thinking">
                  <i />
                  <i />
                  <i />
                </p>
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(field.current.value);
              field.current.value = "";
            }}
          >
            <input
              ref={field}
              type="text"
              maxLength={200}
              placeholder="Ask Dev"
              aria-label="Your question"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send">
              <ArrowUpIcon strokeWidth={2.5} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
