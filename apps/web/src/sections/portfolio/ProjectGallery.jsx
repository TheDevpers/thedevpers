import { useRef, useState } from "react";
import { DeviceMock } from "../../components/mockups/DeviceMock.jsx";
import { FEATURED_PROJECTS } from "../../data/projects.js";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
export function ProjectGallery() {
  const e = useRef(null);
  const [t, a] = useState(-1);
  const [o, r] = useState({
    x: 0,
    y: 0,
  });
  const l = useMediaQuery("(min-width: 1024px)");
  return (
    <div
      ref={e}
      className="relative"
      onPointerMove={(s) => {
        const u = e.current.getBoundingClientRect();
        r({
          x: s.clientX - u.left,
          y: s.clientY - u.top,
        });
      }}
      onPointerLeave={() => a(-1)}
    >
      <ul className="border-t border-white/10">
        {FEATURED_PROJECTS.map((s, u) => (
          <li
            onPointerEnter={() => a(u)}
            className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 py-6 transition-colors sm:grid-cols-[3rem_1fr_auto_auto] sm:gap-8 sm:py-8"
            key={s.name}
          >
            <span className={`${FONT_MONO} hidden text-xs text-[#A1A1AA] sm:block`}>0{u + 1}</span>
            <div className="min-w-0">
              <div
                className={`${FONT_DISPLAY} text-3xl font-semibold tracking-tight transition-all duration-500 sm:text-5xl ${t === u ? "translate-x-3 text-[#FFFFFF]" : t === -1 ? "text-[#FFFFFF]" : "text-[#71717A]"}`}
              >
                {s.name}
              </div>
              <div className="mt-1 text-sm text-[#CFE7EA] lg:hidden">{s.result}</div>
            </div>
            <span className="hidden text-sm text-[#A1A1AA] sm:block">{s.type}</span>
            <span className={`${FONT_MONO} text-xs text-[#A1A1AA]`}>{s.year}</span>
          </li>
        ))}
      </ul>
      {l && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 z-10 w-[26rem] transition-[opacity,transform] duration-300 ease-out ${t >= 0 ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: `translate(${o.x + 30}px, ${o.y - 140}px) rotate(${t >= 0 ? -3 : 0}deg) scale(${t >= 0 ? 1 : 0.85})`,
          }}
        >
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-md shadow-2xl shadow-black/70">
            {FEATURED_PROJECTS.map((s, u) => (
              <div className={`${u === t ? "block" : "hidden"}`} key={s.name}>
                <div
                  className={`relative flex h-56 items-center justify-center bg-gradient-to-br ${s.tint} p-8`}
                >
                  <div className="w-4/5">
                    <DeviceMock mock={s.mock} tint={s.tint} />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-sm text-[#A1A1AA]">{s.type}</span>
                  <span className="text-sm font-medium text-[#CFE7EA]">{s.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
