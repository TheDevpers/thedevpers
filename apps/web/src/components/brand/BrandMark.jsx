import { tdMark } from "./assets.js";
import { GRADIENT_BG } from "../../lib/theme.js";
export const MARK_ASPECT = "aspect-[214/180]";
export const MARK_MASK_STYLE = {
  WebkitMaskImage: `url(${tdMark})`,
  maskImage: `url(${tdMark})`,
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
};
export const BrandMark = ({ className = "h-9 w-auto", mono = false }) => (
  <span
    aria-hidden="true"
    className={`inline-block ${MARK_ASPECT} ${mono ? "bg-current" : GRADIENT_BG} ${className}`}
    style={MARK_MASK_STYLE}
  />
);
