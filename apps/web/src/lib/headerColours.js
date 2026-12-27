/**
 * Switches the menu button and the top-left logo to dark colours while they are over a light
 * section (any element with a data-light attribute).
 */
export function initHeaderColours() {
  var de = document.documentElement;
  function chk() {
    var lp = function (x, y) {
      var a = document.elementsFromPoint(x, y);
      for (var i = 0; i < a.length; i++) {
        if (a[i].closest("[data-menu-ui]")) continue;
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
      return !n.closest("[data-menu-ui]");
    });
    de.classList.toggle("tdp-onsky", !!at && onSky(at, 40));
    de.classList.toggle("tdp-light2", lp(innerWidth - 40, 40));
    de.classList.toggle("tdp-light3", !!at && !!at.closest("[data-light]") && !onSky(at, 40));
  }
  addEventListener("resize", chk);
  setInterval(chk, 250);
  chk();
}
