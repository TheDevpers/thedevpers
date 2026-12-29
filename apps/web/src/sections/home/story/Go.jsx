import { ArrowRightIcon } from "lucide-react";
import { pageHref } from "../../../lib/router.js";

/** A button that opens another page of the site (or a `part` of it, by its id). */
export const Go = ({ to, part, go, solid = false, children }) => (
  <a
    href={pageHref(to)}
    className={`hs-btn ${solid ? "solid" : ""}`}
    onClick={(e) => {
      e.preventDefault();
      go(to, part);
    }}
  >
    {children}
    {!solid && <ArrowRightIcon />}
  </a>
);
