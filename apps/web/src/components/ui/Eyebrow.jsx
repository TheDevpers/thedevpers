import { EYEBROW_CLASS, GRADIENT_BG } from "../../lib/theme.js";
export const Eyebrow = ({ children, light = false }) => (
  <p className={`${EYEBROW_CLASS} flex items-center gap-2 ${light ? "!text-[#CFE7EA]" : ""}`}>
    <span className={`h-px w-8 ${GRADIENT_BG}`} />
    {children}
  </p>
);
