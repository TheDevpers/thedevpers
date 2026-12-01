export const COLOR_WHITE = "#FFFFFF";
export const COLOR_ICE = "#A9D2D9";
export const FONT_DISPLAY = "font-['Unbounded',ui-sans-serif,system-ui,sans-serif]";
export const FONT_MONO = "font-['JetBrains_Mono',ui-monospace,SFMono-Regular,monospace]";
export const GRADIENT_BG = "bg-gradient-to-r from-white via-[#DDF0EF] to-[#A9D2D9]";
export const GRADIENT_TEXT =
  "bg-gradient-to-r from-white via-[#DDF0EF] to-[#9CC8D1] bg-clip-text text-transparent";
export const EYEBROW_CLASS = `${FONT_MONO} text-[11px] font-medium uppercase tracking-[0.24em] text-[#CFE7EA]`;
export const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const BUTTON_BASE =
  "tdp-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A9D2D9] focus-visible:ring-offset-2 focus-visible:ring-offset-black";
export const BTN = {
  brand: `${BUTTON_BASE} bg-white text-black shadow-[0_0_40px_-12px_rgba(207,231,234,0.7)] hover:bg-[#E6F4F3] hover:shadow-[0_0_50px_-8px_rgba(207,231,234,0.9)]`,
  outline: `${BUTTON_BASE} border border-white/20 text-[#FFFFFF] hover:border-[#A9D2D9] hover:bg-white/[0.12]`,
  light: `${BUTTON_BASE} bg-white text-black hover:bg-[#E6F4F3]`,
  dark: `${BUTTON_BASE} border border-white/15 bg-white/[0.06] text-white backdrop-blur-md hover:bg-white/[0.12]`,
};
export const FONT_SERIF = "font-['Instrument_Serif',Georgia,serif]";
export const FONT_SCRIPT = "font-['Caveat',cursive]";
export const HERO_NAME_CLASS = "text-[clamp(2.1rem,9vw,8rem)] leading-none tracking-[-0.045em]";
