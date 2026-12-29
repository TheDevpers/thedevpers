import { useRef, useState } from "react";
import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { DevHost } from "../../components/dev/DevHost.jsx";
import { FAQ } from "../../data/faq.js";
import { useReveal } from "../about/AboutSections.jsx";

/** What Dev says when a question is opened, in the order of the questions in data/faq.js. */
const SAY = [
  "Hello Google!",
  "Good things take a little time.",
  "Simple is best. Look at me!",
  "Ask me on the Packages page.",
  "It is all yours.",
  "Phones too, of course.",
  "Nobody disappears here!",
  "Nobody gets past me.",
  "Just say hello.",
];

/** Q&A at the end of Services: an answer opens only when its question is clicked (one at a time). Dev stands on the list. */
export function ServicesFAQ({ contactWith }) {
  const ref = useReveal();
  const dev = useRef(null);
  const [open, setOpen] = useState(-1); // all closed until a question is clicked
  return (
    <section
      ref={ref}
      id="qa"
      data-flow=""
      className="tdp-ab tdp-ab-faq tdp-glow"
      aria-labelledby="tdp-ab-faq"
    >
      <div className="tdp-ab-wrap">
        <div className="tdp-ab-head">
          <p className="tdp-ab-eyebrow" data-rv="">
            Q&amp;A
          </p>
          <h2 id="tdp-ab-faq" className="tdp-ab-h2" data-rv="">
            Questions people ask <span>before they start.</span>
          </h2>
        </div>
        <DevHost
          api={dev}
          className="tdp-ab-dev"
          size={(w) => (w < 200 ? 0.27 : 0.36)}
          hello="Any questions?"
          lines={["Click a question, not me!", "Okay, you can click me too.", "Ask me anything, top right."]}
        />
        <ul className="tdp-ab-faqlist">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              // open/closed is an attribute, not a class: the class list also holds the scroll fade-in ("in")
              <li
                key={f.q}
                data-open={on ? "true" : "false"}
                data-rv=""
                style={{ "--d": `${Math.min(i, 5) * 0.06}s` }}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`tdp-faq-${i}`}
                    id={`tdp-faqq-${i}`}
                    onClick={() => {
                      setOpen(on ? -1 : i);
                      if (!on) {
                        dev.current.do(i % 2 ? "cheer" : "hop");
                        dev.current.say(SAY[i % SAY.length]);
                      }
                    }}
                  >
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="q">{f.q}</span>
                    <span className="i" aria-hidden="true">
                      <PlusIcon strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`tdp-faq-${i}`}
                  role="region"
                  aria-labelledby={`tdp-faqq-${i}`}
                  className="tdp-ab-ans"
                >
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="tdp-ab-cta" data-rv="">
          <div>
            <h2>
              Not sure <span>what your business needs?</span>
            </h2>
            <p>
              Share a little about your business and what you&rsquo;re trying to achieve, and get help
              understanding the options and finding a suitable direction.
            </p>
          </div>
          <div className="tdp-ab-ctabtns">
            <button
              type="button"
              className="tdp-ab-btn"
              onClick={() => contactWith?.({ needs: [], message: "" })}
            >
              Talk to our team
              <span>
                <ArrowRightIcon strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
