/**
 * Floating "Scroll" cue for the home page.
 * Appears after the visitor has stopped scrolling for ~1s, but only when the
 * current home section has finished its animation (HeroJourney sets
 * data-state="rest" on its root) and there is more page below.
 * Also switches the menu button, top-left logo and cue to dark colours over light sections
 * (any element with a data-light attribute).
 */
export function initScrollCue() {
  var el = document.createElement("div");
  el.id = "tdp-gcue";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<span class="t">Scroll</span><span class="l"><i></i></span>';
  document.body.appendChild(el);

  var last = 0,
    tm = 0;
  function chk() {
    var home = document.querySelector("[data-tdp-portal]"),
      menu = document.querySelector('[role=dialog][aria-label="Site menu"][aria-hidden="false"]'),
      de = document.documentElement,
      show = false;

    if (home && !menu && !document.querySelector("[aria-modal=true]:not([data-menu-ui])")) {
      var idle = Date.now() - last > 900,
        notEnd = scrollY + innerHeight < de.scrollHeight - 160,
        r = home.getBoundingClientRect(),
        inP = r.bottom > innerHeight * 0.5,
        top = scrollY < 40;

      show = idle && notEnd && !top && (!inP || home.dataset.state === "rest");
      // phones: only during the home story, never over Recent works / the contact form
      if (innerWidth < 700 && !inP) {
        show = false;
      }
    }
    var lp = function (x, y) {
      var a = document.elementsFromPoint(x, y);
      for (var i = 0; i < a.length; i++) {
        if (a[i] === el || a[i].closest("#tdp-gcue") || a[i].closest("[data-menu-ui]")) continue;
        return !!a[i].closest("[data-light]");
      }
      return false;
    };
    el.classList.toggle("lt", lp(innerWidth / 2, innerHeight - 40));
    de.classList.toggle("tdp-light2", lp(innerWidth - 40, 40));
    de.classList.toggle("tdp-light3", lp(40, 40));
    el.classList.toggle("on", show);
  }
  function onS() {
    last = Date.now();
    el.classList.remove("on");
    clearTimeout(tm);
    tm = setTimeout(chk, 950);
  }
  addEventListener("scroll", onS, { passive: true });
  addEventListener("resize", chk);
  setInterval(chk, 500);
  chk();
}
