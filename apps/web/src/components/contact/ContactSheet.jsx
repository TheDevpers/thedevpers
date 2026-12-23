import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EMAIL, PHONE, PHONE_TEL } from "../../data/contact.js";
import { LIMITS, clean, googleFormReady, sendToGoogleForm } from "../../lib/enquiry.js";
import { SocialButtons } from "./SocialButtons.jsx";
import { ArrowRightIcon, CheckIcon, XIcon } from "lucide-react";
import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
/**
 * Contact section: big sticky title with a white "sheet" form sliding up over it.
 * - Home page: `full` = false -> only the contact fields + "Get a quote" button.
 * - Contact page: `full` = true -> adds project information (service picker, message).
 * `prefill` comes from "Get a quote for this" buttons: { needs: string[], message: string }
 * (a plain string is accepted too). It preselects the matching service and fills the message.
 * Submitting posts the enquiry to FormSubmit, which e-mails it to EMAIL (see data/contact.js).
 * If that fails, the visitor can send the same text by e-mail app or WhatsApp instead.
 */
export function ContactSheet({ go, full = false, prefill }) {
  const root = useRef(null);
  const prefillText = typeof prefill === "string" ? prefill : prefill?.message || "";
  const quote = typeof prefill === "object" ? prefill?.quote || null : null; // from the price calculator
  const [sv, setSv] = useState(() => {
    // the button that opened Contact says which services it's about
    const given = (prefill?.needs || []).filter((n) =>
      ["Digital Marketing", "Website & Software Development", "Cyber Security", "Not sure yet"].includes(n),
    );
    if (given.length) {
      return given;
    }
    const p = prefillText.toLowerCase();
    if (p) {
      return [
        /market/.test(p)
          ? "Digital Marketing"
          : /secur/.test(p)
            ? "Cyber Security"
            : /web|app|store|software|site|ui|design|cloud|host/.test(p)
              ? "Website & Software Development"
              : "Not sure yet",
      ];
    } else {
      return [];
    }
  });
  const [yn, setYn] = useState("");
  useEffect(() => {
    const el = root.current;
    if (!el) {
      return;
    }
    const f = () => {
      el.style.top = Math.min(0, window.innerHeight - el.offsetHeight) + "px";
    };
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    window.addEventListener("resize", f);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", f);
    };
  }, []);
  const SV = ["Digital Marketing", "Website & Software Development", "Cyber Security", "Not sure yet"];
  // No login on this site, so every enquiry must say who it's from:
  // name, mobile number and e-mail are required; company name is optional.
  const [err, setErr] = useState({});
  const check = (k, v) => {
    if (k === "nm") {
      // letters (any language), spaces, dots, apostrophes and hyphens only
      return v.length < 2
        ? "Please enter your name."
        : !/^[\p{L}\p{M}][\p{L}\p{M} .'’-]{1,79}$/u.test(v)
          ? "Please use letters only in your name."
          : "";
    }
    if (k === "ph") {
      // Nepal mobile: 10 digits starting 96/97/98 (an optional +977 in front is fine)
      let d = v.replace(/\D/g, "");
      if (d.length === 13 && d.startsWith("977")) {
        d = d.slice(3);
      }
      return !d
        ? "Please enter your mobile number."
        : !/^9[678]\d{8}$/.test(d)
          ? "Please enter a valid Nepal mobile number, like 98XXXXXXXX."
          : "";
    }
    if (k === "em") {
      // Gmail only: 6–30 letters, numbers or dots (a +tag is allowed), then @gmail.com
      const plain = (v.split("@")[0] || "").split("+")[0];
      return !v
        ? "Please enter your Gmail address."
        : !/^[^\s@]+@(gmail|googlemail)\.com$/i.test(v)
          ? "Please use your Gmail address, like yourname@gmail.com."
          : !/^[a-z0-9](?:[a-z0-9.]*[a-z0-9])?$/i.test(plain) ||
              plain.replace(/\./g, "").length < 6 ||
              plain.length > 30 ||
              plain.includes("..")
            ? "That doesn't look like a real Gmail address. Please check it."
            : "";
    }
    return "";
  };
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [last, setLast] = useState(null); // what was sent (for the e-mail fallback)

  /** Everything the visitor typed, as readable lines (used for e-mail and WhatsApp). */
  const compose = (form) => {
    const fd = new FormData(form);
    const g = (k, max) => clean(fd.get(k), max);
    const v = {
      name: g("nm", LIMITS.name),
      company: g("co", LIMITS.company),
      mobile: g("ph", LIMITS.mobile),
      email: g("em", LIMITS.email),
      location: g("loc", LIMITS.location),
      message: g("msg", LIMITS.message),
    };
    const lines = [
      `Name: ${v.name || "-"}`,
      `Company: ${v.company || "-"}`,
      `Mobile: ${v.mobile || "-"}`,
      `E-mail: ${v.email || "-"}`,
      `Location: ${v.location || "-"}`,
      `Needs help choosing: ${yn || "-"}`,
      `Services: ${sv.join(", ") || "-"}`,
    ];
    const who = v.company ? `${v.name} (${v.company})` : v.name;
    const est = quote
      ? [
          "",
          `Price estimate (${quote.service}${quote.ref ? `, ${quote.ref}` : ""}):`,
          ...quote.lines,
          ...(quote.total ? [`One-time estimate: ${quote.total}`] : []),
          ...(quote.monthly ? [`Monthly: ${quote.monthly}`] : []),
        ]
      : [];
    return { v, who, text: [...lines, ...est, "", v.message].join("\n").trim() };
  };
  const mailtoFor = (c) =>
    `mailto:${EMAIL}?subject=${encodeURIComponent("New project enquiry from " + c.who)}&body=${encodeURIComponent(c.text)}`;

  // one message per browser every 5 minutes (stops the same person sending again and again)
  const COOLDOWN = 5 * 60 * 1000;
  const KEY = "tdp-contact-last-sent";
  const lastSent = () => {
    try {
      return Number(localStorage.getItem(KEY)) || 0;
    } catch {
      return 0;
    }
  };
  const [wait, setWait] = useState(() => Math.max(0, lastSent() + COOLDOWN - Date.now()));
  const waiting = wait > 0;
  useEffect(() => {
    if (!waiting) {
      return;
    }
    const id = setInterval(() => setWait(Math.max(0, lastSent() + COOLDOWN - Date.now())), 1000);
    return () => clearInterval(id);
  }, [waiting]); // eslint-disable-line react-hooks/exhaustive-deps
  const clock = (ms) => {
    const t = Math.ceil(ms / 1000);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  };
  const [popup, setPopup] = useState(false);
  // at most 3 messages a day from one browser
  const DAY_KEY = "tdp-contact-day";
  const DAILY = 3;
  const todays = () => {
    try {
      const list = JSON.parse(localStorage.getItem(DAY_KEY) || "[]");
      return Array.isArray(list) ? list.filter((t) => Date.now() - Number(t) < 864e5) : [];
    } catch {
      return [];
    }
  };
  const [dayFull, setDayFull] = useState(() => todays().length >= DAILY);
  // people take a few seconds to fill a form; bots submit instantly
  const openedAt = useRef(Date.now());

  const send = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    if (new FormData(form).get("_honey")) {
      return; // a bot filled the hidden field
    }
    const c = compose(form);
    const found = {};
    [
      ["nm", c.v.name],
      ["ph", c.v.mobile],
      ["em", c.v.email],
    ].forEach(([k, val]) => {
      const m = check(k, val);
      if (m) {
        found[k] = m;
      }
    });
    setErr(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.elements[first]?.focus();
      return;
    }
    const left = lastSent() + COOLDOWN - Date.now();
    if (left > 0) {
      setWait(left);
      return;
    }
    if (todays().length >= DAILY) {
      setDayFull(true);
      return;
    }
    if (Date.now() - openedAt.current < 3000) {
      return; // sent faster than a person could type: ignore
    }
    setLast(c);
    setStatus("sending");
    const estimate = quote
      ? clean(
          [
            `${quote.service}${quote.ref ? ` (${quote.ref})` : ""}`,
            ...quote.items.map(([k, v]) => `• ${k}: ${v}`),
            quote.total ? `One-time estimate: ${quote.total}` : "",
            quote.monthly ? `Monthly: ${quote.monthly}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
          LIMITS.estimate,
        )
      : "";
    // Saved as a response of our Google Form (no e-mail app needed).
    const description = [
      c.v.message,
      c.v.location ? `Location: ${c.v.location}` : "",
      yn ? `Needs help choosing a service: ${yn}` : "",
      estimate ? `Price estimate:\n${estimate}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    const ok = await sendToGoogleForm({
      name: c.v.name,
      email: c.v.email,
      company: c.v.company,
      mobile: c.v.mobile,
      services: sv,
      description,
    });
    setStatus(ok ? "sent" : "failed");
    if (ok) {
      try {
        localStorage.setItem(KEY, String(Date.now()));
        localStorage.setItem(DAY_KEY, JSON.stringify([...todays(), Date.now()]));
      } catch {
        /* private browsing: nothing stored */
      }
      setWait(COOLDOWN);
      setDayFull(todays().length >= DAILY);
      setPopup(true);
    }
  };
  const F = (id, label, ph, type = "text", { wide = false, need = true, hint = "" } = {}) => (
    <label className={"tdp-cf" + (wide ? " full" : "") + (err[id] ? " bad" : "")}>
      <span>
        {label}
        {need ? <i>*</i> : <em className="opt"> (optional)</em>}
      </span>
      <input
        name={id}
        type={type}
        required={need}
        maxLength={
          { nm: LIMITS.name, co: LIMITS.company, ph: LIMITS.mobile, em: LIMITS.email, loc: LIMITS.location }[
            id
          ]
        }
        placeholder={ph}
        aria-invalid={err[id] ? true : undefined}
        aria-describedby={err[id] ? `${id}-err` : undefined}
        onInput={() => err[id] && setErr((e) => ({ ...e, [id]: "" }))}
        onBlur={(e) =>
          need && e.target.value && setErr((x) => ({ ...x, [id]: check(id, e.target.value.trim()) }))
        }
        autoComplete={
          {
            nm: "name",
            co: "organization",
            ph: "tel",
            em: "email",
            loc: "address-level2",
          }[id]
        }
        inputMode={type === "tel" ? "tel" : undefined}
      />
      {err[id] ? (
        <small id={`${id}-err`} className="tdp-cferr" role="alert">
          {err[id]}
        </small>
      ) : (
        hint && <small className="tdp-cfhint">{hint}</small>
      )}
    </label>
  );
  return (
    <div ref={root} data-light="" className="tdp-ct">
      <div className="tdp-ctstage">
        <div className="tdp-ctpad">
          <div className={`${FONT_MONO} tdp-ctlab`}>
            <span />
            04 — Contact us
          </div>
          <h2 className={`${FONT_DISPLAY} tdp-ctbig`}>
            Let's build
            <br />
            something <em>great.</em>
          </h2>
        </div>
      </div>
      <div className="tdp-ctsheet">
        <div className="tdp-ctpad">
          <div className="tdp-cthead">
            <h3 className={FONT_DISPLAY}>Contact us</h3>
            {!full && (
              <button type="button" data-no-burst="" onClick={() => go?.("contact")} className="tdp-ctq">
                Get a quote{" "}
                <ArrowRightIcon
                  style={{
                    width: "16px",
                    height: "16px",
                  }}
                />
              </button>
            )}
          </div>
          <form ref={formRef} onSubmit={send} noValidate className="tdp-ctform">
            <p className="tdp-ctintro">We're excited to hear about your project.</p>
            <p className="tdp-ctdirect">
              Or reach us directly: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span aria-hidden="true"> · </span>
              <a href={PHONE_TEL}>{PHONE}</a>
            </p>
            <SocialButtons className="tdp-ctsocial" />
            <div className="tdp-ctrow">
              <span>General information</span>
              <span className="r">*Required</span>
            </div>
            <p className="tdp-ctwhy">
              No account needed. We use these details to send you your quote and get back to you.
            </p>
            {/* hidden trap: people never see or fill this, spam bots do */}
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              className="tdp-hp"
              aria-hidden="true"
            />
            <div className="tdp-ctgrid">
              {F("nm", "Your name", "Enter your full name")}
              {F("co", "Company name", "If you have one", "text", { need: false })}
              {F("ph", "Mobile number", "98XXXXXXXX", "tel")}
              {F("em", "Gmail address", "yourname@gmail.com", "email")}
              {F("loc", "Where are you located?", "City and country", "text", { wide: true, need: false })}
            </div>
            {full && (
              <Fragment>
                <div className="tdp-ctrow sep">
                  <span>Project information</span>
                </div>
                <fieldset className="tdp-ctfs">
                  <legend>Do you need help choosing a service?</legend>
                  <div className="tdp-ctyn">
                    {["Yes", "No"].map((v) => (
                      <label key={v}>
                        <input type="radio" name="yn" checked={yn === v} onChange={() => setYn(v)} />
                        <span className="box" />
                        {v}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="tdp-ctfs">
                  <legend>
                    Choose a service <em>(multiple selection)</em>
                  </legend>
                  <div className="tdp-ctchips">
                    {SV.map((v) => (
                      <button
                        type="button"
                        data-no-burst=""
                        aria-pressed={sv.includes(v)}
                        onClick={() => setSv((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]))}
                        className={"tdp-ctchip" + (sv.includes(v) ? " on" : "")}
                        key={v}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </fieldset>
                {quote && (
                  <div className="tdp-ctquote">
                    <div className="flex items-baseline justify-between gap-3">
                      <b>
                        Your estimate · {quote.service}
                        {quote.ref ? ` · ${quote.ref}` : ""}
                      </b>
                      <button type="button" data-no-burst="" onClick={() => go?.("packages")}>
                        Change it
                      </button>
                    </div>
                    <ul>
                      {quote.items.map(([k, v]) => (
                        <li key={k}>
                          <span>{k}</span>
                          <span>{v}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="tdp-ctquote-total">
                      {quote.total && (
                        <span>
                          One-time <b>{quote.total}</b>
                        </span>
                      )}
                      {quote.monthly && (
                        <span>
                          Monthly <b>{quote.monthly}</b>
                        </span>
                      )}
                    </div>
                    <small>This estimate is sent to us with your message.</small>
                  </div>
                )}
                <label className="tdp-cf full">
                  <span>Tell us about your project</span>
                  <textarea
                    name="msg"
                    maxLength={LIMITS.message}
                    defaultValue={prefillText}
                    rows={4}
                    placeholder="A few lines about what you need, your timeline and budget"
                  />
                </label>
              </Fragment>
            )}
            {status === "sent" ? (
              <div className="tdp-ctdone" role="status">
                <b>
                  Thank you{last?.v.name ? `, ${last.v.name.split(" ")[0]}` : ""}! Your message is on its way.
                </b>
                <span>
                  It reached us safely. We usually reply within one working day, by e-mail or on{" "}
                  {last?.v.mobile}.
                </span>
                <SocialButtons
                  text={last ? `Hi, I just sent an enquiry on your website.\n\n${last.text}` : ""}
                />
              </div>
            ) : (
              <Fragment>
                {status === "failed" && (
                  <div className="tdp-ctfail" role="alert">
                    <b>
                      {googleFormReady()
                        ? "We couldn't send it from here."
                        : "Please send it by e-mail or WhatsApp."}
                    </b>
                    <span>
                      {googleFormReady()
                        ? "Please send the same details by e-mail or WhatsApp. Nothing you typed is lost."
                        : "Everything you typed is ready to go. Pick e-mail or WhatsApp below."}
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={last ? mailtoFor(last) : `mailto:${EMAIL}`}
                        className="tdp-ctalt"
                        data-no-burst=""
                      >
                        Send by e-mail instead
                      </a>
                      <SocialButtons text={last?.text || ""} />
                    </div>
                  </div>
                )}
                {dayFull && !waiting && (
                  <p className="tdp-ctwait" role="status">
                    You've already sent us a few messages today. We'll get back to you soon, or chat with us
                    on WhatsApp right now.
                  </p>
                )}
                {waiting && (
                  <p className="tdp-ctwait" role="status">
                    You've just sent us a message. To stop repeat messages you can send another in{" "}
                    <b>{clock(wait)}</b>, or chat with us on WhatsApp right now.
                  </p>
                )}
                <div className="tdp-ctsend">
                  <small>
                    Sent straight to us, or <span className="whitespace-nowrap">message us on WhatsApp.</span>
                  </small>
                  <div className="flex flex-wrap items-center justify-end gap-2.5">
                    <SocialButtons getText={() => (formRef.current ? compose(formRef.current).text : "")} />
                    <button
                      type="submit"
                      data-no-burst=""
                      className="tdp-ctsub"
                      disabled={status === "sending" || waiting || dayFull}
                    >
                      {status === "sending" ? "Sending…" : waiting ? `Wait ${clock(wait)}` : "Send message"}{" "}
                      <ArrowRightIcon
                        style={{
                          width: "16px",
                          height: "16px",
                        }}
                      />
                    </button>
                  </div>
                </div>
              </Fragment>
            )}
          </form>
        </div>
      </div>
      {popup && createPortal(<ThanksPopup onClose={() => setPopup(false)} />, document.body)}
    </div>
  );
}

/** Small pop-up after sending: "Thank you!! We'll reply to you shortly. — The Devpers". Esc, Done or the backdrop closes it. */
function ThanksPopup({ onClose }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="tdp-thx" role="dialog" aria-modal="true" aria-labelledby="tdp-thx-t">
      <button type="button" aria-label="Close" className="tdp-thx-bg" onClick={onClose} />
      <div className="tdp-thx-card">
        <button type="button" aria-label="Close" className="tdp-thx-x" onClick={onClose}>
          <XIcon className="h-4 w-4" />
        </button>
        <span className="tdp-thx-tick">
          <CheckIcon className="h-6 w-6" strokeWidth={3} />
        </span>
        <h3 id="tdp-thx-t">Thank you!!</h3>
        <p>We'll reply to you shortly.</p>
        <p className="tdp-thx-sign">— <b className="tdp-name">The Devpers</b></p>
        <div className="tdp-thx-btns">
          <button type="button" className="tdp-thx-ok" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
