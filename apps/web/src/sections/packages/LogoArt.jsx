import { useEffect, useRef } from "react";
import { tdMark } from "../../components/brand/assets.js";
import { blend, drawRobot, HELLO, STAND } from "../home/story/robot.js";

/** "The Devpers" in the letters of our own logo. */
function Name({ x, y, size }) {
  return (
    <text x={x} y={y} fontSize={size} className="tdp-name" fill="currentColor" textAnchor="middle">
      The Devpers
    </text>
  );
}

/** Our TD mark in one colour (its picture is used as a mask), `w` wide around x,y. */
function Mark({ id, x, y, w }) {
  const h = (w * 180) / 214;
  const box = { x: x - w / 2, y: y - h / 2, width: w, height: h };
  return (
    <>
      <mask id={id} style={{ maskType: "alpha" }}>
        <image href={tdMark} {...box} />
      </mask>
      <rect {...box} fill="currentColor" mask={`url(#${id})`} />
    </>
  );
}

/** Dev himself, waving. */
function Mascot() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    const c = cv.getContext("2d");
    // as many dots as the screen shows, so his edges stay smooth
    const dots = Math.min(3, window.devicePixelRatio || 1);
    cv.width = 160 * dots;
    cv.height = 84 * dots;
    c.scale(dots, dots);
    c.translate(80, 82);
    c.scale(0.155, 0.155);
    drawRobot(c, blend(STAND, HELLO, 1));
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="ap-art" />;
}

const TYPES = {
  word: <Name x="80" y="51" size="29" />,
  letters: <Mark id="ap-td-1" x={80} y={42} w={72} />,
  // Dev's face
  symbol: (
    <g transform="translate(47 6) scale(1.38)">
      <g fill="currentColor">
        <rect x="22.5" y="5" width="3" height="8" />
        <circle cx="24" cy="5" r="3.6" />
        <rect x="1" y="21" width="5" height="12" rx="2.5" />
        <rect x="42" y="21" width="5" height="12" rx="2.5" />
        <path
          fillRule="evenodd"
          d="M17 11H31A12 12 0 0 1 43 23V31A12 12 0 0 1 31 43H17A12 12 0 0 1 5 31V23A12 12 0 0 1 17 11ZM18 17A8 8 0 0 0 10 25V29A8 8 0 0 0 18 37H30A8 8 0 0 0 38 29V25A8 8 0 0 0 30 17Z"
        />
        <rect x="16" y="22" width="5" height="9" rx="2.5" />
        <rect x="27" y="22" width="5" height="9" rx="2.5" />
      </g>
    </g>
  ),
  both: (
    <>
      <Mark id="ap-td-2" x={24} y={42} w={38} />
      <Name x="103" y="49" size="21" />
    </>
  ),
  emblem: (
    <>
      <circle cx="80" cy="42" r="40" fill="none" stroke="currentColor" strokeWidth="3" />
      <Mark id="ap-td-3" x={80} y={32} w={36} />
      <Name x="80" y="62" size="12" />
    </>
  ),
};

/** The six types of logos, each one shown with The Devpers, so people see the difference. */
export function LogoArt({ type }) {
  if (type === "mascot") {
    return <Mascot />;
  }
  return (
    <svg viewBox="0 0 160 84" aria-hidden="true" className="ap-art">
      {TYPES[type]}
    </svg>
  );
}
