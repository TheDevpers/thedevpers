import { ease, part, pose } from "../../sections/home/story/actor.js";
import { blend, CROUCH, FALL, HELLO, LEAP, STAND } from "../../sections/home/story/robot.js";

/* What Dev can do on the pages (About, Services, Packages): each move gives his pose and how high he is. */

/** How he stands between his moves. */
export const MOODS = {
  stand: STAND,
  // "look here": one arm out to the right
  point: { look: 0.55, head: 0.04, handA: [-98, -126, 1.8], handB: [196, -236, -0.12] },
  // hand under the chin, eyes up
  think: { head: 0.1, look: 0.35, lookY: -0.55, handA: [-70, -170, 0.2], handB: [66, -236, -2] },
};

const UP = { ...LEAP, look: 0, handA: [-150, -330, -1.9], handB: [150, -330, -1.24] };

function jump(f, high) {
  return {
    p: pose(
      [
        [0, STAND],
        [0.18, CROUCH],
        [0.34, UP],
        [0.62, UP],
        [0.8, FALL],
        [0.9, CROUCH],
        [1, STAND],
      ],
      f,
    ),
    up: Math.sin(Math.PI * part(f, 0.22, 0.88)) * high,
  };
}

/** name: [seconds, (part done 0-1, seconds since it began) => { p, up, x }] */
export const MOVES = {
  hop: [0.85, (f) => jump(f, 120)],
  cheer: [1.9, (f) => jump((f * 2) % 1, 170)],
  wave: [
    2,
    (f, t) => {
      const on = ease(part(f, 0, 0.15)) * (1 - ease(part(f, 0.85, 1)));
      const p = blend(STAND, HELLO, on);
      const s = Math.sin(t * 9) * on;
      p.handB[0] += s * 20;
      p.handB[2] += s * 0.3;
      return { p, up: 0 };
    },
  ],
  // left, right, left: the arms swing, one foot lifts
  dance: [
    3,
    (f, t) => {
      const on = ease(part(f, 0, 0.12)) * (1 - ease(part(f, 0.88, 1)));
      const s = Math.sin(t * 7.4) * on;
      const p = blend(STAND, STAND, 0);
      p.hipX = s * 26;
      p.hipY = -146 + Math.abs(s) * 8;
      p.lean = s * 0.12;
      p.head = -s * 0.16;
      p.look = s * 0.3;
      p.handA = [-104 + s * 20, -190 - s * 90, 1.75 - on * (1.75 + 1.9) * part(s, -0.2, 0.8)];
      p.handB = [104 + s * 20, -190 + s * 90, 1.4 - on * (1.4 + 1.24) * part(-s, -0.2, 0.8)];
      p.footA[1] = Math.max(0, s) * 26;
      p.footB[1] = Math.max(0, -s) * 26;
      p.wag = s * 0.4;
      return { p, up: 0 };
    },
  ],
  // who is there?
  look: [
    2.6,
    (f) => {
      const s = Math.sin(f * Math.PI * 2) * Math.sin(f * Math.PI);
      return { p: blend(STAND, STAND, 0), look: s * 0.9, up: 0 };
    },
  ],
};

/** The feet of a walk: `way` = how far he has come, in robot units. */
export function walk(p, way, step = 96) {
  const foot = (o, rest) => {
    const t = (((way / step + o) % 2) + 2) % 2;
    const g = ease(part(t, 1, 2));
    return [
      rest + (t < 1 ? 48 - t * step : -48 + g * step),
      t > 1 ? Math.sin(g * Math.PI) * 26 : 0,
      t > 1 ? (1 - g) * 0.5 : 0,
    ];
  };
  p.footA = foot(0.95, -30);
  p.footB = foot(1.95, -30);
  p.hipY += Math.sin((way / step) * Math.PI * 2) * 4;
  return p;
}
