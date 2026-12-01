export const NavLink = ({ to, go, className = "", children, onClick, ...l }) => (
  <a
    {...l}
    href={`#${to}`}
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
