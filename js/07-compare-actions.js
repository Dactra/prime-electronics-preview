/* Compare and card actions. Load order matters. */
(function () {
  let d = (t, e) => (e || document).querySelector(t),
    v = (t, e) => [...(e || document).querySelectorAll(t)],
    h = (t) =>
      String(t ?? "").replace(
        /[&<>"]/g,
        (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[e],
      ),
    H = () => document.documentElement.lang === "ar";
  function q(t) {
    let e =
        t.getAttribute("aria-pressed") === "true" ||
        t.classList.contains("active"),
      s = H();
    if (t.hasAttribute("data-quick-view")) return s ? "عرض سريع" : "Quick View";
    if (t.hasAttribute("data-compare"))
      return e
        ? s
          ? "أُضيف للمقارنة"
          : "Added to compare"
        : s
          ? "مقارنة"
          : "Compare";
    if (t.hasAttribute("data-wishlist"))
      return e
        ? s
          ? "في قائمة المفضلة"
          : "In your wishlist"
        : s
          ? "أضف إلى المفضلة"
          : "Add to wishlist";
    if (t.hasAttribute("data-similar"))
      return s ? "منتجات مشابهة" : "Similar Products";
    if (t.hasAttribute("data-price-alert"))
      return t.classList.contains("is-set")
        ? s
          ? "تم ضبط تنبيه السعر"
          : "Price alert set"
        : s
          ? "تنبيه نزول السعر"
          : "Price drop alert";
    return t.getAttribute("aria-label") || "";
  }
  let l = document.createElement("div");
  ((l.className = "card-tip"),
    l.setAttribute("aria-hidden", "true"),
    document.body.appendChild(l));
  let b = null;
  function f() {
    ((b = null), l.classList.remove("show"));
  }
  function k(t) {
    let e = q(t);
    if (!e) {
      f();
      return;
    }
    ((b = t), (l.textContent = e), l.classList.add("show"));
    let s = t.getBoundingClientRect(),
      { offsetWidth: a, offsetHeight: o } = l;
    ((l.style.left =
      Math.max(
        8,
        Math.min(s.left + s.width / 2 - a / 2, window.innerWidth - a - 8),
      ) + "px"),
      (l.style.top =
        (s.top - o - 8 >= 8 ? s.top - o - 8 : s.bottom + 8) + "px"));
  }
  (v(".product-media .actions button").forEach((t) =>
    t.removeAttribute("title"),
  ),
    document.addEventListener("mouseover", (t) => {
      let e = t.target.closest?.(".product-media .actions button");
      if (e && e !== b) k(e);
      else if (!e && b && !t.target.closest?.(".product-card")?.contains(b))
        f();
    }),
    document.addEventListener("mouseout", (t) => {
      let e = t.target.closest?.(".product-media .actions button");
      if (e && e === b && !e.contains(t.relatedTarget)) f();
    }),
    document.addEventListener("focusin", (t) => {
      let e = t.target.closest?.(".product-media .actions button");
      if (e) k(e);
    }),
    document.addEventListener("focusout", (t) => {
      if (t.target === b) f();
    }),
    document.addEventListener("click", f, !0),
    window.addEventListener("scroll", f, { passive: !0, capture: !0 }),
    window.addEventListener("resize", f));
  let c = document.createElement("div");
  ((c.className = "wish-toast"),
    c.setAttribute("role", "status"),
    (c.innerHTML =
      '<span class="wish-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><div><b></b><span class="wish-title"></span></div><a href="#/wishlist" hidden>View wishlist</a>'),
    document.body.appendChild(c));
  let S = null;
  function O(t, e) {
    (c.classList.toggle("removed", !t),
      (c.querySelector("b").textContent = t
        ? "Added to wishlist"
        : "Removed from wishlist"),
      (c.querySelector(".wish-title").textContent = e || ""),
      (c.querySelector("a").hidden = !t),
      c.classList.add("show"),
      clearTimeout(S),
      (S = setTimeout(() => {
        (c.classList.remove("show"), (c.querySelector("a").hidden = !0));
      }, 3400)));
  }
  c.querySelector("a").addEventListener("click", (t) => {
    (c.classList.remove("show"), (t.currentTarget.hidden = !0));
  });
  let T = (t) =>
    t?._p?.stockKey || t?.querySelector("h3")?.textContent.trim() || "";
  (document.addEventListener("click", (t) => {
    let e = t.target.closest?.("[data-wishlist]");
    if (!e) return;
    let s = e.closest(".product-card"),
      a = e.classList.contains("active"),
      o = T(s);
    (v(".product-card").forEach((m) => {
      if (!o || T(m) !== o) return;
      let u = m.querySelector("[data-wishlist]");
      if (!u) return;
      (u.classList.toggle("active", a),
        u.setAttribute("aria-pressed", String(a)),
        u.setAttribute(
          "aria-label",
          a ? "In your wishlist" : "Add to wishlist",
        ));
    }),
      O(a, s?._p?.title || s?.querySelector("h3")?.textContent.trim() || ""));
  }),
    v("[data-similar]").forEach((t) => {
      (t.removeAttribute("aria-pressed"),
        t.setAttribute("aria-haspopup", "dialog"));
    }));
  let r = document.createElement("div");
  ((r.className = "dsim-modal"),
    r.setAttribute("role", "dialog"),
    r.setAttribute("aria-modal", "true"),
    r.setAttribute("aria-labelledby", "dsimTitle"),
    (r.innerHTML =
      '<div class="dsim-card"><div class="dsim-head"><div><h2 id="dsimTitle">Similar Products</h2><p data-dsim-sub></p></div><button type="button" class="dsim-close" data-dsim-close ' +
      'aria-label="Close similar products">×</button></div>' +
      "<div data-dsim-body></div></div>"),
    document.body.appendChild(r));
  let w = null,
    p = [],
    L = "",
    C = {
      "Computers & Accessories": [
        "Smartphones & Tablets",
        "Headphones",
        "Wearable Electronics",
        "TV, Video & Audio",
        "Camera",
        "Others",
      ],
      "Smartphones & Tablets": [
        "Wearable Electronics",
        "Headphones",
        "Computers & Accessories",
        "Camera",
        "TV, Video & Audio",
        "Others",
      ],
      "TV, Video & Audio": [
        "Headphones",
        "Computers & Accessories",
        "Smartphones & Tablets",
        "Camera",
        "Wearable Electronics",
        "Others",
      ],
      Camera: [
        "Smartphones & Tablets",
        "Computers & Accessories",
        "TV, Video & Audio",
        "Wearable Electronics",
        "Headphones",
        "Others",
      ],
      Headphones: [
        "Smartphones & Tablets",
        "TV, Video & Audio",
        "Wearable Electronics",
        "Computers & Accessories",
        "Camera",
        "Others",
      ],
      "Wearable Electronics": [
        "Smartphones & Tablets",
        "Headphones",
        "Computers & Accessories",
        "Camera",
        "TV, Video & Audio",
        "Others",
      ],
      Others: [
        "Smartphones & Tablets",
        "Computers & Accessories",
        "Headphones",
        "Wearable Electronics",
        "TV, Video & Audio",
        "Camera",
      ],
      "Smart Home": [
        "Wearable Electronics",
        "Others",
        "Headphones",
        "TV, Video & Audio",
        "Smartphones & Tablets",
        "Computers & Accessories",
        "Camera",
      ],
    };
  function M(t) {
    let e = t._p || {},
      s = e.category || d(".meta span", t)?.textContent.trim() || "",
      a = (i) =>
        (e.sub && i.sub === e.sub ? 4 : 0) +
        (e.brand && i.brand === e.brand ? 2 : 0) +
        (i.inStock ? 1 : 0),
      o = (i, n) =>
        Math.abs(i._p.price - (e.price || 0)) -
        Math.abs(n._p.price - (e.price || 0)),
      m = v('[data-page="shop"] .product-card').filter(
        (i) =>
          i !== t &&
          i._p &&
          !(i._p.title === e.title && i._p.price === e.price),
      ),
      u = e.sub
        ? m
            .filter((i) => i._p.sub === e.sub)
            .sort((i, n) => a(n._p) - a(i._p) || o(i, n))
        : [],
      P = m
        .filter((i) => i._p.category === s && !u.includes(i))
        .sort((i, n) => a(n._p) - a(i._p) || o(i, n)),
      E = C[s] || [],
      _ = (i) => {
        let n = E.indexOf(i.category);
        return n < 0 ? E.length : n;
      },
      B = m
        .filter((i) => i._p.category !== s && !u.includes(i))
        .sort(
          (i, n) =>
            _(i._p) - _(n._p) ||
            (e.brand && n._p.brand === e.brand) -
              (e.brand && i._p.brand === e.brand) ||
            n._p.inStock - i._p.inStock ||
            o(i, n) ||
            (n._p.rating || 0) - (i._p.rating || 0),
        ),
      V = [...u, ...P, ...B],
      g = [],
      x = new Set();
    for (let i of V) {
      if (g.length >= 7) break;
      if (x.has(i._p.title)) continue;
      (x.add(i._p.title), g.push(i));
    }
    for (let i of V) {
      if (g.length >= 7) break;
      if (!g.includes(i)) g.push(i);
    }
    return { cat: s, label: e.sub || s, list: g };
  }
  function W(t, e) {
    let s = t._p,
      a =
        t.classList.contains("is-out-of-stock") ||
        t.classList.contains("is-color-out-selected"),
      o = d(".price strong", t)?.textContent.trim() || "",
      m = d(".price del", t)?.textContent.trim() || "",
      u = a
        ? '<span class="dsim-stock out">Out of stock</span>'
        : s.lowStock
          ? '<span class="dsim-stock low">Only ' + s.stock + " left</span>"
          : '<span class="dsim-stock">In stock</span>';
    return (
      '<article class="dsim-item"><button type="button" class="dsim-img" data-dsim-open="' +
      e +
      '" aria-label="View product: ' +
      h(s.title) +
      '"><img src="' +
      h(d(".img-primary", t)?.getAttribute("src") || "") +
      '" alt=""></button>' +
      (s.brand || s.sub
        ? '<div class="dsim-meta">' +
          (s.brand ? "<b>" + h(s.brand) + "</b>" : "") +
          (s.brand && s.sub ? "<i></i>" : "") +
          (s.sub ? "<span>" + h(s.sub) + "</span>" : "") +
          "</div>"
        : "") +
      '<button type="button" class="dsim-title" data-dsim-open="' +
      e +
      '">' +
      h(s.title) +
      '</button><div class="dsim-row">' +
      (s.rating
        ? '<span class="dsim-rating"><span class="star">★</span> ' +
          s.rating.toFixed(1) +
          "</span>"
        : "") +
      u +
      "</div>" +
      (o
        ? '<div class="dsim-price"><strong>' +
          h(o) +
          "</strong>" +
          (m ? "<del>" + h(m) + "</del>" : "") +
          "</div>"
        : "") +
      '<div class="dsim-buy"><button type="button"' +
      (a ? ' class="notify"' : "") +
      ' data-dsim-buy="' +
      e +
      '">' +
      (a ? "Notify me when available" : "Add to cart") +
      "</button></div></article>"
    );
  }
  function N(t, e) {
    let s = M(t);
    ((p = s.list),
      (L = s.cat),
      (w = e || document.activeElement),
      (d("[data-dsim-sub]", r).innerHTML =
        (s.label ? "<span>" + h(s.label) + "</span>" : "") +
        (s.label && p.length ? "<i></i>" : "") +
        (p.length
          ? "<span>" +
            (p.length === 1 ? "1 product" : p.length + " products") +
            "</span>"
          : "")),
      (d("[data-dsim-body]", r).innerHTML = p.length
        ? '<div class="dsim-grid">' +
          p.map(W).join("") +
          "</div>" +
          (C[L]
            ? '<button type="button" class="dsim-all" data-dsim-all><span>View all in this category</span></button>'
            : "")
        : '<p class="dsim-empty">No other products in this category yet.</p>'),
      r.classList.add("open"),
      document.body.classList.add("modal-open"),
      (d(".dsim-card", r).scrollTop = 0),
      d("[data-dsim-close]", r)?.focus({ preventScroll: !0 }));
  }
  function y() {
    if (!r.classList.contains("open")) return;
    if (
      (r.classList.remove("open"),
      !document.querySelector(
        "#quickView.open,#notifyView.open,.cmp-modal.open",
      ))
    )
      document.body.classList.remove("modal-open");
    if (w && document.contains(w)) w.focus({ preventScroll: !0 });
  }
  (document.addEventListener("click", (t) => {
    let e = t.target.closest?.("[data-similar]");
    if (!e) return;
    if (
      (e.classList.remove("active"),
      e.removeAttribute("aria-pressed"),
      window.matchMedia("(max-width:767.98px)").matches)
    )
      return;
    let s = e.closest(".product-card");
    if (s) N(s, e);
  }),
    r.addEventListener("click", (t) => {
      if (t.target === r || t.target.closest("[data-dsim-close]")) {
        y();
        return;
      }
      let e = t.target.closest("[data-dsim-open]");
      if (e) {
        let a = p[+e.dataset.dsimOpen];
        if ((y(), a)) {
          let o = d("h3 a", a);
          if (o) o.click();
          else location.hash = "#/product";
        }
        return;
      }
      let s = t.target.closest("[data-dsim-buy]");
      if (s) {
        let a = p[+s.dataset.dsimBuy];
        if ((y(), a))
          d(
            a.classList.contains("is-out-of-stock") ||
              a.classList.contains("is-color-out-selected")
              ? "[data-notify]"
              : "[data-add-cart]",
            a,
          )?.click();
        return;
      }
      if (t.target.closest("[data-dsim-all]")) {
        y();
        let a = v('a[href="#/category"]').find((o) => o.dataset.category === L);
        if (a) a.click();
        else location.hash = "#/category";
      }
    }),
    document.addEventListener("keydown", (t) => {
      if (t.key === "Escape" && r.classList.contains("open")) y();
    }));
  let A = d(".cmp-tray");
  if (A) {
    let t = () =>
      document.body.classList.toggle(
        "cmp-tray-open",
        A.classList.contains("show") && !A.hidden,
      );
    (new MutationObserver(t).observe(A, {
      attributes: !0,
      attributeFilter: ["class", "hidden"],
    }),
      t());
  }
})();
