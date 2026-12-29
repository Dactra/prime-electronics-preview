/* Multi-buy picker. Load order matters. */
(function () {
  let p = (t) =>
      String(t ?? "").replace(
        /[&<>\"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    m = (t) =>
      "EGP " +
      Number(t || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    H = (t) => parseFloat(String(t || "").replace(/[^0-9.]/g, "")) || 0,
    ut =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    dt =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg>',
    mt =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
    pt =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 18 10h-6.5Z"/></svg>',
    ht =
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path transform="translate(5.4 5.4) scale(.55)" fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>',
    r = document.createElement("div");
  ((r.className = "modal multi-modal"),
    (r.id = "multiSelect"),
    r.setAttribute("role", "dialog"),
    r.setAttribute("aria-modal", "true"),
    r.setAttribute("aria-labelledby", "multiSelectTitle"),
    (r.innerHTML =
      '<div class="multi-card">' +
      '<button type="button" class="close" data-multi-close aria-label="Close variant selection">×</button>' +
      '<div class="multi-head"><h2 id="multiSelectTitle">Select variants &amp; products</h2><p>Choose a quantity for each variant. You can add other products too.</p></div><div class="multi-picker"><div class="multi-picker-head"><b>Add another product</b><input type="search" class="multi-search" data-multi-search placeholder="Search products" aria-label="Search products"></div><div class="multi-chips" data-multi-chips role="group" aria-label="Add another product"></div></div><div class="multi-body" data-multi-body></div><div class="multi-foot"><div class="multi-summary" aria-live="polite"><small data-multi-summary-label>No items selected yet</small><b data-multi-total>' +
      m(0) +
      '</b><span class="multi-save" data-multi-save hidden></span></div><button type="button" class="multi-clear" data-multi-clear disabled>Clear all</button><a class="btn multi-whatsapp" data-multi-whatsapp href="#" target="_blank" rel="noopener" aria-disabled="true"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path transform="translate(5.4 5.4) scale(.55)" fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg><span>Send inquiry on WhatsApp</span></a><button type="button" class="btn outline" data-multi-add disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg><span>Add all to cart</span></button><button type="button" class="btn" data-multi-buy disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 18 10h-6.5Z"/></svg><span>Buy Now</span></button></div></div>'),
    document.body.appendChild(r));
  let S = r.querySelector("[data-multi-body]"),
    O = r.querySelector("[data-multi-chips]"),
    B = r.querySelector("[data-multi-search]"),
    tt = r.querySelector("[data-multi-summary-label]"),
    et = r.querySelector("[data-multi-total]"),
    W = r.querySelector("[data-multi-save]"),
    F = r.querySelector("[data-multi-clear]"),
    T = r.querySelector("[data-multi-whatsapp]"),
    V = r.querySelector("[data-multi-add]"),
    _ = r.querySelector("[data-multi-buy]"),
    q = [],
    b = new Map(),
    v = new Map(),
    w = null,
    opened = [],
    expanded = new Set(),
    L = null,
    G = null,
    y = new Map();
  function K(t) {
    let e =
        t._p?.title || t.querySelector("h3")?.textContent.trim() || "Product",
      a = window.PrimeVariantCatalog?.[e];
    if (
      a &&
      (t.hasAttribute("data-switch-card") ||
        t.hasAttribute("data-switch-us-card") ||
        t.hasAttribute("data-switch-ts02-card") ||
        t.hasAttribute("data-yasmina-card"))
    ) {
      let c = a.variants.map((u) => ({ ...u }));
      return {
        id: e,
        title: e,
        image: c[0]?.image || "",
        price: Math.min(...c.map((u) => u.price)),
        variants: c,
      };
    }
    let i = t._p?.price ?? H(t.querySelector(".price strong")?.textContent),
      n = Number.isFinite(t._p?.stock) ? t._p.stock : 99,
      s = t._p?.stockKey || e + "|" + i,
      o = t._p?.outColors || [],
      l = [...t.querySelectorAll(".swatch")],
      h = l.length
        ? l.map((c) => {
            let u = c.dataset.colorName || "";
            return {
              id: s + "|" + u,
              title: e,
              variant: u,
              group: "Color",
              price: i,
              stock: o.includes(u) || c.dataset.colorOut ? 0 : n,
              image:
                c.dataset.image ||
                t.querySelector(".img-primary")?.getAttribute("src") ||
                "",
              stockKey: s,
            };
          })
        : [
            {
              id: s,
              title: e,
              variant: "",
              group: "",
              price: i,
              stock: n,
              image: t.querySelector(".img-primary")?.getAttribute("src") || "",
              stockKey: s,
            },
          ];
    return {
      id: s,
      title: e,
      image:
        t.querySelector(".img-primary")?.getAttribute("src") ||
        h[0]?.image ||
        "",
      price: i,
      variants: h,
    };
  }
  function U(t) {
    let a =
        {
          "product-switch": "Smart Touch Switch",
          "product-switch-us": "Smart Touch Switch (US Standard)",
          "product-switch-ts02": "AVATTO TS02 Smart Touch Switch",
          "product-yasmina": "Yasmina Voice Assistant",
        }[t.dataset.page] ||
        t.querySelector(".product-info h1,h1")?.textContent.trim() ||
        "Product",
      i = window.PrimeVariantCatalog?.[a];
    if (i) {
      let d = i.variants.map((g) => ({ ...g }));
      return {
        id: a,
        title: a,
        image: d[0]?.image || "",
        price: Math.min(...d.map((g) => g.price)),
        variants: d,
      };
    }
    let n = t.querySelector(".pd-tier"),
      s = n
        ? Number(n.dataset.tierPrice)
        : H(t.querySelector("[data-pd-price]")?.textContent),
      o = a + "|detail",
      l = [...t.querySelectorAll("[data-pd-color]")],
      h = [...t.querySelectorAll("button")]
        .filter(
          (d) =>
            !d.hasAttribute("data-tier-qty") &&
            /\b(GB|TB)\b/.test(d.textContent) &&
            d.textContent.trim().length < 24,
        )
        .map((d) => d.textContent.trim()),
      c = [...new Set(h)],
      u = [];
    if (
      ((c.length ? c : [""]).forEach((d) => {
        l.forEach((g) => {
          let f = g.dataset.pdColor || "",
            X = [d, f].filter(Boolean).join(" • ");
          u.push({
            id: o + "|" + X,
            title: a,
            variant: X,
            group: d || "Color",
            price: s,
            stock: g.dataset.colorOut ? 0 : 99,
            image:
              g.dataset.image ||
              t.querySelector(".main-image")?.getAttribute("src") ||
              "",
            stockKey: o,
          });
        });
      }),
      !u.length)
    )
      u.push({
        id: o,
        title: a,
        variant: "",
        group: "",
        price: s,
        stock: 99,
        image: t.querySelector(".main-image")?.getAttribute("src") || "",
        stockKey: o,
      });
    return { id: o, title: a, image: u[0]?.image || "", price: s, variants: u };
  }
  function at() {
    ((q = []), (b = new Map()), (v = new Map()));
    let t = (e) => {
      if (!e || b.has(e.id)) return b.get(e?.id);
      return (
        q.push(e),
        b.set(e.id, e),
        e.variants.forEach((a) => v.set(a.id, a)),
        e
      );
    };
    return (
      document
        .querySelectorAll('[data-page="shop"] .product-card')
        .forEach((e) => t(K(e))),
      ["product", "product-iphone"].forEach((e) => {
        let a = document.querySelector('[data-page="' + e + '"]');
        if (a) t(U(a));
      }),
      t
    );
  }
  let k = (t) => y.get(t) || 0,
    it = (t) =>
      (window.PrimeCart?.lines() || [])
        .filter((e) => e.stockKey === t)
        .reduce((e, a) => e + a.qty, 0);
  function A(t) {
    if (!t || t.stock <= 0) return 0;
    let e = [...y.entries()]
      .filter(([a]) => a !== t.id && v.get(a)?.stockKey === t.stockKey)
      .reduce((a, [, i]) => a + i, 0);
    return Math.max(0, Math.min(99, t.stock - it(t.stockKey) - e));
  }
  let nt = (t, e) => (t.bundle ? (e >= 5 ? 0.15 : e >= 3 ? 0.1 : 0) : 0),
    C = (t, e) => t.price * (1 - nt(t, e));
  function Z() {
    let t = [];
    return (
      q.forEach((e) =>
        e.variants.forEach((a) => {
          let i = k(a.id);
          if (i > 0)
            t.push({
              product: e,
              variant: a,
              qty: i,
              unit: C(a, i),
              total: C(a, i) * i,
              saving: a.price * i - C(a, i) * i,
            });
        }),
      ),
      t
    );
  }
  function N() {
    let t = (B.value || "").trim().toLowerCase(),
      e = q.filter(
        (a) =>
          !t ||
          a.title.toLowerCase().includes(t) ||
          (Y[a.title] || "").includes(t),
      );
    O.innerHTML = e.length
      ? e
          .map((a) => {
            let i = a.variants.reduce((n, s) => n + k(s.id), 0);
            return (
              '<button type="button" class="multi-chip' +
              (opened.includes(a.id) ? " active" : "") +
              '" data-multi-product="' +
              p(a.id) +
              '" aria-pressed="' +
              String(opened.includes(a.id)) +
              '">' +
              (a.image
                ? '<img src="' +
                  p(a.image) +
                  '" alt="" loading="lazy" decoding="async">'
                : "") +
              "<span>" +
              p(a.title) +
              " <small>" +
              m(a.price) +
              "</small></span>" +
              (i
                ? '<span class="multi-chip-count" data-multi-chip-count>' +
                  i +
                  "</span>"
                : "") +
              "</button>"
            );
          })
          .join("")
      : '<span class="multi-empty">No items selected yet</span>';
  }
  function j(t, e) {
    let a = A(t);
    if (t.stock <= 0 || a <= 0) return { cls: "out", text: "Out of stock" };
    if (a < 5) return { cls: "low", text: "Only " + a + " left" };
    return { cls: "", text: "In stock" };
  }
  function st(t) {
    let e = k(t.id),
      a = A(t),
      i = t.stock <= 0 || (a <= 0 && e <= 0),
      n = j(t, e),
      s = C(t, e),
      o = t.variant || t.title;
    return (
      '<article class="multi-row' +
      (e ? " is-selected" : "") +
      (i ? " is-out" : "") +
      '" data-multi-row="' +
      p(t.id) +
      '">' +
      (t.image
        ? '<img src="' +
          p(t.image) +
          '" alt="" loading="lazy" decoding="async">'
        : "<span></span>") +
      '<div class="multi-row-main"><b>' +
      p(o) +
      '</b><div class="multi-row-meta"><span class="price"><strong data-multi-unit>' +
      m(s) +
      "</strong>" +
      (s < t.price ? "<del>" + m(t.price) + "</del>" : "") +
      '</span><span class="multi-stock ' +
      n.cls +
      '" data-multi-stock><i></i><span>' +
      n.text +
      "</span></span>" +
      '<span class="multi-line-total" data-multi-line-total>' +
      m(s * e) +
      (e && s < t.price
        ? "<small>Save " + m(t.price * e - s * e) + "</small>"
        : "") +
      "</span></div>" +
      (t.stock <= 0
        ? '<button type="button" class="multi-notify" data-multi-notify aria-haspopup="dialog" aria-label="Notify me when available: ' +
          p(t.title + (t.variant ? " — " + t.variant : "")) +
          '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg><span>Notify me when available</span></button>'
        : "") +
      '</div><div class="multi-row-controls"><div class="multi-stepper"><button type="button" class="multi-step" data-multi-step="-1" aria-label="Decrease quantity: ' +
      p(o) +
      '"' +
      (e <= 0 ? " disabled" : "") +
      ">−</button>" +
      '<input class="multi-qty" data-multi-qty inputmode="numeric" value="' +
      e +
      '" min="0" max="' +
      a +
      '" aria-label="Quantity: ' +
      p(o) +
      '"' +
      (i ? " disabled" : "") +
      '><button type="button" class="multi-step" data-multi-step="1" aria-label="Increase quantity: ' +
      p(o) +
      '"' +
      (e >= a ? " disabled" : "") +
      ">+</button></div></div></article>"
    );
  }
  function sectionQty(t) {
    return t.variants.reduce((n, i) => n + k(i.id), 0);
  }
  function sectionHtml(t) {
    let open = expanded.has(t.id),
      qty = sectionQty(t),
      e =
        '<section class="multi-section' + (open ? " is-open" : " is-collapsed") +
        '" data-multi-section="' + p(t.id) + '">' +
        '<div class="multi-current"><button type="button" class="multi-section-toggle" data-multi-toggle="' +
        p(t.id) + '" aria-expanded="' + String(open) + '">' +
        '<h3>' + p(t.title) + "</h3>" +
        (qty ? '<span class="multi-section-count">' + qty + "</span>" : "") +
        '<span class="multi-section-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>' +
        (t.variants.some((i) => i.bundle)
          ? '<span class="multi-bundle-note">3+ of the same variant save 10% · 5+ save 15%</span>'
          : "") +
        '</div><div class="multi-section-body"' + (open ? "" : " hidden") + ">",
      a = null;
    t.variants.forEach((i) => {
      if (i.group && i.group !== a) {
        if (a !== null) e += "</div>";
        ((a = i.group),
          (e +=
            '<p class="multi-group">' + p(a) + '</p><div class="multi-rows">'));
      } else if (a === null) ((a = ""), (e += '<div class="multi-rows">'));
      e += st(i);
    });
    return e + "</div></div></section>";
  }
  function D(scrollToId) {
    opened = opened.filter((id) => b.has(id));
    if (!opened.length && w && b.has(w)) opened = [w];
    S.innerHTML = opened.map((id) => sectionHtml(b.get(id))).join("");
    if (scrollToId) {
      let el = S.querySelector('[data-multi-section="' + CSS.escape(scrollToId) + '"]');
      if (el) S.scrollTop = Math.max(0, el.offsetTop - S.offsetTop - 8);
    }
  }
  function ot(t) {
    let e = S.querySelector('[data-multi-row="' + CSS.escape(t.id) + '"]');
    if (!e) return;
    let a = k(t.id),
      i = A(t),
      n = t.stock <= 0 || (i <= 0 && a <= 0),
      s = C(t, a),
      o = j(t, a);
    (e.classList.toggle("is-selected", a > 0), e.classList.toggle("is-out", n));
    let l = e.querySelector("[data-multi-qty]");
    if (l) ((l.value = a), (l.max = i), (l.disabled = n));
    let h = e.querySelector('[data-multi-step="-1"]'),
      c = e.querySelector('[data-multi-step="1"]');
    if (h) h.disabled = a <= 0;
    if (c) c.disabled = a >= i;
    let u = e.querySelector("[data-multi-unit]");
    if (u) {
      u.textContent = m(s);
      let f = u.parentElement.querySelector("del");
      if (s < t.price) {
        if (!f) ((f = document.createElement("del")), u.after(f));
        f.textContent = m(t.price);
      } else if (f) f.remove();
    }
    let d = e.querySelector("[data-multi-stock]");
    if (d) {
      d.className = "multi-stock " + o.cls;
      let f = d.querySelector("span");
      if (f) f.textContent = o.text;
    }
    let g = e.querySelector("[data-multi-line-total]");
    if (g)
      g.innerHTML =
        m(s * a) +
        (a && s < t.price
          ? "<small>Save " + m(t.price * a - s * a) + "</small>"
          : "");
  }
  function I() {
    opened.forEach((id) => b.get(id)?.variants.forEach(ot));
  }
  let Y = {
      "Smart Touch Switch": "مفتاح لمس ذكي",
      "Smart Touch Switch (US Standard)": "مفتاح لمس ذكي (US Standard)",
      "AVATTO TS02 Smart Touch Switch": "مفتاح لمس ذكي AVATTO TS02",
      "Yasmina Voice Assistant": "المساعد الصوتي ياسمينا",
    },
    R = {
      White: "أبيض",
      Black: "أسود",
      Gray: "رمادي",
      Blue: "أزرق",
      Silver: "فضي",
      Gold: "ذهبي",
      Red: "أحمر",
      Green: "أخضر",
      Orange: "برتقالي",
      Purple: "بنفسجي",
      Navy: "كحلي",
      Pink: "وردي",
      Yellow: "أصفر",
    };
  function rt(t) {
    let e = String(t || "").match(
      /^(UK\/EU|US) · (\d) Gang · (Wi-Fi|Zigbee) · (White|Black)$/,
    );
    if (e)
      return (
        e[1] +
        " · " +
        e[2] +
        " خط · " +
        { "Wi-Fi": "واي فاي", Zigbee: "زيجبي" }[e[3]] +
        " · " +
        R[e[4]]
      );
    let a = String(t || "").match(
      /^(\d) Gang · (Wi-Fi|Zigbee|Matter|Z-Wave) · (White|Black)$/,
    );
    if (a)
      return (
        a[1] +
        " خط · " +
        {
          "Wi-Fi": "واي فاي",
          Zigbee: "زيجبي",
          Matter: "Matter",
          "Z-Wave": "Z-Wave",
        }[a[2]] +
        " · " +
        R[a[3]]
      );
    return String(t || "")
      .split(" • ")
      .map((i) => R[i] || i)
      .join(" • ");
  }
  function lt(t, e) {
    let a = document.documentElement.lang === "ar",
      i = (n) =>
        Number(n).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
    if (a)
      return (
        `مرحبًا، عاوز أستفسر عن المنتجات دي:
` +
        t.map(
          (n) =>
            "• " +
            (Y[n.variant.title] || n.variant.title) +
            (n.variant.variant ? " — " + rt(n.variant.variant) : "") +
            " × " +
            n.qty +
            " — " +
            i(n.total) +
            " ج.م",
        ).join(`
`) +
        `
الإجمالي: ` +
        i(e) +
        " ج.م" +
        `
من فضلكم أكدوا التوفر والتوصيل.`
      );
    return (
      `Hello, I'd like to inquire about these products:
` +
      t.map(
        (n) =>
          "• " +
          n.variant.title +
          (n.variant.variant ? " — " + n.variant.variant : "") +
          " × " +
          n.qty +
          " — " +
          m(n.total),
      ).join(`
`) +
      `
Total: ` +
      m(e) +
      `
Please confirm availability and delivery.`
    );
  }
  function M() {
    let t = Z(),
      e = t.reduce((n, s) => n + s.qty, 0),
      a = t.reduce((n, s) => n + s.total, 0),
      i = t.reduce((n, s) => n + s.saving, 0);
    if (
      ((tt.textContent = e
        ? e +
          (e === 1 ? " item" : " items") +
          " · " +
          t.length +
          (t.length === 1 ? " variant" : " variants")
        : "No items selected yet"),
      (et.textContent = m(a)),
      (W.hidden = i <= 0),
      i > 0)
    )
      W.textContent = "Save " + m(i);
    ((F.disabled = !e),
      (V.disabled = !e),
      (_.disabled = !e),
      T.setAttribute("aria-disabled", String(!e)),
      (T.href = e
        ? "https://wa.me/201070009600?text=" + encodeURIComponent(lt(t, a))
        : "#"),
      N());
  }
  function Q(t, e) {
    let a = Math.max(0, Math.min(A(t), Math.floor(Number(e) || 0)));
    if (a > 0) y.set(t.id, a);
    else y.delete(t.id);
    (I(), M());
  }
  function x(t, e, a = {}) {
    let i = at();
    [...y.entries()].forEach(([o, l]) => {
      let h = v.get(o),
        c = h ? Math.min(l, A(h)) : 0;
      if (c > 0) y.set(o, c);
      else y.delete(o);
    });
    let n = null,
      s = null;
    if (t?.classList?.contains("product-card")) {
      n = i(K(t));
      let o =
        t.dataset.variantLabel ||
        t.dataset.selectedColor ||
        t.querySelector(".swatch.active")?.dataset.colorName ||
        "";
      s =
        n?.variants.find((l) => l.variant === o) ||
        n?.variants.find((l) => l.variant === t.dataset.selectedColor);
    } else if (t?.hasAttribute?.("data-page")) {
      n = i(U(t));
      let o = t.dataset.variantLabel || "";
      if (!o) {
        let l =
            [...t.querySelectorAll("button")]
              .find(
                (c) =>
                  c.classList.contains("active") &&
                  /\b(GB|TB)\b/.test(c.textContent),
              )
              ?.textContent.trim() || "",
          h = t.querySelector("[data-pd-color-name]")?.textContent.trim() || "";
        o = [l, h].filter(Boolean).join(" • ");
      }
      s = n?.variants.find((l) => l.variant === o);
    } else if (typeof t === "string") n = b.get(t) || null;
    if (!n) n = q.find((o) => o.variants.some((l) => l.stock > 0)) || q[0];
    if (!n) return;
    opened = q.filter((o) => o.variants.some((l) => k(l.id) > 0)).map((o) => o.id);
    if (!opened.includes(n.id)) opened.push(n.id);
    expanded = new Set(opened);
    if (
      ((w = n.id),
      (L = e || document.activeElement),
      (B.value = ""),
      s && s.stock > 0)
    ) {
      let o = Math.max(1, Number(a.qty) || 1),
        l = Math.min(A(s), Math.max(k(s.id), o));
      if (l > 0) y.set(s.id, l);
    }
    (D(n.id),
      M(),
      r.classList.add("open"),
      document.body.classList.add("modal-open"),
      r.querySelector("[data-multi-close]")?.focus({ preventScroll: !0 }));
  }
  function E(t = !0) {
    if (!r.classList.contains("open")) return;
    if (
      (r.classList.remove("open"),
      !document.querySelector("#quickView.open,#notifyView.open"))
    )
      document.body.classList.remove("modal-open");
    if (t && L && document.contains(L) && L.offsetParent !== null)
      L.focus({ preventScroll: !0 });
  }
  function z(t) {
    let e = Z();
    if (!e.length) return;
    let a = e.map((i) => ({
      title: i.variant.title,
      price: i.unit,
      image: i.variant.image,
      variant: i.variant.variant,
      stockKey: i.variant.stockKey,
      stock: i.variant.stock,
      qty: i.qty,
    }));
    if (
      (y.clear(),
      E(!1),
      window.PrimeCart?.addItems(a, t === "cart"),
      t === "buy")
    )
      location.hash = "#/cart";
  }
  (r.querySelector("[data-multi-close]").addEventListener("click", () => E()),
    r.addEventListener("click", (t) => {
      if (t.target === r) E();
    }),
    document.addEventListener(
      "keydown",
      (t) => {
        if (!r.classList.contains("open")) return;
        if (document.querySelector("#notifyView.open")) return;
        if (t.key === "Escape") (t.preventDefault(), t.stopPropagation(), E());
        if (t.key === "Tab") {
          let e = [
            ...r.querySelectorAll(
              "button:not(:disabled),input:not(:disabled),a[href]",
            ),
          ].filter((n) => n.offsetParent !== null);
          if (!e.length) return;
          let a = e[0],
            i = e[e.length - 1];
          if (t.shiftKey && document.activeElement === a)
            (t.preventDefault(), i.focus());
          else if (!t.shiftKey && document.activeElement === i)
            (t.preventDefault(), a.focus());
        }
      },
      !0,
    ),
    window.addEventListener("hashchange", () => E(!1)),
    B.addEventListener("input", N),
    O.addEventListener("click", (t) => {
      let e = t.target.closest("[data-multi-product]");
      if (!e) return;
      w = e.dataset.multiProduct;
      if (!opened.includes(w)) opened.push(w);
      expanded = new Set(
        opened.filter((id) => id === w || sectionQty(b.get(id)) > 0),
      );
      D(w);
      N();
    }),
    S.addEventListener("click", (t) => {
      let tg = t.target.closest("[data-multi-toggle]");
      if (tg) {
        let id = tg.dataset.multiToggle;
        if (expanded.has(id)) expanded.delete(id);
        else expanded.add(id);
        D();
        return;
      }
      let e = t.target.closest("[data-multi-notify]");
      if (e) {
        let s = v.get(e.closest("[data-multi-row]")?.dataset.multiRow);
        if (s) window.PrimeNotify?.openVariant(s, e);
        return;
      }
      let a = t.target.closest("[data-multi-step]");
      if (!a || a.disabled) return;
      let i = a.closest("[data-multi-row]"),
        n = v.get(i?.dataset.multiRow);
      if (n) Q(n, k(n.id) + Number(a.dataset.multiStep));
    }),
    S.addEventListener("change", (t) => {
      let e = t.target.closest("[data-multi-qty]");
      if (!e) return;
      let a = v.get(e.closest("[data-multi-row]")?.dataset.multiRow);
      if (a) Q(a, e.value);
    }),
    F.addEventListener("click", () => {
      y.clear();
      expanded = new Set(w ? [w] : []);
      D();
      M();
    }),
    T.addEventListener("click", (t) => {
      if (T.getAttribute("aria-disabled") === "true") t.preventDefault();
    }),
    V.addEventListener("click", () => z("cart")),
    _.addEventListener("click", () => z("buy")),
    new MutationObserver(() => {
      if (r.classList.contains("open")) M();
    }).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["lang"],
    }));
  let P = (t, e) => {
    let a = document.createElement("button");
    return (
      (a.type = "button"),
      (a.className = "multi-open-btn " + e),
      (a.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg><span>' +
        t +
        "</span>"),
      a
    );
  };
  document.addEventListener(
    "click",
    (t) => {
      let e = t.target.closest?.("[data-quick-view]");
      if (e) G = e.closest(".product-card");
    },
    !0,
  );
  let J = document.querySelector("#quickView .qv-actions");
  if (J) {
    let t = P("Select multiple variants", "qv-multi-open");
    (J.appendChild(t),
      t.addEventListener("click", () => {
        let e = document.querySelector(
          "#quickView .qv-actions .qty input",
        )?.value;
        x(G, t, { qty: e });
      }));
  }
  (document.querySelectorAll(".pd-page .pd-buy").forEach((t) => {
    let e = t.closest("[data-page]"),
      a = P("Select multiple variants", "pd-multi-open");
    (t.after(a),
      a.addEventListener("click", () => {
        x(e, a, { qty: t.querySelector(".qty input")?.value });
      }));
  }),
    document.querySelectorAll(".filters").forEach((t) => {
      let e = P("Select multiple products", "multi-sidebar-open");
      (e.setAttribute("aria-label", "Select multiple products"),
        (e.innerHTML =
          '<span class="multi-sidebar-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg></span><span class="multi-sidebar-copy"><strong>Select multiple products</strong><small>Choose variants &amp; quantities together</small></span>' +
          '<span class="multi-sidebar-chev" aria-hidden="true">›</span>'));
      let a = t.querySelector(".filter-card");
      if (a) a.after(e);
      else t.appendChild(e);
      e.addEventListener("click", () => x(null, e));
    }),
    document.querySelectorAll(".m-shop-head").forEach((t) => {
      let e = P("Select multiple products", "m-multi-open");
      ((t.querySelector(".m-shop-actions") || t).appendChild(e),
        e.addEventListener("click", () => x(null, e)));
    }),
    (window.PrimeMultiSelect = { open: x, close: E }));
})();
