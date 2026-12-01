import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
/**
 * Contact section: big sticky title with a white "sheet" form sliding up over it.
 * - Home page: `full` = false -> only the contact fields + "Get a quote" button.
 * - Contact page: `full` = true -> adds project information (service picker, message).
 * `prefill` comes from "Get a quote for this" buttons: { needs: string[], message: string }
 * (a plain string is accepted too). It preselects the matching service and fills the message.
 * Submitting opens the visitor's e-mail app with everything filled in (no backend yet).
 */
export function ContactSheet({ go, full = false, prefill }) {
  const root = useRef(null);
  const prefillText = typeof prefill === "string" ? prefill : prefill?.message || "";
  const [sv, setSv] = useState(() => {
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
  const send = (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const g = (k) => (fd.get(k) || "").toString().trim();
    const body = `Name: ${g("fn")} ${g("ln")}\nPhone: ${g("ph")}\nEmail: ${g("em")}\nLocation: ${g("loc")}\nNeeds help choosing: ${yn || "-"}\nServices: ${sv.join(", ") || "-"}\n\n${g("msg")}`;
    window.location.href = `mailto:hello@thedevpers.com?subject=${encodeURIComponent("New project enquiry from " + g("fn") + " " + g("ln"))}&body=${encodeURIComponent(body)}`;
  };
  const F = (id, label, ph, type = "text", full = false) => (
    <label className={"tdp-cf" + (full ? " full" : "")}>
      <span>
        {label}
        <i>*</i>
      </span>
      <input
        name={id}
        type={type}
        required={true}
        placeholder={ph}
        autoComplete={
          {
            fn: "given-name",
            ln: "family-name",
            ph: "tel",
            em: "email",
            loc: "address-level2",
          }[id]
        }
      />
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
          <form onSubmit={send} className="tdp-ctform">
            <p className="tdp-ctintro">We're excited to hear about your project.</p>
            <div className="tdp-ctrow">
              <span>General information</span>
              <span className="r">*Required</span>
            </div>
            <div className="tdp-ctgrid">
              {F("fn", "Name", "Enter name")}
              {F("ln", "Last name", "Enter last name")}
              {F("ph", "Phone number", "Enter phone number", "tel")}
              {F("em", "E-mail address", "Enter e-mail address", "email")}
              {F("loc", "Where are you located?", "Enter city and country", "text", true)}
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
                <label className="tdp-cf full">
                  <span>Tell us about your project</span>
                  <textarea
                    name="msg"
                    defaultValue={prefillText}
                    rows={4}
                    placeholder="A few lines about what you need, your timeline and budget"
                  />
                </label>
              </Fragment>
            )}
            <div className="tdp-ctsend">
              <small>Sending opens your e-mail app with everything filled in.</small>
              <button type="submit" data-no-burst="" className="tdp-ctsub">
                Send message{" "}
                <ArrowRightIcon
                  style={{
                    width: "16px",
                    height: "16px",
                  }}
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
