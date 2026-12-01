import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { FONT_SERIF } from "../../lib/theme.js";
export function MenuItem({ item, index, open, active, onPick }) {
  const l = useMediaQuery("(min-width: 768px)");
  const s = item.label.toUpperCase().split("");
  return (
    <li
      className="relative"
      style={{
        opacity: open ? 1 : 0,
        transform: open ? "none" : "translateY(40px)",
        transition: `opacity .6s ease ${open ? 0.25 + index * 0.06 : 0}s, transform .8s cubic-bezier(.2,.8,.2,1) ${open ? 0.25 + index * 0.06 : 0}s`,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0 origin-left border-t-2 border-dashed border-[#DDF0EF]"
        style={{
          transform: open ? "scaleX(1)" : "scaleX(0)",
          transition: `transform 1s cubic-bezier(.2,.8,.2,1) ${open ? 0.15 + index * 0.06 : 0}s`,
        }}
      />
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        onClick={() => onPick(item.to)}
        aria-label={item.label}
        aria-current={active ? "page" : undefined}
        className="group relative block w-full overflow-hidden text-left outline-none"
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(90deg,#FFFFFF_0%,#E6F4F3_35%,#BFE0E5_70%,#8FBAC4_100%)] transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        <span
          className={`${FONT_SERIF} relative flex items-start py-[0.1em] text-[clamp(2.4rem,min(12vw,7.5vh),4rem)] md:text-[clamp(2.4rem,min(6.2vw,8.2vh),6.2rem)] uppercase leading-[1] tracking-[-0.01em] text-[#FFFFFF] [text-shadow:0_1px_0_rgba(0,0,0,0)] `}
          style={{
            paddingLeft: `${l ? item.x : 4 + (index % 3) * 6}%`,
          }}
        >
          <span className="flex overflow-hidden">
            {s.map((u, i) => (
              <span className="relative inline-block overflow-hidden" key={i}>
                <span
                  className="block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                  style={{
                    transitionDelay: `${i * 22}ms`,
                  }}
                >
                  {u === " " ? "\xA0" : u}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block translate-y-full text-black transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
                  style={{
                    transitionDelay: `${i * 22}ms`,
                  }}
                >
                  {u === " " ? "\xA0" : u}
                </span>
              </span>
            ))}
          </span>
          {item.count && (
            <span
              className={`${FONT_SERIF} ml-1 mt-[0.3em] text-[0.22em] leading-none tracking-normal transition-colors duration-500 group-hover:text-black`}
            >
              ({item.count})
            </span>
          )}
          {active && (
            <span
              className="ml-3 mt-[0.45em] h-[0.14em] w-[0.14em] rounded-full bg-[#FFFFFF] transition-colors group-hover:bg-black"
              aria-hidden="true"
            />
          )}
        </span>
      </button>
    </li>
  );
}
