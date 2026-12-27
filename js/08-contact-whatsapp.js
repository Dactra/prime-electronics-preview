/* Contact / WhatsApp helpers. Load order matters. */
(function () {
  var p = "201070009600",
    f = {
      sales: {
        en: "Sales & product advice",
        ar: "المبيعات ونصيحة المنتج",
        email: "info@zon.eg",
        fastEn: "WhatsApp, or email info@zon.eg",
        fastAr: "واتساب، أو إيميل info@zon.eg",
        waEn: "Hello, I need advice about choosing a product.",
        waAr: "أهلًا، محتاج نصيحة في اختيار منتج.",
      },
      order: {
        en: "Order status & delivery",
        ar: "حالة الطلب والتوصيل",
        email: "support@zon.eg",
        fastEn: "WhatsApp with your order number",
        fastAr: "واتساب برقم الطلب",
        waEn: "Hello, I would like to check my order status. My order number is:",
        waAr: "أهلًا، عايز أتابع حالة طلبي. رقم الطلب:",
      },
      installation: {
        en: "Installation & setup",
        ar: "التركيب والإعداد",
        email: "support@zon.eg",
        fastEn: "WhatsApp with a photo of your switch or device",
        fastAr: "واتساب بصورة المفتاح أو الجهاز عندك",
        waEn: "Hello, I need help with installation or setup.",
        waAr: "أهلًا، محتاج مساعدة في التركيب أو الإعداد.",
      },
      warranty: {
        en: "Warranty, returns & faults",
        ar: "الضمان والاسترجاع والأعطال",
        email: "support@zon.eg",
        fastEn: "WhatsApp or email support@zon.eg with your order number",
        fastAr: "واتساب أو إيميل support@zon.eg برقم الطلب",
        waEn: "Hello, I need help with a warranty, return or fault. My order number is:",
        waAr: "أهلًا، محتاج مساعدة في ضمان أو استرجاع أو عيب. رقم الطلب:",
      },
      projects: {
        en: "Projects & business",
        ar: "المشاريع والأعمال",
        email: "info@zon.eg",
        fastEn: "the project form, WhatsApp, or email info@zon.eg",
        fastAr: "نموذج المشروع أو واتساب أو إيميل info@zon.eg",
        waEn: "Hello, I would like to discuss a smart home / business project.",
        waAr: "أهلًا، عايز أتكلم عن مشروع بيت ذكي / أعمال.",
      },
      other: {
        en: "Something else",
        ar: "حاجة تانية",
        email: "info@zon.eg",
        fastEn: "WhatsApp or email info@zon.eg",
        fastAr: "واتساب أو إيميل info@zon.eg",
        waEn: "Hello, I have a question.",
        waAr: "أهلًا، عندي سؤال.",
      },
    };
  function l() {
    return document.documentElement.lang === "ar";
  }
  function v(t) {
    return f[t] || f.sales;
  }
  var g = "sales";
  function s(t) {
    if (!f[t]) t = "sales";
    g = t;
    var e = v(t),
      r = l();
    document.querySelectorAll("[data-topic-card]").forEach(function (b) {
      var C = b.getAttribute("data-topic-card") === t;
      (b.classList.toggle("active", C),
        b.setAttribute("aria-pressed", C ? "true" : "false"));
    });
    var a = document.querySelector("[data-topic-name]");
    if (a) a.textContent = e.en;
    var i = document.querySelector("[data-topic-fastest]");
    if (i) i.textContent = r ? e.fastAr : e.fastEn;
    var c = document.querySelector("[data-topic-wa]");
    if (c)
      c.href =
        "https://wa.me/" +
        p +
        "?text=" +
        encodeURIComponent(r ? e.waAr : e.waEn);
    var u = document.querySelector("[data-topic-mail]");
    if (u)
      u.href =
        "mailto:" + e.email + "?subject=" + encodeURIComponent(r ? e.ar : e.en);
    var j = document.querySelector("[data-contact-topic-select]");
    if (j) j.value = t;
    var I = document.querySelector("[data-callback-topic]");
    if (I) I.value = t;
  }
  document.querySelectorAll("[data-topic-card]").forEach(function (t) {
    t.addEventListener("click", function () {
      s(t.getAttribute("data-topic-card"));
    });
  });
  var w = document.querySelector("[data-contact-topic-select]");
  if (w)
    w.addEventListener("change", function () {
      s(w.value);
    });
  var h = document.querySelector("[data-callback-topic]");
  if (h)
    h.addEventListener("change", function () {
      s(h.value);
    });
  (document.addEventListener("click", function (t) {
    var e = t.target.closest ? t.target.closest("[data-contact-topic]") : null;
    if (e) s(e.getAttribute("data-contact-topic"));
    var r = t.target.closest
      ? t.target.closest("[data-proj-quote-link]")
      : null;
    if (r) {
      t.preventDefault();
      var a = document.querySelector("[data-project-form]");
      if (a) a.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    var i = t.target.closest ? t.target.closest("[data-proj-level]") : null;
    if (i) {
      var c = document.querySelector("[data-project-level]");
      if (c) c.value = i.getAttribute("data-proj-level");
      var u = document.querySelector("[data-project-form]");
      if (u) u.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }),
    new MutationObserver(function () {
      s(g);
    }).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["lang"],
    }),
    s("sales"));
  var d = document.querySelector("[data-contact-form]");
  if (d)
    d.addEventListener("submit", function (t) {
      if ((t.preventDefault(), !d.reportValidity())) return;
      var e = l(),
        r = v(g),
        a = new FormData(d),
        i =
          (e ? r.ar : r.en) +
          " — " +
          (e
            ? "رسالة من موقع برايم للإلكترونيات"
            : "Prime Electronics website"),
        c = [
          (e ? "الموضوع: " : "Topic: ") + (e ? r.ar : r.en),
          (e ? "الاسم: " : "Name: ") + String(a.get("name") || "").trim(),
          (e ? "البريد الإلكتروني: " : "Email: ") +
            String(a.get("email") || "").trim(),
          (e ? "الهاتف: " : "Phone: ") + String(a.get("phone") || "").trim(),
          "",
          String(a.get("message") || "").trim(),
        ];
      window.location.href =
        "mailto:" +
        r.email +
        "?subject=" +
        encodeURIComponent(i) +
        "&body=" +
        encodeURIComponent(
          c.join(`
`),
        );
    });
  function m(t, e) {
    var r = t.elements[e];
    return r && r.selectedOptions && r.selectedOptions[0]
      ? r.selectedOptions[0].textContent.trim()
      : "";
  }
  function S(t) {
    var e = l(),
      r = new FormData(t),
      a = v(String(r.get("topic") || "sales"));
    return {
      topic: a,
      lines: [
        e
          ? "طلب مكالمة من موقع برايم للإلكترونيات"
          : "Callback request from the Prime Electronics website",
        (e ? "الاسم: " : "Name: ") + String(r.get("name") || "").trim(),
        (e ? "رقم الموبايل: " : "Mobile: ") +
          String(r.get("phone") || "").trim(),
        (e ? "الموضوع: " : "Topic: ") + (e ? a.ar : a.en),
        (e ? "اليوم المفضل: " : "Preferred day: ") + m(t, "day"),
        (e ? "الوقت المفضل: " : "Preferred time: ") + m(t, "time"),
        (e ? "ملاحظات: " : "Notes: ") + String(r.get("note") || "").trim(),
      ],
    };
  }
  var o = document.querySelector("[data-callback-form]");
  if (o) {
    o.addEventListener("submit", function (t) {
      if ((t.preventDefault(), !o.reportValidity())) return;
      var e = S(o);
      window.open(
        "https://wa.me/" +
          p +
          "?text=" +
          encodeURIComponent(
            e.lines.join(`
`),
          ),
        "_blank",
        "noopener",
      );
    });
    var y = o.querySelector("[data-callback-email]");
    if (y)
      y.addEventListener("click", function () {
        if (!o.reportValidity()) return;
        var t = S(o),
          e = l();
        window.location.href =
          "mailto:" +
          t.topic.email +
          "?subject=" +
          encodeURIComponent(
            (e ? "طلب مكالمة: " : "Callback request: ") +
              (e ? t.topic.ar : t.topic.en),
          ) +
          "&body=" +
          encodeURIComponent(
            t.lines.join(`
`),
          );
      });
  }
  var E = {
    start: { en: "Start smart", ar: "ابدأ بذكاء" },
    comfort: { en: "Comfort home", ar: "بيت مريح" },
    full: { en: "Full control", ar: "تحكم كامل" },
    unsure: { en: "Not sure yet", ar: "لسه مش متأكد" },
  };
  function A(t) {
    var e = l(),
      r = new FormData(t),
      a = E[String(r.get("level") || "unsure")] || E.unsure;
    return [
      e
        ? "طلب عرض سعر مشروع من موقع برايم للإلكترونيات"
        : "Project quote request from the Prime Electronics website",
      (e ? "الاسم: " : "Name: ") + String(r.get("name") || "").trim(),
      (e ? "رقم الموبايل: " : "Mobile: ") + String(r.get("phone") || "").trim(),
      (e ? "نوع المشروع: " : "Project type: ") + m(t, "type"),
      (e ? "المدينة / المنطقة: " : "City / area: ") +
        String(r.get("city") || "").trim(),
      (e ? "الحجم (غرف أو وحدات): " : "Size (rooms or units): ") +
        String(r.get("size") || "").trim(),
      (e ? "المستوى: " : "Level: ") + (e ? a.ar : a.en),
      (e ? "موعد البدء: " : "Start: ") + m(t, "when"),
      (e ? "عايز أتحكم في: " : "I want to control: ") +
        String(r.get("details") || "").trim(),
    ];
  }
  var n = document.querySelector("[data-project-form]");
  if (n) {
    n.addEventListener("submit", function (t) {
      if ((t.preventDefault(), !n.reportValidity())) return;
      window.open(
        "https://wa.me/" +
          p +
          "?text=" +
          encodeURIComponent(
            A(n).join(`
`),
          ),
        "_blank",
        "noopener",
      );
    });
    var q = n.querySelector("[data-project-email]");
    if (q)
      q.addEventListener("click", function () {
        if (!n.reportValidity()) return;
        var t = l();
        window.location.href =
          "mailto:info@zon.eg?subject=" +
          encodeURIComponent(
            t ? "طلب عرض سعر مشروع" : "Project quote request",
          ) +
          "&body=" +
          encodeURIComponent(
            A(n).join(`
`),
          );
      });
  }
})();
