/* What Dev's scenes on the pages share: a clock that only runs while he is on screen, his eyes and his words. */

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Calls frame(time, seconds since the last one) while `el` is on the screen. Gives back a stop function. */
export function onScreen(el, frame) {
  if (calm()) {
    frame(1, 0);
    return () => {};
  }
  let raf = 0;
  let last = 0;
  const tick = (ms) => {
    const time = ms / 1000;
    frame(time, Math.min(0.05, last ? time - last : 0));
    last = time;
    raf = requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    last = 0;
    raf = e.isIntersecting ? requestAnimationFrame(tick) : 0;
  });
  seen.observe(el);
  return () => {
    seen.disconnect();
    cancelAnimationFrame(raf);
  };
}

/** Where the mouse is (or the last touch), for his eyes. */
export function pointer() {
  const at = { x: 0, y: 0, moved: false };
  const move = (e) => Object.assign(at, { x: e.clientX, y: e.clientY, moved: true });
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", move, { passive: true });
  at.stop = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", move);
  };
  return at;
}

const LETTER = 0.03;
const STAY = 2.8;

/** His bubble (Speech.jsx): `say(text)` types it; call `draw(time, x, y, gap)` every frame. */
export function bubble(el) {
  const [typed, rest] = el.children;
  let text = "";
  let from = 0;
  let keep = false;
  return {
    say(line, stay = false) {
      text = line;
      from = 0;
      keep = stay;
    },
    get busy() {
      return Boolean(text);
    },
    /** `edge`: his words stay left of this line (px from the left of the window). */
    draw(time, x, y, gap, edge = Infinity) {
      from ||= time;
      const t = time - from;
      if (text && !keep && t > text.length * LETTER + STAY) {
        text = "";
      }
      el.classList.toggle("on", Boolean(text));
      if (!text) {
        return;
      }
      const n = calm() ? text.length : Math.ceil(t / LETTER);
      typed.textContent = text.slice(0, n);
      rest.textContent = text.slice(n);
      // on the side of his head with more room
      const at = x + el.parentElement.getBoundingClientRect().left;
      const right = Math.min(document.documentElement.clientWidth - 14, edge) - at - gap;
      const left = at - gap - 14;
      const side = right >= Math.min(edge < Infinity ? 130 : 200, left) ? 1 : -1;
      el.style.maxWidth = `${Math.min(250, side > 0 ? right : left)}px`;
      el.dataset.side = side > 0 ? "right" : "left";
      el.style.transform = `translate3d(${x + gap * side}px,${y}px,0) translate(${side > 0 ? 0 : -100}%,-100%)`;
    },
  };
}
