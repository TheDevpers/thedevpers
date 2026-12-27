import { useCanvas } from "../../hooks/useCanvas.js";

const LINK = 132; // px: two nodes closer than this are joined
const REACH = 230; // px: the mouse joins every node inside this circle
const NEAR = 74; // px: nodes drawn to the mouse stop this far from it
// the site's title colours, left to right across the screen
const TINTS = [
  [74, 143, 214],
  [154, 127, 207],
  [192, 28, 72],
  [255, 90, 31],
];

export function tint(t) {
  const p = Math.min(0.999, Math.max(0, t)) * (TINTS.length - 1);
  const i = Math.floor(p);
  return TINTS[i].map((c, k) => Math.round(c + (TINTS[i + 1][k] - c) * (p - i))).join(",");
}

function makeNode(W, H) {
  const a = Math.random() * Math.PI * 2;
  const v = 9 + Math.random() * 17;
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: Math.cos(a) * v,
    vy: Math.sin(a) * v,
    r: 1.3 + Math.random() * 1.5,
    lit: 0, // 0 = resting, 1 = joined to the mouse
  };
}

function draw(ctx, W, H, time, st, light) {
  const want = Math.round(Math.min(76, Math.max(22, (W * H) / 17000)));
  st.nodes ||= [];
  while (st.nodes.length < want) {
    st.nodes.push(makeNode(W, H));
  }
  st.nodes.length = want;
  const dt = Math.min(0.05, Math.max(0, time - (st.last ?? time)));
  st.last = time;
  const { x: mx, y: my } = st.mouse;
  const ease = 1 - Math.exp(-dt * 7);

  for (const n of st.nodes) {
    n.x += n.vx * dt;
    n.y += n.vy * dt;
    const dx = mx - n.x;
    const dy = my - n.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d < REACH) {
      const pull = (d - NEAR) * 0.55 * dt; // towards the mouse, or gently away when too close
      n.x += (dx / d) * pull;
      n.y += (dy / d) * pull;
    }
    n.lit += ((d < REACH ? 1 - d / REACH : 0) - n.lit) * ease;
    // leaves on one side, comes back on the other
    if (n.x < -20) n.x = W + 20;
    else if (n.x > W + 20) n.x = -20;
    if (n.y < -20) n.y = H + 20;
    else if (n.y > H + 20) n.y = -20;
  }

  ctx.clearRect(0, 0, W, H);
  const line = (x1, y1, x2, y2, color, w) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  for (let i = 0; i < st.nodes.length; i++) {
    const a = st.nodes[i];
    for (let j = i + 1; j < st.nodes.length; j++) {
      const b = st.nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d >= LINK) {
        continue;
      }
      const k = 1 - d / LINK;
      line(a.x, a.y, b.x, b.y, light ? `rgba(70,88,102,${k * 0.34})` : `rgba(190,190,200,${k * 0.3})`, 1);
      const lit = Math.min(a.lit, b.lit);
      if (lit > 0.02) {
        line(a.x, a.y, b.x, b.y, `rgba(${tint((a.x + b.x) / 2 / W)},${Math.min(1, lit * 1.8) * k})`, 1.2);
      }
    }
    if (a.lit > 0.02 && Math.hypot(mx - a.x, my - a.y) < REACH) {
      line(mx, my, a.x, a.y, `rgba(${tint(a.x / W)},${Math.min(0.95, a.lit * 1.6)})`, 1.2);
    }
  }
  for (const n of st.nodes) {
    ctx.fillStyle = light ? "rgba(70,88,102,0.6)" : "rgba(200,200,208,0.62)";
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fill();
    if (n.lit > 0.02) {
      ctx.fillStyle = `rgba(${tint(n.x / W)},${Math.min(1, n.lit * 2.4)})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r + n.lit * 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/**
 * Background of the Works page: a grey line grid with small drifting nodes. Nodes near each other
 * are joined by a line; nodes near the mouse (or a finger) drift to it and join up in colour.
 * Fills its parent, which must be positioned. Stands still for people who ask for less motion.
 */
const drawLight = (...a) => draw(...a, true);
export const drawDark = (...a) => draw(...a, false);

export function NodeField({ className = "", light = false }) {
  const cv = useCanvas(light ? drawLight : drawDark);
  return (
    <div aria-hidden="true" className={`tdp-nodes ${className}`}>
      <canvas ref={cv} />
    </div>
  );
}
