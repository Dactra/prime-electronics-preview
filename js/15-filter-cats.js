/* Filter category rows: thumb icon, name class, count pill, check. Logic untouched. */
(function () {
  var ICONS = {
    all: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    Computers: '<rect x="5" y="5" width="14" height="10" rx="2"/><path d="M3 19h18"/>',
    Smartphones: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    TV: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M9 21h6"/>',
    Camera: '<rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="12" cy="14" r="3.5"/><path d="M8 8l1.5-3h5L16 8"/>',
    Headphones: '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
    Wearable: '<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M10 7l.6-4h2.8L14 7M10 17l.6 4h2.8L14 17"/>',
    Others: '<path d="M4 8l8-4 8 4v8l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    Smart: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><circle cx="12" cy="15" r="2"/>',
    sub: '<circle cx="12" cy="12" r="3"/>'
  };
  function icon(key) {
    return '<span class="cat-thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[key] || ICONS.Others) + "</svg></span>";
  }
  function enhance(label, key) {
    if (!label || label.dataset.catEnhanced) return;
    label.dataset.catEnhanced = "1";
    var name = label.querySelector("span:not(.filter-count)");
    if (name) name.classList.add("cat-name");
    var count = label.querySelector(".filter-count");
    if (count) count.textContent = count.textContent.replace(/[()]/g, "").trim();
    label.insertAdjacentHTML("afterbegin", icon(key));
    label.insertAdjacentHTML("beforeend", '<span class="cat-check" aria-hidden="true">✓</span>');
  }
  function run() {
    document.querySelectorAll(".filter-card .cat-group").forEach(function (g) {
      var key = (g.dataset.catGroup || "").split(" ")[0].replace(/,$/, "");
      enhance(g.querySelector(".cat-row .filter-option"), key);
      g.querySelectorAll(".cat-subs .filter-option").forEach(function (l) { enhance(l, "sub"); });
    });
    document.querySelectorAll('.filter-card .filter-body > .filter-option').forEach(function (l) {
      if (l.querySelector('[data-cat-radio]')) enhance(l, "all");
    });
  }
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  run();
})();
