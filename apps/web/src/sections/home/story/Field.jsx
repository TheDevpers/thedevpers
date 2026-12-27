import { drawDark, tint } from "../../../components/ui/NodeField.jsx";
import { useCanvas } from "../../../hooks/useCanvas.js";

/*
 * Moving backgrounds of the Home sections. The resting grid and dots are plain CSS; the canvas only
 * draws what moves: a few flying nodes, and everything around the mouse joining up in colour.
 */
const CELL = 80; // px between two grid lines (same as --cell in home-story.css)
const PITCH = 32; // px between two dots (same as --pitch)

/** Follows the mouse softly; `on` fades 0-1 as it arrives and leaves. */
function follow(st, time) {
  const dt = Math.min(0.05, Math.max(0, time - (st.last ?? time)));
  st.last = time;
  const m = (st.soft ||= { x: 0, y: 0, on: 0 });
  const here = st.mouse.x > -9000;
  if (here && m.on < 0.02) {
    m.x = st.mouse.x;
    m.y = st.mouse.y;
  } else if (here) {
    const k = 1 - Math.exp(-dt * 14);
    m.x += (st.mouse.x - m.x) * k;
    m.y += (st.mouse.y - m.y) * k;
  }
  m.on += ((here ? 1 : 0) - m.on) * (1 - Math.exp(-dt * 6));
  return [m, dt];
}

function line(ctx, x1, y1, x2, y2, color, w = 1.2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function dot(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Lights the points of a square pattern around the mouse and joins the neighbours. */
function light(ctx, W, H, m, step, off, reach, size, strength) {
  if (m.on < 0.02) {
    return;
  }
  const lit = (x, y) => Math.max(0, 1 - Math.hypot(x - m.x, y - m.y) / reach) * m.on;
  const from = (v) => Math.ceil((v - reach - off) / step) * step + off;
  for (let x = from(m.x); x <= Math.min(W, m.x + reach); x += step) {
    for (let y = from(m.y); y <= Math.min(H, m.y + reach); y += step) {
      const a = lit(x, y);
      if (a < 0.02) {
        continue;
      }
      const c = tint(x / W);
      const right = Math.min(a, lit(x + step, y));
      const down = Math.min(a, lit(x, y + step));
      if (right > 0.02) line(ctx, x, y, x + step, y, `rgba(${c},${right * strength})`);
      if (down > 0.02) line(ctx, x, y, x, y + step, `rgba(${c},${down * strength})`);
      dot(ctx, x, y, 1 + a * size, `rgba(${c},${Math.min(1, a * 1.7)})`);
    }
  }
}

/** Joins the flying nodes near the mouse to it, and draws them. */
function join(ctx, W, nodes, m, reach, rest) {
  for (const n of nodes) {
    const a = Math.max(0, 1 - Math.hypot(n.x - m.x, n.y - m.y) / reach) * m.on;
    const c = tint(n.x / W);
    if (a > 0.02) {
      line(ctx, m.x, m.y, n.x, n.y, `rgba(${c},${Math.min(0.9, a * 1.6)})`, 1.3);
    }
    dot(ctx, n.x, n.y, n.r + a * 2.5, a > 0.02 ? `rgb(${c})` : rest);
  }
}

const DIRS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

/** Nodes run along the grid lines and turn at the corners. */
function drawGrid(ctx, W, H, time, st) {
  const [m, dt] = follow(st, time);
  const cols = Math.floor(W / CELL);
  const rows = Math.floor(H / CELL);
  const want = Math.round(Math.min(16, Math.max(6, (W * H) / 80000)));
  if (st.nodes?.length !== want || st.cols !== cols || st.rows !== rows) {
    st.cols = cols;
    st.rows = rows;
    st.nodes = Array.from({ length: want }, () => ({
      cx: Math.floor(Math.random() * (cols + 1)),
      cy: Math.floor(Math.random() * (rows + 1)),
      d: Math.floor(Math.random() * 4),
      p: Math.random(), // how far along the way to the next corner
      v: 0.5 + Math.random() * 0.6, // corners per second
      r: 1.8 + Math.random(),
    }));
  }
  ctx.clearRect(0, 0, W, H);
  light(ctx, W, H, m, CELL, 0, 290, 3.6, 1.5);
  for (const n of st.nodes) {
    n.p += n.v * dt;
    if (n.p >= 1) {
      n.p -= 1;
      n.cx += DIRS[n.d][0];
      n.cy += DIRS[n.d][1];
      if (Math.random() < 0.4) {
        n.d = (n.d + (Math.random() < 0.5 ? 1 : 3)) % 4;
      }
    }
    // never off the edge: turn round there
    for (let k = 0; k < 4; k++) {
      const x = n.cx + DIRS[n.d][0];
      const y = n.cy + DIRS[n.d][1];
      if (x >= 0 && x <= cols && y >= 0 && y <= rows) break;
      n.d = (n.d + 1) % 4;
    }
    const [dx, dy] = DIRS[n.d];
    n.x = (n.cx + dx * n.p) * CELL;
    n.y = (n.cy + dy * n.p) * CELL;
    // a short tail along the line it came from
    line(ctx, n.cx * CELL, n.cy * CELL, n.x, n.y, `rgba(${tint(n.x / W)},0.6)`, 1.4);
  }
  join(ctx, W, st.nodes, m, 250, "rgba(225,220,235,0.85)");
}

/** Nodes float freely over a field of dots. */
const dots = (rest) => (ctx, W, H, time, st) => {
  const [m, dt] = follow(st, time);
  const want = Math.round(Math.min(18, Math.max(7, (W * H) / 70000)));
  if (st.nodes?.length !== want) {
    st.nodes = Array.from({ length: want }, () => {
      const a = Math.random() * Math.PI * 2;
      const v = 14 + Math.random() * 20;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        r: 2 + Math.random() * 1.2,
      };
    });
  }
  ctx.clearRect(0, 0, W, H);
  light(ctx, W, H, m, PITCH, PITCH / 2, 185, 2.8, 0.95);
  for (const n of st.nodes) {
    n.x = (n.x + n.vx * dt + W + 20) % (W + 20);
    n.y = (n.y + n.vy * dt + H + 20) % (H + 20);
  }
  join(ctx, W, st.nodes, m, 250, rest);
};

const KINDS = {
  nodes: drawDark,
  grid: drawGrid,
  dots: dots("rgba(225,220,235,0.8)"),
  "dots light": dots("rgba(90,80,100,0.55)"),
};

/** Fills the full width of its section, behind the content. kind: nodes, grid, dots or "dots light". */
export function Field({ kind }) {
  const cv = useCanvas(KINDS[kind], 1.5);
  return (
    <div aria-hidden="true" className={`hs-field ${kind}`}>
      <canvas ref={cv} />
    </div>
  );
}
