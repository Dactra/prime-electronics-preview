/* Seller line: «البائع: Black Box» / "Seller: Black Box" on product pages. */
(function () {
  var LOGO =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 2.7 21 7.5v9L12 21.3 3 16.5v-9Z"/><path d="M3 7.5 12 12l9-4.5"/><path d="M12 12v9.3"/></svg>';

  function isArabic() {
    var el = document.documentElement;
    return el.dir === "rtl" || /^ar/i.test(el.lang || "");
  }

  function label() {
    return isArabic() ? "البائع:" : "Seller:";
  }

  function ensure() {
    document.querySelectorAll(".pd-info").forEach(function (info) {
      var line = info.querySelector(":scope > .pd-seller");
      if (!line) {
        line = document.createElement("p");
        line.className = "pd-seller";
        line.innerHTML =
          '<span class="pd-seller-label"></span>' +
          '<span class="pd-seller-merchant">' +
          '<span class="pd-seller-logo">' + LOGO + "</span>" +
          '<span class="pd-seller-name">Black Box</span></span>';
        var h1 = info.querySelector(":scope > h1");
        if (h1) h1.after(line);
        else info.prepend(line);
      }
      line.querySelector(".pd-seller-label").textContent = label();
    });
  }

  ensure();
  new MutationObserver(ensure).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir", "lang"],
  });
  window.addEventListener("hashchange", function () {
    requestAnimationFrame(ensure);
  });
})();
