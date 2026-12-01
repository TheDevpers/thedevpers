import { useRef, useState } from "react";
export function TiltCard({ children, className = "" }) {
  const a = useRef(null);
  const [o, r] = useState({
    x: 0,
    y: 0,
  });
  return (
    <div
      ref={a}
      className={`[perspective:1000px] ${className}`}
      onPointerMove={(l) => {
        if (l.pointerType !== "mouse") {
          return;
        }
        const s = a.current.getBoundingClientRect();
        r({
          x: ((l.clientY - s.top) / s.height - 0.5) * -10,
          y: ((l.clientX - s.left) / s.width - 0.5) * 12,
        });
      }}
      onPointerLeave={() =>
        r({
          x: 0,
          y: 0,
        })
      }
    >
      <div
        className="h-full transition-transform duration-200 ease-out [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${o.x}deg) rotateY(${o.y}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
