import { ArrowRightIcon } from "lucide-react";
import { DISCLAIMER } from "../data/estimate.js";
import { AskPrice } from "../sections/packages/AskPrice.jsx";

const PROMISES = [
  ["A taste of the price", "You see a rough range in less than a minute."],
  ["The full price in person", "A talk first, then one clear price."],
  ["You own everything", "Code, design and content are yours."],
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
          No two businesses have exactly the same requirements. Explore your project needs and get an initial
          estimate to help you plan your next step.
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
      <ul className="ap-facts">
        {PROMISES.map(([t, d]) => (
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
          Request a project consultation <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}
