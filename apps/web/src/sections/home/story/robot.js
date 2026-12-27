/*
 * Dev's whole body, drawn in code. Units: the ball he pushes is 260 wide. (0, 0) is the ground under
 * his hips, y goes up as a negative number. `drawRobot(ctx, pose)` draws one pose; `blend` mixes two.
 */

const BODY = ["#ff7a3c", "#ea4f17", "#9c2606"];
const FAR = ["#e65c22", "#c43c0c", "#7a1c04"]; // the arm and leg on his far side
const BOOT = ["#f86a2c", "#d8440f", "#8f2205"];

/** A standing pose. Other poses only name what is different. */
export const STAND = {
  hipX: 0,
  hipY: -162, // height of the hips
  lean: 0, // body, forward is positive
  open: 1, // 1 = we see his front, 0 = his side
  head: 0, // tilt of the head
  look: 0, // where the face points: -1 left, 1 right
  lookY: 0, // and up or down
  footA: [-34, 0, 0], // x, height, turn (A = far side)
  footB: [34, 0, 0],
  handA: [-90, -124, 1.6], // x, y, where the fingers point
  handB: [90, -124, 1.54],
  toe: 0.72, // length of the boots: shorter from the front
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
  g.addColorStop(0.42, base);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  c.beginPath();
  c.arc(ax, ay, ra, a + Math.PI / 2, a - Math.PI / 2);
  c.arc(bx, by, rb, a - Math.PI / 2, a + Math.PI / 2);
  c.closePath();
  c.fill();
}

/** The knee or elbow between two points, for two bones of length l1 and l2; `side` = which way it bends. */
function bend(ax, ay, bx, by, l1, l2, side) {
  const dx = bx - ax;
  const dy = by - ay;
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5) || 1;
  const m = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - m * m)) * side;
  const [ux, uy] = [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)];
  return [ax + ux * m - uy * h, ay + uy * m + ux * h, ax + ux * d, ay + uy * d];
}

function boot(c, x, y, turn, toe, [light, base, dark]) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(toe, 1);
  const g = c.createLinearGradient(0, -20, 10, 46);
  g.addColorStop(0, light);
  g.addColorStop(0.5, base);
  g.addColorStop(1, dark);
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-40, 32);
  c.bezierCurveTo(-46, 0, -38, -26, -8, -27);
  c.bezierCurveTo(14, -28, 22, -22, 40, -19);
  c.bezierCurveTo(68, -14, 80, 8, 80, 32);
  c.closePath();
  c.fill();
  // the seam and the sole
  c.strokeStyle = dark;
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-34, 2);
  c.bezierCurveTo(-16, 0, 0, 12, -4, 28);
  c.stroke();
  const s = c.createLinearGradient(0, 24, 0, 48);
  s.addColorStop(0, light);
  s.addColorStop(0.35, base);
  s.addColorStop(1, dark);
  c.fillStyle = s;
  c.beginPath();
  c.roundRect(-46, 25, 130, 22, 8);
  c.fill();
  c.strokeStyle = "#ffe3d0";
  c.lineWidth = 8;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(34, -2);
  c.quadraticCurveTo(48, -4, 60, 6);
  c.stroke();
  c.restore();
}

function hand(c, x, y, turn, colours, thumb) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  limb(c, -4, 15 * thumb, 18, 27 * thumb, 10, 9, colours);
  [-15, 0, 14].forEach((o, i) => limb(c, 4, o * 0.8, 38 - Math.abs(i - 1) * 6, o, 11, 9.5, colours));
  limb(c, -8, 0, 6, 0, 22, 21, colours);
  c.restore();
}

function arm(c, sx, sy, [hx, hy, turn], colours, side) {
  const [ex, ey, x, y] = bend(sx, sy, hx, hy, 66, 74, side);
  limb(c, sx, sy, ex, ey, 25, 21, colours);
  hand(c, x, y, turn, colours, side);
  // the cuff: wider towards the hand
  limb(
    c,
    ex + (x - ex) * 0.12,
    ey + (y - ey) * 0.12,
    ex + (x - ex) * 0.72,
    ey + (y - ey) * 0.72,
    24,
    29,
    colours,
  );
}

function leg(c, hx, hy, [x, up, turn], toe, colours, shoe, side) {
  // the ankle sits 46 above the sole
  const ax = x - Math.sin(-turn) * 46;
  const ay = -up - Math.cos(turn) * 46;
  const [kx, ky, bx, by] = bend(hx, hy, ax, ay, 62, 64, side);
  limb(c, hx, hy, kx, ky, 21, 19, colours);
  limb(c, kx, ky, bx, by, 25, 33, colours);
  boot(c, bx, by, turn, toe, shoe);
}

function drawHead(c, pose, blink) {
  const { look, lookY, wag } = pose;
  const t = look * 0.75;
  const ear = (dir) => {
    const x = dir * Math.cos(t) * 106;
    const near = dir * -Math.sin(t); // above 0: on our side of the head
    const w = 17 + 16 * Math.abs(Math.sin(t));
    const g = c.createLinearGradient(x - w, -30, x + w, 40);
    g.addColorStop(0, "#ff6a4a");
    g.addColorStop(0.6, "#ee3b26");
    g.addColorStop(1, "#a01414");
    c.fillStyle = "#8f1214";
    c.beginPath();
    c.ellipse(x - dir * 7, 3, w, 40, 0, 0, 7);
    c.fill();
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, 0, w, 38, 0, 0, 7);
    c.fill();
    return near;
  };
  // antenna
  c.save();
  c.translate(Math.sin(t) * 24, -84);
  c.rotate(0.06 + wag);
  limb(c, 0, 4, 0, -46, 8, 6, ["#ff5a86", "#d92a5c", "#94103a"]);
  const b = c.createRadialGradient(-7, -70, 2, 0, -62, 27);
  b.addColorStop(0, "#ff8fb6");
  b.addColorStop(0.45, "#ee3a74");
  b.addColorStop(1, "#b5164a");
  c.fillStyle = b;
  c.beginPath();
  c.arc(0, -62, 25, 0, 7);
  c.fill();
  c.restore();

  const nearLeft = Math.sin(t) > 0.12;
  const nearRight = Math.sin(t) < -0.12;
  if (!nearLeft) {
    ear(-1);
  }
  if (!nearRight) {
    ear(1);
  }
  const skull = new Path2D();
  skull.roundRect(-108, -94, 216, 188, 88);
  const g = c.createLinearGradient(-90, -80, 90, 84);
  g.addColorStop(0, "#c86ac6");
  g.addColorStop(0.34, "#e2479c");
  g.addColorStop(0.68, "#e92f62");
  g.addColorStop(1, "#e12a3c");
  c.fillStyle = g;
  c.fill(skull);
  c.save();
  c.clip(skull);
  const shine = c.createRadialGradient(-34, -66, 4, -34, -60, 88);
  shine.addColorStop(0, "rgba(255,225,250,0.5)");
  shine.addColorStop(1, "rgba(255,225,250,0)");
  c.fillStyle = shine;
  c.fillRect(-110, -96, 220, 190);
  const shade = c.createLinearGradient(0, 30, 0, 96);
  shade.addColorStop(0, "rgba(110,0,50,0)");
  shade.addColorStop(1, "rgba(110,0,50,0.5)");
  c.fillStyle = shade;
  c.fillRect(-110, -96, 220, 190);
  // the face slides over the head as he turns
  const fx = Math.sin(t) * 62;
  const fy = 14 + lookY * 24;
  const fw = 84 * Math.cos(t * 0.75);
  c.fillStyle = "#060507";
  c.strokeStyle = "#f2508c";
  c.lineWidth = 9;
  c.beginPath();
  c.roundRect(fx - fw, fy - 61, fw * 2, 120, 50);
  c.stroke();
  c.fill();
  c.restore();
  // eyes
  const ex = fx + Math.sin(t) * 16;
  const ey = fy + lookY * 14;
  const gap = 28 * Math.cos(t * 0.75);
  const h = 48 * (1 - 0.9 * blink);
  c.fillStyle = "#fff";
  c.shadowColor = "rgba(255,255,255,0.65)";
  c.shadowBlur = 9;
  c.beginPath();
  c.roundRect(ex - gap - 11, ey - h / 2, 22, h, Math.min(11, h / 2));
  c.roundRect(ex + gap - 11, ey - h / 2, 22, h, Math.min(11, h / 2));
  c.fill();
  c.shadowBlur = 0;
  c.shadowColor = "transparent";
  if (nearLeft) {
    ear(-1);
  }
  if (nearRight) {
    ear(1);
  }
}

/** Draws him; `blink` closes the eyes (0-1), `dust` is a list of [x, y, size, strength]. */
export function drawRobot(c, pose, blink = 0, dust = []) {
  const { hipX, hipY, lean, open, head, footA, footB, handA, handB, toe, squash } = pose;
  c.save();
  c.scale(1 + squash * 0.6, 1 - squash);
  const [ux, uy] = [Math.sin(lean), -Math.cos(lean)]; // up along the body
  const at = (up, side) => [hipX + ux * up - uy * side, hipY + uy * up + ux * side];
  const wide = 8 + 34 * open;
  const hips = 12 + 12 * open;
  const [ax, ay] = at(80, -wide);
  const [bx, by] = at(78, wide * (open < 0.5 ? 0.4 : 1));
  const kneeA = open > 0.5 ? 1 : -1;

  leg(c, ...at(6, -hips), footA, open > 0.5 ? -toe : toe, FAR, BOOT, kneeA);
  if (open < 0.5) {
    arm(c, ax + 24, ay, handA, FAR, 1);
  }
  leg(c, ...at(6, hips), footB, toe, BODY, BOOT, -1);
  // body: a soft barrel
  c.save();
  c.translate(hipX, hipY);
  c.rotate(lean);
  const g = c.createLinearGradient(-30, -110, 44, 26);
  g.addColorStop(0, "#ff7e40");
  g.addColorStop(0.45, "#ea4f17");
  g.addColorStop(1, "#8a2004");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(-34, -116);
  c.bezierCurveTo(-54, -100, -62, -50, -56, -14);
  c.bezierCurveTo(-50, 22, 50, 22, 56, -14);
  c.bezierCurveTo(62, -50, 54, -100, 34, -116);
  c.closePath();
  c.fill();
  c.strokeStyle = "rgba(120,24,0,0.5)";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-56, -22);
  c.quadraticCurveTo(0, 2, 56, -22);
  c.stroke();
  c.restore();

  const headAt = () => {
    const [x, y] = at(194, 0);
    c.save();
    c.translate(x + pose.look * 14, y + pose.lookY * 8);
    c.rotate(head);
    drawHead(c, pose, blink);
    c.restore();
  };
  headAt();
  if (open >= 0.5) {
    arm(c, ax, ay, handA, BODY, 1);
  }
  arm(c, bx, by, handB, BODY, open < 0.5 ? 1 : -1);
  for (const [x, y, r, o] of dust) {
    c.fillStyle = `rgba(255,214,190,${o})`;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  c.restore();
}

/* ---------- his poses ---------- */

export const PUSH = {
  hipX: 0,
  hipY: -158,
  lean: 0.36,
  open: 0,
  head: 0.24,
  look: 0.62,
  lookY: 0.1,
  footA: [-92, 6, 0.42],
  footB: [22, 0, 0],
  handA: [138, -226, -0.1],
  handB: [150, -204, -0.25],
  toe: 1,
};
/** The ball has gone over the edge: he looks after it. */
export const WATCH = {
  ...PUSH,
  hipY: -160,
  lean: 0.2,
  head: 0.3,
  lookY: 0.9,
  footA: [-34, 0, 0],
  footB: [30, 0, 0],
  handA: [62, -112, 1.3],
  handB: [84, -116, 1.2],
};
export const DUST = {
  head: 0.03,
  look: 0.12,
  lookY: 0.3,
  handA: [-16, -190, -0.8],
  handB: [16, -190, -2.34],
};
export const CROUCH = {
  hipY: -106,
  lean: 0.1,
  open: 0.7,
  look: 0.45,
  lookY: 0.5,
  footA: [-40, 0, 0],
  footB: [44, 0, 0],
  handA: [-128, -88, 2.2],
  handB: [128, -84, 1],
  squash: 0.03,
};
export const LEAP = {
  hipY: -176,
  look: 0.3,
  lookY: -0.2,
  footA: [-40, -14, -0.5],
  footB: [40, -4, 0.5],
  handA: [-158, -318, -2.2],
  handB: [158, -318, -0.9],
};
export const FALL = {
  hipY: -166,
  look: 0.15,
  lookY: 0.6,
  footA: [-62, 26, -0.35],
  footB: [58, 34, 0.35],
  handA: [-172, -282, -2.5],
  handB: [172, -282, -0.6],
};
/** Sitting on an edge, legs over it. */
export const SIT = {
  hipY: -20,
  look: 0,
  lookY: 0,
  footA: [-40, -128, -0.1],
  footB: [40, -128, 0.1],
  handA: [-112, -8, 2],
  handB: [112, -8, 1.14],
  toe: 0.66,
};
