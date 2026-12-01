import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
import { spineColors } from "./ServiceShelf.jsx";
export function BookCover({ book, i }) {
  const _Component1 = book.icon;
  const o = spineColors(i);
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[0.25em] border border-white/10"
      style={{
        background: o.bg,
        color: o.fg,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(255,255,255,0.45),transparent_60%)]" />
      <div className="absolute inset-x-[7%] top-[6%] flex items-start justify-between">
        <div>
          <div className="text-[0.42em] opacity-70">{book.kind} · The Devpers</div>
          <div
            className={`${FONT_DISPLAY} mt-[0.15em] text-[0.95em] font-semibold leading-[1.05] tracking-tight`}
          >
            {book.title}
          </div>
        </div>
        <div className={`${FONT_MONO} shrink-0 whitespace-nowrap pl-[0.5em] text-[0.36em] opacity-70`}>
          {book.code}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[16%] top-[30%] flex items-center justify-center">
        <div
          className="absolute aspect-square h-[95%] rounded-full border opacity-25"
          style={{
            borderColor: o.fg,
          }}
        />
        <div
          className="absolute aspect-square h-[70%] rounded-full border opacity-35"
          style={{
            borderColor: o.fg,
          }}
        />
        <div
          className="absolute aspect-square h-[45%] rounded-full opacity-15"
          style={{
            background: o.fg,
          }}
        />
        <_Component1 className="relative h-[34%] w-[34%]" strokeWidth={1.4} />
      </div>
      <div className="absolute inset-x-[7%] bottom-[5%] flex items-center justify-between text-[0.38em]">
        <span className="flex items-center gap-[0.4em] font-semibold">
          <span
            className="inline-block h-[0.8em] w-[0.8em] rounded-full"
            style={{
              background: o.fg,
            }}
          />{" "}
          THEDEVPERS
        </span>
        <span className="opacity-70">{book.weeks}</span>
      </div>
    </div>
  );
}
