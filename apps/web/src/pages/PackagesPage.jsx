import { ArrowRightIcon } from "lucide-react";
import { DISCLAIMER, PACKAGES } from "../data/estimate.js";
import { AskPrice } from "../sections/packages/AskPrice.jsx";

const FACTS = [
  [
    "The estimate is a guide",
    "Dev starts with the smallest version of what you need and adds something for each answer. That gives a range, not an offer.",
  ],
  [
    "What changes the price",
    "The number of pages or products, special features, connections to other systems, languages and how soon you need it.",
  ],
  [
    "Your written quote",
    "It lists what you receive, what is not included, the timeline and the full price. Work starts only after you agree.",
  ],
  [
    "Payment",
    "How much to pay, when and how is written in your quote before the project starts. This website does not take payments.",
  ],
  [
    "Rounds of changes",
    "You see the design before it is built, so changes come early. How many rounds are included is written in your quote.",
  ],
  ["Extra work", "New wishes are priced first and added only when you say yes."],
  [
    "Other costs",
    "Domain, hosting, photography, printing and the fees of payment or SMS companies are apart, unless your quote says otherwise.",
  ],
  [
    "Timeline",
    "The weeks shown are usual, not guaranteed. The dates also depend on how soon texts, photos and feedback arrive.",
  ],
  [
    "Handover and support",
    "You own the website, the code and the designs once the project is finished and paid. Hosting, updates, backups and help are optional and agreed separately.",
  ],
];

/** Packages: Dev asks what people need and gives a rough price. */
export function PackagesPage({ contactWith }) {
  return (
    <section data-light="" data-flow="" className="ap-page">
      <div className="ap-hero">
        <h1>
          Every project starts with <span className="tdp-cloth-dark">understanding what you need.</span>
        </h1>
        <p className="ap-lead">
          No two businesses have exactly the same requirements. Project estimates depend on scope,
          functionality, design requirements and delivery expectations.
        </p>
      </div>
      <div className="ap-intro">
        <h2>Get a starting point for your project.</h2>
        <p>
          Tell Dev a little about what you&rsquo;re planning. The estimator gives an indicative price based on
          the options you select. Your final project proposal may vary depending on the scope, complexity,
          integrations and specific requirements.
        </p>
      </div>
      <AskPrice contactWith={contactWith} />
      <p className="ap-small">{DISCLAIMER}</p>
      <div className="ap-scope">
        <h2>
          What you <span className="tdp-cloth-dark">actually receive.</span>
        </h2>
        {PACKAGES.map((k) => (
          <article key={k.id}>
            <h3>
              {k.name}
              <small>
                {k.for} Usually {k.time}.
              </small>
            </h3>
            <p>
              <b>What you get</b>
              {k.gets}
            </p>
            <p>
              <b>Priced apart</b>
              {k.apart}
            </p>
          </article>
        ))}
      </div>
      <ul className="ap-facts">
        {FACTS.map(([t, d]) => (
          <li key={t}>
            <b>{t}</b>
            {d}
          </li>
        ))}
      </ul>
      <div className="ap-end">
        <div>
          <h2>
            Have a project that <span className="tdp-cloth-dark">doesn&rsquo;t fit a package?</span>
          </h2>
          <p>
            Share what you&rsquo;re planning, discuss your requirements and get a suitable project proposal.
          </p>
        </div>
        <button type="button" className="ap-go" onClick={() => contactWith({ needs: [], message: "" })}>
          Request a formal quotation <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
