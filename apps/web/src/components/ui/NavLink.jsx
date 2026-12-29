import { pageHref } from "../../lib/router.js";

export const NavLink = ({ to, part, go, className = "", children, onClick, ...l }) => (
  <a
    {...l}
    href={pageHref(to)}
    onClick={(s) => {
      s.preventDefault();
      onClick?.();
      go(to, part);
    }}
    className={className}
  >
    {children}
  </a>
);
