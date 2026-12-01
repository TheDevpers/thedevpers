import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import { PROJECTS, PROJECT_ICONS } from "../../data/projects.js";
import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
export function RingCardBack({ p, index }) {
  const _Component18 = PROJECT_ICONS[p.name] || SparklesIcon;
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.3em] border border-white/15 bg-[#0B0F10] shadow-[0_2em_3em_-1.2em_rgba(0,0,0,0.8)]">
      <div
        className={`relative flex h-[58%] items-center justify-center overflow-hidden bg-gradient-to-br ${p.tint}`}
      >
        <span className="absolute -left-[1.4em] -top-[1.4em] h-[5em] w-[5em] rounded-full border-[0.12em] border-white/25" />
        <span className="absolute -bottom-[2em] -right-[1em] h-[6em] w-[6em] rounded-full bg-white/15" />
        <span className="absolute left-[0.9em] top-[0.8em] font-['JetBrains_Mono',monospace] text-[0.55em] tracking-[0.2em] text-white/80">
          {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
        </span>
        <_Component18
          className="relative h-[2.6em] w-[2.6em] text-white drop-shadow-[0_0.3em_0.6em_rgba(0,0,0,0.25)]"
          strokeWidth={1.5}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-[0.95em] text-[#FFFFFF]">
        <div>
          <div className="font-['JetBrains_Mono',monospace] text-[0.5em] uppercase tracking-[0.22em] text-[#A1A1AA]">
            {p.type}
          </div>
          <div
            className={`${FONT_DISPLAY} mt-[0.3em] text-[1.25em] font-semibold leading-[1.05] tracking-tight`}
          >
            {p.name}
          </div>
        </div>
        <div className="flex items-center justify-between gap-[0.5em] border-t border-white/10 pt-[0.55em] text-[0.6em] text-[#A1A1AA]">
          <span className="truncate">{p.result}</span>
          <span className="shrink-0 font-['JetBrains_Mono',monospace] text-[#71717A]">{p.year}</span>
        </div>
      </div>
    </div>
  );
}
export function RingCardFront({ p }) {
  const _Component19 = PROJECT_ICONS[p.name] || SparklesIcon;
  return (
    <div className="group/card absolute inset-0 flex flex-col items-center justify-center gap-[0.5em] overflow-hidden rounded-[0.6em] border border-zinc-200 bg-white text-black shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] transition-[box-shadow,border-color] duration-300 [backface-visibility:hidden] [opacity:var(--f,1)] hover:border-[#A9D2D9] hover:shadow-[0_0_0_0.06em_#A9D2D9,0_20px_40px_-20px_rgba(0,0,0,0.6)]">
      <_Component19
        className="h-[1.5em] w-[1.5em] transition-transform duration-300 group-hover/card:-translate-y-[0.15em]"
        strokeWidth={1.6}
      />
      <span
        className={`${FONT_DISPLAY} px-[0.4em] text-center text-[1em] font-semibold leading-tight tracking-tight`}
      >
        {p.name}
      </span>
      <span
        className={`${FONT_MONO} absolute bottom-[0.7em] flex items-center gap-[0.3em] text-[0.32em] uppercase tracking-[0.2em] text-[#A1A1AA] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100`}
      >
        View project <ArrowRightIcon className="h-[1.2em] w-[1.2em]" />
      </span>
    </div>
  );
}
