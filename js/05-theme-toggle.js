/* Dark/light theme toggle. Load order matters. */
(function () {
  var t = document.documentElement;
  t.setAttribute("data-theme", "light");
  var e = document.querySelector("[data-theme-toggle]");
  if (!e) return;
  var r = e.querySelector("[data-theme-state]"),
    n = document.querySelector("[data-theme-color]");
  function i() {
    return t.getAttribute("data-theme") === "dark";
  }
  function c() {
    var a = i();
    if ((e.setAttribute("aria-pressed", a ? "true" : "false"), r))
      r.textContent = a ? "On" : "Off";
    if (n) n.setAttribute("content", a ? "#0a1120" : "#1447c8");
  }
  (e.addEventListener("click", function () {
    if (
      !window.matchMedia ||
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      (t.classList.add("theme-anim"),
        setTimeout(function () {
          t.classList.remove("theme-anim");
        }, 300));
    (t.setAttribute("data-theme", i() ? "light" : "dark"), c());
  }),
    c());
})();
