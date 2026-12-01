import { FONT_DISPLAY, FONT_MONO } from "../../lib/theme.js";
import { spineColors } from "./ServiceShelf.jsx";
export function BookSpine({ book, i }) {
  const a = spineColors(i);
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-between border-x border-black/20 py-[0.5em]"
      style={{
        background: a.bg,
        color: a.fg,
      }}
    >
      <span className={`${FONT_MONO} text-[0.3em] opacity-70`}>{book.code.slice(4)}</span>
      <span
        className={`${FONT_DISPLAY} min-h-0 flex-1 overflow-hidden whitespace-nowrap py-[0.6em] text-[0.5em] font-semibold leading-none tracking-tight [writing-mode:vertical-rl]`}
      >
        {book.title}
        <span className="ml-[0.6em] text-[0.75em] font-normal opacity-70">{book.sub}</span>
      </span>
      <span
        className="h-[0.5em] w-[0.5em] rounded-full border"
        style={{
          borderColor: a.fg,
        }}
      />
    </div>
  );
}
