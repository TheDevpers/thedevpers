import { LEGAL_LINKS, MENU_ITEMS } from "../../data/navigation.js";

/**
 * Times of a page change in ms, from the click: the page is swapped once everything is covered, and
 * the visitor sees it from the last columns on. The animations are in styles/layout/curtain.css.
 */
export const SWAP = 1150;
export const DONE = 2150;

const label = (page) => [...MENU_ITEMS, ...LEGAL_LINKS].find((l) => l.to === page)?.label;

/**
 * Between two pages: four columns, like piano keys, rise over the page, its name rolls over to the name of the
 * next one, and the columns lift away. They are white over a dark page and dark over a white
 * one (`trip.white`), so they always stand out. `trip`: { from, to, white } while a change is running, or null.
 */
export function PageCurtain({ trip }) {
  return (
    trip && (
      <div aria-hidden="true" className={`tdp-trip${trip.white ? " white" : ""}`}>
        <i />
        <i />
        <i />
        <i />
        <p>
          <span>
            The Dev<b>pers</b>
          </span>
          <span className="roll">
            <span>{label(trip.from)}</span>
            <span>{label(trip.to)}</span>
          </span>
        </p>
      </div>
    )
  );
}
