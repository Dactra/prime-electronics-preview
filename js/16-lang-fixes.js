/* Language-switch fixes: every language panel closes after a pick
   (mobile menu, footer, header zh-lang, utility dropdown), and the
   menu/header badges follow the current language. */
(function () {
  function closeLangPanels() {
    document
      .querySelectorAll("[data-m-langpanel], [data-m-foot-panel], .zh-lang-menu")
      .forEach(function (panel) {
        panel.hidden = true;
      });
    document
      .querySelectorAll(
        "[data-m-langbtn], [data-m-foot-langbtn], .zh-lang > button",
      )
      .forEach(function (btn) {
        btn.setAttribute("aria-expanded", "false");
      });
    document.querySelectorAll(".utility .dropdown.open").forEach(function (dd) {
      dd.classList.remove("open");
      dd.querySelector("[data-dropdown]")?.setAttribute(
        "aria-expanded",
        "false",
      );
    });
    /* Hover/focus CSS would otherwise keep the utility menu open. */
    if (
      document.activeElement &&
      document.activeElement.closest &&
      document.activeElement.closest(".utility .dropdown")
    ) {
      document.activeElement.blur();
    }
  }

  var BADGES = {
    FEATURE: "مميز",
    HOT: "ساخن",
    BEST: "الأفضل",
  };
  var BADGES_AR = {};
  Object.keys(BADGES).forEach(function (en) {
    BADGES_AR[BADGES[en]] = en;
  });

  function syncBadges() {
    var ar = document.documentElement.dir === "rtl";
    document
      .querySelectorAll(".m-feature, .m-hot, .m-best, .zh-badge")
      .forEach(function (el) {
        var text = el.textContent.trim();
        if (ar && BADGES[text]) el.textContent = BADGES[text];
        else if (!ar && BADGES_AR[text]) el.textContent = BADGES_AR[text];
      });
  }

  /* Pick handlers run on the target first; close right after them. */
  document.addEventListener("click", function (ev) {
    if (
      ev.target.closest(
        "[data-m-pick], [data-m-foot-pick], [data-zh-lang], .utility .dropdown-menu a",
      )
    ) {
      setTimeout(function () {
        closeLangPanels();
        syncBadges();
      }, 0);
    }
  });

  /* Any language flip (dir/lang change) closes panels and re-syncs. */
  new MutationObserver(function () {
    closeLangPanels();
    syncBadges();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir", "lang"],
  });

  syncBadges();
})();
