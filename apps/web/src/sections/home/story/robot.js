/*
 * Dev, the robot, drawn in code after his character sheet: all orange, a big black face, mitten hands
 * with cuffs and chunky boots. Units: the ball he pushes is 260 wide. (0, 0) is the ground under his
 * hips, y goes up as a negative number. `drawRobot(ctx, pose)` draws one pose; `blend` mixes two.
 */

const BODY = ["#ff7140", "#f5430f", "#ad2205"];
const FAR = ["#e4501f", "#cb340a", "#8a1903"]; // the arm and leg on his far side
const LINE = "rgba(92,14,0,0.55)"; // the seams between his parts
const TAU = Math.PI * 2;

/** A standing pose. Other poses only name what is different. */
export const STAND = {
  hipX: 0,
  hipY: -150, // height of the hips
  lean: 0, // body, forward is positive
  open: 1, // 1 = we see his front, 0 = his side
  head: 0, // tilt of the head
  look: 0, // where the face points: -1 left, 1 right
  lookY: 0, // and up or down
  footA: [-46, 0, 0], // x, height, turn (A = far side)
  footB: [46, 0, 0],
  handA: [-96, -130, 1.75], // the wrist: x, y, where the fingers point
  handB: [96, -130, 1.4],
  toe: 0.74, // length of the boots: shorter from the front
  sole: 0, // 1 = legs stretched out towards us, we see the soles
  cloth: 0, // 1 = wiping his hands with a cloth
  bow: 0, // 1 = bent forward, the head comes down
  squash: 0,
  wag: 0, // antenna
};

/** The pose a part f (0-1) of the way from a to b. */
export function blend(a, b, f) {
  const out = {};
  for (const k in STAND) {
    const [p, q] = [a[k] ?? STAND[k], b[k] ?? STAND[k]];
    out[k] = Array.isArray(p) ? p.map((v, i) => v + (q[i] - v) * f) : p + (q - p) * f;
  }
  return out;
}

const seam = (c) => {
  c.strokeStyle = LINE;
  c.lineWidth = 2.5;
  c.stroke();
};

/** A round limb from (ax, ay) to (bx, by), lit from above. */
function limb(c, ax, ay, bx, by, ra, rb, [light, base, dark]) {
  const a = Math.atan2(by - ay, bx - ax);
  let [nx, ny] = [-Math.sin(a), Math.cos(a)];
  if (nx * 0.45 - ny < 0) {
    [nx, ny] = [-nx, -ny];
  }
  const r = Math.max(ra, rb);
  const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
  const g = c.createLinearGradient(mx + nx * r, my + ny * r, mx - nx * r, my - ny * r);
  g.addColorStop(0, light);
  g.addColorStop(0.45, base);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  c.beginPath();
  c.arc(ax, ay, ra, a + Math.PI / 2, a - Math.PI / 2);
  c.arc(bx, by, rb, a - Math.PI / 2, a + Math.PI / 2);
  c.closePath();
  c.fill();
  seam(c);
}

/** A cuff: a short thick ring around a limb, its middle at (x, y), across the direction `turn`. */
function cuff(c, x, y, turn, long, wide, [light, base, dark]) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  const up = Math.cos(turn) >= 0 ? 1 : -1;
  const g = c.createLinearGradient(0, (-wide / 2) * up, 0, (wide / 2) * up);
  g.addColorStop(0, light);
  g.addColorStop(0.45, base);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(-long / 2, -wide / 2, long, wide, 12);
  c.fill();
  seam(c);
  c.restore();
}

/** The knee or elbow between two points, for two bones of length l1 and l2; `side` = which way it bends. */
function bend(ax, ay, bx, by, l1, l2, side) {
  const dx = bx - ax;
  const dy = by - ay;
  const real = Math.hypot(dx, dy) || 1;
  const d = Math.min(real, l1 + l2 - 0.5);
  const m = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - m * m)) * side;
  const [ux, uy] = [dx / real, dy / real];
  return [ax + ux * m - uy * h, ay + uy * m + ux * h, ax + ux * d, ay + uy * d];
}

/** A boot from the side, standing on its sole. */
function boot(c, x, y, turn, toe, [light, base, dark]) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(toe, 1);
  const g = c.createLinearGradient(0, -22, 8, 46);
  g.addColorStop(0, light);
  g.addColorStop(0.45, base);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-42, 32);
  c.bezierCurveTo(-48, 0, -40, -26, -8, -27);
  c.bezierCurveTo(16, -28, 26, -24, 44, -19);
  c.bezierCurveTo(74, -12, 86, 8, 86, 32);
  c.closePath();
  c.fill();
  seam(c);
  // the seam of the toe cap, the shine and the thick sole
  c.beginPath();
  c.moveTo(-36, 0);
  c.bezierCurveTo(-10, -6, 6, 8, 4, 28);
  seam(c);
  c.strokeStyle = "#ffe9dc";
  c.lineWidth = 9;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(24, -8);
  c.quadraticCurveTo(44, -9, 58, 2);
  c.stroke();
  const s = c.createLinearGradient(0, 24, 0, 48);
  s.addColorStop(0, light);
  s.addColorStop(0.4, base);
  s.addColorStop(1, dark);
  c.fillStyle = s;
  c.beginPath();
  c.roundRect(-50, 24, 142, 23, 10);
  c.fill();
  seam(c);
  c.restore();
}

/** A boot that points at us: the sole with its grooves. */
function sole(c, x, y, turn, tall) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(1, tall);
  const side = Math.sign(turn) || 1;
  const g = c.createLinearGradient(-40, -60, 40, 60);
  g.addColorStop(0, "#ff7a48");
  g.addColorStop(0.5, "#f5430f");
  g.addColorStop(1, "#a01d04");
  c.fillStyle = "#c93409";
  c.beginPath();
  c.ellipse(-side * 13, -5, 50, 60, 0, 0, TAU);
  c.fill();
  seam(c);
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(0, 0, 50, 61, 0, 0, TAU);
  c.fill();
  seam(c);
  const d = c.createLinearGradient(0, -48, 0, 48);
  d.addColorStop(0, "#a82306");
  d.addColorStop(1, "#7d1502");
  c.fillStyle = d;
  c.beginPath();
  c.ellipse(0, 0, 38, 49, 0, 0, TAU);
  c.fill();
  c.strokeStyle = "rgba(60,8,0,0.7)";
  c.lineWidth = 3;
  for (const h of [-20, 4, 27]) {
    const w = 36 * Math.sqrt(1 - (h / 49) ** 2);
    c.beginPath();
    c.moveTo(-w, h);
    c.lineTo(w, h - 3);
    c.stroke();
  }
  c.restore();
}

/** A mitten; the wrist is at (x, y), `thumb` = the side its thumb is on. */
function hand(c, x, y, turn, colours, thumb) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  limb(c, 12, 14 * thumb, 34, 27 * thumb, 13, 11, colours);
  const g = c.createRadialGradient(20, -14, 4, 24, 0, 44);
  g.addColorStop(0, colours[0]);
  g.addColorStop(0.5, colours[1]);
  g.addColorStop(1, colours[2]);
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(-8, -27, 66, 54, 26);
  c.fill();
  seam(c);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(40, -9);
  c.lineTo(56, -10);
  c.moveTo(40, 9);
  c.lineTo(56, 10);
  seam(c);
  c.restore();
}

function arm(c, sx, sy, [hx, hy, turn], colours, side) {
  const [ex, ey, x, y] = bend(sx, sy, hx, hy, 60, 62, side);
  const a = Math.atan2(y - ey, x - ex);
  limb(c, sx, sy, ex, ey, 21, 18, colours);
  limb(c, ex, ey, x, y, 18, 19, colours);
  hand(c, x, y, turn, colours, side);
  cuff(c, x - Math.cos(a) * 14, y - Math.sin(a) * 14, a, 36, 58, colours);
}

function leg(c, hx, hy, foot, pose, colours, side, flip) {
  const [x, up, turn] = foot;
  if (pose.sole > 0.5) {
    const a = Math.atan2(-up - hy, x - hx);
    const [cx, cy] = [x - Math.cos(a) * 44, -up - Math.sin(a) * 30];
    limb(c, hx, hy, cx, cy, 24, 27, colours);
    cuff(c, cx, cy, a, 34, 72, colours);
    sole(c, x, -up, turn, Math.min(1, pose.sole));
    return;
  }
  // the ankle sits 47 above the sole
  const ax = x + Math.sin(turn) * 47;
  const ay = -up - Math.cos(turn) * 47;
  const [kx, ky, bx, by] = bend(hx, hy, ax, ay, 56, 58, side);
  const a = Math.atan2(by - ky, bx - kx);
  limb(c, hx, hy, kx, ky, 21, 20, colours);
  limb(c, kx, ky, bx, by, 20, 24, colours);
  boot(c, bx, by, turn, pose.toe * flip, colours);
  cuff(c, bx - Math.cos(a) * 30, by - Math.sin(a) * 30, a, 24, 64, colours);
}

/* ---------- the head: a soft box in space, so the face really turns ---------- */

const [HW, HH, HD] = [110, 87, 94]; // half its width, height and depth

/** The outline of a rounded box, 56 points. */
const rounded = (cx, cy, w, h, p) =>
  Array.from({ length: 56 }, (_, i) => {
    const a = (i / 56) * TAU;
    const [s, t] = [Math.sin(a), -Math.cos(a)];
    return [cx + Math.sign(s) * w * Math.abs(s) ** (2 / p), cy + Math.sign(t) * h * Math.abs(t) ** (2 / p)];
  });
const FACE = rounded(0, 6, 89, 59, 3.4);

const trace = (c, pts) => {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
};

function drawHead(c, pose, blink) {
  const t = pose.look * 1.2;
  const q = pose.lookY * 0.34;
  const [ct, st] = [Math.cos(t), Math.sin(t)];
  // a point on the front of the head, turned and seen from here
  const on = ([x, y]) => {
    const z = HD * Math.max(0, 1 - Math.abs(x / HW) ** 3 - Math.abs(y / HH) ** 3) ** (1 / 3) + 2;
    return [x * ct + z * st, y + (z * ct - x * st) * Math.sin(q)];
  };
  const ear = (dir) => {
    const rx = Math.max(10, 42 * Math.abs(st));
    const n = 24;
    const out = dir * st > 0.22 ? 12 : 30; // the far one hardly shows
    for (let i = 0; i <= n; i++) {
      const r = HW - 8 + (out * i) / n;
      c.beginPath();
      c.ellipse(dir * r * ct, 4, rx * (i === n ? 0.94 : 1), i === n ? 39 : 42, 0, 0, TAU);
      if (i === n) {
        const g = c.createLinearGradient(0, -38, 0, 44);
        g.addColorStop(0, "#ff7d4c");
        g.addColorStop(0.5, "#f8480f");
        g.addColorStop(1, "#c42e08");
        c.fillStyle = g;
      } else {
        c.fillStyle = i ? "#dd3a0b" : "#8a1903";
      }
      c.fill();
    }
    c.strokeStyle = "rgba(255,150,110,0.35)";
    c.lineWidth = 2;
    c.stroke();
  };
  // antenna
  c.save();
  c.translate(st * 6, -HH + 4);
  c.rotate(0.03 + pose.wag);
  c.fillStyle = "#d2380a";
  c.beginPath();
  c.moveTo(-15, 4);
  c.quadraticCurveTo(-7, -6, -7, -40);
  c.lineTo(7, -40);
  c.quadraticCurveTo(7, -6, 15, 4);
  c.fill();
  seam(c);
  const b = c.createRadialGradient(5, -66, 2, 0, -56, 26);
  b.addColorStop(0, "#ff9a70");
  b.addColorStop(0.45, "#fb4d16");
  b.addColorStop(1, "#c22a06");
  c.fillStyle = b;
  c.beginPath();
  c.arc(0, -56, 24, 0, TAU);
  c.fill();
  c.restore();

  const near = st > 0.22 ? -1 : st < -0.22 ? 1 : 0; // the ear on our side of the head
  [-1, 1].forEach((d) => d !== near && ear(d));

  const wide = Math.hypot(HW * ct, HD * st);
  const skull = rounded(0, 0, wide, HH, 2.75);
  const g = c.createRadialGradient(22, -52, 8, 0, 0, 142);
  g.addColorStop(0, "#ff8450");
  g.addColorStop(0.42, "#fc5018");
  g.addColorStop(0.78, "#ec3c0b");
  g.addColorStop(1, "#b82505");
  c.fillStyle = g;
  trace(c, skull);
  c.fill();
  c.save();
  c.clip();
  // the face: a black screen set into the head
  trace(c, FACE.map(on));
  c.strokeStyle = "#b92706";
  c.lineWidth = 9;
  c.stroke();
  c.strokeStyle = "#ff7f4e";
  c.lineWidth = 3;
  c.stroke();
  const f = c.createLinearGradient(0, -56, 0, 64);
  f.addColorStop(0, "#17171b");
  f.addColorStop(0.3, "#060608");
  f.addColorStop(1, "#020203");
  c.fillStyle = f;
  c.fill();
  c.fillStyle = "#fff6f0";
  c.shadowColor = "rgba(255,240,230,0.55)";
  c.shadowBlur = 8;
  for (const side of [-1, 1]) {
    trace(c, rounded(side * 34, 10, 13.5, 27 * (1 - 0.88 * blink), 3.4).map(on));
    c.fill();
  }
  c.restore();
  if (near) {
    ear(near);
  }
}

function drawCloth(c, [ax, ay], [bx, by], size) {
  const x = (ax + bx) / 2 + 16;
  const y = Math.min(ay, by) - 26;
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  const g = c.createLinearGradient(-30, 0, 40, 110);
  g.addColorStop(0, "#ffe6dc");
  g.addColorStop(0.6, "#f8bfae");
  g.addColorStop(1, "#e79a86");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-14, -8);
  c.quadraticCurveTo(12, -20, 34, -4);
  c.bezierCurveTo(30, 40, 26, 76, 34, 118);
  c.quadraticCurveTo(12, 128, -4, 106);
  c.quadraticCurveTo(-26, 116, -46, 96);
  c.bezierCurveTo(-24, 60, -20, 26, -14, -8);
  c.fill();
  c.strokeStyle = "rgba(170,80,60,0.45)";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(12, 4);
  c.quadraticCurveTo(6, 50, -4, 104);
  c.stroke();
  c.restore();
}

/** Draws him; `blink` closes the eyes (0-1), `shine` (0-1) shows the marks of clean hands. */
export function drawRobot(c, pose, blink = 0, shine = 0) {
  const { hipX, hipY, lean, open, footA, footB, handA, handB, squash } = pose;
  c.save();
  c.lineJoin = "round";
  c.scale(1 + squash * 0.6, 1 - squash);
  const [ux, uy] = [Math.sin(lean), -Math.cos(lean)]; // up along the body
  const at = (up, side) => [hipX + ux * up - uy * side, hipY + uy * up + ux * side];
  const front = open >= 0.5;
  const shoulder = 6 + 42 * open;
  const hips = 12 + 18 * open;
  const [ax, ay] = at(94, -shoulder);
  const [bx, by] = at(94, shoulder * (front ? 1 : 0.3));
  const legs = () => {
    leg(c, ...at(6, -hips), footA, pose, front ? BODY : FAR, front ? 1 : -1, front ? -1 : 1);
    if (!front) {
      arm(c, ax + 20, ay, handA, FAR, 1);
    }
    leg(c, ...at(6, hips), footB, pose, BODY, -1, 1);
  };
  const seated = pose.sole > 0.5;
  if (!seated) {
    legs();
  }
  // body: an egg, narrow at the neck
  c.save();
  c.translate(hipX, hipY);
  c.rotate(lean);
  const w = 0.88 + 0.12 * open;
  const g = c.createRadialGradient(12, -84, 6, 0, -44, 104);
  g.addColorStop(0, "#ff7a45");
  g.addColorStop(0.45, "#f5450f");
  g.addColorStop(1, "#b32405");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-42 * w, -118);
  c.bezierCurveTo(-58 * w, -96, -66 * w, -54, -62 * w, -22);
  c.bezierCurveTo(-56 * w, 26, 56 * w, 26, 62 * w, -22);
  c.bezierCurveTo(66 * w, -54, 58 * w, -96, 42 * w, -118);
  c.closePath();
  c.fill();
  seam(c);
  c.restore();
  if (seated) {
    legs();
  }
  const arms = () => {
    if (front) {
      arm(c, ax, ay, handA, BODY, handA[1] < ay ? -1 : 1);
    }
    if (pose.cloth > 0.05) {
      drawCloth(c, handA, handB, pose.cloth);
    }
    arm(c, bx, by, handB, BODY, front && handB[1] >= by ? -1 : 1);
  };
  const under = pose.bow > 0.12; // bent down: his arms are behind his head
  if (under) {
    arms();
  }
  const [hx, hy] = at(196 - pose.bow * 40, 0);
  c.save();
  c.translate(hx + pose.look * 10, hy + pose.lookY * 8);
  c.rotate(pose.head);
  drawHead(c, pose, blink);
  c.restore();
  if (!under) {
    arms();
  }
  if (shine > 0.02) {
    c.strokeStyle = `rgba(255,255,255,${shine})`;
    c.lineWidth = 7;
    c.lineCap = "round";
    for (const a of [-1.25, -0.8, -0.3]) {
      const [sx, sy] = [handB[0] + 22, handB[1] - 26];
      const far = 40 + shine * 16;
      c.beginPath();
      c.moveTo(sx + Math.cos(a) * far, sy + Math.sin(a) * far);
      c.lineTo(sx + Math.cos(a) * (far + 18), sy + Math.sin(a) * (far + 18));
      c.stroke();
    }
  }
  c.restore();
}

/* ---------- his poses ---------- */

export const PUSH = {
  hipY: -146,
  lean: 0.34,
  open: 0,
  head: 0.2,
  look: 0.62,
  lookY: 0.2,
  footA: [-92, 6, 0.42],
  footB: [22, 0, 0],
  handA: [112, -218, -0.1],
  handB: [122, -196, -0.2],
  toe: 1,
};
/** Hello! One hand is up; the caller waves it. */
export const HELLO = {
  look: 0.06,
  head: -0.05,
  handA: [-98, -126, 1.8],
  handB: [146, -262, -1.25],
};
/** The ball is on its way: he looks after it. */
export const WATCH = {
  ...PUSH,
  hipY: -150,
  lean: 0.1,
  head: 0,
  look: 0.75,
  lookY: -0.1,
  footA: [-34, 0, 0],
  footB: [30, 0, 0],
  handA: [66, -134, 1.2],
  handB: [84, -130, 1],
};
/** On the ground, legs out, one hand on the knee and the other one behind him. */
export const SIT = {
  hipY: -48,
  footA: [-146, 56, -0.42],
  footB: [34, 52, 0.34],
  handA: [-112, -66, 1.9],
  handB: [122, -34, 0.3],
  sole: 1,
};
export const WIPE = {
  ...SIT,
  head: 0.13,
  look: 0.4,
  lookY: 0.4,
  footA: [-134, 54, -0.2],
  footB: [134, 58, 0.5],
  handA: [-14, -124, -0.2],
  handB: [84, -112, -2.2],
  cloth: 1,
};
export const CROUCH = {
  hipY: -100,
  look: 0.4,
  lookY: 0.4,
  footA: [-50, 0, 0],
  footB: [50, 0, 0],
  handA: [-126, -84, 2.2],
  handB: [126, -84, 1],
  squash: 0.03,
};
export const LEAP = {
  hipY: -168,
  look: 0.25,
  lookY: -0.3,
  footA: [-48, -14, -0.4],
  footB: [48, -4, 0.4],
  handA: [-158, -300, -2.1],
  handB: [158, -300, -1.04],
};
export const FALL = {
  hipY: -160,
  look: 0.1,
  lookY: 0.4,
  footA: [-76, 26, -0.3],
  footB: [72, 34, 0.3],
  handA: [-166, -280, -2.6],
  handB: [166, -280, -0.5],
};
