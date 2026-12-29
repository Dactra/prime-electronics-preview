/* zon-floating-header-v3 2026-12-29: shrink on scroll. */
(function () {
  var header = document.querySelector("header");
  var mainHeader = header && header.querySelector(".main-header");
  var navIn = header && header.querySelector(".nav-in");
  var actions = header && header.querySelector(".actions-nav");
  if (!header || !mainHeader || !navIn || !actions || header.dataset.zonFloatingHeader) return;
  header.dataset.zonFloatingHeader = "v3";
  header.classList.add("zon-floating-header");
  var shrinkTicking = false;
  function syncShrunk() {
    shrinkTicking = false;
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (y > 48) { header.classList.add("zh-shrunk"); document.documentElement.classList.add("zh-shrunk"); }
    else if (y < 24) { header.classList.remove("zh-shrunk"); document.documentElement.classList.remove("zh-shrunk"); }
  }
  function onScroll() {
    if (!shrinkTicking) { shrinkTicking = true; requestAnimationFrame(syncShrunk); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  syncShrunk();

  /* Mobile bottom bars (Filters/Featured shopbar + bottom nav), combined:
     hidden at the very top; first scroll down (header shrinks, y>48)
     slides both up; continuing down another ~110px slides both down;
     scrolling up ~12px slides both back up; back at the top (y<24)
     hides both again; at the very bottom/footer both hide too, and
     reappear scrolling up away from the bottom. */
  var bottomVisible = null;
  var bottomTicking = false;
  var bottomPhase = "top"; /* top | shown | down-hidden | bottom */
  var bottomLastY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
  var bottomShowY = bottomLastY;
  var bottomUpAccum = 0;
  function setBottom(visible) {
    var mobile = window.innerWidth <= 767.98;
    if (!mobile) visible = true;
    bottomVisible = visible;
    document.body.classList.toggle("zh-bottom-visible", visible);
    document.body.classList.remove("zh-bottom-hidden");
    document.querySelectorAll(".mobile-nav, .m-shopbar").forEach(function (el) {
      el.toggleAttribute("inert", mobile && !visible);
      if (mobile && !visible) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    });
  }
  function syncBottom(reset) {
    bottomTicking = false;
    var y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    if (window.innerWidth > 767.98) { bottomLastY = y; setBottom(true); return; }
    var docH = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
    var distBottom = docH - (y + window.innerHeight);
    if (reset || bottomVisible === null) {
      bottomLastY = y; bottomUpAccum = 0;
      if (y < 24) { bottomPhase = "top"; setBottom(false); }
      else if (distBottom < 60) { bottomPhase = "bottom"; setBottom(false); }
      else if (y > 48) { bottomPhase = "shown"; bottomShowY = y; setBottom(true); }
      else { bottomPhase = "top"; setBottom(false); }
      return;
    }
    var dy = y - bottomLastY;
    bottomLastY = y;
    if (y < 24) {
      bottomPhase = "top"; bottomUpAccum = 0; setBottom(false); return;
    }
    if (distBottom < 60) {
      bottomPhase = "bottom"; bottomUpAccum = 0; setBottom(false); return;
    }
    if (bottomPhase === "bottom") {
      if (dy < 0 && distBottom > 180) {
        bottomPhase = "shown"; bottomShowY = y; bottomUpAccum = 0; setBottom(true);
      } else setBottom(false);
      return;
    }
    if (dy > 0) {
      bottomUpAccum = 0;
      if (bottomPhase === "top" && y > 48) {
        bottomPhase = "shown"; bottomShowY = y; setBottom(true);
      } else if (bottomPhase === "shown" && y - bottomShowY > 110) {
        bottomPhase = "down-hidden"; setBottom(false);
      }
    } else if (dy < 0) {
      bottomUpAccum += -dy;
      if (bottomPhase === "down-hidden" && bottomUpAccum > 12) {
        bottomPhase = "shown"; bottomShowY = y; bottomUpAccum = 0; setBottom(true);
      } else if (bottomPhase === "shown") {
        bottomShowY = Math.min(bottomShowY, y);
      } else if (bottomPhase === "top" && y > 48) {
        /* Landed mid-page scrolling up (e.g. anchor): show. */
        bottomPhase = "shown"; bottomShowY = y; setBottom(true);
      }
    }
  }
  function queueBottom() {
    if (!bottomTicking) { bottomTicking = true; requestAnimationFrame(function () { syncBottom(false); }); }
  }
  window.addEventListener("scroll", queueBottom, { passive: true });
  document.addEventListener("scroll", queueBottom, { passive: true, capture: true });
  window.addEventListener("resize", function () { syncBottom(true); });
  window.addEventListener("pageshow", function () { syncBottom(true); });
  window.addEventListener("hashchange", function () {
    requestAnimationFrame(function () { syncBottom(true); });
  });
  syncBottom(true);

  var bar = document.createElement("div");
  bar.className = "zh-bar";
  var nav = document.createElement("nav");
  nav.className = "zh-nav";
  nav.setAttribute("aria-label", "Primary");
  actions.classList.add("zh-actions");

  var logo = mainHeader.querySelector(".logo");
  if (logo) bar.appendChild(logo);

  function navItem(selector) {
    return navIn.querySelector(selector);
  }
  var categories = navItem(".dropdown:has(.cat-btn)");
  var home = navItem(".dropdown:has(.nav-toggle)");
  var shop = navItem('a[href="#/shop"]');
  var trending = Array.prototype.find.call(navIn.querySelectorAll(".dropdown"), function (el) {
    return /Trending/.test(el.querySelector(".nav-toggle")?.textContent || "");
  });
  var brands = navItem('a[href="#/brands"]');
  var contact = navItem('a[href="#/contact"]');
  [categories, home, shop, trending, brands, contact].forEach(function (el) {
    if (el) nav.appendChild(el);
  });

  function badge(parent, text, cls) {
    if (!parent || parent.querySelector(".zh-badge")) return;
    var b = document.createElement("em");
    b.className = "zh-badge " + cls;
    b.textContent = text;
    parent.appendChild(b);
  }
  badge(trending && trending.querySelector(".nav-toggle"), "FEATURE", "zh-badge-feature");
  badge(brands, "HOT", "zh-badge-hot");

  var searchForm = mainHeader.querySelector(".search");
  var searchToggle = document.createElement("button");
  searchToggle.type = "button";
  searchToggle.className = "zh-icon-btn zh-search-toggle";
  searchToggle.setAttribute("aria-label", "Search");
  searchToggle.setAttribute("aria-expanded", "false");
  searchToggle.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/></svg>';

  var lang = document.createElement("div");
  lang.className = "zh-lang";
  lang.innerHTML =
    '<button type="button" aria-haspopup="menu" aria-expanded="false">EN</button>' +
    '<div class="zh-lang-menu" role="menu" hidden>' +
    '<button type="button" data-zh-lang="English (US)">English (US)</button>' +
    '<button type="button" data-zh-lang="العربية">العربية</button></div>';
  var langBtn = lang.querySelector("button");
  var langMenu = lang.querySelector(".zh-lang-menu");
  function syncLang() {
    langBtn.textContent = document.documentElement.dir === "rtl" ? "AR" : "EN";
  }
  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    langMenu.hidden = !langMenu.hidden;
    langBtn.setAttribute("aria-expanded", String(!langMenu.hidden));
  });
  langMenu.addEventListener("click", function (e) {
    var pick = e.target.closest("[data-zh-lang]");
    if (!pick) return;
    var original = Array.prototype.find.call(
      header.querySelectorAll(".utility .dropdown-menu a"),
      function (a) { return a.textContent.trim() === pick.dataset.zhLang; }
    );
    if (original) original.click();
    langMenu.hidden = true;
    langBtn.setAttribute("aria-expanded", "false");
    setTimeout(syncLang, 30);
  });
  new MutationObserver(syncLang).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir", "lang"],
  });
  syncLang();

  var theme = actions.querySelector(".theme-toggle");
  var cart = actions.querySelector('a[href="#/cart"]');
  var wishlist = actions.querySelector('a[href="#/wishlist"]');
  var account = actions.querySelector(".account-toggle");
  var mobileButtons = Array.prototype.slice.call(actions.querySelectorAll(".m-icon-btn"));
  var mobileSearch = mobileButtons.find(function (b) {
    return b.getAttribute("aria-label") === "Search";
  });
  var mobileMenu = mobileButtons.find(function (b) {
    return b.getAttribute("aria-label") === "Menu";
  });

  if (cart) {
    var total = cart.querySelector("[data-cart-total]");
    if (total) cart.appendChild(total);
  }
  if (wishlist) {
    var wishIcon = wishlist.querySelector(".round-icon");
    if (wishIcon && !wishIcon.querySelector("[data-zh-wishlist-count]")) {
      var wishBadge = document.createElement("i");
      wishBadge.dataset.zhWishlistCount = "";
      wishBadge.textContent = "0";
      wishIcon.appendChild(wishBadge);
    }
  }
  function syncWishlist() {
    var seen = new Set();
    document.querySelectorAll('.product-card [data-wishlist][aria-pressed="true"]').forEach(function (btn) {
      var card = btn.closest(".product-card");
      seen.add(card?._p?.stockKey || card?.querySelector("h3")?.textContent.trim() || btn);
    });
    document.querySelectorAll("[data-zh-wishlist-count]").forEach(function (el) {
      el.textContent = String(seen.size);
    });
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-wishlist]")) setTimeout(syncWishlist, 40);
  });
  syncWishlist();

  [lang, theme, searchToggle, mobileSearch, account, wishlist, cart, mobileMenu].forEach(function (el) {
    if (el) actions.appendChild(el);
  });

  bar.appendChild(nav);
  bar.appendChild(actions);
  header.prepend(bar);

  if (searchForm) {
    searchForm.classList.add("zh-search");
    searchForm.hidden = true;
    header.appendChild(searchForm);
    var input = searchForm.querySelector("input");
    function setSearch(open) {
      searchForm.hidden = !open;
      header.classList.toggle("zh-search-open", open);
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open && input) setTimeout(function () { input.focus({ preventScroll: true }); }, 30);
    }
    searchToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setSearch(searchForm.hidden);
    });
    document.addEventListener("pointerdown", function (e) {
      if (!searchForm.hidden && !header.contains(e.target)) setSearch(false);
      if (!langMenu.hidden && !lang.contains(e.target)) {
        langMenu.hidden = true;
        langBtn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!searchForm.hidden) setSearch(false);
      langMenu.hidden = true;
      langBtn.setAttribute("aria-expanded", "false");
    });
    window.addEventListener("hashchange", function () { setSearch(false); });
  }
})();
