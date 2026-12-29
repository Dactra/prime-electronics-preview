/* Zon footer: accordion columns (mobile), newsletter submit, AR/EN labels. */
(function () {
  var foot = document.querySelector("footer.z-footer");
  if (!foot) return;

  function isAr() {
    return document.documentElement.dir === "rtl" ||
      (document.documentElement.lang || "").toLowerCase().startsWith("ar");
  }

  /* Bilingual labels driven by data-en / data-ar so AR matches the live store. */
  function applyLabels() {
    var ar = isAr();
    foot.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
      var text = ar ? el.dataset.ar : el.dataset.en;
      if (el.tagName === "INPUT") el.placeholder = text;
      else if (el.textContent !== text) el.textContent = text;
    });
  }
  applyLabels();
  new MutationObserver(applyLabels).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir", "lang"],
  });

  /* Accordion: one open at a time on mobile; desktop CSS keeps all open. */
  foot.querySelectorAll(".z-foot-sec").forEach(function (sec) {
    var head = sec.querySelector(".z-foot-head");
    if (!head) return;
    head.addEventListener("click", function () {
      if (window.innerWidth >= 992) return;
      var open = sec.classList.contains("is-open");
      foot.querySelectorAll(".z-foot-sec.is-open").forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".z-foot-head")?.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        sec.classList.add("is-open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* Newsletter: validate locally, confirm inline (preview — nothing is sent). */
  var form = foot.querySelector(".z-news-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var msg = foot.querySelector(".z-news-msg");
      var value = (input.value || "").trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      msg.classList.toggle("is-error", !valid);
      msg.textContent = valid
        ? (isAr() ? "تمام، اشتراكك اتسجل. أهلاً بيك في زون!" : "You're subscribed. Welcome to Zon!")
        : (isAr() ? "من فضلك أدخل بريدًا إلكترونيًا صحيحًا." : "Please enter a valid email address.");
      if (valid) input.value = "";
    });
  }
})();
