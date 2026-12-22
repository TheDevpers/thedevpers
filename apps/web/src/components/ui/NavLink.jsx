import { pageHref } from "../../lib/router.js";

export const NavLink = ({ to, go, className = "", children, onClick, ...l }) => (
  <a
    {...l}
    href={pageHref(to)}
    onClick={(s) => {
      s.preventDefault();
      onClick?.();
      go(to);
    }}
    className={className}
  >
    {children}
  </a>
);
