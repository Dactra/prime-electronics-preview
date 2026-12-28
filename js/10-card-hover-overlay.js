/* Card hover overlay: neighbours stay still. Load order matters. */
/* card-hover-no-autoscroll v20: auto-scroll reverted at Hussein request */
/* card-hover-row-lock v18: wrap grid cards in resting-height slots; hover card absolute over row below */
(function () {
  var slots = [];
  function hovered(card) {
    return card.matches(":hover,.is-hover,.touch-hover,:focus-within,.is-closing");
  }
  function measure() {
    slots.forEach(function (slot) {
      var c = slot.firstElementChild;
      if (c && !hovered(c)) slot.style.removeProperty("--card-rest-h"); slot.style.removeProperty("--card-h"); slot.style.removeProperty("--card-w");
    });
    void document.body.offsetHeight;
    slots.forEach(function (slot) {
      var c = slot.firstElementChild;
      if (c && !hovered(c)) {
        var r = c.getBoundingClientRect();
        if (r.height) {
          slot.style.setProperty("--card-rest-h", r.height + "px");
          slot.style.setProperty("--card-h", r.height + "px");
          slot.style.setProperty("--card-w", r.width + "px");
        }
      }
    });
  }
  var timer = 0;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      requestAnimationFrame(measure);
    }, 60);
  }
  var ro = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;
  function wrap(card) {
    if (!card.parentNode || card.parentNode.classList.contains("card-slot"))
      return;
    var slot = document.createElement("div");
    slot.className = "card-slot";
    card.parentNode.insertBefore(slot, card);
    slot.appendChild(card);
    slots.push(slot);
    if (ro) ro.observe(slot);
    var closeTimer = 0;
    function lock() {
      clearTimeout(closeTimer);
      card.classList.remove("is-closing");
      if (!slot.style.getPropertyValue("--card-rest-h")) {
        var r = slot.getBoundingClientRect();
        if (r.height) slot.style.setProperty("--card-rest-h", r.height + "px");
      }
    }
    function release() {
      if (card.matches(":hover,.is-hover,.touch-hover,:focus-within")) return;
      card.classList.add("is-closing");
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        card.classList.remove("is-closing");
      }, 300);
    }
    card.addEventListener("mouseenter", lock);
    card.addEventListener("focusin", lock);
    card.addEventListener("touchstart", lock, { passive: true });
    card.addEventListener("mouseleave", release);
    card.addEventListener("focusout", function () {
      setTimeout(release, 0);
    });
  }
  function scan() {
    document.querySelectorAll(".grid>.product-card").forEach(wrap);
    schedule();
  }
  scan();
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(schedule);
  window.addEventListener("resize", schedule);
  var busy = false;
  new MutationObserver(function () {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () {
      busy = false;
      scan();
    });
  }).observe(document.body, { childList: true, subtree: true });
})();

