const NAME = {
  fontFamily: "'Bricolage Grotesque', sans-serif",
  fontWeight: 800,
  fill: "currentColor",
  textAnchor: "middle",
};

/** A momo with its folds, 60 wide, around 0,0: the made-up brand of these examples. */
function Momo({ face = false }) {
  return (
    <g>
      <path
        d="M-30 10C-30-6-16-13-7-19-4-26 4-26 7-19 16-13 30-6 30 10 30 20 18 23 0 23S-30 20-30 10Z"
        fill="currentColor"
      />
      <g className="ap-art-line" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M-5-15C-10-9-15-6-18 0M0-16V-5M5-15C10-9 15-6 18 0" />
        {face && <path d="M-6 14Q0 19 6 14" />}
      </g>
      {face && (
        <g className="ap-art-dot" fill="#fff">
          <circle cx="-10" cy="8" r="3" />
          <circle cx="10" cy="8" r="3" />
        </g>
      )}
    </g>
  );
}

const TYPES = {
  word: (
    <text {...NAME} x="80" y="56" fontSize="46" letterSpacing="-3">
      momo
    </text>
  ),
  letters: (
    <text {...NAME} x="80" y="62" fontSize="60" letterSpacing="-9">
      MM
    </text>
  ),
  symbol: (
    <g transform="translate(80 42) scale(1.25)">
      <Momo />
    </g>
  ),
  both: (
    <>
      <g transform="translate(34 42) scale(.86)">
        <Momo />
      </g>
      <text {...NAME} x="113" y="53" fontSize="33" letterSpacing="-2">
        momo
      </text>
    </>
  ),
  emblem: (
    <>
      <circle cx="80" cy="42" r="39" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <g transform="translate(80 32) scale(.68)">
        <Momo />
      </g>
      <text {...NAME} x="80" y="66" fontSize="15" letterSpacing=".5">
        MOMO
      </text>
    </>
  ),
  mascot: (
    <g transform="translate(80 40) scale(1.1)">
      <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-28 8-40 14M28 6 40-8M-9 21V33H-15M9 21V33H15" />
      </g>
      <Momo face />
    </g>
  ),
};

/** The six types of logos, each drawn for the same made-up brand, so people see the difference. */
export function LogoArt({ type }) {
  return (
    <svg viewBox="0 0 160 84" aria-hidden="true" className="ap-art">
      {TYPES[type]}
    </svg>
  );
}
