import { Fragment } from "react";
import { PHONES, tel } from "../../data/contact.js";

/** Our phone numbers, each a link that calls it, with a dot between them. */
export function Phones({ className, tabIndex }) {
  return PHONES.map((n, i) => (
    <Fragment key={n}>
      {i > 0 && <span aria-hidden="true"> · </span>}
      <a href={tel(n)} tabIndex={tabIndex} className={className} style={{ whiteSpace: "nowrap" }}>
        {n}
      </a>
    </Fragment>
  ));
}
