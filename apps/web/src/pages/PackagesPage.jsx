import { AskPrice } from "../sections/packages/AskPrice.jsx";

const PROMISES = [
  ["A taste of the price", "You see a rough range in less than a minute."],
  ["The full price in person", "We talk first, then give you one clear price."],
  ["You own everything", "Code, design and content are yours."],
];

/** Packages: Dev asks what people need and gives a rough price. */
export function PackagesPage({ contactWith }) {
  return (
    <section data-light="" data-flow="" className="ap-page">
      <h1>
        What will it cost? <span className="tdp-cloth-dark">Ask Dev.</span>
      </h1>
      <p className="ap-lead">
        Tell him what you need and get a rough price. For the full price, talk to us in person.
      </p>
      <AskPrice contactWith={contactWith} />
      <ul className="ap-facts">
        {PROMISES.map(([t, d]) => (
          <li key={t}>
            <b>{t}</b>
            {d}
          </li>
        ))}
      </ul>
    </section>
  );
}
