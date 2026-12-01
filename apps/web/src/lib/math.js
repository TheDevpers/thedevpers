export const easeInOutCubic = (e) => (e < 0.5 ? e * 4 * e * e : 1 - Math.pow(e * -2 + 2, 3) / 2);
export const lerp = (e, t, a) => e + (t - e) * a;
export const clamp01 = (e) => Math.min(1, Math.max(0, e));
