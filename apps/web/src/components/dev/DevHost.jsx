import { useEffect, useImperativeHandle, useRef } from "react";
import { painter } from "../../sections/home/story/actor.js";
import { blend, STAND } from "../../sections/home/story/robot.js";
import { Speech } from "../../sections/home/story/Speech.jsx";
import { MOODS, MOVES } from "./moves.js";
import { bubble, calm, onScreen, pointer } from "./play.js";

const IDLE = ["look", "dance", "hop", "wave", "look"];

/**
 * Dev stands at the bottom of this box, looks at the mouse and plays around by himself. `size` = px for
 * one robot unit (he is about 470 units tall) or a function of the box's width.
 * `api.current`: do(move), say(text, stay), mood(name), floor(px) = how high he stands.
 * `lines`: what he says when he is clicked. `at`: where he stands, 0-1 of the width. `room(width)`:
 * how far to the right of the box his words may go (px).
 */
export function DevHost({ api, size, hello, lines = [], at = 0.5, room, className = "" }) {
  const ref = useRef(null);
  const acts = useRef({});
  useImperativeHandle(api, () => ({
    do: (m) => acts.current.do?.(m),
    say: (t, stay) => acts.current.say?.(t, stay),
    mood: (m) => acts.current.mood?.(m),
    floor: (px) => acts.current.floor?.(px),
  }));
  const given = useRef({});
  given.current = { size, lines, hello, at, room };

  useEffect(() => {
    const el = ref.current;
    const robot = painter(el.querySelector(".hs-robot"));
    const talk = bubble(el.querySelector(".hs-speech"));
    const mouse = pointer();
    let k = 1;
    let w = 1;
    let h = 1;
    let mood = "stand";
    let base = blend(STAND, STAND, 0);
    let move = null; // [name, since]
    let next = 0; // when he plays by himself again
    let turn = 0;
    let clicks = 0;
    let floor = 0;
    let to = 0;
    let greeted = false;
    const eyes = { x: 0, y: 0 };
    const measure = () => {
      w = el.offsetWidth;
      h = el.offsetHeight;
      const s = given.current.size;
      k = typeof s === "function" ? s(w) : s;
      robot.fit(k);
    };
    const frame = (time, dt) => {
      if (!greeted) {
        greeted = true;
        next = time + 5;
        if (given.current.hello) {
          talk.say(given.current.hello);
          move = ["wave", time];
        }
      }
      if (!move && time > next) {
        move = [IDLE[turn++ % IDLE.length], time];
      }
      const soft = calm() ? 1 : 1 - Math.exp(-dt * 9);
      base = blend(base, MOODS[mood], soft);
      floor += (to - floor) * (calm() ? 1 : 1 - Math.exp(-dt * 11));
      let p = blend(base, base, 0);
      let up = 0;
      let look = 0;
      if (move) {
        const [name, since] = move;
        const [long, act] = MOVES[name];
        const f = (time - since) / long;
        if (f >= 1) {
          move = null;
          next = time + 4 + (turn % 3) * 1.5;
        } else {
          const a = act(Math.max(0, f), time - since);
          const on = Math.min(1, f * 8, (1 - f) * 8); // in and out of how he stands
          p = blend(p, a.p, on);
          up = a.up;
          look = a.look ?? 0;
        }
      }
      const x = w * given.current.at;
      const y = h - floor;
      // his eyes follow the mouse
      if (mouse.moved) {
        const r = el.getBoundingClientRect();
        const dx = mouse.x - r.left - x;
        const dy = mouse.y - r.top - y + 340 * k;
        const far = Math.max(Math.hypot(dx, dy), 120);
        eyes.x += ((dx / far) * 0.75 - eyes.x) * soft;
        eyes.y += ((dy / far) * 0.7 - eyes.y) * soft;
      }
      p.look = look || p.look * 0.35 + eyes.x * 0.8;
      p.lookY = p.lookY * 0.35 + eyes.y * 0.8;
      robot.paint(p, x, y - up * k, time);
      const more = given.current.room?.(w) ?? Infinity;
      talk.draw(time, x, y - 350 * k, 140 * k, el.getBoundingClientRect().right + more);
    };
    // without motion he only changes how he stands and what he says
    const still = () => calm() && frame(1, 0);
    acts.current = {
      do: (name) => {
        if (!calm()) {
          move = [name, performance.now() / 1000];
        }
      },
      say: (line, stay) => {
        talk.say(line, stay);
        still();
      },
      mood: (name) => {
        mood = name;
        still();
      },
      floor: (px) => {
        to = px;
        still();
      },
    };
    const poke = () => {
      const all = given.current.lines;
      acts.current.do(clicks % 2 ? "dance" : "cheer");
      if (all.length) {
        talk.say(all[clicks % all.length]);
      }
      clicks++;
    };
    measure();
    const resize = new ResizeObserver(() => {
      measure();
      if (calm()) {
        frame(1, 0);
      }
    });
    resize.observe(el);
    const stop = onScreen(el, frame);
    const robotEl = el.querySelector(".hs-robot");
    robotEl.addEventListener("click", poke);
    return () => {
      stop();
      mouse.stop();
      resize.disconnect();
      robotEl.removeEventListener("click", poke);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`dv ${className}`}>
      <canvas className="hs-robot" />
      <Speech />
    </div>
  );
}
