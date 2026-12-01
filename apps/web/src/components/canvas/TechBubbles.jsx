import { TECH_BUBBLES } from "../../data/techStack.js";
import { useCanvas } from "../../hooks/useCanvas.js";
import { COLOR_ICE, COLOR_WHITE } from "../../lib/theme.js";
export function TechBubbles({ className = "" }) {
  const t = useCanvas((a, o, r, l, s) => {
    const u = Math.max(30, Math.min(o, r) / 8.5);
    const i = Math.round(u * 0.3);
    if (!s.b || Math.abs(s.w - o) > 40) {
      a.font = `600 ${i}px Unbounded, sans-serif`;
      s.b = TECH_BUBBLES.map((c, x) => {
        const v = Math.max(u * 0.75, a.measureText(c).width / 2 + u * 0.28) * (x % 4 === 0 ? 1.2 : 1);
        return {
          name: c,
          r: v,
          x: v + Math.random() * Math.max(1, o - v * 2),
          y: v + Math.random() * Math.max(1, r - v * 2),
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          hot: x % 4 === 0,
        };
      });
      s.w = o;
    }
    const d = s.mouse;
    const g = s.b;
    for (let c of g) {
      c.vx += (o / 2 - c.x) * 0.00006 + Math.sin(l + c.r) * 0.01;
      c.vy += (r / 2 - c.y) * 0.00006 + Math.cos(l * 0.8 + c.r) * 0.01;
      const x = c.x - d.x;
      const v = c.y - d.y;
      const h = Math.hypot(x, v);
      const w = c.r + 70;
      if (h < w && h > 0) {
        c.vx += (x / h) * (1 - h / w) * 1.6;
        c.vy += (v / h) * (1 - h / w) * 1.6;
      }
      c.vx *= 0.985;
      c.vy *= 0.985;
      c.x += c.vx;
      c.y += c.vy;
      if (c.x < c.r) {
        c.x = c.r;
        c.vx = Math.abs(c.vx) * 0.8;
      }
      if (c.x > o - c.r) {
        c.x = o - c.r;
        c.vx = -Math.abs(c.vx) * 0.8;
      }
      if (c.y < c.r) {
        c.y = c.r;
        c.vy = Math.abs(c.vy) * 0.8;
      }
      if (c.y > r - c.r) {
        c.y = r - c.r;
        c.vy = -Math.abs(c.vy) * 0.8;
      }
    }
    for (let c = 0; c < g.length; c++) {
      for (let x = c + 1; x < g.length; x++) {
        const v = g[c];
        const h = g[x];
        const w = h.x - v.x;
        const A = h.y - v.y;
        const p = Math.hypot(w, A) || 0.01;
        const f = v.r + h.r + 4;
        if (p < f) {
          const m = w / p;
          const L = A / p;
          const y = (f - p) / 2;
          v.x -= m * y;
          v.y -= L * y;
          h.x += m * y;
          h.y += L * y;
          const C = (v.vx - h.vx) * m + (v.vy - h.vy) * L;
          if (C > 0) {
            v.vx -= C * m;
            v.vy -= C * L;
            h.vx += C * m;
            h.vy += C * L;
          }
        }
      }
    }
    a.clearRect(0, 0, o, r);
    a.textAlign = "center";
    a.textBaseline = "middle";
    a.font = `600 ${i}px Unbounded, sans-serif`;
    for (let c of g) {
      a.beginPath();
      a.arc(c.x, c.y, c.r, 0, 6.283);
      if (c.hot) {
        const x = a.createLinearGradient(c.x - c.r, c.y - c.r, c.x + c.r, c.y + c.r);
        x.addColorStop(0, COLOR_WHITE);
        x.addColorStop(1, COLOR_ICE);
        a.fillStyle = x;
        a.fill();
      } else {
        a.fillStyle = "#FFFFFF";
        a.fill();
        a.strokeStyle = "rgba(191,227,230,0.45)";
        a.lineWidth = 1.2;
        a.stroke();
      }
      a.fillStyle = c.hot ? "#fff" : "#e4e4e7";
      a.fillText(c.name, c.x, c.y + 1);
    }
  });
  return (
    <canvas
      ref={t}
      aria-label="Tools we use, floating as bubbles you can push with your cursor"
      role="img"
      className={className}
    />
  );
}
