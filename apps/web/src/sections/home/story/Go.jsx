import { ArrowRightIcon } from "lucide-react";
import { pageHref } from "../../../lib/router.js";

/** A button that opens another page of the site. */
export const Go = ({ to, go, solid = false, children }) => (
  <a
    href={pageHref(to)}
    className={`hs-btn ${solid ? "solid" : ""}`}
    onClick={(e) => {
      e.preventDefault();
      go(to);
    }}
  >
    {children}
    {!solid && <ArrowRightIcon />}
  </a>
);
