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
        return !!a[i].closest("[data-light]") && !onSky(a[i], y);
      }
      return false;
    };
    // the burgundy top of the Services page: the logo and menu turn white there
    // (its lower part fades to white, and the white film card can cover it)
    function onSky(hit, y) {
      var sky = document.querySelector(".tdp-touch-sky");
      if (!sky || !hit.closest(".tdp-touch") || hit.closest(".tdp-touch-card")) return false;
      var r = sky.getBoundingClientRect();
      return y >= r.top && y < r.top + r.height * 0.28;
    }
    var at = document.elementsFromPoint(40, 40).find(function (n) {
      return !n.closest("[data-menu-ui]") && !n.closest("#tdp-gcue");
    });
    de.classList.toggle("tdp-onsky", !!at && onSky(at, 40));
    el.classList.toggle("lt", lp(innerWidth / 2, innerHeight - 40));
    de.classList.toggle("tdp-light2", lp(innerWidth - 40, 40));
    de.classList.toggle("tdp-light3", !!at && !!at.closest("[data-light]") && !onSky(at, 40));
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
