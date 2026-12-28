/* zon-search-drawer-v1 2026-12-29: side drawer around the existing rich search. */
(function () {
  var form = document.querySelector("header .zh-search, header .main-header .search, header form.search");
  if (!form || form.dataset.zonSearchDrawer) return;
  var input = form.querySelector("input");
  var submit = form.querySelector("button");
  if (!input || !submit) return;
  form.dataset.zonSearchDrawer = "v1";

  var backdrop = document.createElement("div");
  backdrop.className = "zs-backdrop";
  backdrop.hidden = true;

  var drawer = document.createElement("aside");
  drawer.className = "zs-drawer";
  drawer.hidden = true;
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-label", "Search");
  drawer.innerHTML =
    '<div class="zs-head">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/></svg>' +
    '<h2 class="zs-title">Search</h2>' +
    '<button type="button" class="zs-close" aria-label="Close search">&times;</button></div>' +
    '<div class="zs-body"></div>';

  var title = drawer.querySelector(".zs-title");
  var closeBtn = drawer.querySelector(".zs-close");
  var body = drawer.querySelector(".zs-body");

  var field = document.createElement("div");
  field.className = "zs-field";
  field.appendChild(input);
  field.appendChild(submit);
  form.prepend(field);
  form.classList.add("zs-form");
  form.hidden = false;
  body.appendChild(form);
  document.body.append(backdrop, drawer);

  var isOpen = false;
  var closeTimer = 0;
  var lastTrigger = null;

  function isRtl() { return document.documentElement.dir === "rtl"; }
  function syncLang() {
    title.textContent = isRtl() ? "بحث" : "Search";
    drawer.setAttribute("aria-label", title.textContent);
    closeBtn.setAttribute("aria-label", isRtl() ? "إغلاق البحث" : "Close search");
    input.placeholder = isRtl() ? "ابحث..." : "Search...";
  }
  new MutationObserver(syncLang).observe(document.documentElement, {
    attributes: true, attributeFilter: ["dir", "lang"],
  });
  syncLang();

  function clearSearch() {
    if (input.value) input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    var drop = form.querySelector(".d-search-drop");
    if (drop) drop.hidden = true;
    input.removeAttribute("aria-activedescendant");
    input.setAttribute("aria-expanded", "false");
  }

  function setExpanded(value) {
    document.querySelectorAll(".zh-search-toggle").forEach(function (btn) {
      btn.setAttribute("aria-expanded", String(value));
    });
  }

  function open(trigger) {
    clearTimeout(closeTimer);
    lastTrigger = trigger || document.activeElement;
    clearSearch();
    form.hidden = false;
    backdrop.hidden = false;
    drawer.hidden = false;
    isOpen = true;
    document.body.classList.add("zs-lock");
    setExpanded(true);
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
      drawer.classList.add("open");
      input.focus({ preventScroll: true });
    });
  }

  function close(restoreFocus) {
    if (!isOpen && drawer.hidden) return;
    isOpen = false;
    backdrop.classList.remove("open");
    drawer.classList.remove("open");
    document.body.classList.remove("zs-lock");
    setExpanded(false);
    clearSearch();
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, reduced ? 0 : 280);
    if (restoreFocus !== false && lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  // The floating-header script may hide the form on outside pointerdown;
  // while the drawer is open the form must stay visible inside it.
  new MutationObserver(function () {
    if (isOpen && form.hidden) form.hidden = false;
  }).observe(form, { attributes: true, attributeFilter: ["hidden"] });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest(
      ".zh-search-toggle, .m-icon-btn[aria-label=\"Search\"], [data-m-nav-search]"
    );
    if (!trigger) return;
    e.preventDefault();
    e.stopPropagation();
    if (isOpen) close();
    else open(trigger);
  }, true);

  backdrop.addEventListener("click", function () { close(); });
  closeBtn.addEventListener("click", function () { close(); });
  window.addEventListener("hashchange", function () { close(false); });

  drawer.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== "Tab") return;
    var focusables = Array.prototype.filter.call(
      drawer.querySelectorAll("button, input, a[href], [tabindex]:not([tabindex=\"-1\"])"),
      function (el) { return !el.disabled && el.offsetParent !== null; }
    );
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen) close();
  });

  // Choosing a suggestion / brand / product / see-all closes the drawer;
  // the existing search handlers run first (bubble order).
  form.addEventListener("click", function (e) {
    if (e.target.closest("[data-d-item]")) setTimeout(function () { close(false); }, 0);
  });

  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function highlight(el, query) {
    if (!el || el.querySelector("mark")) return;
    var terms = [query].concat(query.split(/\s+/)).filter(function (t, i, arr) {
      return t.length > 1 && arr.indexOf(t) === i;
    }).sort(function (a, b) { return b.length - a.length; });
    if (!terms.length) return;
    var re = new RegExp("(" + terms.map(escapeRegExp).join("|") + ")", "ig");
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      if (!re.test(node.nodeValue)) return;
      re.lastIndex = 0;
      var frag = document.createDocumentFragment();
      node.nodeValue.split(re).forEach(function (part) {
        if (!part) return;
        if (re.test(part)) {
          var mark = document.createElement("mark");
          mark.textContent = part;
          frag.appendChild(mark);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
        re.lastIndex = 0;
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  function categoryMap() {
    var map = {};
    document.querySelectorAll(".product-card").forEach(function (card) {
      var p = card._p;
      if (!p || !p.title) return;
      var name = ((p.brand && !p.title.startsWith(p.brand) ? p.brand + " " : "") + p.title).toLowerCase();
      map[name] = p.sub || p.category || "";
    });
    return map;
  }

  function enhance(drop) {
    var query = input.value.trim();
    if (!query) return;
    var cats = categoryMap();
    drop.querySelectorAll(".d-result").forEach(function (row) {
      var nameEl = row.querySelector("b");
      var small = row.querySelector("small");
      var cat = nameEl && cats[nameEl.textContent.trim().toLowerCase()];
      if (cat) {
        if (!small) {
          small = document.createElement("small");
          nameEl.after(small);
        }
        if (!small.dataset.zsCat) {
          small.textContent = cat;
          small.dataset.zsCat = "1";
        }
      }
      highlight(nameEl, query);
      highlight(small, query);
    });
  }

  var dropObserver = new MutationObserver(function () {
    var drop = form.querySelector(".d-search-drop");
    if (!drop || drop.hidden) return;
    dropObserver.disconnect();
    enhance(drop);
    observeDrop();
  });
  function observeDrop() {
    var drop = form.querySelector(".d-search-drop");
    if (drop) dropObserver.observe(drop, { childList: true, subtree: true });
  }
  observeDrop();
})();
