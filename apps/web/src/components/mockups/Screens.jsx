import { COLOR_ICE, FONT_MONO, GRADIENT_BG } from "../../lib/theme.js";
export const LaptopScreen = () => (
  <div className="flex h-full w-full bg-[#0E0C0B]">
    <div className="w-[17%] space-y-2 border-r border-white/5 p-[3%]">
      <div className={`h-2 w-2/3 rounded-full ${GRADIENT_BG}`} />
      {[0, 1, 2, 3, 4].map((e) => (
        <div
          className={`h-1.5 rounded-full ${e === 1 ? "w-full bg-white/[0.05]" : "w-4/5 bg-white/10"}`}
          key={e}
        />
      ))}
    </div>
    <div className="flex flex-1 flex-col gap-[4%] p-[3%]">
      <div className="grid grid-cols-3 gap-[3%]">
        {["bg-[#FFFFFF]", "bg-[#A9D2D9]", "bg-[#CFE7EA]"].map((e) => (
          <div className="space-y-1.5 rounded-md border border-white/5 bg-white/[0.03] p-[8%]" key={e}>
            <div className="h-1 w-1/2 rounded-full bg-white/[0.05]" />
            <div className="h-2.5 w-3/4 rounded-full bg-white/[0.05]" />
            <div className={`h-1 w-1/3 rounded-full ${e}`} />
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-md border border-white/5 bg-white/[0.02] p-[3%]">
        <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="tdp-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={COLOR_ICE} stopOpacity="0.5" />
              <stop offset="1" stopColor={COLOR_ICE} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 58 C20 52 30 40 50 43 S80 28 100 31 S140 14 160 18 S190 6 200 4 V70 H0Z"
            fill="url(#tdp-area)"
          />
          <path
            d="M0 58 C20 52 30 40 50 43 S80 28 100 31 S140 14 160 18 S190 6 200 4"
            fill="none"
            stroke={COLOR_ICE}
            strokeWidth="1.4"
          />
        </svg>
      </div>
    </div>
  </div>
);
export const PhoneScreen = ({ accent }) => (
  <div className="flex h-full flex-col gap-2 bg-zinc-950 p-3 pt-7">
    <div className="h-1.5 w-1/3 rounded-full bg-white/[0.05]" />
    <div className={`h-[34%] rounded-xl bg-gradient-to-br ${accent}`} />
    <div className="grid flex-1 grid-cols-2 gap-2">
      {[0, 1, 2, 3].map((t) => (
        <div className="flex flex-col gap-1 rounded-lg bg-white/[0.05] p-1.5" key={t}>
          <div className={`flex-1 rounded-md ${t % 2 ? "bg-[#A9D2D9]/30" : "bg-[#FFFFFF]/25"}`} />
          <div className="h-1 w-2/3 rounded-full bg-white/[0.05]" />
        </div>
      ))}
    </div>
    <div className={`h-6 rounded-full ${GRADIENT_BG}`} />
  </div>
);
export const ServerScreen = () => (
  <div className="h-full rounded-xl border border-white/10 bg-zinc-950/90 p-5 shadow-2xl">
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-white">Servers</span>
      <span className="flex items-center gap-1.5 text-xs text-[#CFE7EA]">
        <span className="h-2 w-2 rounded-full bg-[#CFE7EA]" /> All healthy
      </span>
    </div>
    <div className="mt-4 space-y-3">
      {[92, 64, 78, 40].map((e, t) => (
        <div className="flex items-center gap-3" key={t}>
          <span className={`${FONT_MONO} w-14 text-[10px] text-[#A1A1AA]`}>node-0{t + 1}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full ${GRADIENT_BG}`}
              style={{
                width: `${e}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
    <div className="mt-5 grid grid-cols-3 gap-2 text-center">
      {[
        ["99.99%", "Online"],
        ["-41%", "Cost"],
        ["0", "Outages"],
      ].map(([e, t]) => (
        <div className="rounded-lg bg-white/[0.04] py-2" key={t}>
          <div className="text-sm font-semibold text-white">{e}</div>
          <div className="text-[10px] text-[#A1A1AA]">{t}</div>
        </div>
      ))}
    </div>
  </div>
);
export const TabletScreen = () => (
  <div className="flex h-full gap-[4%] bg-[#0E0C0B] p-[5%]">
    <div className="flex w-[42%] flex-col items-center justify-center gap-3 rounded-xl border border-white/5 bg-white/[0.03]">
      <div className="relative aspect-square w-3/4 rounded-full bg-[conic-gradient(#FFFFFF_0_42%,#A9D2D9_42%_71%,#5E8D97_71%_100%)]">
        <div className="absolute inset-[22%] rounded-full bg-[#0E0C0B]" />
      </div>
      <div className="h-1.5 w-1/2 rounded-full bg-white/[0.05]" />
    </div>
    <div className="flex flex-1 items-end gap-[6%] rounded-xl border border-white/5 bg-white/[0.03] p-[6%]">
      {[40, 65, 50, 80, 60, 95, 72].map((e, t) => (
        <div
          style={{
            height: `${e}%`,
          }}
          className="flex-1 rounded-t bg-gradient-to-t from-[#DDF0EF] to-[#5E8D97]"
          key={t}
        />
      ))}
    </div>
  </div>
);
