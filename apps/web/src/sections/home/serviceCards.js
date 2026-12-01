import service1 from "../../assets/images/services/01-business-websites.jpg";
import service2 from "../../assets/images/services/02-web-apps.jpg";
import service3 from "../../assets/images/services/03-online-stores.jpg";
import service4 from "../../assets/images/services/04-mobile-apps.jpg";
import service5 from "../../assets/images/services/05-ui-ux-design.jpg";
import service6 from "../../assets/images/services/06-cloud-hosting.jpg";
import service7 from "../../assets/images/services/07-digital-marketing.jpg";
import service8 from "../../assets/images/services/08-cyber-security.jpg";
const CARD_WIDTHS = [0.16, 0.14, 0.14, 0.16, 0.17, 0.13, 0.13, 0.17];
const CARD_ASPECTS = [1.3, 0.85, 1.15, 1.3, 0.78, 1.2, 1.25, 0.8];
const CARD_JITTER = [0, 0.03, 0.02, 0, 0.035, 0.01, 0, 0.025];
export const CARD_FOLLOW = [0.1, 0.14, 0.12, 0.09, 0.13, 0.11, 0.15, 0.1];
/** Photos for the 8 "What we do" cards (black & white, faded). Order matches SERVICES. */
export const SERVICE_IMAGES = [
  service1,
  service2,
  service3,
  service4,
  service5,
  service6,
  service7,
  service8,
];
/**
 * Positions (in px) of the 8 What we do cards for the current viewport:
 * two staggered columns on desktop, a zig-zag single column on phones.
 */
export function layoutServiceCards(W, H) {
  const mob = W < 760;
  const out = [];
  let maxB = 0;
  for (let i = 0; i < 8; i++) {
    const side = i % 2;
    let cw;
    let ch;
    let cx;
    let cy;
    let lx;
    let lw;
    let align;
    if (!mob) {
      const row = i >> 1;
      cy = ((side ? 0.36 : 0.08) + row * 0.54) * H;
      cw = CARD_WIDTHS[i] * W;
      ch = cw * CARD_ASPECTS[i];
      if (side) {
        cx = (0.95 - CARD_JITTER[i]) * W - cw;
        lx = Math.max(W * 0.645, cx - W * 0.17);
        lw = cx - W * 0.018 - lx;
        align = "right";
      } else {
        cx = (0.05 + CARD_JITTER[i]) * W;
        lx = cx + cw + W * 0.018;
        lw = Math.min(W * 0.17, W * 0.355 - lx);
        align = "left";
      }
    } else {
      cy = i * 0.44 * H;
      cw = W * 0.5;
      ch = cw * (i % 3 ? 1 : 1.15);
      if (side) {
        cx = W * 0.94 - cw;
        lx = W * 0.06;
        lw = W * 0.34;
        align = "left";
      } else {
        cx = W * 0.06;
        lx = cx + cw + W * 0.04;
        lw = W * 0.34;
        align = "left";
      }
    }
    maxB = Math.max(maxB, cy + ch);
    out.push({
      cw,
      ch,
      cx,
      cy,
      lx,
      lw,
      align,
    });
  }
  return {
    items: out,
    trackH: maxB + H * 0.12,
    mob,
  };
}
