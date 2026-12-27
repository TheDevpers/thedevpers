/**
 * Draws the home page name while it zooms in. Scaling the real heading made the browser redraw
 * huge, colour-filled letters on every scroll step (freezes of up to 0.4 s); a canvas the size of
 * the screen costs the same at any zoom.
 */
const BASE = 36; // font size drawn (then scaled): also picks the heading's optical size, "opsz" 36
const INK = "#121214";

// "pers" wears the TD logo's gradient: the same stops and angle as --logo-fill in burgundy.css
const LOGO = [
  [0, "#4066a1"],
  [0.24, "#903a75"],
  [0.46, "#9b0b38"],
  [0.6, "#9b0b38"],
  [1, "#ed471e"],
];
const ANGLE = (100 * Math.PI) / 180;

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

/** The part of the gradient that belongs to letter k of n (one blend runs across all of them). */
function logoFill(c, l, k, n) {
  const w = l.box[2] / l.k;
  const h = l.box[3] / l.k;
  const cx = (l.box[0] - l.x) / l.k - k * w + (n * w) / 2;
  const cy = (l.box[1] - l.y) / l.k + h / 2;
  const dx = Math.sin(ANGLE);
  const dy = -Math.cos(ANGLE);
  const half = (Math.abs(n * w * dx) + Math.abs(h * dy)) / 2;
  const g = c.createLinearGradient(cx - dx * half, cy - dy * half, cx + dx * half, cy + dy * half);
  LOGO.forEach(([at, color]) => g.addColorStop(at, color));
  return g;
}

/** ox, oy: where the heading's top-left corner lands on screen; s: its scale. */
export function drawName(cv, letters, W, ox, oy, s) {
  const c = cv.getContext("2d");
  const d = cv.width / W;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, cv.width, cv.height);
  c.textBaseline = "alphabetic";
  const count = letters.filter((l) => l.cloth).length;
  let n = 0;
  for (const l of letters) {
    const left = ox + l.x * s;
    const pad = l.w * s * 0.4;
    if (left - pad > W || left + l.w * s + pad < 0) {
      n += l.cloth ? 1 : 0;
      continue; // off screen
    }
    const k = l.k * s * d;
    c.setTransform(k, 0, 0, k, left * d, (oy + l.y * s) * d);
    c.font = l.font;
    c.fillStyle = l.cloth ? logoFill(c, l, n++, count) : INK;
    c.fillText(l.ch, 0, 0);
  }
}
