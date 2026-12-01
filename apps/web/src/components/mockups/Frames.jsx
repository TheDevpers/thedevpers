export const LaptopFrame = ({ children }) => (
  <div className="w-full">
    <div className="rounded-t-xl border border-white/15 bg-zinc-950 p-[1.6%] shadow-2xl shadow-black/60">
      <div className="aspect-[16/10] overflow-hidden rounded-md">{children}</div>
    </div>
    <div className="relative -left-[6%] h-3 w-[112%] rounded-b-2xl bg-gradient-to-b from-zinc-600 to-zinc-900" />
  </div>
);
export const PhoneFrame = ({ children, className = "" }) => (
  <div
    className={`aspect-[9/19] rounded-[2rem] border border-white/15 bg-black p-1.5 shadow-2xl shadow-black/60 ${className}`}
  >
    <div className="relative h-full overflow-hidden rounded-[1.6rem]">
      <div className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black" />
      {children}
    </div>
  </div>
);
