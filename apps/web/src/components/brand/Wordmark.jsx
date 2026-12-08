import { BrandMark } from "./BrandMark.jsx";

/**
 * The Devpers wordmark as real text (sharp at any size, selectable, readable by
 * screen readers): TD icon | "thedevpers" with "CODE • CREATE • ELEVATE" underneath.
 * `size` = height of the "thedevpers" letters in px (everything else scales with it).
 * Colour comes from the text colour (currentColor).
 */
export function Wordmark({ size = 30, className = "", style }) {
  return (
    <span
      className={`inline-flex items-center ${className}`}
      style={{ fontSize: size, gap: "0.42em", lineHeight: 1, ...style }}
      aria-label="The Devpers — Code, Create, Elevate"
      role="img"
    >
      <BrandMark mono={true} className="h-[1.62em] w-auto" />
      <span aria-hidden="true" className="h-[1.72em] w-px bg-current opacity-80" />
      <span aria-hidden="true" className="flex flex-col">
        <span
          className="font-['Manrope',ui-sans-serif,system-ui,sans-serif] font-semibold"
          style={{ fontSize: "1em", letterSpacing: "-0.01em", lineHeight: 1 }}
        >
          thedevpers
        </span>
        <span
          className="font-['Manrope',ui-sans-serif,system-ui,sans-serif] font-bold uppercase"
          style={{ fontSize: "0.29em", letterSpacing: "0.34em", marginTop: "0.6em", lineHeight: 1 }}
        >
          Code • Create • Elevate
        </span>
      </span>
    </span>
  );
}
