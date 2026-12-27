import fabricUrl from "../../assets/images/brand/fabric.webp";

/**
 * Draws the home page name while it zooms in. Scaling the real heading made the browser redraw
 * huge, texture-filled letters on every scroll step (freezes of up to 0.4 s); a canvas the size of
 * the screen costs the same at any zoom.
 */
const BASE = 36; // font size drawn (then scaled): also picks the heading's optical size, "opsz" 36
const INK = "#121214";

let fabric = null;
export function loadFabric() {
  if (!fabric) {
    fabric = new Image();
    fabric.src = fabricUrl;
    fabric.decode?.().catch(() => {});
  }
}

/** Where every letter of the heading sits, in px from the heading's top-left corner (unscaled). */
export function readLetters(h1) {
  const old = h1.style.transform;
  h1.style.transform = "none";
  const o = h1.getBoundingClientRect();
  const x = document.createElement("canvas").getContext("2d");
  const out = [];
  const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const el = node.parentElement;
    const cs = getComputedStyle(el);
    const range = document.createRange();
    range.selectNodeContents(node);
    const r = range.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    x.font = `${cs.fontWeight} ${BASE}px ${cs.fontFamily}`;
    const m = x.measureText(node.data);
    const asc = m.fontBoundingBoxAscent;
    out.push({
      ch: node.data,
      font: x.font,
      k: parseFloat(cs.fontSize) / BASE,
      x: r.left - o.left,
      y: r.top - o.top + (r.height * asc) / (asc + m.fontBoundingBoxDescent),
      w: r.width,
      box: [b.left - o.left, b.top - o.top, b.width, b.height],
      cloth: el.classList.contains("tdp-cloth"),
    });
  }
  h1.style.transform = old;
  return out;
}

export function sizeCanvas(cv, W, H) {
  const d = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(W * d);
  cv.height = Math.round(H * d);
}

/** ox, oy: where the heading's top-left corner lands on screen; s: its scale. */
export function drawName(cv, letters, W, ox, oy, s) {
  const c = cv.getContext("2d");
  const d = cv.width / W;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, cv.width, cv.height);
  c.textBaseline = "alphabetic";
  for (const l of letters) {
    const left = ox + l.x * s;
    const pad = l.w * s * 0.4;
    if (left - pad > W || left + l.w * s + pad < 0) {
      continue; // off screen
    }
    const k = l.k * s * d;
    c.setTransform(k, 0, 0, k, left * d, (oy + l.y * s) * d);
    c.font = l.font;
    c.fillStyle = l.cloth ? "#9b0b38" : INK;
    c.fillText(l.ch, 0, 0);
    if (!l.cloth) {
      continue;
    }
    // same burgundy fabric as the heading (--burg-fill): weave, then a hint of orange and white
    const bx = (l.box[0] - l.x) / l.k;
    const by = (l.box[1] - l.y) / l.k;
    const bw = l.box[2] / l.k;
    const bh = l.box[3] / l.k;
    if (fabric?.complete && fabric.naturalWidth) {
      const p = c.createPattern(fabric, "repeat");
      p.setTransform(new DOMMatrix([1 / l.k, 0, 0, 1 / l.k, bx, by]));
      c.fillStyle = p;
      c.fillText(l.ch, 0, 0);
    }
    const orange = c.createLinearGradient(bx + bw * 0.6, by + bh, bx + bw * 0.4, by + bh * 0.58);
    orange.addColorStop(0, "rgba(255,122,26,.15)");
    orange.addColorStop(1, "rgba(255,122,26,0)");
    c.fillStyle = orange;
    c.fillText(l.ch, 0, 0);
  }
}
