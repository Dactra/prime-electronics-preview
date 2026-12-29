/* App core: routing, shop, search, cart, drawers. Load order matters. */
var ct = document.querySelector("#quickView");
document
  .querySelectorAll("[data-close-modal]")
  .forEach((e) =>
    e.addEventListener("click", () => ct?.classList.remove("open")),
  );
ct?.addEventListener("click", (e) => {
  if (e.target === ct) ct.classList.remove("open");
});
document
  .querySelectorAll("[data-open-filters]")
  .forEach((e) =>
    e.addEventListener("click", () =>
      e
        .closest("[data-page]")
        ?.querySelector(".filters")
        ?.classList.toggle("open"),
    ),
  );
document.querySelectorAll("[data-tabs]").forEach((e) =>
  e.addEventListener("click", (s) => {
    if (s.target.tagName !== "BUTTON") return;
    (e.querySelectorAll("button").forEach((l) => l.classList.remove("active")),
      s.target.classList.add("active"));
  }),
);
document.querySelectorAll(".pills").forEach((e) =>
  e.addEventListener("click", (s) => {
    if (s.target.tagName !== "BUTTON") return;
    (e.querySelectorAll("button").forEach((l) => l.classList.remove("active")),
      s.target.classList.add("active"));
  }),
);
document.querySelectorAll("[data-qty]").forEach((e) =>
  e.addEventListener("click", () => {
    let s = e.closest(".qty")?.querySelector("input");
    if (s)
      s.value = Math.max(
        1,
        Math.min(
          Number(s.max) || 99,
          Number(s.value || 1) + Number(e.dataset.qty),
        ),
      );
  }),
);
document.querySelectorAll(".thumbs button").forEach((e) =>
  e.addEventListener("click", () => {
    let s = e.closest("[data-page]")?.querySelector(".main-image");
    if (s && e.dataset.image) s.src = e.dataset.image;
  }),
);
document.querySelectorAll("[data-countdown]").forEach((e) => {
  let s = Date.now() + 172800000 + 50400000;
  setInterval(() => {
    let l = Math.max(0, s - Date.now()),
      c = Math.floor(l / 86400000),
      f = Math.floor(l / 3600000) % 24,
      S = Math.floor(l / 60000) % 60,
      q = Math.floor(l / 1000) % 60;
    e.textContent = `${c}d ${f}h ${S}m ${q}s`;
  }, 1000);
});
var lt = new WeakMap(),
  bt = 0;
function Je(e) {
  if (!e) return;
  (clearTimeout(lt.get(e)),
    e.classList.remove("open"),
    e.querySelector("[data-dropdown]")?.setAttribute("aria-expanded", "false"));
}
function rt(e) {
  document.querySelectorAll(".dropdown.open").forEach((s) => {
    if (s !== e) Je(s);
  });
}
function yt(e) {
  (rt(e), (bt = window.scrollY), clearTimeout(lt.get(e)));
  let s = e.querySelector(".dropdown-menu");
  if (s)
    if (window.innerWidth <= 767) {
      let l = e.closest(".main-nav") || e,
        c = Math.max(8, Math.round(l.getBoundingClientRect().bottom) + 8);
      ((s.style.top = c + "px"),
        (s.style.maxHeight =
          Math.max(220, window.innerHeight - c - 78) + "px"));
    } else ((s.style.top = ""), (s.style.maxHeight = ""));
  (e.classList.add("open"),
    e.querySelector("[data-dropdown]")?.setAttribute("aria-expanded", "true"));
}
document.querySelectorAll(".dropdown").forEach((e) => {
  let s = e.querySelector("[data-dropdown]");
  if (!s) return;
  (s.setAttribute("aria-haspopup", "true"),
    s.setAttribute("aria-expanded", "false"),
    s.addEventListener("click", (l) => {
      if (
        (l.preventDefault(), l.stopPropagation(), e.classList.contains("open"))
      )
        Je(e);
      else yt(e);
    }),
    e.addEventListener("pointerenter", (l) => {
      if (
        l.pointerType !== "mouse" ||
        !window.matchMedia("(hover:hover)").matches
      )
        return;
      yt(e);
    }),
    e.addEventListener("pointerleave", (l) => {
      if (l.pointerType !== "mouse") return;
      (clearTimeout(lt.get(e)),
        lt.set(
          e,
          setTimeout(() => {
            if (
              document.activeElement &&
              document.activeElement !== s &&
              e.contains(document.activeElement)
            )
              return;
            Je(e);
          }, 180),
        ));
    }),
    e.addEventListener("focusout", (l) => {
      if (l.relatedTarget) {
        if (!e.contains(l.relatedTarget)) Je(e);
        return;
      }
      setTimeout(() => {
        if (!e.contains(document.activeElement)) Je(e);
      }, 0);
    }));
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) rt();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  let s = document.querySelector(".dropdown.open");
  if (s)
    (Je(s), s.querySelector("[data-dropdown]")?.focus({ preventScroll: !0 }));
});
window.addEventListener("resize", () => rt());
var Et = document.querySelector("#accountDrawer"),
  vt = document.querySelector("#drawerBackdrop"),
  st = (e) => {
    (Et?.classList.toggle("open", e),
      vt?.classList.toggle("open", e),
      document.body.classList.toggle("drawer-open", e));
  };
document
  .querySelectorAll("[data-open-account]")
  .forEach((e) => e.addEventListener("click", () => st(!0)));
document
  .querySelectorAll("[data-close-account]")
  .forEach((e) => e.addEventListener("click", () => st(!1)));
vt?.addEventListener("click", () => {
  (st(!1),
    document.querySelector("#cartDrawer")?.classList.remove("open"),
    document.body.classList.remove("drawer-open"));
});
var ot = {
  "home-1": "Home-1 | Prime Electronics",
  "home-2": "Home-2 | Prime Electronics",
  shop: "Shop | Prime Electronics",
  category: "Computers & Accessories | Prime Electronics",
  subcategory: "Laptops | Prime Electronics",
  product: "Samsung Galaxy S26 Ultra | Prime Electronics",
  "product-iphone": "Apple iPhone Duo | Prime Electronics",
  "product-switch": "Smart Touch Switch | Prime Electronics",
  "product-switch-us": "Smart Touch Switch (US Standard) | Prime Electronics",
  "product-switch-ts02": "AVATTO TS02 Smart Touch Switch | Prime Electronics",
  "product-yasmina": "Yasmina Voice Assistant | Prime Electronics",
  brands: "All Brands | Prime Electronics",
  projects: "Projects & Solutions | Prime Electronics",
  "brand-avatto": "AVATTO | Prime Electronics",
  contact: "Contact Us | Prime Electronics",
  returns: "Returns & Exchanges | Prime Electronics",
  cart: "Cart | Prime Electronics",
  wishlist: "Wishlist | Prime Electronics",
  login: "Log In | Prime Electronics",
  signup: "Sign Up | Prime Electronics",
  "reset-password": "Reset Password | Prime Electronics",
  account: "My Account | Prime Electronics",
  orders: "Orders | Prime Electronics",
  invoices: "Invoices | Prime Electronics",
  addresses: "Addresses | Prime Electronics",
  "payment-methods": "Payment Methods | Prime Electronics",
  security: "Connection & Security | Prime Electronics",
  "warranty-check": "Warranty Check | Prime Electronics",
  "track-order": "Track Your Order | Prime Electronics",
  points: "Points & Wallet | Prime Electronics",
  alerts: "Wishlist & Alerts | Prime Electronics",
  notifications: "Notifications | Prime Electronics",
  "my-warranty": "My Warranty | Prime Electronics",
  reviews: "My Reviews | Prime Electronics",
  settings: "Settings | Prime Electronics",
};
function ht() {
  if (
    (rt(),
    document.body.classList.remove("drawer-open"),
    document
      .querySelectorAll(".filters.open")
      .forEach((e) => e.classList.remove("open")),
    document.querySelector("#cartDrawer")?.classList.remove("open"),
    document.querySelector("#quickView")?.classList.remove("open"),
    document.querySelector("#notifyView")?.classList.remove("open"),
    document.body.classList.remove("modal-open"),
    typeof st === "function")
  )
    st(!1);
}
function dt(e, s = !0) {
  if (!ot[e]) e = "home-1";
  if (
    (document.querySelectorAll("[data-page]").forEach((l) => {
      l.hidden = l.dataset.page !== e;
    }),
    (document.title = ot[e]),
    ht(),
    s)
  )
    window.scrollTo(0, 0);
}
function nt() {
  let e = location.hash.match(/^#\/([a-z0-9-]+)$/);
  return e ? e[1] : "home-1";
}
window.addEventListener("hashchange", () => dt(nt()));
document.addEventListener("click", (e) => {
  let s = e.target.closest('a[href^="#/"]');
  if (s) {
    if ((ht(), s.getAttribute("href") === location.hash)) dt(nt());
    return;
  }
  if (e.target.closest('a[href="#"]')) e.preventDefault();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") ht();
});
document.querySelectorAll("form").forEach((e) =>
  e.addEventListener("submit", (s) => {
    if ((s.preventDefault(), e.classList.contains("search")))
      location.hash = "#/shop";
  }),
);
dt(nt(), !1);
(function () {
  let s = (a) =>
      "EGP " +
      Number(a || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    l = (a) => parseFloat(String(a || "").replace(/[^0-9.]/g, "")) || 0,
    c = (a) =>
      String(a ?? "").replace(
        /[&<>"']/g,
        (u) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[u],
      ),
    f = {
      "MacBook Air": [
        {
          brand: "Apple",
          sub: "Laptops",
          storages: ["256 GB", "512 GB", "16 GB + 512 GB", "16 GB + 1 TB"],
          displays: ["13", "14"],
          colors: ["Silver", "Gray", "Navy", "Black"],
          tags: [
            "USB-C",
            "Thunderbolt",
            "Wi-Fi",
            "Bluetooth",
            "Fingerprint Sensor",
            "Aluminum",
            "Storage",
            "Device",
            "Best",
          ],
        },
        {
          brand: "Apple",
          sub: "Gaming Laptops",
          storages: [
            "512 GB",
            "1 TB",
            "2 TB",
            "24 GB + 1 TB",
            "32 GB + 1 TB",
            "32 GB + 2 TB",
            "36 GB + 2 TB",
          ],
          displays: ["15", "15.6", "16"],
          colors: ["Silver", "Gray", "Black"],
          tags: [
            "USB-C",
            "Thunderbolt",
            "Wi-Fi",
            "Bluetooth",
            "HDMI",
            "Fingerprint Sensor",
            "Aluminum",
            "Storage",
            "Exclusive",
            "Best",
          ],
        },
      ],
      "iPhone Pro": [
        {
          brand: "Apple",
          sub: "Smartphones",
          storages: ["128 GB", "256 GB", "8 GB + 128 GB", "12 GB + 256 GB"],
          displays: [],
          colors: ["Silver", "Black", "Blue", "White", "Pink"],
          tags: [
            "USB-C",
            "Wi-Fi",
            "Bluetooth",
            "Face Recognition",
            "OLED",
            "Wireless Charging",
            "5G",
            "HDR",
            "4K",
            "Voice Assistant",
            "Gadget",
          ],
        },
        {
          brand: "Apple",
          sub: "Smartphones",
          storages: [
            "256 GB",
            "512 GB",
            "1 TB",
            "12 GB + 512 GB",
            "12 GB + 1 TB",
          ],
          displays: [],
          colors: ["Silver", "Black", "Titanium", "White"],
          tags: [
            "USB-C",
            "Wi-Fi",
            "Bluetooth",
            "Face Recognition",
            "OLED",
            "Wireless Charging",
            "5G",
            "Titanium",
            "Telephoto",
            "HDR",
            "4K",
            "Best",
          ],
        },
      ],
      "Wireless Headphones": [
        {
          brand: "Sony",
          sub: "Over-Ear Headphones",
          storages: [],
          displays: [],
          colors: ["Black", "Blue", "Silver", "White"],
          tags: [
            "Bluetooth",
            "Noise Cancellation",
            "USB-C",
            "3.5mm Jack",
            "Voice Assistant",
            "Gadget",
          ],
        },
        {
          brand: "Sennheiser",
          sub: "Over-Ear Headphones",
          storages: [],
          displays: [],
          colors: ["Black", "Red", "Gray"],
          tags: [
            "Bluetooth",
            "Noise Cancellation",
            "USB-C",
            "Haptic Feedback",
            "Exclusive",
          ],
        },
      ],
      "Smart Watch Ultra": [
        {
          brand: "Samsung",
          sub: "Smart Watches",
          storages: ["32 GB", "64 GB", "4 GB + 64 GB"],
          displays: [],
          colors: ["Black", "Silver", "Orange", "Green", "Gray"],
          tags: [
            "Heart Rate",
            "Sleep Tracking",
            "Haptic Feedback",
            "Aluminum",
            "Wireless Charging",
            "OLED",
            "Bluetooth",
            "5G",
            "Gadget",
          ],
        },
      ],
      "Mirrorless Camera": [
        {
          brand: "Canon",
          sub: "Photo Cameras",
          storages: ["64 GB", "128 GB", "256 GB"],
          displays: [],
          colors: ["Black", "Silver"],
          tags: [
            "Full-Frame",
            "Image Stabilization",
            "4K",
            "HDR",
            "Telephoto",
            "Wi-Fi",
            "Storage",
            "USB-C",
            "Exclusive",
          ],
        },
      ],
      "4K Smart TV": [
        {
          brand: "Samsung",
          sub: "Smart TV",
          storages: ["32 GB"],
          displays: ["32", "40", "43", "55"],
          colors: ["Black", "Gray"],
          tags: [
            "4K",
            "HDR",
            "Dolby",
            "HDMI",
            "Full HD",
            "Wi-Fi",
            "Voice Assistant",
            "Electric",
            "Device",
          ],
        },
        {
          brand: "Sony",
          sub: "Smart TV",
          storages: ["64 GB"],
          displays: ["55", "65", "75"],
          colors: ["Black", "Silver"],
          tags: [
            "OLED",
            "4K",
            "HDR",
            "Dolby",
            "HDMI",
            "Wi-Fi",
            "Subwoofer",
            "Exclusive",
            "Best",
          ],
        },
      ],
      "Tablet Pro": [
        {
          brand: "Microsoft",
          sub: "Tablets",
          storages: ["128 GB", "256 GB", "8 GB + 128 GB", "8 GB + 512 GB"],
          displays: ["10", "13"],
          colors: ["Silver", "Gray", "Blue", "Purple"],
          tags: [
            "Stylus Support",
            "USB-C",
            "Wi-Fi",
            "Bluetooth",
            "Fingerprint Sensor",
            "Full HD",
            "Storage",
          ],
        },
        {
          brand: "Microsoft",
          sub: "Tablets",
          storages: [
            "256 GB",
            "512 GB",
            "1 TB",
            "12 GB + 256 GB",
            "16 GB + 512 GB",
            "16 GB + 1 TB",
          ],
          displays: ["13.8", "14"],
          colors: ["Silver", "Gold", "Black"],
          tags: [
            "Stylus Support",
            "USB-C",
            "Thunderbolt",
            "Wi-Fi",
            "Face Recognition",
            "OLED",
            "Aluminum",
            "Best",
          ],
        },
      ],
      "Bluetooth Speaker": [
        {
          brand: "Sony",
          sub: "Sound Systems",
          storages: [],
          displays: [],
          colors: ["Black", "Blue", "Yellow", "Red"],
          tags: [
            "Bluetooth",
            "Subwoofer",
            "Voice Assistant",
            "Wi-Fi",
            "Electric",
            "Gadget",
          ],
        },
      ],
      "Smart Touch Switch": [
        {
          brand: "Prime",
          sub: "Smart Switches",
          storages: [],
          displays: [],
          colors: ["White", "Black"],
          tags: [
            "Wi-Fi",
            "Zigbee",
            "Voice Assistant",
            "Touch",
            "Electric",
            "Gadget",
          ],
        },
      ],
      "Smart Touch Switch (US Standard)": [
        {
          brand: "AVATTO",
          sub: "Smart Switches",
          storages: [],
          displays: [],
          colors: ["White", "Black"],
          tags: [
            "Wi-Fi",
            "Zigbee",
            "Voice Assistant",
            "Touch",
            "US Standard",
            "Electric",
            "Gadget",
          ],
        },
      ],
      "AVATTO TS02 Smart Touch Switch": [
        {
          brand: "AVATTO",
          sub: "Smart Switches",
          storages: [],
          displays: [],
          colors: ["White", "Black"],
          tags: [
            "Wi-Fi",
            "Zigbee",
            "Voice Assistant",
            "Touch",
            "UK/EU",
            "US",
            "Electric",
            "Gadget",
          ],
        },
      ],
      "Yasmina Voice Assistant": [
        {
          brand: "Yasmina",
          sub: "Voice Assistants",
          storages: [],
          displays: [],
          colors: ["Black", "White", "Gray", "Blue"],
          tags: ["Voice Assistant", "Wi-Fi", "Bluetooth", "Electric", "Gadget"],
        },
      ],
    },
    S = 5,
    q = {
      "MacBook Air|499": 3,
      "iPhone Pro|636": 18,
      "Wireless Headphones|773": 4,
      "Smart Watch Ultra|910": 12,
      "Mirrorless Camera|1047": 0,
      "4K Smart TV|1184": 2,
      "Tablet Pro|1321": 9,
      "Bluetooth Speaker|1458": 0,
      "MacBook Air|1595": 7,
      "iPhone Pro|1732": 0,
      "Wireless Headphones|1869": 11,
      "Smart Watch Ultra|2006": 1,
      "Mirrorless Camera|2143": 6,
      "4K Smart TV|2280": 0,
      "Tablet Pro|2417": 14,
      "Smart Touch Switch|26": 14,
      "Smart Touch Switch (US Standard)|21": 14,
      "AVATTO TS02 Smart Touch Switch|31": 14,
      "Yasmina Voice Assistant|199": 12,
    },
    L = { "iPhone Pro|636": ["Blue"], "Yasmina Voice Assistant|199": ["Gray"] },
    b =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
    T =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.8 21.6 20H2.4Z"/><path d="M12 10v4.4M12 17.3h.01"/></svg>';
  function A(a, u) {
    (a.classList.toggle("is-out-of-stock", u === 0),
      a.classList.toggle("is-low-stock", u > 0 && u < 5));
    let d =
      a.querySelector(".product-image-link") ||
      a.querySelector(".product-media");
    if (d && !a.querySelector(".stock-ribbon") && (u === 0 || u < 5)) {
      let h = document.createElement("span");
      if (((h.className = "stock-ribbon" + (u ? " low" : "")), u))
        h.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.8 21.6 20H2.4Z"/><path d="M12 10v4.4M12 17.3h.01"/></svg>' +
          "<span>Low stock · " +
          u +
          ' left</span><span class="stock-bar" aria-hidden="true"><b style="width:' +
          Math.min(90, u * 12) +
          '%"></b></span>';
      else h.textContent = "OUT OF STOCK";
      d.appendChild(h);
    }
    if (u === 0) {
      let h = a.querySelector("[data-add-cart]");
      if (h)
        (h.removeAttribute("data-add-cart"),
          h.classList.add("notify-bar"),
          (h.dataset.notify = ""),
          h.setAttribute("aria-haspopup", "dialog"),
          (h.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg><span>Notify me when available</span>'));
    }
  }
  let V = {
      "Computers & Accessories": ["Laptops", "Gaming Laptops", "Accessories"],
      "Smartphones & Tablets": ["Smartphones", "Tablets", "Cases & Covers"],
      "TV, Video & Audio": ["Smart TV", "Sound Systems", "Home Theaters"],
      Camera: ["Photo Cameras", "Video Cameras", "DSLR Cameras"],
      Headphones: ["Over-Ear Headphones", "Earbuds", "Bluetooth Headsets"],
      "Wearable Electronics": ["Smart Watches", "Fitness Trackers"],
      Others: [],
      "Smart Home": ["Smart Switches", "Voice Assistants"],
    },
    Y = {
      "Computers & Accessories":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMWQ0ZWQ4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkxhcHRvcDwvdGV4dD48L3N2Zz4=",
      "Smartphones & Tablets":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjN2MzYWVkIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWM0ODk5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlNtYXJ0cGhvbmU8L3RleHQ+PC9zdmc+",
      "TV, Video & Audio":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDM2OWExIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDZiNmQ0Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlRWICZhbXA7IEF1ZGlvPC90ZXh0Pjwvc3ZnPg==",
      Camera:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMzM0MTU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjQ3NDhiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkNhbWVyYTwvdGV4dD48L3N2Zz4=",
      Headphones:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMGY3NjZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjJjNTVlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkhlYWRwaG9uZXM8L3RleHQ+PC9zdmc+",
      "Wearable Electronics":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjk3MzE2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWY0NDQ0Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlNtYXJ0IFdhdGNoPC90ZXh0Pjwvc3ZnPg==",
      Others:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjYmUxMjNjIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmI3MTg1Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlNwZWFrZXI8L3RleHQ+PC9zdmc+",
      "Smart Home":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZjRmYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2Q5ZTZmNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJwYW5lbFciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlZWYyZjciLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFuZWxCIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmEyZjM4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTAxMzE4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjYmcpIi8+PGNpcmNsZSBjeD0iNjYwIiBjeT0iMTIwIiByPSIxNTAiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9IjAuMDgiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI2OTAiIHI9IjEyMCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iMC4wOCIvPjxnIHRyYW5zZm9ybT0icm90YXRlKDAgNDAwIDM3MCkiPjxyZWN0IHg9IjE5NS4wIiB5PSIxNzEuMCIgd2lkdGg9IjQzMCIgaGVpZ2h0PSI0MzAiIHJ4PSIzNCIgZmlsbD0iIzBmMTcyYSIgb3BhY2l0eT0iMC4xNCIvPjxyZWN0IHg9IjE4NS4wIiB5PSIxNTUuMCIgd2lkdGg9IjQzMCIgaGVpZ2h0PSI0MzAiIHJ4PSIzNCIgZmlsbD0idXJsKCNwYW5lbFcpIiBzdHJva2U9IiNkN2RlZTgiIHN0cm9rZS13aWR0aD0iMyIvPjxyZWN0IHg9IjE5OS4wIiB5PSIxNjkuMCIgd2lkdGg9IjQwMiIgaGVpZ2h0PSI0MDIiIHJ4PSIyNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTZlY2Y0IiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIzMDYuNSIgY3k9IjM1MiIgcj0iNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2MzY2VkZCIgc3Ryb2tlLXdpZHRoPSI1Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTI5MC43NzUyIDMzOS45ODhhMjEuODQgMjEuODQgMCAxIDAgMzEuNDQ5NiAwIi8+PHBhdGggZD0iTTMwNi41IDMyNC43djIyLjkzMjAwMDAwMDAwMDAwMiIvPjwvZz48Y2lyY2xlIGN4PSIzMDYuNSIgY3k9IjQ1NiIgcj0iOCIgZmlsbD0iIzJmN2JmZiIvPjxjaXJjbGUgY3g9IjMwNi41IiBjeT0iNDU2IiByPSIxNiIgZmlsbD0iIzJmN2JmZiIgb3BhY2l0eT0iMC4xOCIvPjxsaW5lIHgxPSI0MDAuMCIgeTE9IjE5OS4wIiB4Mj0iNDAwLjAiIHkyPSI1NDEuMCIgc3Ryb2tlPSIjZTJlOWYyIiBzdHJva2Utd2lkdGg9IjMiLz48Y2lyY2xlIGN4PSI0OTMuNSIgY3k9IjM1MiIgcj0iNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2MzY2VkZCIgc3Ryb2tlLXdpZHRoPSI1Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTQ3Ny43NzUyIDMzOS45ODhhMjEuODQgMjEuODQgMCAxIDAgMzEuNDQ5NiAwIi8+PHBhdGggZD0iTTQ5My41IDMyNC43djIyLjkzMjAwMDAwMDAwMDAwMiIvPjwvZz48Y2lyY2xlIGN4PSI0OTMuNSIgY3k9IjQ1NiIgcj0iOCIgZmlsbD0iI2QzZGJlNiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYwOS4wIDE2MS4wKSBzY2FsZSgwLjkyKSI+PHJlY3QgeD0iLTMwIiB5PSItMzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcng9IjE2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiNkYmUzZWUiIHN0cm9rZS13aWR0aD0iMiIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFkNGVkOCIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0tMTYgLTRhMjIgMjIgMCAwIDEgMzIgMCIvPjxwYXRoIGQ9Ik0tMTAgNGExNCAxNCAwIDAgMSAyMCAwIi8+PC9nPjxjaXJjbGUgY3g9IjAiIGN5PSIxMiIgcj0iNCIgZmlsbD0iIzFkNGVkOCIvPjwvZz48L2c+PHRleHQgeD0iNDAwIiB5PSI2ODgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI0MCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzMzNDE1NSI+U21hcnQgVG91Y2ggU3dpdGNoPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iNzM0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMzAiIGZpbGw9IiM2NDc0OGIiPjIgR2FuZ3MgwrcgV2ktRmk8L3RleHQ+PC9zdmc+",
    },
    I = {
      "Computers & Accessories": { cat: "Computers & Accessories" },
      "Smartphones & Tablets": { cat: "Smartphones & Tablets" },
      "TV, Video & Audio": { cat: "TV, Video & Audio" },
      Camera: { cat: "Camera" },
      Headphones: { cat: "Headphones" },
      "Wearable Electronics": { cat: "Wearable Electronics" },
      Others: { cat: "Others" },
      Laptops: { cat: "Computers & Accessories", sub: "Laptops" },
      "Gaming Laptops": {
        cat: "Computers & Accessories",
        sub: "Gaming Laptops",
      },
      "Desktop PCs": { cat: "Computers & Accessories", sub: "Desktop PCs" },
      Accessories: { cat: "Computers & Accessories", sub: "Accessories" },
      Printers: { cat: "Computers & Accessories", sub: "Printers" },
      Monitors: { cat: "Computers & Accessories", sub: "Monitors" },
      Smartphones: { cat: "Smartphones & Tablets", sub: "Smartphones" },
      Tablets: { cat: "Smartphones & Tablets", sub: "Tablets" },
      "Cases & Covers": { cat: "Smartphones & Tablets", sub: "Cases & Covers" },
      "Screen Guards": { cat: "Smartphones & Tablets", sub: "Screen Guards" },
      "Smart TV": { cat: "TV, Video & Audio", sub: "Smart TV" },
      "Sound Systems": { cat: "TV, Video & Audio", sub: "Sound Systems" },
      "Home Theaters": { cat: "TV, Video & Audio", sub: "Home Theaters" },
      "Photo Cameras": { cat: "Camera", sub: "Photo Cameras" },
      "Video Cameras": { cat: "Camera", sub: "Video Cameras" },
      "DSLR Cameras": { cat: "Camera", sub: "DSLR Cameras" },
      Earbuds: { cat: "Headphones", sub: "Earbuds" },
      "Over-Ear Headphones": { cat: "Headphones", sub: "Over-Ear Headphones" },
      "Bluetooth Headsets": { cat: "Headphones", sub: "Bluetooth Headsets" },
      "Smart Watches": { cat: "Wearable Electronics", sub: "Smart Watches" },
      "Fitness Trackers": {
        cat: "Wearable Electronics",
        sub: "Fitness Trackers",
      },
      "Smart Home": { cat: "Smart Home" },
      "Smart Switches": { cat: "Smart Home", sub: "Smart Switches" },
      "Voice Assistants": { cat: "Smart Home", sub: "Voice Assistants" },
    };
  document.querySelectorAll("[data-page]").forEach((a) => {
    let u = {};
    a.querySelectorAll(".product-card").forEach((d, h) => {
      let p = d.querySelector("h3")?.textContent.trim() || "Product",
        X = (u[p] = (u[p] || 0) + 1),
        O = f[p] || [{}],
        R = O[Math.min(X - 1, O.length - 1)] || {},
        z = d.querySelector(".product-media .tag")?.textContent.trim() || "",
        ce = [];
      if (/new/i.test(z)) ce.push("New");
      if (/trending/i.test(z)) ce.push("Trending");
      if (d.querySelector(".price del")) ce.push("Sale");
      let Be = l(d.querySelector(".price strong")?.textContent),
        Q = p + "|" + Be,
        E = Q in q ? q[Q] : d.classList.contains("is-out-of-stock") ? 0 : 10;
      A(d, E);
      let _ = E > 0 ? L[Q] || [] : [];
      if (_.length) {
        d.querySelectorAll(".swatch").forEach((he) => {
          if (!_.includes(he.dataset.colorName)) return;
          (he.classList.add("is-color-out"),
            (he.dataset.colorOut = "1"),
            he.setAttribute(
              "aria-label",
              "Color: " + he.dataset.colorName + " — out of stock",
            ),
            (he.title = he.dataset.colorName + " — out of stock"));
        });
        let le = d.querySelector(".product-media"),
          ve = d.querySelector(".product-image-link") || le;
        if (ve && !ve.querySelector(".color-ribbon")) {
          let he = document.createElement("span");
          ((he.className = "stock-ribbon color-ribbon"),
            (he.textContent = "OUT OF STOCK"),
            ve.appendChild(he));
        }
        let Ie = le?.querySelector("[data-add-cart]");
        if (Ie && !le.querySelector(".color-notify")) {
          let he = document.createElement("button");
          ((he.type = "button"),
            (he.className = "add-to-cart-bar notify-bar color-notify"),
            (he.dataset.notify = ""),
            he.setAttribute("aria-haspopup", "dialog"),
            (he.innerHTML =
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg><span>Notify me when available</span>'),
            Ie.after(he));
        }
      }
      d._p = {
        idx: h,
        title: p,
        stockKey: Q,
        stock: E,
        category: d.querySelector(".meta span")?.textContent.trim() || "Others",
        brand: R.brand || "",
        sub: R.sub || "",
        storages: R.storages || [],
        displays: R.displays || [],
        price: Be,
        rating:
          parseFloat(
            (d.querySelector(".rating")?.textContent || "").replace(
              /[^0-9.]/g,
              "",
            ),
          ) || 0,
        colors: [
          ...new Set([
            ...(R.colors || []),
            ...[...d.querySelectorAll(".swatch")]
              .map((le) => le.dataset.colorName)
              .filter(Boolean),
          ]),
        ],
        inStock: E > 0,
        lowStock: E > 0 && E < 5,
        outColors: _,
        tags: [
          ...new Set([
            ...(R.tags || []),
            ...(/exclusive/i.test(z) ? ["Exclusive"] : []),
          ]),
        ],
        isNew: /new/i.test(z),
      };
    });
  });
  let te = document.querySelector("#cartDrawer"),
    ge = document.querySelector("#drawerBackdrop"),
    j = new Map(),
    x = () => [...j.values()].reduce((a, u) => a + u.qty, 0),
    J = () => [...j.values()].reduce((a, u) => a + u.qty * u.price, 0);
  function re() {
    (te?.classList.add("open"),
      ge?.classList.add("open"),
      document.body.classList.add("drawer-open"),
      te?.querySelector("[data-close-cart]")?.focus({ preventScroll: !0 }));
  }
  function Ee() {
    (te?.classList.remove("open"),
      ge?.classList.remove("open"),
      document.body.classList.remove("drawer-open"));
  }
  function be(a) {
    return (
      '<article class="cart-line" data-cart-key="' +
      c(a.key) +
      '"><img src="' +
      c(a.image) +
      '" alt=""><div><h3>' +
      c(a.title) +
      "</h3>" +
      (a.variant ? '<p class="cart-variant">' + c(a.variant) + "</p>" : "") +
      '<div class="price"><strong>' +
      s(a.price) +
      '</strong></div><div class="cart-line-controls"><div class="qty"><button type="button" data-cart-step="-1" aria-label="Decrease quantity of ' +
      c(a.title) +
      '">−</button>' +
      '<input value="' +
      a.qty +
      '" min="1" max="' +
      C(a) +
      '" data-cart-qty inputmode="numeric" aria-label="Quantity of ' +
      c(a.title) +
      '"><button type="button" data-cart-step="1" aria-label="Increase quantity of ' +
      c(a.title) +
      '">+</button></div><button type="button" class="cart-remove" data-cart-remove title="Remove" aria-label="Remove ' +
      c(a.title) +
      ' from cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6.5 7 1 13h9l1-13"/><path d="M10 11v5M14 11v5"/></svg></button><span class="cart-line-total">' +
      s(a.price * a.qty) +
      "</span></div></div></article>"
    );
  }
  function t() {
    let a = [...j.values()],
      u = x(),
      d = J();
    (document.querySelectorAll("[data-cart-count]").forEach((Q) => {
      if (((Q.textContent = u), Q.classList.contains("mobile-cart-badge")))
        Q.hidden = u === 0;
    }),
      document
        .querySelectorAll("[data-cart-total]")
        .forEach((Q) => (Q.textContent = s(d))),
      document
        .querySelectorAll("[data-cart-subtotal]")
        .forEach((Q) => (Q.textContent = s(d))));
    let h = document.querySelector("[data-cart-head-count]");
    if (h)
      h.textContent = u ? "(" + u + (u === 1 ? " item" : " items") + ")" : "";
    let p = a.map(be).join(""),
      X = te?.querySelector("[data-cart-items]");
    if (X) ((X.innerHTML = p), (X.hidden = !a.length));
    let O = te?.querySelector("[data-cart-empty]");
    if (O) O.hidden = !!a.length;
    let R = te?.querySelector("[data-cart-foot]");
    if (R) R.hidden = !a.length;
    let z = document.querySelector("[data-cart-page-items]");
    if (z) z.innerHTML = p;
    let ce = document.querySelector("[data-cart-page-empty]");
    if (ce) ce.hidden = !!a.length;
    let Be = document.querySelector("[data-cart-page-content]");
    if (Be) Be.hidden = !a.length;
  }
  let C = (a) => {
    if (!a.stockKey || !Number.isFinite(a.stock)) return 99;
    let u = [...j.values()]
      .filter((d) => d.stockKey === a.stockKey && d.key !== a.key)
      .reduce((d, h) => d + h.qty, 0);
    return Math.max(1, Math.min(99, a.stock - u));
  };
  function n(a, u = !0) {
    let d = Math.max(1, Math.min(99, Number(a.qty) || 1)),
      h = [a.title, a.price, a.variant || ""].join("|"),
      p = j.get(h),
      X = p ? p.qty : 0;
    if (p) p.qty = Math.min(C(p), p.qty + d);
    else {
      let O = { ...a, key: h, qty: d, variant: a.variant || "" },
        R =
          O.stockKey && Number.isFinite(O.stock)
            ? O.stock -
              [...j.values()]
                .filter((z) => z.stockKey === O.stockKey)
                .reduce((z, ce) => z + ce.qty, 0)
            : 99;
      if (R > 0) ((O.qty = Math.min(d, R)), j.set(h, O));
    }
    if ((t(), u)) re();
    return (j.get(h)?.qty || 0) - X;
  }
  function g(a, u = !0) {
    let d = 0;
    if (
      ((a || []).forEach((h) => {
        d += n(h, !1);
      }),
      t(),
      u && d > 0)
    )
      re();
    return d;
  }
  function N(a, u = {}) {
    if (!a || a.classList.contains("is-out-of-stock")) return !1;
    let d =
      a.dataset.selectedColor ||
      a.querySelector(".swatch.active")?.dataset.colorName ||
      "";
    if (a.classList.contains("is-color-out-selected")) return !1;
    if ((a._p?.outColors || []).includes(d)) return !1;
    return (
      n(
        {
          title:
            a._p?.title ||
            a.querySelector("h3")?.textContent.trim() ||
            "Product",
          price:
            a._p?.price ?? l(a.querySelector(".price strong")?.textContent),
          image: a.querySelector(".img-primary")?.getAttribute("src") || "",
          variant:
            a.dataset.variantLabel ||
            [d, u.storage].filter(Boolean).join(" • "),
          stockKey: a._p?.stockKey,
          stock: a._p?.stock,
          qty: u.qty || 1,
        },
        u.open !== !1,
      ),
      !0
    );
  }
  function U(a, u) {
    let d = "";
    return (
      (d =
        a.querySelector(".pd-pills button.active")?.textContent.trim() || ""),
      {
        title:
          a.querySelector(".product-info h1")?.textContent.trim() || "Product",
        price: l(a.querySelector(".product-info .price strong")?.textContent),
        image: a.querySelector(".main-image")?.getAttribute("src") || "",
        variant:
          a.dataset.variantLabel ||
          [d, a.querySelector("[data-pd-color-name]")?.textContent.trim()]
            .filter(Boolean)
            .join(" • "),
        stockKey: a.dataset.stockKey || void 0,
        stock: a.dataset.stock ? Number(a.dataset.stock) : void 0,
        qty: u || 1,
      }
    );
  }
  (document.querySelectorAll("[data-add-cart]").forEach((a) => {
    a.addEventListener("click", () => {
      let u = a.closest(".product-card");
      if (u) {
        N(u);
        return;
      }
      let d = a.closest("[data-page]");
      if (!d || d.classList.contains("is-color-out-selected")) return;
      let h = a.closest(".buy-row")?.querySelector(".qty input")?.value;
      n(U(d, h));
    });
  }),
    document.querySelectorAll(".mini-product").forEach((a) => {
      let u = a.querySelector(".mini-title")?.textContent.trim() || "Product";
      a.querySelector("[data-mini-add]")?.addEventListener("click", () => {
        (rt(),
          n({
            title: u,
            price: l(a.querySelector("p b")?.textContent),
            image: a.querySelector("img")?.getAttribute("src") || "",
            qty: 1,
          }));
      });
      let d = a.querySelector("[data-mini-wishlist]");
      d?.addEventListener("click", () => {
        let h = d.classList.toggle("active");
        (d.setAttribute("aria-pressed", String(h)),
          d.setAttribute(
            "aria-label",
            h ? "In your wishlist" : "Add to wishlist",
          ),
          (d.title = h ? "In your wishlist" : "Add to wishlist"));
      });
    }),
    document.querySelectorAll(".buy-row .btn.outline").forEach((a) => {
      if (a.textContent.trim() !== "Buy Now") return;
      a.addEventListener("click", () => {
        let u = a.closest("[data-page]");
        if (!u) return;
        (n(U(u, a.closest(".buy-row")?.querySelector(".qty input")?.value), !1),
          (location.hash = "#/cart"));
      });
    }),
    document.addEventListener("click", (a) => {
      if (a.target.closest("[data-close-cart]")) {
        Ee();
        return;
      }
      if (a.target.closest("[data-cart-clear]")) {
        (j.clear(), t());
        return;
      }
      let u = a.target.closest("[data-cart-key]");
      if (!u) return;
      let d = j.get(u.dataset.cartKey);
      if (!d) return;
      if (a.target.closest("[data-cart-remove]")) {
        (j.delete(d.key), t());
        return;
      }
      let h = a.target.closest("[data-cart-step]");
      if (h)
        ((d.qty = Math.max(
          1,
          Math.min(C(d), d.qty + Number(h.dataset.cartStep)),
        )),
          t());
    }),
    document.addEventListener("change", (a) => {
      let u = a.target.closest("[data-cart-qty]");
      if (!u) return;
      let d = j.get(u.closest("[data-cart-key]")?.dataset.cartKey);
      if (d) ((d.qty = Math.max(1, Math.min(C(d), Number(u.value) || 1))), t());
    }),
    document.addEventListener("keydown", (a) => {
      if (a.key === "Escape")
        (Ee(),
          document
            .querySelectorAll(".filters.open")
            .forEach((u) => u.classList.remove("open")));
    }),
    (window.PrimeCart = {
      addFromCard: N,
      addItem: n,
      addItems: g,
      open: re,
      close: Ee,
      lines: () => [...j.values()].map((a) => ({ ...a })),
    }),
    t());
  let de = [
      [
        "Computers & Accessories",
        13,
        [
          ["Desktop PCs", 2],
          ["Laptops", 8],
          ["Gaming Laptops", 1],
          ["Monitors", 1],
          ["Printers", 1],
        ],
      ],
      [
        "Smartphones & Tablets",
        17,
        [
          ["Smartphones", 13],
          ["Tablets", 2],
          ["Cases & Covers", 1],
          ["Screen Guards", 1],
        ],
      ],
      [
        "TV, Video & Audio",
        6,
        [
          ["Smart TV", 2],
          ["Sound Systems", 1],
          ["Home Theaters", 1],
        ],
      ],
      [
        "Camera",
        4,
        [
          ["Photo Cameras", 1],
          ["Video Cameras", 1],
          ["DSLR Cameras", 1],
        ],
      ],
      [
        "Headphones",
        4,
        [
          ["Earbuds", 1],
          ["Over-Ear Headphones", 2],
          ["Bluetooth Headsets", 1],
        ],
      ],
      [
        "Wearable Electronics",
        6,
        [
          ["Smart Watches", 3],
          ["Fitness Trackers", 3],
        ],
      ],
      ["Others", 5, []],
      ["Smart Home", 1, [["Smart Switches", 1]]],
    ],
    P = {
      "Desktop PCs":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE2OCIgeT0iMTQ4IiB3aWR0aD0iMzIyIiBoZWlnaHQ9IjIyOCIgcng9IjIwIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjE5NiIgeT0iMTc2IiB3aWR0aD0iMjY2IiBoZWlnaHQ9IjE3MiIgcng9IjEwIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuMTYiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzMjkiIGN5PSIyNjIiIHI9IjQyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNMzI5IDM3NnY0NE0yNTIgNDQ4aDE1NCIgZmlsbD0ibm9uZSIvPgo8cmVjdCB4PSI1MjYiIHk9IjE0OCIgd2lkdGg9IjEwNCIgaGVpZ2h0PSIzMDAiIHJ4PSIxOCIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNTUyIDE5Nmg1MiIgc3Ryb2tlPSIjMWQ0ZWQ4Ii8+CjxjaXJjbGUgY3g9IjU3OCIgY3k9IjM5MiIgcj0iMTciIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFkNGVkOCIvPgo8Y2lyY2xlIGN4PSI1NzgiIGN5PSIzOTIiIHI9IjUiIGZpbGw9IiMxZDRlZDgiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNNTUyIDI1MGg1Mk01NTIgMjg0aDUyIiBvcGFjaXR5PSIuNDUiLz48L2c+PC9zdmc+",
      Laptops:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBlOWRiMyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBlOWRiMyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjIyOCIgeT0iMTMyIiB3aWR0aD0iMzQ0IiBoZWlnaHQ9IjI1MiIgcng9IjIwIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjI1OCIgeT0iMTYyIiB3aWR0aD0iMjg0IiBoZWlnaHQ9IjE5MiIgcng9IjEwIiBmaWxsPSIjMGU5ZGIzIiBvcGFjaXR5PSIuMTYiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIyNTgiIHI9IjQ4IiBmaWxsPSIjMGU5ZGIzIiBvcGFjaXR5PSIuODUiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNMjI4IDM4NCAxODIgNDUycS04IDE0IDEwIDE0aDQxNnExOCAwIDEwLTE0bC00Ni02OFoiIGZpbGw9IiNmZmYiLz4KPHBhdGggZD0iTTM1MiA0MTBoOTYiIHN0cm9rZT0iIzBlOWRiMyIvPjwvZz48L3N2Zz4=",
      "Gaming Laptops":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjIyOCIgeT0iMTE4IiB3aWR0aD0iMzQ0IiBoZWlnaHQ9IjI0NiIgcng9IjIwIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjI1OCIgeT0iMTQ4IiB3aWR0aD0iMjg0IiBoZWlnaHQ9IjE4NiIgcng9IjEwIiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTQyNiAxNzYgMzY2IDI2MmgzOGwtMTQgNjIgNjYtOTRoLTQwWiIgZmlsbD0iIzhiNWNmNiIgc3Ryb2tlPSIjOGI1Y2Y2IiBzdHJva2Utd2lkdGg9IjEwIi8+CjxwYXRoIGQ9Ik0yMjggMzY0IDE4MiA0MzRxLTggMTQgMTAgMTRoNDE2cTE4IDAgMTAtMTRsLTQ2LTcwWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNMjM4IDQ0OGgzMjQiIHN0cm9rZT0iIzhiNWNmNiIgc3Ryb2tlLXdpZHRoPSIxNCIvPgo8cGF0aCBkPSJNMzUyIDM5Mmg5NiIgb3BhY2l0eT0iLjQ1Ii8+PC9nPjwvc3ZnPg==",
      Monitors:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iI2U3OWEwMCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iI2U3OWEwMCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE3NiIgeT0iMTI4IiB3aWR0aD0iNDQ4IiBoZWlnaHQ9IjI4MiIgcng9IjIyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjIwNiIgeT0iMTU4IiB3aWR0aD0iMzg4IiBoZWlnaHQ9IjIwMiIgcng9IjEwIiBmaWxsPSIjZTc5YTAwIiBvcGFjaXR5PSIuMTgiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNMjA2IDM2MCAzMzAgMjUwbDc2IDYyIDY0LTQ4IDEyNCA5NloiIGZpbGw9IiNlNzlhMDAiIG9wYWNpdHk9Ii41NSIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjUxNiIgY3k9IjIxMiIgcj0iMjgiIGZpbGw9IiNlNzlhMDAiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIzODYiIHI9IjciIGZpbGw9IiMxNjIzM2YiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNNDAwIDQxMHY0Mk0zMDAgNDgwaDIwMCIgZmlsbD0ibm9uZSIvPjwvZz48L3N2Zz4=",
      Printers:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjI5MiIgeT0iODYiIHdpZHRoPSIyMTYiIGhlaWdodD0iMTU4IiByeD0iMTAiIGZpbGw9IiNmZmYiLz4KPHBhdGggZD0iTTMyNiAxNDBoMTQ4TTMyNiAxNzhoMTA0IiBvcGFjaXR5PSIuNCIvPgo8cmVjdCB4PSIyMDQiIHk9IjIyMiIgd2lkdGg9IjM5MiIgaGVpZ2h0PSIxNTAiIHJ4PSIyOCIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNMjA0IDI4NmgzOTIiIG9wYWNpdHk9Ii4zNSIvPgo8Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTYiIHI9IjExIiBmaWxsPSIjNWI3MTg2IiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTI0OCAyNTZoODgiIHN0cm9rZT0iIzViNzE4NiIvPgo8cmVjdCB4PSIyODgiIHk9IjM0MCIgd2lkdGg9IjIyNCIgaGVpZ2h0PSIxNTAiIHJ4PSI4IiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik0zMjQgMzk2aDE1Mk0zMjQgNDM0aDE1Mk0zMjQgNDcyaDk2IiBvcGFjaXR5PSIuNCIvPjwvZz48L3N2Zz4=",
      Smartphones:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBlOWRiMyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBlOWRiMyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjMxNCIgeT0iNzIiIHdpZHRoPSIxNzIiIGhlaWdodD0iNDU2IiByeD0iMzYiIGZpbGw9IiNmZmYiLz4KPHJlY3QgeD0iMzM2IiB5PSIxMDQiIHdpZHRoPSIxMjgiIGhlaWdodD0iMzkyIiByeD0iMjAiIGZpbGw9IiMwZTlkYjMiIG9wYWNpdHk9Ii4xOCIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjI4MiIgcj0iNTgiIGZpbGw9IiMwZTlkYjMiIG9wYWNpdHk9Ii44IiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNDM4IiBjeT0iMzY4IiByPSIzNCIgZmlsbD0iIzBlOWRiMyIgb3BhY2l0eT0iLjQiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSI4OCIgcj0iMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjM2OCIgeT0iMTE2IiB3aWR0aD0iNjQiIGhlaWdodD0iMTQiIHJ4PSI3IiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTQ4NiAxOTB2NjRNNDg2IDI3NnY0MCIvPjwvZz48L3N2Zz4=",
      Tablets:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE5OCIgeT0iMTM4IiB3aWR0aD0iNDA0IiBoZWlnaHQ9IjMyNCIgcng9IjMwIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjIyOCIgeT0iMTY4IiB3aWR0aD0iMzQ0IiBoZWlnaHQ9IjI2NCIgcng9IjE0IiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuMTYiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzNTYiIGN5PSIzMDAiIHI9IjY2IiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuOCIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQ3MCIgY3k9IjM2MCIgcj0iNDAiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9Ii40IiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMTUzIiByPSI2IiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTY0MCA0NzAgNTYwIDM1MCIgc3Ryb2tlPSIjMWQ0ZWQ4IiBzdHJva2Utd2lkdGg9IjE2Ii8+CjxwYXRoIGQ9Im01NjAgMzUwLTQgMzAgMjYtMTJaIiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz48L2c+PC9zdmc+",
      "Cases & Covers":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iI2YwN2MxZiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iI2YwN2MxZiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjI5OCIgeT0iNzIiIHdpZHRoPSIyMDQiIGhlaWdodD0iNDU2IiByeD0iNDQiIGZpbGw9IiNmMDdjMWYiIG9wYWNpdHk9Ii4yMiIvPgo8cmVjdCB4PSIzMjIiIHk9Ijk2IiB3aWR0aD0iMTU2IiBoZWlnaHQ9IjQwOCIgcng9IjMyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjM0NiIgeT0iMTIyIiB3aWR0aD0iODQiIGhlaWdodD0iODQiIHJ4PSIyNCIgZmlsbD0iI2ZmZiIvPgo8Y2lyY2xlIGN4PSIzNzQiIGN5PSIxNTAiIHI9IjE1IiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNDAyIiBjeT0iMTc4IiByPSIxNSIgZmlsbD0iIzE2MjMzZiIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQwMiIgY3k9IjE0OCIgcj0iNyIgZmlsbD0iI2YwN2MxZiIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjMzMCIgcj0iNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2YwN2MxZiIgc3Ryb2tlLXdpZHRoPSIxNiIvPgo8cGF0aCBkPSJNNTAyIDIwMHY3MiIvPjwvZz48L3N2Zz4=",
      "Screen Guards":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjI5MiIgeT0iNzIiIHdpZHRoPSIxNzYiIGhlaWdodD0iNDU2IiByeD0iMzYiIGZpbGw9IiNmZmYiLz4KPHJlY3QgeD0iMzE0IiB5PSIxMDQiIHdpZHRoPSIxMzIiIGhlaWdodD0iMzkyIiByeD0iMjAiIGZpbGw9IiMwZjlkNjMiIG9wYWNpdHk9Ii4xNCIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjM0OCIgeT0iMTE2IiB3aWR0aD0iNjQiIGhlaWdodD0iMTQiIHJ4PSI3IiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTQ3MCAzMDBsOTYtMzQgOTYgMzR2ODRjMCA4NC00MiAxMjgtOTYgMTUyLTU0LTI0LTk2LTY4LTk2LTE1MloiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzBmOWQ2MyIvPgo8cGF0aCBkPSJtNTE2IDQwOCAzNiAzNiA2OC03MiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGY5ZDYzIiBzdHJva2Utd2lkdGg9IjI0Ii8+PC9nPjwvc3ZnPg==",
      "Smart TV":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iI2U3OWEwMCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iI2U3OWEwMCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE2OCIgeT0iMTI4IiB3aWR0aD0iNDY0IiBoZWlnaHQ9IjI5MiIgcng9IjIyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjE5NiIgeT0iMTU2IiB3aWR0aD0iNDA4IiBoZWlnaHQ9IjIzNiIgcng9IjEwIiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMjc0IiByPSI2MiIgZmlsbD0iI2U3OWEwMCIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0zODIgMjQwdjY4bDU4LTM0WiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0yNjggNDIwbC0zNCA2Mk01MzIgNDIwbDM0IDYyIiBmaWxsPSJub25lIi8+PC9nPjwvc3ZnPg==",
      "Sound Systems":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjMwNiIgeT0iODQiIHdpZHRoPSIxODgiIGhlaWdodD0iNDMyIiByeD0iMzQiIGZpbGw9IiNmZmYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMTc2IiByPSIzOCIgZmlsbD0iI2ZmZiIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIxNzYiIHI9IjE0IiBmaWxsPSIjMWQ0ZWQ4IiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMzU2IiByPSI3NiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjE2Ii8+CjxjaXJjbGUgY3g9IjQwMCIgY3k9IjM1NiIgcj0iNDQiIGZpbGw9IiNmZmYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMzU2IiByPSIxNyIgZmlsbD0iIzFkNGVkOCIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0zNTYgNDc4aDg4IiBvcGFjaXR5PSIuNCIvPgo8cGF0aCBkPSJNNTYwIDIyMGExMTAgMTEwIDAgMCAxIDAgMTYwTTYwNiAxODJhMTcwIDE3MCAwIDAgMSAwIDIzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWQ0ZWQ4IiBzdHJva2Utd2lkdGg9IjE2Ii8+PC9nPjwvc3ZnPg==",
      "Home Theaters":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjI1MiIgeT0iMTUwIiB3aWR0aD0iMjk2IiBoZWlnaHQ9IjE5NiIgcng9IjE4IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjI3NiIgeT0iMTc0IiB3aWR0aD0iMjQ4IiBoZWlnaHQ9IjE0OCIgcng9IjgiIGZpbGw9IiMxNjIzM2YiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIyNDgiIHI9IjQ0IiBmaWxsPSIjOGI1Y2Y2IiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTM4NyAyMjR2NDhsNDItMjRaIiBmaWxsPSIjZmZmIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTMxNiAzNDZsLTI0IDQ2TTQ4NCAzNDZsMjQgNDYiLz4KPHJlY3QgeD0iMTUwIiB5PSIxNTAiIHdpZHRoPSI3MiIgaGVpZ2h0PSIzMDAiIHJ4PSIyMCIgZmlsbD0iI2ZmZiIvPgo8cmVjdCB4PSI1NzgiIHk9IjE1MCIgd2lkdGg9IjcyIiBoZWlnaHQ9IjMwMCIgcng9IjIwIiBmaWxsPSIjZmZmIi8+CjxjaXJjbGUgY3g9IjE4NiIgY3k9IjIxNCIgcj0iMTciIGZpbGw9IiM4YjVjZjYiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI2MTQiIGN5PSIyMTQiIHI9IjE3IiBmaWxsPSIjOGI1Y2Y2IiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iMTg2IiBjeT0iMzMwIiByPSIyNiIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI2MTQiIGN5PSIzMzAiIHI9IjI2IiBmaWxsPSJub25lIi8+CjxyZWN0IHg9IjI4MiIgeT0iNDI0IiB3aWR0aD0iMjM2IiBoZWlnaHQ9IjM2IiByeD0iMTgiIGZpbGw9IiNmZmYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iNDQyIiByPSI4IiBmaWxsPSIjOGI1Y2Y2IiBzdHJva2U9Im5vbmUiLz48L2c+PC9zdmc+",
      "Photo Cameras":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzhiNWNmNiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0zMTggMTk2bDIyLTQwaDEyMGwyMiA0MCIvPgo8cmVjdCB4PSIxOTIiIHk9IjE5NiIgd2lkdGg9IjQxNiIgaGVpZ2h0PSIyNTIiIHJ4PSIzOCIgZmlsbD0iI2ZmZiIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMjIiIHI9Ijk2IiBmaWxsPSIjOGI1Y2Y2IiBvcGFjaXR5PSIuMTYiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iMzIyIiByPSI2NCIgZmlsbD0iI2ZmZiIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMjIiIHI9IjMyIiBmaWxsPSIjMTYyMzNmIiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iMzg4IiBjeT0iMzA4IiByPSIxMCIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjIzMiIgeT0iMjM0IiB3aWR0aD0iNTgiIGhlaWdodD0iMzAiIHJ4PSI4IiBmaWxsPSIjOGI1Y2Y2IiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNTQ4IiBjeT0iMjUwIiByPSIxMyIgZmlsbD0iIzhiNWNmNiIgc3Ryb2tlPSJub25lIi8+CjxwYXRoIGQ9Ik0yNTIgMTk2di0yMmg2NHYyMiIvPjwvZz48L3N2Zz4=",
      "Video Cameras":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxyZWN0IHg9IjE3NiIgeT0iMjEwIiB3aWR0aD0iMzMwIiBoZWlnaHQ9IjIwMCIgcng9IjM0IiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik01MDYgMjUybDExOC01MnYyMjBsLTExOC01MloiIGZpbGw9IiNmZmYiLz4KPGNpcmNsZSBjeD0iMzMwIiBjeT0iMzEwIiByPSI2NiIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjE4Ii8+CjxjaXJjbGUgY3g9IjMzMCIgY3k9IjMxMCIgcj0iMzQiIGZpbGw9IiMxNjIzM2YiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzMTgiIGN5PSIyOTgiIHI9IjkiIGZpbGw9IiNmZmYiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNMjQwIDIxMHYtNDRoMTYwdjQ0IiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjIyNiIgY3k9IjI1NiIgcj0iMTIiIGZpbGw9IiNlMDQ0M2EiIHN0cm9rZT0ibm9uZSIvPgo8cGF0aCBkPSJNNDMwIDI2Mmg0NE00MzAgMzAwaDQ0IiBvcGFjaXR5PSIuNCIvPgo8cGF0aCBkPSJNMjgyIDQxMGwtMzAgNzRNMzg0IDQxMGwzMCA3NE0zMzMgNDEwdjc0Ii8+PC9nPjwvc3ZnPg==",
      "DSLR Cameras":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iI2Q2NDA4ZiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iI2Q2NDA4ZiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0zMzAgMTg4bDM0LTU4aDcybDM0IDU4IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjE3OCIgeT0iMTg4IiB3aWR0aD0iNDQ0IiBoZWlnaHQ9IjI3MiIgcng9IjQyIiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik0xNzggMjYwaDcwTTU1MiAxODh2MjcyIiBvcGFjaXR5PSIuMzUiLz4KPGNpcmNsZSBjeD0iNDA0IiBjeT0iMzI0IiByPSIxMTgiIGZpbGw9IiMxNjIzM2YiLz4KPGNpcmNsZSBjeD0iNDA0IiBjeT0iMzI0IiByPSI5MiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQwNCIgY3k9IjMyNCIgcj0iNjYiIGZpbGw9IiNkNjQwOGYiIG9wYWNpdHk9Ii4yNSIgc3Ryb2tlPSJub25lIi8+CjxjaXJjbGUgY3g9IjQwNCIgY3k9IjMyNCIgcj0iMzgiIGZpbGw9IiMxNjIzM2YiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIzODgiIGN5PSIzMDYiIHI9IjEyIiBmaWxsPSIjZmZmIiBzdHJva2U9Im5vbmUiLz4KPGNpcmNsZSBjeD0iNTg2IiBjeT0iMjM4IiByPSIxNCIgZmlsbD0iI2Q2NDA4ZiIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjIxNCIgeT0iMjIyIiB3aWR0aD0iNTIiIGhlaWdodD0iMjYiIHJ4PSI4IiBmaWxsPSIjZDY0MDhmIiBzdHJva2U9Im5vbmUiLz48L2c+PC9zdmc+",
      Earbuds:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0zMTYgMjUyYy01MiAwLTg0LTM2LTg0LTgyIDAtNDAgMjgtNzIgNjYtNzIgMzAgMCA1MiAxNiA2NCA0MGwxMCAxMTRaIiBmaWxsPSIjZmZmIi8+CjxwYXRoIGQ9Ik00ODQgMjUyYzUyIDAgODQtMzYgODQtODIgMC00MC0yOC03Mi02Ni03Mi0zMCAwLTUyIDE2LTY0IDQwbC0xMCAxMTRaIiBmaWxsPSIjZmZmIi8+CjxjaXJjbGUgY3g9IjI5MiIgY3k9IjE2OCIgcj0iMjIiIGZpbGw9IiMwZjlkNjMiIHN0cm9rZT0ibm9uZSIvPgo8Y2lyY2xlIGN4PSI1MDgiIGN5PSIxNjgiIHI9IjIyIiBmaWxsPSIjMGY5ZDYzIiBzdHJva2U9Im5vbmUiLz4KPHJlY3QgeD0iMjQ4IiB5PSIyNjIiIHdpZHRoPSIzMDQiIGhlaWdodD0iMjMyIiByeD0iNjQiIGZpbGw9IiNmZmYiLz4KPHBhdGggZD0iTTI0OCAzMzBoMzA0IiBvcGFjaXR5PSIuMzUiLz4KPGNpcmNsZSBjeD0iNDAwIiBjeT0iNDEyIiByPSIxMyIgZmlsbD0iIzBmOWQ2MyIgc3Ryb2tlPSJub25lIi8+PC9nPjwvc3ZnPg==",
      "Over-Ear Headphones":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzViNzE4NiIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0yMzggNDIwVjMwMGExNjIgMTYyIDAgMCAxIDMyNCAwdjEyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyNiIvPgo8cGF0aCBkPSJNMjM4IDQyMFYzMDBhMTYyIDE2MiAwIDAgMSAzMjQgMHYxMjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzViNzE4NiIgc3Ryb2tlLXdpZHRoPSIxMCIgb3BhY2l0eT0iLjU1Ii8+CjxyZWN0IHg9IjE4NiIgeT0iMzMwIiB3aWR0aD0iMTA0IiBoZWlnaHQ9IjE3MiIgcng9IjUyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjUxMCIgeT0iMzMwIiB3aWR0aD0iMTA0IiBoZWlnaHQ9IjE3MiIgcng9IjUyIiBmaWxsPSIjZmZmIi8+CjxyZWN0IHg9IjIxNiIgeT0iMzY2IiB3aWR0aD0iNDQiIGhlaWdodD0iMTAwIiByeD0iMjIiIGZpbGw9IiM1YjcxODYiIG9wYWNpdHk9Ii41NSIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjU0MCIgeT0iMzY2IiB3aWR0aD0iNDQiIGhlaWdodD0iMTAwIiByeD0iMjIiIGZpbGw9IiM1YjcxODYiIG9wYWNpdHk9Ii41NSIgc3Ryb2tlPSJub25lIi8+PC9nPjwvc3ZnPg==",
      "Bluetooth Headsets":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0yMzggNDAwVjI4NmExNjIgMTYyIDAgMCAxIDMyNCAwdjExNCIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyNiIvPgo8cmVjdCB4PSIxODYiIHk9IjMxMiIgd2lkdGg9IjEwNCIgaGVpZ2h0PSIxNjQiIHJ4PSI1MiIgZmlsbD0iI2ZmZiIvPgo8cmVjdCB4PSI1MTAiIHk9IjMxMiIgd2lkdGg9IjEwNCIgaGVpZ2h0PSIxNjQiIHJ4PSI1MiIgZmlsbD0iI2ZmZiIvPgo8cmVjdCB4PSIyMTYiIHk9IjM0NiIgd2lkdGg9IjQ0IiBoZWlnaHQ9Ijk2IiByeD0iMjIiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9Ii41NSIgc3Ryb2tlPSJub25lIi8+CjxyZWN0IHg9IjU0MCIgeT0iMzQ2IiB3aWR0aD0iNDQiIGhlaWdodD0iOTYiIHJ4PSIyMiIgZmlsbD0iIzFkNGVkOCIgb3BhY2l0eT0iLjU1IiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTU2MiA0NzZjMCA0NC0zNiA2Ni05NiA2NiIgZmlsbD0ibm9uZSIvPgo8cmVjdCB4PSIzOTIiIHk9IjUxOCIgd2lkdGg9Ijg2IiBoZWlnaHQ9IjQyIiByeD0iMjEiIGZpbGw9IiMxZDRlZDgiLz4KPHBhdGggZD0ibTcgNyAxMCAxMC01IDVWMmw1IDVMNyAxNyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjA0LDExNikgc2NhbGUoNy4yKSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWQ0ZWQ4IiBzdHJva2Utd2lkdGg9IjIuMSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvZz48L3N2Zz4=",
      "Smart Watches":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iI2UwOGE2MyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iI2UwOGE2MyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0zNDggMTc4bDEwLTk2cTItMTggMjAtMThoNDRxMTggMCAyMCAxOGwxMCA5Nk0zNDggNDIybDEwIDk2cTIgMTggMjAgMThoNDRxMTggMCAyMC0xOGwxMC05NiIgZmlsbD0iI2UwOGE2MyIgb3BhY2l0eT0iLjQ1Ii8+CjxyZWN0IHg9IjMwNCIgeT0iMTY4IiB3aWR0aD0iMTkyIiBoZWlnaHQ9IjI2NCIgcng9IjU4IiBmaWxsPSIjMTYyMzNmIi8+CjxyZWN0IHg9IjMyOCIgeT0iMTkyIiB3aWR0aD0iMTQ0IiBoZWlnaHQ9IjIxNiIgcng9IjQwIiBmaWxsPSIjMWYyYzRkIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTQwMCAyNTJ2NThsNDIgMjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxNiIvPgo8Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMTAiIHI9IjEwIiBmaWxsPSIjZTA4YTYzIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTQwMCAyMTR2MTRNNDAwIDM3MnYxNE0zNDggMzAwaDE0TTQzOCAzMDBoMTQiIHN0cm9rZT0iIzhmYTNjOCIgc3Ryb2tlLXdpZHRoPSIxMCIvPgo8cGF0aCBkPSJNNDk2IDI1MmgyMk00OTYgMzMwaDE2IiBzdHJva2Utd2lkdGg9IjE2Ii8+PC9nPjwvc3ZnPg==",
      "Fitness Trackers":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyBzdHJva2U9IiMxNjIzM2YiIHN0cm9rZS13aWR0aD0iMTkiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CjxwYXRoIGQ9Ik0zNTYgMTkwbDgtMTA4cTItMTggMjAtMThoMzJxMTggMCAyMCAxOGw4IDEwOE0zNTYgNDEwbDggMTA4cTIgMTggMjAgMThoMzJxMTggMCAyMC0xOGw4LTEwOCIgZmlsbD0iIzE2MjMzZiIgb3BhY2l0eT0iLjg4Ii8+CjxyZWN0IHg9IjMyMiIgeT0iMTc2IiB3aWR0aD0iMTU2IiBoZWlnaHQ9IjI0OCIgcng9Ijc4IiBmaWxsPSIjMTYyMzNmIi8+CjxyZWN0IHg9IjM0MiIgeT0iMTk2IiB3aWR0aD0iMTE2IiBoZWlnaHQ9IjIwOCIgcng9IjU4IiBmaWxsPSIjMWYyYzRkIiBzdHJva2U9Im5vbmUiLz4KPHBhdGggZD0iTTM1NiAzNDRoMzBsMTQtMzQgMjAgNjYgMTQtMzJoMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBmOWQ2MyIgc3Ryb2tlLXdpZHRoPSIxNSIvPgo8cGF0aCBkPSJNNDAwIDI2MmMtOC0xNi0zNC0xOC00Mi0yLTcgMTQgMiAzMCA0MiA1MiA0MC0yMiA0OS0zOCA0Mi01Mi04LTE2LTM0LTE0LTQyIDJaIiBmaWxsPSIjZTA0NDNhIiBzdHJva2U9Im5vbmUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsLTYpIHNjYWxlKC45MikgdHJhbnNsYXRlKDM0LDIwKSIvPjwvZz48L3N2Zz4=",
      "Smart Switches":
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZjRmYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2Q5ZTZmNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJwYW5lbFciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlZWYyZjciLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFuZWxCIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmEyZjM4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTAxMzE4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmM2Y1ZjgiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzMDAiIHI9IjIxMiIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEwIi8+PGNpcmNsZSBjeD0iNjEyIiBjeT0iMTE4IiByPSI1NCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iLjEyIi8+PGVsbGlwc2UgY3g9IjQwMCIgY3k9IjUyNCIgcng9IjE4MCIgcnk9IjE2IiBmaWxsPSIjMTYyMzNmIiBvcGFjaXR5PSIuMDgiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgwIDQwMCAzMDApIj48cmVjdCB4PSIyNDUuMCIgeT0iMTUxLjAiIHdpZHRoPSIzMzAiIGhlaWdodD0iMzMwIiByeD0iMzQiIGZpbGw9IiMwZjE3MmEiIG9wYWNpdHk9IjAuMTQiLz48cmVjdCB4PSIyMzUuMCIgeT0iMTM1LjAiIHdpZHRoPSIzMzAiIGhlaWdodD0iMzMwIiByeD0iMzQiIGZpbGw9InVybCgjcGFuZWxXKSIgc3Ryb2tlPSIjZDdkZWU4IiBzdHJva2Utd2lkdGg9IjMiLz48cmVjdCB4PSIyNDkuMCIgeT0iMTQ5LjAiIHdpZHRoPSIzMDIiIGhlaWdodD0iMzAyIiByeD0iMjYiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2U2ZWNmNCIgc3Ryb2tlLXdpZHRoPSIyIi8+PGNpcmNsZSBjeD0iMzMxLjUiIGN5PSIyODIiIHI9IjQ5LjMyIiBmaWxsPSJub25lIiBzdHJva2U9IiNjM2NlZGQiIHN0cm9rZS13aWR0aD0iNSIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY0NzQ4YiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0zMTYuNTg1NjMyIDI3MC42MDcwOGEyMC43MTQzOTk5OTk5OTk5OTggMjAuNzE0Mzk5OTk5OTk5OTk4IDAgMSAwIDI5LjgyODczNTk5OTk5OTk5NiAwIi8+PHBhdGggZD0iTTMzMS41IDI1Ni4xMDd2MjEuNzUwMTIiLz48L2c+PGNpcmNsZSBjeD0iMzMxLjUiIGN5PSIzODMuMzIiIHI9IjgiIGZpbGw9IiMyZjdiZmYiLz48Y2lyY2xlIGN4PSIzMzEuNSIgY3k9IjM4My4zMiIgcj0iMTYiIGZpbGw9IiMyZjdiZmYiIG9wYWNpdHk9IjAuMTgiLz48bGluZSB4MT0iNDAwLjAiIHkxPSIxNzkuMCIgeDI9IjQwMC4wIiB5Mj0iNDIxLjAiIHN0cm9rZT0iI2UyZTlmMiIgc3Ryb2tlLXdpZHRoPSIzIi8+PGNpcmNsZSBjeD0iNDY4LjUiIGN5PSIyODIiIHI9IjQ5LjMyIiBmaWxsPSJub25lIiBzdHJva2U9IiNjM2NlZGQiIHN0cm9rZS13aWR0aD0iNSIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzY0NzQ4YiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik00NTMuNTg1NjMyIDI3MC42MDcwOGEyMC43MTQzOTk5OTk5OTk5OTggMjAuNzE0Mzk5OTk5OTk5OTk4IDAgMSAwIDI5LjgyODczNTk5OTk5OTk5NiAwIi8+PHBhdGggZD0iTTQ2OC41IDI1Ni4xMDd2MjEuNzUwMTIiLz48L2c+PGNpcmNsZSBjeD0iNDY4LjUiIGN5PSIzODMuMzIiIHI9IjgiIGZpbGw9IiNkM2RiZTYiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg1NTkuMCAxNDEuMCkgc2NhbGUoMC45MikiPjxyZWN0IHg9Ii0zMCIgeT0iLTMwIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHJ4PSIxNiIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjZGJlM2VlIiBzdHJva2Utd2lkdGg9IjIiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMxZDRlZDgiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNLTE2IC00YTIyIDIyIDAgMCAxIDMyIDAiLz48cGF0aCBkPSJNLTEwIDRhMTQgMTQgMCAwIDEgMjAgMCIvPjwvZz48Y2lyY2xlIGN4PSIwIiBjeT0iMTIiIHI9IjQiIGZpbGw9IiMxZDRlZDgiLz48L2c+PC9nPjwvc3ZnPg==",
    },
    Le = [
      "Apple",
      "Canon",
      "HP",
      "Microsoft",
      "Nothing",
      "Samsung",
      "Sony",
      "Sennheiser",
      "Prime",
      "AVATTO",
    ],
    Oe = {
      Apple:
        "data:image/webp;base64,UklGRrgQAABXRUJQVlA4WAoAAAAQAAAAxQAAagAAQUxQSMIGAAAB8FRbe95o27YtBKu5tfe+CIiBKZiDQQRFYARH8QgRNSw5KZ81jtb9ExETwP/7/3+GrIkSIBAv+HeEgAQR8wcJGABNF7cgOvlDpQB6QQH+TYSyaPgarw6N/DmQqoD0RvHnCigYwpgCCX9yVQCho38QBVvCWHTooH9MQGivMcaA/DXgqe0cY9UU4K9RA32cf/iDcyoZazGnP1bOGfO/R4AOjIukaDn5l0APsGp/g66gaPSMi/sj8t8V0C8BXsjE/xoLRSFypbWTv6O/IL96Tf5KmRfFuLirInf1msDCb/jJp3ryv6CgEuRSUL4gOvGKJ104A09rAV3lF/6zyjxFUReyE5HrCioql1W4onEliqIkoGi+FM//HTCJolvIqh+Pnthz7WyiVTm7SIwAKomKCKg5nas08TNn5qz/mVZhqf4sWLfEhYBllZgkNRETbM6xCkxDMaEkJUQT0/hKBExEPfkfiH3MIfukbWMJrcUrtZFirakkAVrOQtqpOqSqSUG1gKDQPxKoXgARSABzp4KeBuPqQe3s4zqADaTADuNqGUjGOZ3axvIBJQfj/N7gNZbPYGhtVdAafaybGxbeJgHoffz+D5tsIKf3+LCgzwbHuMwWupNBH5dDAquww7hur+zcB46dNu74Q3UkAOPzojP7uPFz1GwfH3aOKyU/41ML4l2AZ2XclN4ByTcGx7dGfzRmn2/kQs9zfM6rhbta6LirHh2g2vsLz/61kfraoF8I44vPxn0DjNu2AxTox6lR2bIYXHq8Kq/VsF96P/dtNVp+FjXmD5DXbEjdRvK8zaNMgEiOo1mB2ljkytYQWKUuvOhF47XYGIsx31LNdmyzYfM2rY27vtIxIEW2oxLsOdxnx4XWoNEOFoNVQu/YWYyP3iTQ7AvuG+oum0kBgZCterWUgLP36ogiPDsf/XB0ETvfYq9o0tvscZ+d/SbPJtSGBFoBRwHbz3ssVwhIaOmzWlQEpC60xWNSXJw978Nj3JQHXeyAYAqO8eGFHgOt2JmxIDSEdJj9vGbfx7vY79K7GwEEKRifL96NalB09j47VhsYsGcxjl9rdwk3eUBCFTSx9z6+NwoDGxwwW7MFwEqt3r/W78JdUgGxSCjGV1dpnBsbflQUkOB9trvUXaRBAUhLrrxk9lq8iCiR2j+xgUDI6vil/T54kz2CQCsOxlJIW7wXb6gwbW1Wi0o4Ny88r9Xj3Y/tuR9HO57P/YeGNzHcxaAUG21bPEgv6LOx+BFBCjszFjQKhMbi8XOtGS6XFHfpd+koQLDaMaP3NMMno1oSgM7jIxqAyDHjfW0I4EkaUOVNqLuMTaCArmO+HcD2/IwnQCcyPqkWQKk+PnktupZEOmGam5C7RBrYqQvu6VDH7L16pcsB+8NFW4zQ6J29WNTC2YNiHqimHW9S7S4/m9gFixXIXuOjYduBjW3MubDTTKhtzOFnxmwMxYDIWe7abzMOQ4kmbfbuOxxjfWG8oW9HGytWYxBq38eyrXwsxoblth+O0R7Bu1R73mWwN5KSjdnHVz7ldelDLpDVdRLu6sZtxlZspGg3ox9fO4jPxc5XNrxN+nafMUppGO90NMmXfjbNmFfr7RspbtvhToONmLBfe/5KLxt854cWeS8AvqD3QdqtehRCv1L54M0llZ4Vl8AIxwwi1Ced5DYh3OgwILSq1ievhs3aKm0xqvyZHHBUp7wA78kGvQVDO/beFKCKSi0eO7Rwn0543YcHgAIU50qE6rS+eHGEaUGxkSu9AIRWck4jAF1hh+JiJd6ITnGjQkEwDaoIrZqpqixGqgXSoYlF5cLSaRNC2aAgAK3srQREKLlv6P02JUAQAQvDtIBaAVIECpDyUtg7yFQESCBVIlPPEZDcyM5deoycGxiBxDSqAat0LBDIRiEXKgAFKNBTMhWkGr1YVjUouXFVzz26FOsAytRIsoJAUJmaCxDWJlyWs8GInNX7BKFxi94lbSXAJeqCCCjniBcCgp7Qa0sxgKdbC9q6d2CH8GW/IMwocsFrUz8Cnei9EIq+8XvVO1v7hkzjhcBpKgUXIr/qDFCW3qZxrv39W4mB5AYH1bio4OIHueg3rsrtBKnanvzSszVawC+sTXs9nq9nRRFnAct6jufYuf6Zl+T+OeFOjl/p6Uk1K99RCUoBFqAXBGyh0UIu/LkRJa02fxZ7ELSttqRzANSXIhLolUIMCAJFQyhO/GVTNRG3x3g2QItUsL+fRyuj/BOLgtV6yTKCqarEf6WpgppEwQnzf67v/0uB0c9S8Z+rTKKK01M8/1MhIJcTAf61LjoTQOFf7f/zCVZQOCDQCQAAsC4AnQEqxgBrAD5RJI9GI6GhISWzCnBwCglpbt0I7U+k/jN5z+DPxF7GeZz4regPM3+SfZj8B/Wf3H80/wZ+F3ZB8gX49/MP75+T/5d+2//LdxRqH+R9AL1W+n/5P+3eMp/dehv2C9gD+O/z//Y+m/+W/1XjlfYf8X+vHwAfyj+sf7L+z/ld9KP8z/v/8X+V3tu/Lv8P/yf7b8A38k/pf+q/tf+U/ZL5sfZN+qXsmfqGU57U269jbns48VpnmUB24A/3qeWm5c6XSyyLeeg3NVJQ24p6ki0RknzP0Ia/iTy+yOpmTW/D68KQI5YZm30+mSzHBeGt7QFERgR4HyrmMifD2TaMwjbjMZJevlhlDxlJKLDm0BrFggAxhKHVUNa9dF6Q8mkYbCEDO7A6ZEnH49v1Y8W//2HLRDDuJCUzLQkoY8zMDamFu0B7rUr2RQ1k1eQnkBPsrqNaKd5qE+PPvEwPBe68pZhvjx5huN5k6FtdLjdY5VnZ+1jbns9UAAD+/cCALN2UZv0YY/eXWth2zP4YfgitnOnVqE9OgfmJXnMwPEr5St5UugTVu4O/8jpPSwOkCTkadBfZbmn2QKECbHGejZuSiMB5Ij+2V6uESxttmAvsD+PwU/6zebCVFksJePFY+6aVSCN5Fzcu2SrVaS0jP7RpbxgWvhXEyT8zW6Ld+2b4a4IDZJQ+je8kWab8ihOroxoPwwYcSPgZXfW/2HL8r5hQk/PYDnPo604lktjcvNhHq94ZoHf9us4JqPWugRIQPsQVcvKH33ipvFK8cBV3rKvABV0dgTycO4Uae7sxdf/3DqwhWFL2aHCBdCJPYPD5wWNl3f+9tKBrG4VJ8v+cWaGHdLp2erXkNYnf1rBWS8rYcv4cH2+Zi0Ed5nt6O9hTDYdIVEdYbolURNenV+g8jmrpeia/8l2cfH6mRndBOM/Rx+MKAOsU7uFRKphyuifgk8m02yOF2kk8OpOt13MaJcKjBoF75olB6cCjNevQc1N4aQawwifEY06rcXUbMePYl3KCrKDbuueBJWIVWPRSy6FNtgoCxupkr+eKPCo97QY2nJYbCEPoexuJ80hMejxVdT9NzYUaF/bbv3FmZUZ5VojgnGAdbrmDVEFC1o2n3pwEr7IJNpDzdRn7aPCP0FpoEvCBUQ+0VJW36Lz4X9oy2OowjQK2pkT+Q4A7GUli6N8yBbH0l/FAZqxGHTRwwpX7f3TQyG/GvRyxCUO34p5E4J/l+lGyyRgeSL37tehbOdBpVHNzwShfpAVfHPJtNkiteBeyIBYGdkjL/7w1EhXHHP77q1Lk3qhIxqfjOFGFtKdVmy05HnZrxACWa1ZSgZUBF4c7DlWbO63anvMIaqiliwSBUHLgt1+N+uiuynv1RfCe1+cswhqZTDOyEFehhNZhF/xscCImf5wXLrEvtpvRF7P9/eMJeQCyxqPlb6LUg/P14geNGtKx5xWS3+VCFPgDoZHlZ/PyR7cSfCvW7rGR119xmcCA0GxwHHfw1/WKc2V3Hqlx6FoCVHweukxg1xo+LvvKRm9DsisX8KryIlvXACkRKaku90dfn94Dj4mVhcH0D2pZ7AnfBRV3wxJ77GCVNIK6l8M7/nDgAYPwvOP4anUGP9Z/8XLJqcFP6kCnciSjG1aTfVvHvAihaUZK7L3o/QTO7KXCQew4vPo5rqScGMjux4b6CdIO/xNBYI3xpLg+0t+X3IhWMZXFygTt83K+mmhfuXU43ebZ/RD/KKzIQUno8dqzCAZQEEcraDEGfqELI96c6/OhCqV/dg9H5/wsl1iKfdV9bhzL/+S3LOC8tcWN3oXAKG6BrZSKFyNLJPYv4DhUVoKGuTeS/MAT66Kvg0WQcfnSPILhf7rm+gK/xWFeY+XERTWsxu2J2DMP9urz4jnoucbys9qVwNdJesT2gQSUU2l7X7mmg/cPEdeLUuLCm/4cr++gd5qPmI/bKf0PeoY6e1cObzd3A5I22OU6VL8Q8rgIq04nKQQXseJQGM9M1aQivS1/dHbDqVLkEakIJzXZsOmP58iI+akSdHHuqRcFCrjbXb/wi5ymqAUCHoyQqg1AwTVHvakcJuMdcD1Nnl5Wbc3dclVk7/5QQE/3ctlWPAPl4g+VBMC0F0RP9+KvyLWJiabUrYStAl7JgEeXtvUy2uFIatM6O2DMQLhQJL26p1IA88RnflUCGxNbs2RQLkgvy/zfipItVi8hoCdp9a5g8zL6f+t0Ix3b/sZ+JjmcbdQ0gR2Jl01ftLRRwxpKyIXujqHlAd9ANRzHXXJjfimC5YC6R0chXw40NIGqeEVdsIWSlP5bFQ3bzVrvxtgY0noLvrhCMdE2Y5Sphr3Ojymh4/N2sBe/J1YSpMZuazTQw/c/cXLkkPuSIsJB6zy3MxX2r6DF3HTZCcasoswv2X+0+0euUMzwcJXQHa/lz/j/4GcfXegM+hnlq1Us9GcKhPAUkwYWGIZDgVPs9y3QIbrkkHKxBSCMnlBbGV028bHR1B2yJawDsFJ0datWEeWe7nt2tYt0qtrL7qcZhihaWbHXECKNZrjkgZhMv0JPQkaiKquFcw6SOZXdK1loDLyGbdw6ElySdghsevetqvC/kZAn7ibE+rJ24JxSmzavbwpOR0tOcR+LYF/zcigMWuKuAg4b/pp6vBb8YEmjsbZ8qSX26tgjetnGoRNKasAfud+qV1Ao9Q9nkngiNcnSoGf7W71ZAfPpOY7Ti/7IPcW0SL8TUXXsBq2WXowohws6qDzdnfkItXKBga4ll+y24T/9XSfnbIGCEr4zcPu38ZRNfcfRN59A8ZCNd+JmtaLPFYM9Xoqp3eAbLN93rcBqZ1lsfXqk4+3Tt+l2CX5oplsh3ZivAwkHKJtBz5++JpgoSjRWjjVmeaYGGPMgPGeiF9TmGqWsIuEiAUKllfBPpgjnZs4xlGDOKWrYhkDqCPxfsp+S+RHvCVoV6sLKjQOmgt00bK8YhQ5VQBGoKNMrz1Zs0RqY3UHYgfqSbj4nfDYNIBScP4LfBtVYTn8fiQuPXNyALrlcu+TV4+DTwesCUKbVBBITJyEUgAzv01f0Mong8fNkNOP/F+2XUM/n41vHVOOtXmJaY5UBpsAcOSdt7c5PUPItA/r7Tr8xirFs3u5Rc2qn7vok5rlqoTXkbXab5bLSvKRLLkq1TEu26HjFHHvTAF3ePSkZk6p77ydwNb/dMf+fk3l5r2KmBoQ1i/AwKE1Vuo6kv6spONv12ZNOXcG2hAVuxX7UAw2re4PonJhKOzZbKxSMBT4QLi5t7rUquexpaxKuhqyDbnYlFYa/eEIaHn2A7j+UK2OAV22fBwGWeAPX29+mMLw4AAAAAA==",
      Canon:
        "data:image/webp;base64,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",
      HP: "data:image/webp;base64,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",
      Microsoft:
        "data:image/webp;base64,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",
      Nothing:
        "data:image/webp;base64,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",
      Samsung:
        "data:image/webp;base64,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",
      Sony: "data:image/webp;base64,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",
      Sennheiser:
        "data:image/webp;base64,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",
      Prime:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNjAiIGhlaWdodD0iMTIwIiB2aWV3Qm94PSIwIDAgMzYwIDEyMCI+PHJlY3QgeD0iNiIgeT0iMTgiIHdpZHRoPSI4NCIgaGVpZ2h0PSI4NCIgcng9IjE0IiBmaWxsPSIjMWQ0ZWQ4Ii8+PHRleHQgeD0iNDgiIHk9IjgyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNTgiIGZvbnQtd2VpZ2h0PSI4MDAiIGZpbGw9IiNmZmZmZmYiPlA8L3RleHQ+PHRleHQgeD0iMTA2IiB5PSI4MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjUyIiBmb250LXdlaWdodD0iODAwIiBmaWxsPSIjMTYyMzNmIj5QcmltZTwvdGV4dD48L3N2Zz4=",
      AVATTO:
        "data:image/webp;base64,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",
    },
    je = [
      ["32 GB", 1],
      ["64 GB", 2],
      ["128 GB", 3],
      ["256 GB", 7],
      ["512 GB", 6],
      ["1 TB", 6],
      ["2 TB", 3],
      ["4 GB + 64 GB", 1],
      ["8 GB + 128 GB", 3],
      ["8 GB + 512 GB", 2],
      ["12 GB + 256 GB", 6],
      ["12 GB + 512 GB", 5],
      ["12 GB + 1 TB", 1],
      ["16 GB + 512 GB", 3],
      ["16 GB + 1 TB", 6],
      ["24 GB + 1 TB", 1],
      ["36 GB + 2 TB", 1],
      ["32 GB + 1 TB", 3],
      ["32 GB + 2 TB", 1],
    ],
    W = [
      ["10", 1],
      ["13", 2],
      ["13.8", 1],
      ["14", 2],
      ["15", 1],
      ["15.6", 1],
      ["16", 3],
      ["21.5", 1],
      ["22", 1],
      ["24", 1],
      ["27", 1],
      ["28", 1],
      ["32", 1],
      ["40", 1],
      ["43", 1],
      ["55", 1],
      ["65", 1],
      ["75", 1],
    ],
    H = [
      ["Pink", 4, "#f6b8c9"],
      ["Silver", 17, "#c9ced6"],
      ["Gray", 6, "#7d8590"],
      ["Yellow", 4, "#f5c518"],
      ["Gold", 3, "#d4af37"],
      ["Orange", 2, "#f07c1f"],
      ["Green", 3, "#2e9e5b"],
      ["Blue", 9, "#2563eb"],
      ["Red", 3, "#dc2626"],
      ["Purple", 2, "#7c3aed"],
      ["Navy", 5, "#1e2a5a"],
      ["Black", 23, "#15181d"],
      ["White", 11, "#ffffff"],
    ],
    ne = [
      [4, 22],
      [3, 55],
      [2, 55],
      [1, 55],
    ],
    ue = [
      "USB-C",
      "Thunderbolt",
      "Wi-Fi",
      "Bluetooth",
      "Face Recognition",
      "Stylus Support",
      "3.5mm Jack",
      "Fingerprint Sensor",
      "OLED",
      "Wireless Charging",
      "Full HD",
      "Dolby",
      "HDMI",
      "4K",
      "HDR",
      "Subwoofer",
      "Device",
      "Electric",
      "Gadget",
      "Exclusive",
      "Storage",
      "Full-Frame",
      "Image Stabilization",
      "Voice Assistant",
      "Noise Cancellation",
      "Heart Rate",
      "Aluminum",
      "Sleep Tracking",
      "Haptic Feedback",
      "5G",
      "Best",
      "Telephoto",
      "Titanium",
      "Foldable",
      "Zigbee",
      "Touch",
    ],
    Se =
      '<svg class="filter-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
    Ye =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>',
    De =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
    xe = (a, u, d, h, p = "") =>
      '<label class="filter-option" data-option="' +
      c(u.toLowerCase()) +
      '"><input type="checkbox" data-filter-group="' +
      c(a) +
      '" data-filter-value="' +
      c(u) +
      '">' +
      p +
      "<span>" +
      d +
      "</span>" +
      (h == null ? "" : '<span class="filter-count">' + h + "</span>") +
      "</label>",
    ye = (a, u, d) =>
      '<details class="filter-card" data-filter-card="' +
      c(a) +
      '"' +
      (d ? " open" : "") +
      "><summary><span>" +
      c(a) +
      "</span>" +
      Se +
      '</summary><div class="filter-body">' +
      u +
      "</div></details>",
    Me = (a) =>
      '<div class="filter-search"><input type="search" placeholder="Search..." data-filter-search="' +
      a +
      '" aria-label="Search...">' +
      De +
      "</div>";
  function _e(a) {
    let u = a.name,
      d = (E) => a.cards.filter((_) => _._p && E(_._p)).length,
      h =
        '<section class="filter-card"><h3 class="filter-title"><span>Categories</span></h3><div class="filter-body"><label class="filter-option"><input type="radio" name="cat-' +
        u +
        '" data-cat-radio value="" checked><span>All Products</span></label>' +
        de
          .map(
            ([E, _, le]) =>
              '<div class="cat-group" data-cat-group="' +
              c(E) +
              '"><div class="cat-row"><label class="filter-option"><input type="radio" name="cat-' +
              u +
              '" data-cat-radio value="' +
              c(E) +
              '"><span>' +
              c(E) +
              '</span><span class="filter-count paren">(' +
              d((ve) => ve.category === E) +
              ")</span></label>" +
              (le.length
                ? '<button type="button" class="cat-expand" aria-expanded="false" aria-label="Show subcategories: ' +
                  c(E) +
                  '">' +
                  Ye +
                  "</button>"
                : "") +
              "</div>" +
              (le.length
                ? '<div class="cat-subs" hidden>' +
                  le
                    .map(
                      ([ve, Ie]) =>
                        '<label class="filter-option"><input type="radio" name="cat-' +
                        u +
                        '" data-cat-radio data-sub="' +
                        c(ve) +
                        '" value="' +
                        c(E) +
                        '"><span>' +
                        c(ve) +
                        '</span><span class="filter-count paren">(' +
                        d((he) => he.sub === ve) +
                        ")</span></label>",
                    )
                    .join("") +
                  "</div>"
                : "") +
              "</div>",
          )
          .join("") +
        "</div></section>",
      p = ye(
        "Brand",
        Me("Brand") +
          '<div class="brand-grid-filters" data-filter-list="Brand">' +
          Le.map(
            (E) =>
              '<label class="brand-tile" data-option="' +
              c(E.toLowerCase()) +
              '" title="' +
              c(E) +
              '"><input type="checkbox" data-filter-group="Brand" data-filter-value="' +
              c(E) +
              '" aria-label="' +
              c(E) +
              '"><img class="brand-logo" src="' +
              Oe[E] +
              '" alt="' +
              c(E) +
              `" loading="eager" decoding="async" onerror="this.outerHTML='<span class=brand-name>` +
              c(E) +
              `</span>'">` +
              '<span class="brand-check" aria-hidden="true">✓</span></label>',
          ).join("") +
          "</div>",
        !0,
      ),
      X = ye(
        "Storage",
        '<div class="filter-scroll">' +
          je
            .map(([E]) =>
              xe(
                "Storage",
                E,
                c(E),
                d((_) => _.storages.includes(E)),
              ),
            )
            .join("") +
          "</div>",
      ),
      O = ye(
        "Display Size",
        '<div class="filter-scroll">' +
          W.map(([E]) =>
            xe(
              "Display Size",
              E,
              c(E),
              d((_) => _.displays.includes(E)),
            ),
          ).join("") +
          "</div>",
      ),
      R = ye(
        "Color",
        '<div class="filter-scroll">' +
          H.map(([E, _, le]) =>
            xe(
              "Color",
              E,
              c(E),
              d((ve) => ve.colors.includes(E)),
              '<span class="filter-swatch" style="background:' +
                le +
                '" aria-hidden="true"></span>',
            ),
          ).join("") +
          "</div>",
      ),
      z = (E) =>
        '<span class="filter-stock-dot ' + E + '" aria-hidden="true"></span>',
      ce = ye(
        "Availability",
        xe(
          "Availability",
          "In stock",
          "In stock",
          d((E) => E.inStock),
          z("in"),
        ) +
          xe(
            "Availability",
            "Low stock",
            "Low stock",
            d((E) => E.lowStock),
            z("low"),
          ) +
          xe(
            "Availability",
            "Out of stock",
            "Out of stock",
            d((E) => !E.inStock),
            z("out"),
          ),
      ),
      Be = ye(
        "Rating",
        ne
          .map(([E]) =>
            xe(
              "Rating",
              String(E),
              E + ' <span class="star" aria-hidden="true">★</span> &amp; above',
              d((_) => _.rating >= E),
            ),
          )
          .join(""),
      ),
      Q = ye(
        "Tags",
        Me("Tags") +
          '<div class="filter-scroll" data-filter-list="Tags">' +
          ue.map((E) => xe("Tags", E, c(E), null)).join("") +
          "</div>",
      );
    ((a.filters.innerHTML =
      '<div class="filters-head"><h2>Filters</h2>' +
      '<button type="button" class="close filters-close" data-filters-close aria-label="Close filters">×</button></div>' +
      h +
      p +
      X +
      O +
      R +
      ce +
      Be +
      Q +
      '<button type="button" class="filters-reset" data-filters-reset>RESET</button><a class="filters-promo" href="#/shop" aria-label="New Arrival"><img class="promo-watch a" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2Q5ZDlkNiIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2I5YmFiNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjMzE1MDZlIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjMTAxYzJhIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJzaCIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjE4IiBzdGREZXZpYXRpb249IjE4IiBmbG9vZC1jb2xvcj0iIzBmMTcyYSIgZmxvb2Qtb3BhY2l0eT0iMC4xOCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PHBhdGggZD0iTTQyMCA5MGgxNjBsMjYgMjUwSDM5NHoiIGZpbGw9InVybCgjYikiLz48cGF0aCBkPSJNMzk0IDY2MGgyMTJMNTgwIDkyMEg0MjB6IiBmaWxsPSJ1cmwoI2IpIi8+CiAgICA8ZyBmaWxsPSIjMGYxNzJhIiBvcGFjaXR5PSIuMTgiPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjcwMCIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI3NDQiIHI9IjExIi8+PGNpcmNsZSBjeD0iNTAwIiBjeT0iNzg4IiByPSIxMSIvPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjgzMiIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI4NzYiIHI9IjExIi8+PC9nPgogICAgPGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMzAwIiB5PSIzMDAiIHdpZHRoPSI0MDAiIGhlaWdodD0iNDMwIiByeD0iMTIwIiBmaWxsPSIjOGY5Mjk2Ii8+CiAgICA8cmVjdCB4PSIzMjIiIHk9IjMyMiIgd2lkdGg9IjM1NiIgaGVpZ2h0PSIzODYiIHJ4PSIxMDAiIGZpbGw9IiMwZDBmMTMiLz4KICAgIDxjbGlwUGF0aCBpZD0iYyI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiByeD0iMTAwIi8+PC9jbGlwUGF0aD4KICAgIDxnIGNsaXAtcGF0aD0idXJsKCNjKSI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiBmaWxsPSJ1cmwoI2YpIi8+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjUyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiI+MTA8L3RleHQ+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjY0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjgyIj4wOTwvdGV4dD48L2c+CiAgICA8cmVjdCB4PSI3MDAiIHk9IjQyMCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjgwIiByeD0iOSIgZmlsbD0iIzhmOTI5NiIvPjwvZz48L3N2Zz4=" alt=""><img class="promo-watch b" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2YzZDNjOCIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2UwYjNhNCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjM2EyYTMzIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjMTQwZjE0Ii8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJzaCIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjE4IiBzdGREZXZpYXRpb249IjE4IiBmbG9vZC1jb2xvcj0iIzBmMTcyYSIgZmxvb2Qtb3BhY2l0eT0iMC4xOCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PHBhdGggZD0iTTQyMCA5MGgxNjBsMjYgMjUwSDM5NHoiIGZpbGw9InVybCgjYikiLz48cGF0aCBkPSJNMzk0IDY2MGgyMTJMNTgwIDkyMEg0MjB6IiBmaWxsPSJ1cmwoI2IpIi8+CiAgICA8ZyBmaWxsPSIjMGYxNzJhIiBvcGFjaXR5PSIuMTgiPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjcwMCIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI3NDQiIHI9IjExIi8+PGNpcmNsZSBjeD0iNTAwIiBjeT0iNzg4IiByPSIxMSIvPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjgzMiIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI4NzYiIHI9IjExIi8+PC9nPgogICAgPGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMzAwIiB5PSIzMDAiIHdpZHRoPSI0MDAiIGhlaWdodD0iNDMwIiByeD0iMTIwIiBmaWxsPSIjYzk5YThhIi8+CiAgICA8cmVjdCB4PSIzMjIiIHk9IjMyMiIgd2lkdGg9IjM1NiIgaGVpZ2h0PSIzODYiIHJ4PSIxMDAiIGZpbGw9IiMwZDBmMTMiLz4KICAgIDxjbGlwUGF0aCBpZD0iYyI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiByeD0iMTAwIi8+PC9jbGlwUGF0aD4KICAgIDxnIGNsaXAtcGF0aD0idXJsKCNjKSI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiBmaWxsPSJ1cmwoI2YpIi8+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjUyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiI+MTA8L3RleHQ+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjY0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjgyIj4wOTwvdGV4dD48L2c+CiAgICA8cmVjdCB4PSI3MDAiIHk9IjQyMCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjgwIiByeD0iOSIgZmlsbD0iI2M5OWE4YSIvPjwvZz48L3N2Zz4=" alt=""><span class="promo-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3h2l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg></span><span class="promo-text">New<br>Arrival</span></a><button type="button" class="btn filters-apply" data-filters-apply></button>'),
      (a.applyBtn = a.filters.querySelector("[data-filters-apply]")),
      a.applyBtn.addEventListener("click", () =>
        a.filters.classList.remove("open"),
      ),
      a.filters
        .querySelector("[data-filters-close]")
        .addEventListener("click", () => a.filters.classList.remove("open")),
      a.filters
        .querySelector("[data-filters-reset]")
        .addEventListener("click", () => ee(a)),
      a.filters.querySelectorAll(".cat-expand").forEach((E) => {
        E.addEventListener("click", () => {
          let _ = E.closest(".cat-group")?.querySelector(".cat-subs");
          if (!_) return;
          ((_.hidden = !_.hidden),
            E.setAttribute("aria-expanded", String(!_.hidden)));
        });
      }),
      a.filters.querySelectorAll("[data-filter-search]").forEach((E) => {
        E.addEventListener("input", () => {
          let _ = E.value.trim().toLowerCase();
          a.filters
            .querySelector(
              '[data-filter-list="' + E.dataset.filterSearch + '"]',
            )
            ?.querySelectorAll("[data-option]")
            .forEach((ve) => {
              ve.hidden = !!_ && !ve.dataset.option.includes(_);
            });
        });
      }));
  }
  let ie = {};
  ["shop", "category", "subcategory"].forEach((a) => {
    let u = document.querySelector('[data-page="' + a + '"]');
    if (!u) return;
    let d = u.querySelector(".shop-layout .grid"),
      h = u.querySelector(".filters");
    if (!d || !h) return;
    let p = {
      name: a,
      el: u,
      grid: d,
      filters: h,
      cards: [...d.querySelectorAll(".product-card")],
      heading: u.querySelector(".shop-toolbar h1"),
      sort: u.querySelector(".shop-toolbar select"),
      loadMore: u.querySelector(".load-more"),
      shown: 9,
      strip: u.querySelector(".cat-strip"),
      stripKey: void 0,
      context: { category: null, sub: null },
      search: null,
    };
    if (
      ((ie[a] = p),
      _e(p),
      (p.stripMain = p.strip
        ? [...p.strip.querySelectorAll("a[data-category]")].map((O) => ({
            cat: O.dataset.category,
            img: O.querySelector("img")?.getAttribute("src") || "",
          }))
        : []),
      p.strip?.addEventListener("click", (O) => {
        let R = O.target.closest("a[data-strip-cat]");
        if (!R) return;
        (O.preventDefault(), O.stopPropagation());
        let z = R.dataset.stripCat,
          ce = R.dataset.stripSub || null,
          Be = p.context.category === z && p.context.sub === ce;
        if (Be && ce) Ue(p, z, null);
        else if (Be) Ue(p, null, null);
        else Ue(p, z, ce);
        ((p.shown = 9), r(p));
      }),
      (p.filtersBtn = u.querySelector("[data-open-filters]")),
      p.filtersBtn && !p.filtersBtn.querySelector(".filters-badge"))
    ) {
      let O = document.createElement("span");
      ((O.className = "filters-badge"),
        O.setAttribute("aria-hidden", "true"),
        p.filtersBtn.appendChild(O),
        (p.filtersBadge = O));
    }
    if (
      ((p.pill = document.createElement("div")),
      (p.pill.className = "active-filter-row"),
      (p.pill.hidden = !0),
      d.before(p.pill),
      (p.noResults = document.createElement("div")),
      (p.noResults.className = "no-results"),
      (p.noResults.hidden = !0),
      (p.noResults.innerHTML =
        '<h2>No products match these filters</h2><p>Try removing a filter, or clear them all to see the full list again.</p><button class="btn" type="button" data-clear-filters>Clear Filters</button>'),
      d.after(p.noResults),
      p.noResults
        .querySelector("[data-clear-filters]")
        .addEventListener("click", () => ee(p)),
      h.addEventListener("change", (O) => {
        let R = O.target.closest("input[type=checkbox],input[data-cat-radio]");
        if (!R) return;
        if (R.hasAttribute("data-cat-radio"))
          Ue(p, R.value || null, R.dataset.sub || null);
        if (
          ((p.shown = 9), r(p), R.dataset.filterGroup === "Color" && R.checked)
        )
          p.cards.forEach((z) => {
            if (!z.hidden)
              z.querySelector(
                '.swatch[data-color-name="' + R.dataset.filterValue + '"]',
              )?.click();
          });
      }),
      p.sort?.addEventListener("change", () => r(p)),
      !window.PrimeShopView)
    ) {
      let O = [
          ["compact", "Compact view", 4, !0],
          ["standard", "Standard view", 3, !0],
          ["large", "Large view", 2, !1],
          ["list", "List view", 0, !1],
        ],
        R = (Q, E) => {
          if (Q === 0)
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>';
          let _ = Q === 4 ? 3.2 : Q === 3 ? 4.6 : 7.2,
            le = Q === 4 ? 1.6 : Q === 3 ? 1.7 : 2.4,
            ve = (24 - (Q * _ + (Q - 1) * le)) / 2,
            Ie = "";
          for (let he = 0; he < Q; he++)
            for (let at = 0; at < Q; at++)
              Ie +=
                '<rect x="' +
                (ve + at * (_ + le)).toFixed(1) +
                '" y="' +
                (ve + he * (_ + le)).toFixed(1) +
                '" width="' +
                _ +
                '" height="' +
                _ +
                '" rx="' +
                (E ? 0.7 : 1.2) +
                '"/>';
          return (
            '<svg viewBox="0 0 24 24" ' +
            (E
              ? 'fill="currentColor"'
              : 'fill="none" stroke="currentColor" stroke-width="1.7"') +
            ' aria-hidden="true">' +
            Ie +
            "</svg>"
          );
        },
        z = "standard",
        ce = (Q) => {
          if (!O.some((E) => E[0] === Q)) return;
          ((z = Q),
            document
              .querySelectorAll(".shop-layout .grid.grid-3")
              .forEach((E) => {
                ((E.dataset.view = Q),
                  E.classList.toggle("list-view", Q === "list"));
              }),
            document.querySelectorAll("[data-view-option]").forEach((E) => {
              let _ = E.dataset.viewOption === Q;
              (E.classList.toggle("active", _),
                E.setAttribute("aria-pressed", String(_)));
            }));
        },
        Be = (Q) => {
          if (!Q) return;
          (Q.classList.add("view-toggle"),
            Q.setAttribute("role", "group"),
            Q.setAttribute("aria-label", "Product view"),
            (Q.innerHTML = O.map(
              ([E, _, le, ve]) =>
                '<button type="button" data-view-option="' +
                E +
                '" aria-label="' +
                _ +
                '" title="' +
                _ +
                '" aria-pressed="' +
                String(E === z) +
                '">' +
                R(le, ve) +
                "</button>",
            ).join("")),
            Q.querySelectorAll("[data-view-option]").forEach((E) =>
              E.addEventListener("click", () => ce(E.dataset.viewOption)),
            ),
            ce(z));
        };
      window.PrimeShopView = { mount: Be, apply: ce, get: () => z };
    }
    let X = [...u.querySelectorAll(".shop-toolbar button")].find(
      (O) => !O.hasAttribute("data-open-filters"),
    )?.parentElement;
    (window.PrimeShopView.mount(X),
      (d.dataset.view = window.PrimeShopView.get()),
      p.loadMore?.querySelector("button")?.addEventListener("click", () => {
        ((p.shown += 9), r(p));
      }));
  });
  function Ve(a) {
    a.filters.querySelectorAll(".cat-group").forEach((u) => {
      let d = u.dataset.catGroup === a.context.category,
        h = u.querySelector(".cat-subs");
      if (h) h.hidden = !d;
      u.querySelector(".cat-expand")?.setAttribute("aria-expanded", String(d));
    });
  }
  function et(a) {
    let u = a.el.querySelector(".category-banner");
    if (!u) return;
    let d = u.querySelector("h2");
    if (d)
      d.textContent = a.context.sub || a.context.category || "All Products";
    let h = u.querySelector("img");
    if (h && a.context.category && Y[a.context.category])
      h.src = Y[a.context.category];
  }
  function Ke(a, u) {
    return [
      ...a.filters.querySelectorAll(
        'input[data-filter-group="' + u + '"]:checked',
      ),
    ].map((d) => d.dataset.filterValue);
  }
  function Re(a, u) {
    let d = u._p;
    if (!d) return !0;
    if (a.search && !a.search.cards.has(u)) return !1;
    if (a.context.sub && d.sub !== a.context.sub) return !1;
    if (a.context.category && d.category !== a.context.category) return !1;
    let h = (p, X) => {
      let O = Ke(a, p);
      return !O.length || X(O);
    };
    return (
      h("Brand", (p) => p.includes(d.brand)) &&
      h("Storage", (p) => p.some((X) => d.storages.includes(X))) &&
      h("Display Size", (p) => p.some((X) => d.displays.includes(X))) &&
      h("Color", (p) => p.some((X) => d.colors.includes(X))) &&
      h("Availability", (p) =>
        p.some((X) =>
          X === "In stock"
            ? d.inStock
            : X === "Low stock"
              ? d.lowStock
              : !d.inStock,
        ),
      ) &&
      h("Tags", (p) => p.some((X) => d.tags.includes(X))) &&
      h(
        "Rating",
        (p) => d.rating >= Math.min(...p.map((X) => parseFloat(X) || 0)),
      )
    );
  }
  function tt(a) {
    let u = a.sort?.value || "Featured",
      d =
        {
          "Price - Low to High": (h, p) =>
            h._p.price - p._p.price || h._p.idx - p._p.idx,
          "Price - High to Low": (h, p) =>
            p._p.price - h._p.price || h._p.idx - p._p.idx,
          "Name (A-Z)": (h, p) =>
            h._p.title.localeCompare(p._p.title) || h._p.idx - p._p.idx,
          "Newest Arrivals": (h, p) =>
            p._p.isNew - h._p.isNew || h._p.idx - p._p.idx,
        }[u] ||
        (a.search
          ? (h, p) =>
              (a.search.order.get(h) ?? Number.MAX_SAFE_INTEGER) -
                (a.search.order.get(p) ?? Number.MAX_SAFE_INTEGER) ||
              h._p.idx - p._p.idx
          : (h, p) => h._p.idx - p._p.idx);
    return (
      [...a.cards].sort(d).forEach((h) => a.grid.appendChild(h)),
      [...a.grid.querySelectorAll(".product-card")]
    );
  }
  function He(a) {
    let u = [];
    if (a.search)
      u.push({
        label: "“" + a.search.query + "”",
        clear: () => {
          a.search = null;
        },
      });
    if (a.context.sub)
      u.push({
        label: a.context.sub,
        clear: () => Ue(a, a.context.category, null),
      });
    else if (a.context.category && a.name === "shop")
      u.push({ label: a.context.category, clear: () => Ue(a, null, null) });
    return (
      [
        "Brand",
        "Storage",
        "Display Size",
        "Color",
        "Availability",
        "Rating",
        "Tags",
      ].forEach((d) => {
        a.filters
          .querySelectorAll('input[data-filter-group="' + d + '"]:checked')
          .forEach((h) => {
            let p = h.dataset.filterValue;
            u.push({
              label:
                d === "Rating"
                  ? p + " ★ & above"
                  : d === "Display Size"
                    ? p + "″"
                    : p,
              clear: () => {
                h.checked = !1;
              },
            });
          });
      }),
      u
    );
  }
  function Ue(a, u, d) {
    ((a.context = { category: u || null, sub: d || null }),
      a.filters.querySelectorAll("input[data-cat-radio]").forEach((h) => {
        h.checked = d
          ? h.dataset.sub === d && h.value === u
          : u
            ? !h.dataset.sub && h.value === u
            : h.value === "";
      }),
      Ve(a),
      F(a),
      et(a));
  }
  function r(a) {
    let u = tt(a),
      d = u.filter((R) => Re(a, R));
    (u.forEach((R) => (R.hidden = !0)),
      d.slice(0, a.shown).forEach((R) => (R.hidden = !1)));
    let h = d.length,
      p = Math.min(a.shown, h),
      X = a.search
        ? "Search results"
        : a.context.sub || a.context.category || "All Products";
    if (a.heading)
      ((a.heading.textContent = X + " - " + h + (h === 1 ? " item" : " items")),
        (a.heading.dataset.shopTitle = X),
        (a.heading.dataset.shopTotal = h));
    if (((a.noResults.hidden = h > 0), (a.grid.hidden = h === 0), a.loadMore)) {
      a.loadMore.hidden = h === 0;
      let R = a.loadMore.querySelector("p");
      if (R) R.textContent = "Showing " + p + " of " + h + " results";
      let z = a.loadMore.querySelector("progress");
      if (z) ((z.max = Math.max(h, 1)), (z.value = p));
      let ce = a.loadMore.querySelector("button");
      if (ce) ce.hidden = p >= h;
    }
    if (a.applyBtn)
      a.applyBtn.textContent = "Show " + h + (h === 1 ? " result" : " results");
    let O = He(a);
    if (
      (a.filtersBtn?.classList.toggle("has-filters", O.length > 0),
      a.filtersBadge)
    )
      a.filtersBadge.textContent = O.length || "";
    ((a.pill.hidden = !O.length),
      (a.pill.innerHTML = O.length
        ? '<button type="button" class="clear-filters">Clear Filters</button>' +
          O.map(
            (R) =>
              '<span class="active-filter">' +
              c(R.label) +
              '<button type="button" aria-label="Remove filter: ' +
              c(R.label) +
              '">×</button></span>',
          ).join("")
        : ""),
      a.pill
        .querySelector(".clear-filters")
        ?.addEventListener("click", () => ee(a)),
      a.pill.querySelectorAll(".active-filter button").forEach((R, z) => {
        R.addEventListener("click", () => {
          (O[z].clear(), (a.shown = 9), r(a));
        });
      }),
      w(a),
      v(a));
  }
  function w(a) {
    if (!a.strip) return;
    let u = de.find(([p]) => p === a.context.category),
      d = u ? u[2] : [],
      h = d.length ? a.context.category : "";
    if (a.stripKey !== h) {
      a.stripKey = h;
      let p = "#/" + a.name,
        X = (O, R, z, ce) =>
          '<a href="' +
          p +
          '" data-strip-cat="' +
          c(O) +
          '"' +
          (R
            ? ' data-strip-sub="' + c(R) + '" data-subcategory="' + c(R) + '"'
            : ' data-category="' + c(O) + '"') +
          '><img src="' +
          c(z) +
          '" alt=""><span>' +
          c(ce) +
          "</span></a>";
      ((a.strip.innerHTML = h
        ? d
            .map(([O]) =>
              X(a.context.category, O, P[O] || Y[a.context.category] || "", O),
            )
            .join("")
        : a.stripMain
            .map((O) => X(O.cat, null, O.img || Y[O.cat] || "", O.cat))
            .join("")),
        (a.strip.scrollLeft = 0),
        a.strip.dispatchEvent(new Event("scroll")));
    }
    a.strip.querySelectorAll("a[data-strip-cat]").forEach((p) => {
      let X =
        p.dataset.stripCat === a.context.category &&
        (p.dataset.stripSub || null) === a.context.sub;
      if ((p.classList.toggle("active", X), X))
        p.setAttribute("aria-current", "true");
      else p.removeAttribute("aria-current");
    });
  }
  function v(a) {
    (a.el
      .querySelectorAll('.chips:not(.cat-strip) a[href="#/category"]')
      .forEach((u) => {
        u.classList.toggle(
          "active",
          !!a.context.category &&
            a.context.category === oe(u)?.cat &&
            !oe(u)?.sub,
        );
      }),
      a.el
        .querySelectorAll('.chips:not(.cat-strip) a[href="#/subcategory"]')
        .forEach((u) => {
          u.classList.toggle(
            "active",
            !!a.context.sub && oe(u)?.sub === a.context.sub,
          );
        }));
  }
  function F(a) {
    let d = [...a.el.querySelectorAll(".chips")].find((p) =>
      p.querySelector('a[href="#/subcategory"]'),
    );
    if (!d) return;
    let h = (de.find(([p]) => p === a.context.category)?.[2] || []).map(
      ([p]) => p,
    );
    ((d.hidden = !h.length),
      (d.innerHTML = h
        .map(
          (p) =>
            '<a href="#/subcategory" data-subcategory="' +
            c(p) +
            '">' +
            c(p) +
            "</a>",
        )
        .join("")));
  }
  function D(a, u, d) {
    if (
      ((a.search = null),
      a.filters.querySelectorAll("input[type=checkbox]").forEach((h) => {
        h.checked = !1;
      }),
      a.filters.querySelectorAll("[data-filter-search]").forEach((h) => {
        ((h.value = ""),
          a.filters
            .querySelector(
              '[data-filter-list="' + h.dataset.filterSearch + '"]',
            )
            ?.querySelectorAll("[data-option]")
            .forEach((p) => {
              p.hidden = !1;
            }));
      }),
      Ue(a, u, d),
      a.sort)
    )
      a.sort.value = "Featured";
    ((a.shown = 9), r(a));
  }
  function ee(a) {
    D(
      a,
      a.name === "shop" ? null : a.context.category,
      a.name === "subcategory" ? a.context.sub : null,
    );
  }
  function oe(a) {
    if (a.dataset.subcategory) return I[a.dataset.subcategory] || null;
    if (a.dataset.category) return I[a.dataset.category] || null;
    let u = (a.querySelector("b")?.textContent || a.textContent)
      .replace(/\s+/g, " ")
      .replace(/›/g, "")
      .replace(/\(\d+\)\s*$/, "")
      .replace(/\d+\s*items$/i, "")
      .trim();
    return I[u] || null;
  }
  if (
    (document.addEventListener("click", (a) => {
      let u = a.target.closest('a[href="#/category"],a[href="#/subcategory"]');
      if (!u) return;
      let d = oe(u);
      if (!d) return;
      if (u.getAttribute("href") === "#/subcategory") {
        if (ie.subcategory) D(ie.subcategory, d.cat, d.sub || null);
      } else if (ie.category) D(ie.category, d.cat, null);
    }),
    (window.PrimeShopSearch = {
      show(a, u) {
        let d = ie.shop;
        if (!d || !u.length) return !1;
        return (
          D(d, null, null),
          (d.search = {
            query: a,
            cards: new Set(u),
            order: new Map(u.map((h, p) => [h, p])),
          }),
          (d.shown = Math.max(9, u.length)),
          r(d),
          !0
        );
      },
    }),
    ie.shop)
  )
    r(ie.shop);
  if (ie.category) D(ie.category, "Computers & Accessories", null);
  if (ie.subcategory) D(ie.subcategory, "Computers & Accessories", "Laptops");
})();
(function () {
  let e = document.querySelector("#quickView");
  if (!e) return;
  let s = {
      image: e.querySelector("[data-qv-image]"),
      badge: e.querySelector("[data-qv-badge]"),
      category: e.querySelector("[data-qv-category]"),
      title: e.querySelector("[data-qv-title]"),
      rating: e.querySelector("[data-qv-rating]"),
      price: e.querySelector("[data-qv-price]"),
      oldPrice: e.querySelector("[data-qv-old-price]"),
      colorName: e.querySelector("[data-qv-color-name]"),
      swatches: e.querySelector("[data-qv-swatches]"),
      variant: e.querySelector("[data-qv-variant]"),
      stock: e.querySelector("[data-qv-stock]"),
      addCart: e.querySelector("[data-qv-add-cart]"),
      buy: e.querySelector("[data-qv-buy]"),
      notify: e.querySelector("[data-qv-notify]"),
      fullProduct: e.querySelector("[data-qv-full-product]"),
      qty: e.querySelector(".qv-actions .qty"),
      qtyInput: e.querySelector(".qty input"),
    },
    l = null,
    c = null,
    f = () => window.matchMedia("(hover:hover) and (pointer:fine)").matches,
    S = (r) =>
      r.dataset.lastPointer === "touch" ||
      (!r.dataset.lastPointer && window.matchMedia("(hover:none)").matches),
    q = (r) =>
      r.querySelector(".product-info h1")?.textContent.trim() ||
      r.querySelector("h3")?.textContent.trim() ||
      "Product",
    L = (r) => r.querySelector(".swatch.active"),
    b =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
    T =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>',
    A = document.querySelector("#notifyView"),
    V = new Map(),
    Y = new Map(),
    I = "stock",
    te = () => (I === "price" ? Y : V),
    ge = (r) => {
      if (r.classList?.contains("is-color-out-selected"))
        return (
          r.dataset.variantLabel ||
          r.dataset.selectedColor ||
          r.querySelector("[data-pd-color].active")?.dataset.pdColor ||
          ""
        );
      return "";
    },
    j = (r) => {
      let w =
          r._p?.stockKey ||
          q(r) +
            "|" +
            (r
              .querySelector(".pd-price strong,.price strong")
              ?.textContent.trim() || ""),
        v = ge(r);
      return v ? w + "|" + v : w;
    },
    x = null,
    J = null,
    re = "",
    Ee = (r) =>
      (r._p?.stockKey || q(r) + "|pd") +
      (r.dataset?.variantLabel ? "|" + r.dataset.variantLabel : ""),
    be = (r) => (I === "price" ? Ee(r) : j(r)),
    t = (r) =>
      r._p?.price ||
      parseFloat(
        (
          r.querySelector("[data-pd-price],.price strong")?.textContent || ""
        ).replace(/[^0-9.]/g, ""),
      ) ||
      0,
    C = (r) =>
      "EGP " +
      Number(r || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    n = {
      phone: A?.querySelector('input[name="whatsapp"]'),
      email: A?.querySelector('input[name="email"]'),
      browser: A?.querySelector("[data-notify-browser]"),
      browserNote: A?.querySelector("[data-notify-browser-note]"),
      error: A?.querySelector("[data-notify-error]"),
      badge: A?.querySelector("[data-notify-badge]"),
      title: A?.querySelector("#notifyTitle"),
      copy: A?.querySelector("[data-notify-copy]"),
      submitLabel: A?.querySelector("[data-notify-submit-label]"),
      targetWrap: A?.querySelector("[data-notify-target]"),
      target: A?.querySelector('input[name="target"]'),
      current: A?.querySelector("[data-notify-current]"),
      hint: A?.querySelector("[data-notify-hint]"),
      submit: A?.querySelector(".notify-submit"),
    },
    g = {};
  A?.querySelectorAll("[data-notify-switch]").forEach(
    (r) => (g[r.dataset.notifySwitch] = r),
  );
  let N = { phone: "", email: "" },
    U = (r) => g[r]?.getAttribute("aria-checked") === "true",
    de = () => U("browser"),
    P = !1,
    Le = 0,
    Oe = () =>
      "Notification" in window &&
      typeof Notification.requestPermission === "function",
    je = () => Oe() && Notification.permission === "granted",
    W = {
      waiting: "Waiting for your browser to ask you…",
      ok: "Notifications are allowed in this browser.",
      denied:
        "Notifications are blocked for this site, so this switch stayed off. Allow notifications in your browser settings, then turn it on again.",
      dismissed:
        "You didn’t allow notifications, so this switch stayed off. Turn it on again whenever you’re ready.",
      unsupported:
        "This browser can’t show notifications for this site, so this switch stayed off. WhatsApp or email will still reach you.",
    };
  function H(r, w) {
    let v = n.browserNote;
    if (!v) return;
    ((v.textContent = r || ""),
      (v.className = "notify-browser-note" + (w ? " is-" + w : "")),
      (v.hidden = !r));
  }
  async function ne(r) {
    if (P) return;
    if (!Oe()) {
      (r.setAttribute("aria-checked", "false"),
        H(W.unsupported, "blocked"),
        ue());
      return;
    }
    if (Notification.permission === "granted") {
      (r.setAttribute("aria-checked", "true"), H(W.ok, "ok"), ue());
      return;
    }
    let w = x,
      v = ++Le;
    ((P = !0),
      (r.disabled = !0),
      r.setAttribute("aria-busy", "true"),
      H(W.waiting),
      ue());
    let F = null;
    try {
      F = await new Promise((D, ee) => {
        let oe = Notification.requestPermission((a) => D(a));
        if (oe && typeof oe.then === "function") oe.then(D, ee);
      });
    } catch (D) {
      F = null;
    }
    if (v !== Le) return;
    if (
      ((P = !1), (r.disabled = !1), r.removeAttribute("aria-busy"), x !== w)
    ) {
      ue();
      return;
    }
    if (F === "granted")
      (r.setAttribute("aria-checked", "true"), H(W.ok, "ok"));
    else
      (r.setAttribute("aria-checked", "false"),
        H(
          F === "denied"
            ? W.denied
            : F === "default"
              ? W.dismissed
              : W.unsupported,
          "blocked",
        ));
    ue();
  }
  function ue() {
    let r = { whatsapp: U("whatsapp"), email: U("email"), browser: de() };
    if (n.phone) n.phone.disabled = !r.whatsapp;
    if (n.email) n.email.disabled = !r.email;
    A?.querySelectorAll("[data-notify-channel]").forEach((v) => {
      (v.classList.toggle("is-active", !!r[v.dataset.notifyChannel]),
        v.classList.toggle("is-off", !r[v.dataset.notifyChannel]));
    });
    let w = !r.whatsapp && !r.email && !r.browser;
    if (n.submit) n.submit.disabled = w || P;
    if (n.hint) n.hint.hidden = !w;
  }
  function Se(r, w) {
    if (n.error) ((n.error.textContent = r || ""), (n.error.hidden = !r));
    if (
      ([n.phone, n.email].forEach((v) => v?.removeAttribute("aria-invalid")),
      r && w)
    )
      (w.setAttribute("aria-invalid", "true"), w.focus());
  }
  function Ye(r, w) {
    if ((Le++, (P = !1), g.browser))
      ((g.browser.disabled = !1), g.browser.removeAttribute("aria-busy"));
    if (n.phone) n.phone.value = r?.phone || "";
    if (n.email) n.email.value = r?.email || "";
    (g.whatsapp?.setAttribute("aria-checked", String(w ? !!r?.phone : !0)),
      g.email?.setAttribute("aria-checked", String(w ? !!r?.email : !0)),
      g.browser?.setAttribute(
        "aria-checked",
        r?.browser && je() ? "true" : "false",
      ),
      H(""),
      Se(""),
      ue());
  }
  let De = () => [n.phone, n.email].find((r) => r && !r.disabled);
  function xe(r, w, v) {
    let F = V.has(v || w);
    if (
      (r.classList.toggle("is-set", F), F && r.classList.contains("pd-notify"))
    )
      r.classList.remove("anim-bell");
    ((r.innerHTML =
      (F ? T : b) +
      (F
        ? "<span>Alert Set</span>"
        : r.classList.contains("pd-notify-sm") ||
            r.classList.contains("color-notify")
          ? '<span class="notify-label-long">Notify me when available</span><span class="notify-label-short">Notify me</span>'
          : "<span>Notify me when available</span>")),
      r.setAttribute(
        "aria-label",
        (F ? "Notification set for " : "Notify me when available: ") + w,
      ));
  }
  function ye() {
    (document.querySelectorAll("[data-price-alert]").forEach((r) => {
      let w = r.closest(".product-card");
      if (!w) return;
      let v = Y.has(Ee(w));
      (r.classList.toggle("is-set", v),
        r.classList.toggle("active", v),
        r.setAttribute("aria-pressed", String(v)),
        r.setAttribute(
          "aria-label",
          (v ? "Price alert set for " : "Price drop alert: ") + q(w),
        ),
        (r.title = v ? "Price alert set" : "Price drop alert"));
    }),
      document.querySelectorAll("[data-pd-price-alert]").forEach((r) => {
        let w = r.closest("[data-page]");
        if (!w) return;
        let v = Y.has(Ee(w));
        (r.classList.toggle("is-set", v),
          r.setAttribute("aria-pressed", String(v)));
        let F = r.querySelector("span");
        if (F) F.textContent = v ? "Price alert set" : "Price drop alert";
      }));
  }
  function Me() {
    if (
      (document.querySelectorAll("[data-notify]").forEach((r) => {
        let w = r.closest(".product-card") || r.closest("[data-page]");
        if (w) xe(r, q(w), j(w));
      }),
      s.notify && l)
    )
      xe(s.notify, q(l), j(l));
    ye();
  }
  function _e() {
    if (!A || !x) return;
    let r = q(x),
      w = be(x),
      v = te().has(w);
    if (
      ((A.querySelector("[data-notify-form-wrap]").hidden = v),
      (A.querySelector("[data-notify-done]").hidden = !v),
      v)
    ) {
      let F = te().get(w),
        D = [];
      if (F.phone) D.push("on WhatsApp at " + F.phone);
      if (F.email) D.push("by email at " + F.email);
      if (F.browser) D.push("in this browser");
      let ee =
        D.length > 1
          ? D.slice(0, -1).join(", ") + " and " + D[D.length - 1]
          : D[0];
      A.querySelector("[data-notify-done-copy]").textContent =
        I === "price"
          ? "We will notify you " +
            ee +
            " as soon as " +
            r +
            " drops to " +
            C(F.target) +
            " or below."
          : "We will notify you " +
            ee +
            " as soon as " +
            r +
            (re ? " in " + re : "") +
            " is back in stock.";
    }
  }
  function ie(r, w, v) {
    if (!A || !r) return;
    ((I = v === "price" ? "price" : "stock"),
      (x = r),
      (J = w || document.activeElement),
      (re = ge(r)));
    let F = q(r),
      D = r.querySelector(".price strong")?.textContent.trim();
    A.querySelector("[data-notify-product]").textContent = [F, re, D]
      .filter(Boolean)
      .join(" · ");
    let ee = A.querySelector("[data-notify-image]"),
      oe =
        r.querySelector(".img-primary")?.getAttribute("src") ||
        r.querySelector(".main-image")?.getAttribute("src");
    if (ee && oe) ee.src = oe;
    let a = I === "price";
    if (n.badge)
      ((n.badge.textContent = a ? "PRICE DROP" : "OUT OF STOCK"),
        n.badge.classList.toggle("is-price", a));
    if (n.title)
      n.title.textContent = a ? "Price drop alert" : "Notify me when available";
    if (n.copy)
      n.copy.textContent = a
        ? "Choose how we should tell you when the price drops. Pick one, or as many as you like."
        : "Choose how we should tell you when this product is back in stock. Pick one, or as many as you like.";
    if (n.submitLabel)
      n.submitLabel.textContent = a
        ? "Set price alert"
        : "Notify me when available";
    let u = te().get(be(r));
    if (n.targetWrap) n.targetWrap.hidden = !a;
    if (a && n.target) {
      let h = t(r);
      if (
        ((n.target.value = u?.target ?? Math.max(1, Math.round(h * 0.9))),
        n.target.removeAttribute("aria-invalid"),
        n.current)
      )
        n.current.textContent = "Now " + C(h);
    }
    (Ye(u || N, !!u),
      _e(),
      A.classList.add("open"),
      document.body.classList.add("modal-open"));
    let d = De();
    if (d && !u && f()) d.focus({ preventScroll: !0 });
    else A.querySelector("[data-close-notify]")?.focus({ preventScroll: !0 });
  }
  function Ve() {
    if (!A?.classList.contains("open")) return;
    if (
      (A.classList.remove("open"),
      !e.classList.contains("open") &&
        !document.querySelector("#multiSelect.open"))
    )
      document.body.classList.remove("modal-open");
    if (J && document.contains(J)) J.focus({ preventScroll: !0 });
  }
  if (
    (document.querySelectorAll("[data-notify]").forEach((r) => {
      r.addEventListener("click", (w) => {
        (w.preventDefault(),
          w.stopPropagation(),
          ie(r.closest(".product-card") || r.closest("[data-page]"), r));
      });
    }),
    s.notify?.addEventListener("click", () => ie(l, s.notify)),
    A?.querySelectorAll("[data-close-notify]").forEach((r) =>
      r.addEventListener("click", Ve),
    ),
    A?.addEventListener("click", (r) => {
      if (r.target === A) Ve();
    }),
    [n.phone, n.email].forEach((r) =>
      r?.addEventListener("input", () => {
        (Se(""), ue());
      }),
    ),
    Object.entries(g).forEach(([r, w]) =>
      w.addEventListener("click", () => {
        let v = !U(r);
        if ((Se(""), r === "browser" && v)) {
          ne(w);
          return;
        }
        if (r === "browser") H("");
        if (
          (w.setAttribute("aria-checked", String(v)),
          ue(),
          v && r !== "browser")
        ) {
          let F = r === "whatsapp" ? n.phone : n.email;
          if (F && !F.value.trim()) F.focus({ preventScroll: !0 });
        }
      }),
    ),
    A?.querySelector("[data-notify-form]")?.addEventListener("submit", (r) => {
      if ((r.preventDefault(), !x)) return;
      if (de() && !je()) {
        (g.browser?.setAttribute("aria-checked", "false"),
          H(Oe() ? W.denied : W.unsupported, "blocked"),
          ue(),
          g.browser?.focus({ preventScroll: !0 }));
        return;
      }
      let w = U("whatsapp") ? n.phone.value.trim() : "",
        v = U("email") ? n.email.value.trim() : "",
        F = de();
      if (!U("whatsapp") && !U("email") && !F) {
        (Se(
          "Choose at least one way to be notified: WhatsApp, email, or browser notifications.",
        ),
          g.whatsapp?.focus({ preventScroll: !0 }));
        return;
      }
      let D = w.replace(/\D/g, "");
      if (w && (!/^\+?[\d\s()-]+$/.test(w) || D.length < 8 || D.length > 15)) {
        Se("Please enter a valid WhatsApp number.", n.phone);
        return;
      }
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        Se("Please enter a valid email address.", n.email);
        return;
      }
      if (!w && !v && !F) {
        Se("Please fill in at least one of the channels you turned on.", De());
        return;
      }
      let ee = null;
      if (I === "price") {
        ee = parseFloat(n.target?.value);
        let oe = t(x);
        if (!ee || ee <= 0) {
          Se("Please enter the price you are waiting for.", n.target);
          return;
        }
        if (oe && ee >= oe) {
          Se(
            "Enter a price below the current price (" + C(oe) + ").",
            n.target,
          );
          return;
        }
      }
      (te().set(
        be(x),
        I === "price"
          ? { phone: w, email: v, browser: F, target: ee }
          : { phone: w, email: v, browser: F },
      ),
        (N = { phone: w || N.phone, email: v || N.email }),
        Me(),
        _e(),
        A.querySelector("[data-notify-done] [data-close-notify]")?.focus({
          preventScroll: !0,
        }));
    }),
    A?.querySelector("[data-notify-remove]")?.addEventListener("click", () => {
      if (!x) return;
      (te().delete(be(x)),
        Me(),
        _e(),
        ue(),
        (De() || g.whatsapp)?.focus({ preventScroll: !0 }));
    }),
    document.addEventListener(
      "keydown",
      (r) => {
        if (r.key === "Escape" && A?.classList.contains("open"))
          (r.stopPropagation(), Ve());
      },
      !0,
    ),
    s.stock && !e.querySelector(".qv-stock-bar"))
  ) {
    let r = document.createElement("div");
    ((r.className = "qv-stock-bar"),
      r.setAttribute("aria-hidden", "true"),
      (r.innerHTML = "<b></b>"),
      (r.hidden = !0),
      s.stock.after(r),
      (s.stockBar = r));
  }
  Me();
  function et(r, w) {
    if (!r) return;
    let v = document.createElement("div");
    if (((v.className = "product-card is-color-out-selected"), r.variant))
      v.dataset.variantLabel = r.variant;
    v._p = { stockKey: r.stockKey || r.id, price: r.price };
    let F = document.createElement("h3");
    F.textContent = r.title || "Product";
    let D = document.createElement("div");
    D.className = "price";
    let ee = document.createElement("strong");
    if (
      ((ee.textContent = C(r.price)),
      D.appendChild(ee),
      v.append(F, D),
      r.image)
    ) {
      let oe = document.createElement("img");
      ((oe.className = "img-primary"),
        (oe.src = r.image),
        (oe.alt = ""),
        v.appendChild(oe));
    }
    ie(v, w);
  }
  window.PrimeNotify = {
    sync: Me,
    openVariant: et,
    openPrice: (r, w) => ie(r, w, "price"),
    hasPrice: (r) => !!r && Y.has(Ee(r)),
    hasStock: (r) => !!r && V.has(j(r)),
  };
  function Ke(r, w) {
    if (((w = w || L(r) || r.querySelector(".swatch")), s.image)) {
      let oe = w?.dataset.image || r.querySelector(".img-primary")?.src;
      if (oe) s.image.src = oe;
      s.image.alt = w ? q(r) + " — " + w.dataset.colorName : q(r);
    }
    if (s.colorName) s.colorName.textContent = w?.dataset.colorName || "—";
    if (s.variant) {
      let oe = e.querySelector(".pills button.active")?.textContent.trim();
      s.variant.textContent = [w?.dataset.colorName, oe]
        .filter(Boolean)
        .join(" • ");
    }
    s.swatches?.querySelectorAll(".swatch").forEach((oe) => {
      let a = !!w && oe.dataset.colorName === w.dataset.colorName;
      (oe.classList.toggle("active", a),
        oe.setAttribute("aria-pressed", String(a)));
    });
    let v = r.classList.contains("is-out-of-stock"),
      F = !v && !!w?.dataset.colorOut,
      D = v || F,
      ee = !D && !!r._p?.lowStock;
    if (s.stock)
      ((s.stock.textContent = D
        ? "Out of stock"
        : ee
          ? "Low stock · " + r._p.stock + " left"
          : "In stock"),
        s.stock.classList.toggle("out", D),
        s.stock.classList.toggle("low", ee));
    if (s.stockBar) {
      if (((s.stockBar.hidden = !ee), ee))
        s.stockBar.firstElementChild.style.width =
          Math.min(90, (r._p?.stock || 0) * 12) + "%";
    }
    if (
      ([s.qty, s.addCart, s.buy].forEach((oe) => {
        if (oe) oe.hidden = D;
      }),
      s.notify)
    ) {
      if (((s.notify.hidden = !D), D)) xe(s.notify, q(r), j(r));
    }
    if (s.qtyInput && !D)
      s.qtyInput.max =
        Number.isFinite(r._p?.stock) && r._p.stock > 0 ? r._p.stock : 99;
  }
  function Re(r, w) {
    if (!r || !w) return;
    let v = r.querySelector(".img-primary"),
      F = r.querySelector(".img-alt");
    if (
      (r.querySelectorAll(".swatch").forEach((D) => {
        (D.classList.remove("active"), D.setAttribute("aria-pressed", "false"));
      }),
      w.classList.add("active"),
      w.setAttribute("aria-pressed", "true"),
      (r.dataset.selectedColor = w.dataset.colorName || ""),
      r.classList.toggle("is-color-out-selected", !!w.dataset.colorOut),
      Me(),
      v && w.dataset.image)
    )
      ((v.src = w.dataset.image),
        (v.alt = q(r) + " — " + w.dataset.colorName),
        v.classList.remove("color-zoom"),
        v.offsetWidth,
        v.classList.add("color-zoom"));
    if (F && w.dataset.imageAlt) F.src = w.dataset.imageAlt;
    if (
      (r.classList.add("show-front"), l === r && e.classList.contains("open"))
    )
      Ke(r, w);
  }
  function tt(r, w, v) {
    if (!r) return;
    if (
      ((l = r),
      (c = v || document.activeElement),
      (w = w || L(r) || r.querySelector(".swatch")),
      w && !w.classList.contains("active"))
    )
      Re(r, w);
    if (s.title) s.title.textContent = q(r);
    if (
      (s.fullProduct?.setAttribute("aria-label", "View full product: " + q(r)),
      s.category)
    )
      s.category.textContent =
        r.querySelector(".meta span")?.textContent.trim() || "";
    if (s.rating) {
      let D = (r.querySelector(".rating")?.textContent || "")
        .replace("★", "")
        .trim();
      if (((s.rating.innerHTML = ""), D)) {
        let ee = document.createElement("span");
        ((ee.className = "star"),
          (ee.textContent = "★ "),
          s.rating.append(ee, document.createTextNode(D)));
      }
    }
    if (s.price)
      s.price.textContent =
        r.querySelector(".price strong")?.textContent.trim() || "";
    if (s.oldPrice) {
      let D = r.querySelector(".price del")?.textContent.trim() || "";
      ((s.oldPrice.textContent = D), (s.oldPrice.hidden = !D));
    }
    if (s.badge) {
      let D = r.querySelector(".product-media .tag");
      ((s.badge.textContent = D?.textContent.trim() || ""),
        (s.badge.className =
          "qv-badge" +
          (D?.classList.contains("trending")
            ? " trending"
            : D?.classList.contains("exclusive")
              ? " exclusive"
              : "")),
        (s.badge.hidden = !D));
    }
    if (s.qtyInput) s.qtyInput.value = 1;
    let F = e.querySelector(".qv-variant");
    if (F) F.hidden = !r.querySelector(".swatch");
    if (s.swatches)
      ((s.swatches.innerHTML = ""),
        r.querySelectorAll(".swatch").forEach((D) => {
          let ee = D.cloneNode(!0);
          (ee.removeAttribute("data-last-pointer"),
            ee.removeAttribute("data-last-touch-at"),
            ee.addEventListener("click", () => Re(r, D)),
            s.swatches.appendChild(ee));
        }));
    (e.classList.add("open"),
      Ke(r, w),
      e.querySelector("[data-close-modal]")?.focus({ preventScroll: !0 }));
  }
  function He() {
    if (!e.classList.contains("open")) return;
    if ((e.classList.remove("open"), c && document.contains(c)))
      c.focus({ preventScroll: !0 });
  }
  (new MutationObserver(() =>
    document.body.classList.toggle("modal-open", e.classList.contains("open")),
  ).observe(e, { attributes: !0, attributeFilter: ["class"] }),
    e
      .querySelectorAll("[data-close-modal]")
      .forEach((r) => r.addEventListener("click", He)),
    s.fullProduct?.addEventListener("click", () => {
      (e.classList.remove("open"),
        document.body.classList.remove("modal-open"));
    }),
    e.addEventListener("click", (r) => {
      if (r.target === e) He();
    }),
    document.addEventListener("keydown", (r) => {
      if (r.key === "Escape") He();
    }));
  let Ue = () =>
    e.querySelector(".pills button.active")?.textContent.trim() || "";
  (s.addCart?.addEventListener("click", () => {
    if (!l) return;
    let r = l,
      w = s.qtyInput?.value,
      v = Ue();
    (He(), window.PrimeCart?.addFromCard(r, { qty: w, storage: v }));
  }),
    s.buy?.addEventListener("click", () => {
      if (!l) return;
      let r = l,
        w = s.qtyInput?.value,
        v = Ue();
      if (
        (He(),
        window.PrimeCart?.addFromCard(r, { qty: w, storage: v, open: !1 }))
      )
        location.hash = "#/cart";
    }),
    e.querySelector(".pills")?.addEventListener("click", (r) => {
      if (r.target.tagName === "BUTTON" && l) Ke(l, null);
    }),
    document.querySelectorAll(".product-card").forEach((r) => {
      let w = r.querySelector(".img-primary");
      if (!w) return;
      (r.querySelectorAll(".swatch").forEach((v) => {
        if (v.dataset.colorName && !v.dataset.colorOut)
          v.title = v.dataset.colorName;
        (v.addEventListener("pointerdown", (F) => {
          if (
            ((v.dataset.lastPointer = F.pointerType || ""),
            F.pointerType === "touch")
          )
            v.dataset.lastTouchAt = String(Date.now());
        }),
          v.addEventListener("mouseenter", () => {
            if (!f()) return;
            if (Date.now() - Number(v.dataset.lastTouchAt || 0) < 700) return;
            Re(r, v);
          }),
          v.addEventListener("focus", () => {
            if (v.matches(":focus-visible")) Re(r, v);
          }),
          v.addEventListener("click", (F) => {
            (F.preventDefault(), F.stopPropagation(), Re(r, v));
          }));
      }),
        r.querySelectorAll("[data-quick-view]").forEach((v) => {
          v.addEventListener("click", (F) => {
            (F.preventDefault(), tt(r, L(r) || r.querySelector(".swatch"), v));
          });
        }),
        r.addEventListener("pointerenter", (v) => {
          if (v.pointerType === "mouse" || v.pointerType === "pen")
            r.classList.add("is-hover");
        }),
        r.addEventListener("pointerleave", (v) => {
          if (v.pointerType === "mouse" || v.pointerType === "pen")
            r.classList.remove("is-hover");
        }),
        r.addEventListener("mouseleave", () => {
          (r.classList.remove("show-front", "touch-hover", "is-hover"),
            w.classList.remove("color-zoom"));
        }),
        r
          .querySelectorAll("[data-compare],[data-wishlist],[data-similar]")
          .forEach((v) => {
            v.addEventListener("click", () => {
              let F = v.classList.toggle("active");
              v.setAttribute("aria-pressed", String(F));
            });
          }));
    }));
})();
window.addEventListener(
  "scroll",
  () => {
    if (window.innerWidth > 991) return;
    if (!document.querySelector(".dropdown.open")) return;
    if (Math.abs(window.scrollY - bt) > 24) rt();
  },
  { passive: !0 },
);
(function () {
  let e = document.createElement("div");
  ((e.className = "filters-backdrop"),
    e.setAttribute("aria-hidden", "true"),
    document.body.appendChild(e));
  let s = () => {
    let l = !!document.querySelector(".filters.open");
    if ((e.classList.toggle("open", l), l))
      document.body.classList.add("drawer-open");
    else if (!document.querySelector("#cartDrawer.open,#accountDrawer.open"))
      document.body.classList.remove("drawer-open");
  };
  (e.addEventListener("click", () =>
    document
      .querySelectorAll(".filters.open")
      .forEach((l) => l.classList.remove("open")),
  ),
    document
      .querySelectorAll(".filters")
      .forEach((l) =>
        new MutationObserver(s).observe(l, {
          attributes: !0,
          attributeFilter: ["class"],
        }),
      ));
})();
(function () {
  let e = document.querySelector(".utility .dropdown");
  if (!e) return;
  let s = e.querySelector("[data-dropdown]"),
    l = [...e.querySelectorAll(".dropdown-menu a")],
    c = { "English (US)": "EN", العربية: "AR" },
    f = { "EGP · ج.م": "EGP" },
    S = "English (US)",
    q = "EGP · ج.م",
    L = document.querySelector(".footer-bottom span");
  function b() {
    let T = S === "العربية" ? "ج.م" : f[q];
    if (
      ((s.textContent = c[S] + " | " + T + " ▾"),
      l.forEach((A) => {
        let V = A.textContent.trim() === S || A.textContent.trim() === q;
        if ((A.classList.toggle("selected", V), V))
          A.setAttribute("aria-current", "true");
        else A.removeAttribute("aria-current");
      }),
      L)
    )
      L.textContent = S + " · " + T;
  }
  (l.forEach((T) =>
    T.addEventListener("click", (A) => {
      A.preventDefault();
      let V = T.textContent.trim();
      if (c[V]) S = V;
      else if (f[V]) q = V;
      (b(), Je(e));
    }),
  ),
    b());
})();
(function () {
  let e = null,
    s = (f) =>
      f?.classList.remove(
        "image-peek-alt",
        "image-peek-front",
        "is-opening-product",
      );
  function l() {
    if (!e) return;
    (clearTimeout(e.timer), s(e.card), (e = null));
  }
  function c(f, S) {
    let q = f.getAttribute("href");
    if (((e = null), q === location.hash)) dt(nt());
    else location.hash = q;
    setTimeout(() => s(S), 90);
  }
  (document.addEventListener(
    "click",
    (f) => {
      let S = f.target.closest?.(".product-image-link");
      if (!S) return;
      if (f.button !== 0 || f.metaKey || f.ctrlKey || f.shiftKey || f.altKey)
        return;
      // Mobile shop: tapping the card image opens the product popup sheet
      // (handled by the card click listener) instead of the product page.
      if (
        window.matchMedia("(max-width: 767.98px)").matches &&
        S.closest('[data-page="shop"] .product-card')
      )
        return;
      let q = S.closest(".product-card"),
        L = q?.querySelector(".img-alt");
      if (!q || !L || !L.getAttribute("src")) return;
      if ((f.preventDefault(), f.stopPropagation(), e && e.link === S)) {
        (clearTimeout(e.timer), c(S, q));
        return;
      }
      l();
      let b = parseFloat(getComputedStyle(L).opacity) > 0.5;
      (q.classList.remove("image-peek-alt", "image-peek-front"),
        q.classList.add(
          b ? "image-peek-front" : "image-peek-alt",
          "is-opening-product",
        ));
      let T = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      e = { link: S, card: q, timer: setTimeout(() => c(S, q), T ? 300 : 730) };
    },
    !0,
  ),
    document.addEventListener(
      "pointerdown",
      (f) => {
        if (e && !e.link.contains(f.target)) l();
      },
      !0,
    ),
    document.addEventListener("keydown", (f) => {
      if (f.key === "Escape") l();
    }));
})();
(function () {
  let s = (b) =>
      b.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + " EGP",
    l = window.matchMedia("(hover:hover) and (pointer:fine)");
  document.querySelectorAll(".pd-page").forEach((b) => {
    let T = b.querySelector("[data-pd-gallery]"),
      A = T.querySelector(".pd-stage"),
      V = T.querySelector(".main-image"),
      Y = T.querySelector(".pd-img-over"),
      I = T.querySelector("[data-pd-counter]"),
      te = T.querySelector("[data-pd-progress]"),
      ge = [...T.querySelectorAll("[data-pd-thumb]")],
      j = ge.map((W) => W.querySelector("img").getAttribute("src")),
      x = 0,
      J = 0,
      re = null,
      Ee = !0,
      be = !1,
      t = null;
    function C(W) {
      if (j.length < 2) return;
      x = (W + j.length) % j.length;
      let H = j[x];
      (clearTimeout(t),
        (Y.src = H),
        Y.offsetWidth,
        Y.classList.add("is-on"),
        (t = setTimeout(() => {
          ((V.src = H), Y.classList.remove("is-on"));
        }, 520)),
        ge.forEach((ne, ue) => {
          (ne.classList.toggle("active", ue === x),
            ne.setAttribute("aria-pressed", String(ue === x)));
        }),
        (I.textContent = x + 1 + " / " + j.length),
        (J = 0),
        (te.style.width = "0%"));
    }
    if (
      (ge.forEach((W, H) => W.addEventListener("click", () => C(H))),
      T.querySelector("[data-pd-prev]").addEventListener("click", () =>
        C(x - 1),
      ),
      T.querySelector("[data-pd-next]").addEventListener("click", () =>
        C(x + 1),
      ),
      l.matches)
    )
      (A.addEventListener("pointerenter", () => (be = !0)),
        A.addEventListener("pointerleave", () => (be = !1)));
    (T.addEventListener("focusin", (W) => {
      if (W.target.matches?.(":focus-visible")) be = !0;
    }),
      T.addEventListener("focusout", (W) => {
        if (!T.contains(W.relatedTarget)) be = !1;
      }),
      new IntersectionObserver(
        (W) => {
          Ee = W[0].isIntersecting;
        },
        { threshold: 0.25 },
      ).observe(A),
      setInterval(() => {
        let W = performance.now(),
          H = re === null ? 0 : W - re;
        if (
          ((re = W), j.length < 2 || b.hidden || !Ee || be || document.hidden)
        )
          return;
        if (((J += H), J >= 4000)) C(x + 1);
        else te.style.width = Math.min(100, (J / 4000) * 100) + "%";
      }, 60),
      b.querySelectorAll("[data-pd-color]").forEach((W) =>
        W.addEventListener("click", () => {
          (b.querySelectorAll("[data-pd-color]").forEach((ye) => {
            (ye.classList.toggle("active", ye === W),
              ye.setAttribute("aria-pressed", String(ye === W)));
          }),
            (b.querySelector("[data-pd-color-name]").textContent =
              W.dataset.pdColor));
          let H = !!W.dataset.colorOut;
          b.classList.toggle("is-color-out-selected", H);
          let ne = b.querySelector(".pd-buy");
          if (ne) ne.hidden = H;
          let ue = b.querySelector("[data-pd-color-stockout]");
          if (ue) ue.hidden = !H;
          let Se = b.querySelector("[data-pd-stock-line]");
          if (Se && ue)
            (Se.classList.toggle("out", H),
              (Se.querySelector("span").textContent = H
                ? "Out of stock"
                : "In stock"));
          let Ye = b.querySelector("[data-pd-sticky-out]");
          if (Ye) Ye.hidden = !H;
          let De = b.querySelector("[data-pd-sticky-notify]");
          if (De) De.hidden = !H;
          let xe = b.querySelector(".pd-sticky [data-add-cart]");
          if (xe) xe.hidden = H;
          (window.PrimeNotify?.sync(),
            (j = [W.dataset.image, W.dataset.imageAlt].filter(Boolean)),
            ge.forEach((ye, Me) => {
              ye.querySelector("img").src = j[Me];
            }),
            b.querySelectorAll("[data-pd-desc-img]").forEach((ye) => {
              ye.src = j[Number(ye.dataset.pdDescImg)];
            }),
            (b.querySelector("[data-pd-sticky-img]").src = j[0]),
            clearTimeout(t),
            Y.classList.remove("is-on"),
            (x = 1),
            C(0));
        }),
      ));
    let n = [...b.querySelectorAll(".pd-tier")],
      g = b.querySelector(".pd-buy .qty input"),
      N = b.querySelector("[data-pd-price]"),
      U = b.querySelector("[data-pd-off]"),
      de = parseFloat(
        b.querySelector(".pd-price del").textContent.replace(/[^0-9.]/g, ""),
      );
    function P(W) {
      n.forEach((ne) => {
        (ne.classList.toggle("active", ne === W),
          ne.setAttribute("aria-pressed", String(ne === W)));
      });
      let H = Number(W.dataset.tierPrice);
      if (
        ((N.textContent = s(H)),
        (b.querySelector("[data-pd-sticky-price]").textContent = s(H)),
        U && de)
      )
        U.textContent = "(" + Math.round((1 - H / de) * 100) + "% OFF)";
    }
    n.forEach((W) =>
      W.addEventListener("click", () => {
        if (g) g.value = W.dataset.tierQty;
        P(W);
      }),
    );
    function Le() {
      if (!n.length || !g) return;
      let W = Math.max(1, Number(g.value) || 1),
        H =
          [...n].reverse().find((ne) => W >= Number(ne.dataset.tierQty)) ||
          n[0];
      P(H);
    }
    (b
      .querySelectorAll(".pd-buy [data-qty]")
      .forEach((W) => W.addEventListener("click", Le)),
      g?.addEventListener("change", () => {
        ((g.value = Math.max(1, Number(g.value) || 1)), Le());
      }));
    let Oe = b.querySelector("[data-pd-countdown]");
    if (Oe) {
      let W = Date.now() + 2051156000,
        H = () => {
          let ne = Math.max(0, Math.floor((W - Date.now()) / 1000)),
            ue = Math.floor(ne / 86400);
          ne %= 86400;
          let Se = Math.floor(ne / 3600);
          ((ne %= 3600),
            (Oe.textContent =
              "Ends in " +
              ue +
              "d " +
              Se +
              "h " +
              Math.floor(ne / 60) +
              "m " +
              (ne % 60) +
              "s"));
        };
      (H(), setInterval(H, 1000));
    }
    ([
      ["[data-pd-wishlist]", "Add to wishlist", "In your wishlist"],
      ["[data-pd-compare]", "Compare", "Added to compare"],
    ].forEach(([W, H, ne]) => {
      let ue = b.querySelector(W);
      if (!ue) return;
      ue.addEventListener("click", () => {
        let Se = ue.getAttribute("aria-pressed") !== "true";
        (ue.setAttribute("aria-pressed", String(Se)),
          (ue.querySelector("span").textContent = Se ? ne : H));
      });
    }),
      b.querySelectorAll("[data-pd-details]").forEach((W) =>
        W.addEventListener("click", () => {
          let H = W.parentElement.querySelector(".pd-offer-note"),
            ne = H.hidden;
          ((H.hidden = !ne), W.setAttribute("aria-expanded", String(ne)));
        }),
      ));
    let je = [...b.querySelectorAll("[data-pd-tab]")];
    je.forEach((W) =>
      W.addEventListener("click", () => {
        (je.forEach((H) => {
          (H.classList.toggle("active", H === W),
            H.setAttribute("aria-selected", String(H === W)));
        }),
          b.querySelectorAll("[data-pd-panel]").forEach((H) => {
            H.hidden = H.dataset.pdPanel !== W.dataset.pdTab;
          }));
      }),
    );
  });
  let c = (b) => /iphone/i.test(b?.querySelector("h3")?.textContent || ""),
    f = (b) => b?.hasAttribute("data-switch-card"),
    S = (b) => b?.hasAttribute("data-switch-us-card"),
    q = (b) => b?.hasAttribute("data-switch-ts02-card"),
    L = (b) => b?.hasAttribute("data-yasmina-card");
  (document.querySelectorAll(".product-card").forEach((b) => {
    if (!c(b)) return;
    b.querySelectorAll('a[href="#/product"]').forEach((T) =>
      T.setAttribute("href", "#/product-iphone"),
    );
  }),
    document.addEventListener("click", (b) => {
      let T = b.target.closest?.("[data-quick-view]");
      if (!T) return;
      let A = document.querySelector("#quickView [data-qv-full-product]");
      if (A)
        A.setAttribute(
          "href",
          q(T.closest(".product-card"))
            ? "#/product-switch-ts02"
            : S(T.closest(".product-card"))
              ? "#/product-switch-us"
              : f(T.closest(".product-card"))
                ? "#/product-switch"
                : L(T.closest(".product-card"))
                  ? "#/product-yasmina"
                  : c(T.closest(".product-card"))
                    ? "#/product-iphone"
                    : "#/product",
        );
    }));
})();
(function () {
  let e = document.createElement("div");
  ((e.className = "menu-scroll-hint"),
    e.setAttribute("aria-hidden", "true"),
    (e.innerHTML =
      '<span>Scroll for more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg></span>'),
    document.body.appendChild(e));
  let s = null;
  function l() {
    if (!s || !s.closest(".dropdown.open")) {
      (e.classList.remove("show"), (s = null));
      return;
    }
    let f = s.getBoundingClientRect();
    if (!(
      s.scrollHeight - s.clientHeight > 24 &&
      s.scrollTop < s.scrollHeight - s.clientHeight - 24
    )) {
      e.classList.remove("show");
      return;
    }
    ((e.style.left = f.left + 1 + "px"),
      (e.style.width = f.width - 2 + "px"),
      (e.style.top = f.bottom - 64 + "px"),
      e.classList.add("show"));
  }
  document.querySelectorAll(".dropdown-menu").forEach((f) => {
    f.addEventListener(
      "scroll",
      () => {
        if (f === s) l();
      },
      { passive: !0 },
    );
  });
  let c = () => {
    if (
      ((s = document.querySelector(".dropdown.open .dropdown-menu") || null), s)
    )
      requestAnimationFrame(l);
    else e.classList.remove("show");
  };
  (document
    .querySelectorAll(".dropdown")
    .forEach((f) =>
      new MutationObserver(c).observe(f, {
        attributes: !0,
        attributeFilter: ["class"],
      }),
    ),
    window.addEventListener("resize", l));
})();
(function () {
  let e = (L) =>
      String(L ?? "").replace(
        /[&<>"']/g,
        (b) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[b],
      ),
    s = (L, b = !0) =>
      L?.querySelector("[data-form-note]")?.classList.toggle("show", b);
  (document
    .querySelector("[data-profile-form]")
    ?.addEventListener("submit", (L) => {
      L.preventDefault();
      let b = L.currentTarget,
        T = b.name.value.trim(),
        A = b.email.value.trim();
      if (T)
        (document
          .querySelectorAll("[data-profile-name]")
          .forEach((V) => (V.textContent = T)),
          document
            .querySelectorAll(".avatar")
            .forEach((V) => (V.textContent = T[0].toUpperCase())));
      if (A)
        document
          .querySelectorAll("[data-profile-email]")
          .forEach((V) => (V.textContent = A));
      s(b);
    }),
    document.querySelectorAll("[data-download-invoice]").forEach((L) => {
      L.addEventListener("click", () => {
        let [b, T, A, V] = (
            L.closest("[data-invoice]")?.dataset.invoice || ""
          ).split("|"),
          Y =
            `Prime Electronics
Invoice ` +
            b +
            `
Order ` +
            T +
            `
Date: ` +
            A +
            `
Customer: ` +
            (document.querySelector("[data-profile-name]")?.textContent ||
              "Customer Name") +
            `
Email: ` +
            (document.querySelector("[data-profile-email]")?.textContent ||
              "") +
            `
Total paid: ` +
            (document.documentElement.lang === "ar"
              ? V.replace(/^EGP /, "") + " ج.م"
              : V) +
            `
Status: Paid
`,
          I = document.createElement("a");
        ((I.href = URL.createObjectURL(new Blob([Y], { type: "text/plain" }))),
          (I.download = b.replace(/\//g, "-") + ".txt"),
          document.body.appendChild(I),
          I.click(),
          I.remove(),
          setTimeout(() => URL.revokeObjectURL(I.href), 4000));
      });
    }));
  function l(L, b) {
    let T = () =>
        L().forEach((V) => {
          let Y = !!V.querySelector(".default-badge"),
            I = V.querySelector("[data-make-default]");
          if (!I)
            ((I = document.createElement("button")),
              (I.type = "button"),
              (I.className = "btn small outline"),
              (I.dataset.makeDefault = ""),
              (I.textContent = "Make default"),
              b(V).appendChild(I),
              I.addEventListener("click", () => A(V)));
          I.hidden = Y;
        }),
      A = (V) => {
        L().forEach((I) => I.querySelector(".default-badge")?.remove());
        let Y = document.createElement("span");
        ((Y.className = "default-badge"),
          (Y.textContent = "Default"),
          V.querySelector("h2")?.appendChild(Y),
          T());
      };
    return (
      L().forEach((V) =>
        V.querySelector("[data-make-default]")?.addEventListener("click", () =>
          A(V),
        ),
      ),
      T(),
      T
    );
  }
  let f = l(
    () => [...document.querySelectorAll("[data-address-grid] .address-card")],
    (L) => {
      let b = L.querySelector(".order-foot");
      if (!b)
        ((b = document.createElement("div")),
          (b.className = "order-foot"),
          L.appendChild(b));
      return b;
    },
  );
  (l(
    () => [
      ...document.querySelectorAll('[data-page="payment-methods"] .pay-row'),
    ],
    (L) => L.querySelector(".pay-action"),
  ),
    document
      .querySelector("[data-address-form]")
      ?.addEventListener("submit", (L) => {
        L.preventDefault();
        let b = L.currentTarget,
          T = document.createElement("article");
        ((T.className = "account-card address-card"),
          (T.innerHTML =
            "<h2>" +
            e(b.label.value.trim()) +
            "</h2><p>" +
            e(
              document.querySelector("[data-profile-name]")?.textContent ||
                "Customer Name",
            ) +
            "<br>" +
            e(b.street.value.trim()) +
            "<br>" +
            e(b.city.value.trim()) +
            (b.zip.value.trim() ? " " + e(b.zip.value.trim()) : "") +
            ", Egypt<br>" +
            e(b.phone.value.trim()) +
            "</p>"),
          document.querySelector("[data-address-grid]")?.appendChild(T),
          f(),
          T.querySelector("[data-make-default]")?.addEventListener(
            "click",
            () => {
              document
                .querySelectorAll("[data-address-grid] .default-badge")
                .forEach((V) => V.remove());
              let A = document.createElement("span");
              ((A.className = "default-badge"),
                (A.textContent = "Default"),
                T.querySelector("h2").appendChild(A),
                f());
            },
          ),
          b.reset(),
          s(b),
          T.scrollIntoView({ behavior: "smooth", block: "center" }));
      }),
    document
      .querySelector("[data-password-form]")
      ?.addEventListener("submit", (L) => {
        L.preventDefault();
        let b = L.currentTarget;
        if (b.next.value !== b.confirm.value) {
          (b.confirm.setCustomValidity("Passwords do not match"),
            b.confirm.reportValidity(),
            b.confirm.addEventListener(
              "input",
              () => b.confirm.setCustomValidity(""),
              { once: !0 },
            ));
          return;
        }
        (b.reset(), s(b));
      }));
  let S = document.querySelector("[data-sessions-note]"),
    q = () => {
      if (!document.querySelector("[data-session]")) S?.classList.add("show");
    };
  (document.querySelectorAll("[data-sign-out]").forEach((L) =>
    L.addEventListener("click", () => {
      (L.closest("[data-session]")?.remove(), q());
    }),
  ),
    document
      .querySelector("[data-sign-out-all]")
      ?.addEventListener("click", () => {
        (document.querySelectorAll("[data-session]").forEach((L) => L.remove()),
          q());
      }));
})();
(function () {
  let e = {
    "Dark mode": "الوضع الليلي",
    On: "مفعّل",
    Off: "مغلق",
    "Free Delivery 24 x 7 Support 30 Days Return":
      "توصيل مجاني   دعم 24×7   إرجاع خلال 30 يوم",
    Categories: "التصنيفات",
    "Categories ▾": "التصنيفات ▾",
    Home: "الرئيسية",
    "Home ▾": "الرئيسية ▾",
    "Home-1": "الرئيسية 1",
    "Home-2": "الرئيسية 2",
    Shop: "المتجر",
    Popular: "الأكثر شعبية",
    Trending: "الأكثر رواجًا",
    "Trending ▾": "الأكثر رواجًا ▾",
    Brands: "العلامات التجارية",
    Collection: "المجموعات",
    "Contact us": "اتصل بنا",
    "Contact Us": "اتصل بنا",
    HOT: "ساخن",
    BEST: "الأفضل",
    "My Cart": "سلة التسوق",
    "My Wishlist": "قائمة المفضلة",
    "View Wishlist": "عرض المفضلة",
    Welcome: "مرحبًا",
    "Log in": "تسجيل الدخول",
    Login: "تسجيل الدخول",
    "Log In": "تسجيل الدخول",
    "Sign up": "إنشاء حساب",
    "Sign Up": "إنشاء حساب",
    Logout: "تسجيل الخروج",
    Cart: "السلة",
    Wishlist: "المفضلة",
    "Search...": "ابحث...",
    Search: "بحث",
    "My account": "حسابي",
    "My cart": "سلة التسوق",
    "My wishlist": "قائمة المفضلة",
    ACCOUNT: "الحساب",
    SHOPPING: "التسوق",
    "My Account": "حسابي",
    "\uD83D\uDC64 My Account": "\uD83D\uDC64 حسابي",
    "\uD83D\uDED2 My Cart": "\uD83D\uDED2 سلة التسوق",
    "♡ My Wishlist": "♡ قائمة المفضلة",
    "▣ Orders": "▣ الطلبات",
    "⌖ Addresses": "⌖ العناوين",
    "▤ Invoices": "▤ الفواتير",
    "▭ Payment Methods": "▭ طرق الدفع",
    "\uD83D\uDEE1 Connection & Security": "\uD83D\uDEE1 الاتصال والأمان",
    Mobile: "التنقّل",
    "Computers & Accessories": "الكمبيوتر وملحقاته",
    "Smartphones & Tablets": "الهواتف والأجهزة اللوحية",
    "TV, Video & Audio": "التلفزيون والصوت والفيديو",
    "TV, Video": "التلفزيون والفيديو",
    Camera: "الكاميرات",
    Headphones: "سماعات الرأس",
    "Wearable Electronics": "الإلكترونيات القابلة للارتداء",
    Others: "أخرى",
    "COMPUTERS & ACCESSORIES": "الكمبيوتر وملحقاته",
    "SMARTPHONES & TABLETS": "الهواتف والأجهزة اللوحية",
    "TV, VIDEO & AUDIO": "التلفزيون والصوت والفيديو",
    CAMERA: "الكاميرات",
    HEADPHONES: "سماعات الرأس",
    "WEARABLE ELECTRONICS": "الإلكترونيات القابلة للارتداء",
    Computers: "الكمبيوتر",
    Laptops: "اللابتوبات",
    "Gaming Laptops": "لابتوبات الألعاب",
    "Desktop PCs": "أجهزة سطح المكتب",
    Accessories: "الملحقات",
    Printers: "الطابعات",
    Smartphones: "الهواتف الذكية",
    Tablets: "الأجهزة اللوحية",
    "Cases & Covers": "الجرابات والأغطية",
    "Screen Guards": "واقيات الشاشة",
    "Smart TV": "التلفزيون الذكي",
    "Sound Systems": "أنظمة الصوت",
    "Home Theaters": "المسارح المنزلية",
    "Photo Cameras": "كاميرات التصوير",
    "Video Cameras": "كاميرات الفيديو",
    "DSLR Cameras": "كاميرات DSLR",
    Earbuds: "سماعات الأذن",
    "Over-Ear Headphones": "سماعات فوق الأذن",
    "Bluetooth Headsets": "سماعات البلوتوث",
    "Smart Watches": "الساعات الذكية",
    "Fitness Trackers": "أجهزة تتبع اللياقة",
    Watches: "الساعات",
    Gaming: "الألعاب",
    All: "الكل",
    "All Products": "كل المنتجات",
    "All products": "كل المنتجات",
    "All Brands": "كل العلامات التجارية",
    "Search brands...": "ابحث عن علامة تجارية...",
    "Search brands": "ابحث عن علامة تجارية",
    ALL: "الكل",
    "No brands found.": "لا توجد علامات تجارية.",
    "Filter brands by letter": "تصفية العلامات التجارية بالحرف",
    "Top Categories": "أهم التصنيفات",
    "Popular Categories": "التصنيفات الشائعة",
    "View All": "عرض الكل",
    Category: "التصنيف",
    Subcategory: "التصنيف الفرعي",
    "Living Room": "غرفة المعيشة",
    Bedroom: "غرفة النوم",
    Dining: "غرفة الطعام",
    Armchairs: "الكراسي الوثيرة",
    "Bar Stools": "كراسي البار",
    "Beds & Frames": "الأسرّة والهياكل",
    Benches: "المقاعد",
    Bookcases: "المكتبات",
    Bookshelves: "أرفف الكتب",
    Buffets: "البوفيهات",
    Cabinets: "الخزائن",
    "Chest of Drawers": "أدراج التخزين",
    "China Cabinets": "خزائن العرض",
    "Coffee Tables": "طاولات القهوة",
    "Conference Tables": "طاولات الاجتماعات",
    "Console Tables": "طاولات الكونسول",
    "Desk Lamps": "مصابيح المكتب",
    Desks: "المكاتب",
    "Dining Chairs": "كراسي الطعام",
    "Dining Tables": "طاولات الطعام",
    Dressers: "التسريحات",
    "Filing Cabinets": "خزائن الملفات",
    Mattresses: "المراتب",
    Mirrors: "المرايا",
    Nightstands: "الكومودينو",
    "Office Chairs": "كراسي المكتب",
    Ottomans: "البوفات",
    "Serving Carts": "عربات التقديم",
    "Side Tables": "الطاولات الجانبية",
    Sideboards: "الخزائن الجانبية",
    "Sofas & Sectionals": "الكنب والركنات",
    "Standing Desks": "المكاتب الواقفة",
    "Storage Units": "وحدات التخزين",
    "TV Stands": "حوامل التلفزيون",
    Wardrobes: "الدواليب",
    "NEW ARRIVAL": "وصل حديثًا",
    TRENDING: "الأكثر رواجًا",
    FEATURED: "مميز",
    "LIMITED OFFER": "عرض محدود",
    "GET IT NOW": "احصل عليه الآن",
    "UP TO 30% OFF": "خصم حتى 30%",
    "PRIME ELECTRONICS": "برايم للإلكترونيات",
    "Next generation electronics for work and play":
      "جيل جديد من الإلكترونيات للعمل واللعب",
    "Laptops, smartphones, audio and smart devices with fast delivery.":
      "لابتوبات وهواتف وصوتيات وأجهزة ذكية، مع توصيل سريع.",
    "Shop Now": "تسوّق الآن",
    "Camera and performance.": "كاميرا وأداء.",
    "Light. Powerful. Ready.": "خفيف. قوي. جاهز.",
    "Flash Sale": "تخفيضات خاطفة",
    "Upgrade your everyday tech": "طوّر أجهزتك اليومية",
    "Shop computers, phones, TVs, cameras and wearables.":
      "تسوّق الكمبيوتر والهواتف والتلفزيونات والكاميرات والأجهزة القابلة للارتداء.",
    "Customer Reviews": "آراء العملاء",
    "Customer Name": "اسم العميل",
    "Verified Buyer": "مشترٍ موثّق",
    "Fast delivery, original product and excellent support.":
      "توصيل سريع ومنتج أصلي ودعم ممتاز.",
    "Free Shipping": "شحن مجاني",
    "On qualifying orders": "على الطلبات المؤهلة",
    "Money Back": "استرداد المال",
    "Easy returns": "إرجاع سهل",
    "Online Support": "دعم عبر الإنترنت",
    "24 x 7 support": "دعم على مدار الساعة",
    "Secure Payment": "دفع آمن",
    "Protected checkout": "إتمام شراء محمي",
    "New Arrival": "وصل حديثًا",
    "New Arrivals": "وصل حديثًا",
    "Newly Arrived": "وصل للتو",
    Exclusive: "حصري",
    New: "جديد",
    Sale: "تخفيض",
    Filters: "عوامل التصفية",
    RESET: "إعادة تعيين",
    Brand: "العلامة التجارية",
    Storage: "مساحة التخزين",
    "Display Size": "حجم الشاشة",
    Color: "اللون",
    Availability: "التوفر",
    Rating: "التقييم",
    Tags: "الوسوم",
    "In stock": "متوفر",
    "Out of stock": "غير متوفر",
    "OUT OF STOCK": "غير متوفر",
    "Sort By": "ترتيب حسب",
    Featured: "المميز",
    "Price: Low to High": "السعر: من الأقل للأعلى",
    "Price: High to Low": "السعر: من الأعلى للأقل",
    Newest: "الأحدث",
    "Load More": "عرض المزيد",
    "No products match these filters": "لا توجد منتجات تطابق هذه التصفية",
    "Try removing a filter, or clear them all to see the full list again.":
      "جرّب إزالة عامل تصفية، أو امسحها كلها لرؤية القائمة كاملة من جديد.",
    "Clear filters": "مسح التصفية",
    "Clear subcategory": "مسح التصنيف الفرعي",
    "Close filters": "إغلاق التصفية",
    "Grid view": "عرض شبكي",
    "List view": "عرض قائمة",
    "Product view": "طريقة عرض المنتجات",
    "Compact view": "عرض مضغوط",
    "Standard view": "عرض عادي",
    "Large view": "عرض كبير",
    "Choose variants & quantities together": "اختر النسخ والكميات مع بعض",
    Silver: "فضي",
    Black: "أسود",
    Blue: "أزرق",
    White: "أبيض",
    "Silver, Blue, Black": "فضي، أزرق، أسود",
    "Black, White": "أسود، أبيض",
    "Color options": "خيارات اللون",
    "Quick view": "عرض سريع",
    Compare: "مقارنة",
    "Add to wishlist": "أضف إلى المفضلة",
    "Add to Wishlist": "أضف إلى المفضلة",
    "Similar products": "منتجات مشابهة",
    "Similar Products": "منتجات مشابهة",
    "Accessory Products": "منتجات ملحقة",
    "Featured Products": "منتجات مميزة",
    "Add to Cart": "أضف إلى السلة",
    "Add to cart": "أضف إلى السلة",
    "Buy Now": "اشترِ الآن",
    "Notify me": "نبّهني",
    "Notify me when available": "نبّهني عند التوفر",
    "Alert Set": "تم ضبط التنبيه",
    "View full product": "عرض المنتج كاملًا",
    "Quick View Product": "عرض سريع للمنتج",
    "Color:": "اللون:",
    Quantity: "الكمية",
    "Decrease quantity": "تقليل الكمية",
    "Increase quantity": "زيادة الكمية",
    "Close quick view": "إغلاق العرض السريع",
    "Your Cart": "سلة التسوق",
    "Your cart is empty!": "سلة التسوق فارغة!",
    "Your wishlist is empty!": "قائمة المفضلة فارغة!",
    "Continue Shopping": "متابعة التسوق",
    "View Cart": "عرض السلة",
    "Clear cart": "إفراغ السلة",
    Remove: "إزالة",
    Subtotal: "المجموع الفرعي",
    Total: "الإجمالي",
    Items: "المنتجات",
    Shipping: "الشحن",
    "Calculated at checkout": "يُحسب عند إتمام الشراء",
    "Order Summary": "ملخص الطلب",
    "Shipping and taxes are calculated at checkout.":
      "يُحسب الشحن والضرائب عند إتمام الشراء.",
    "Order › Address › Payment": "الطلب ‹ العنوان ‹ الدفع",
    "Close cart": "إغلاق السلة",
    "Shopping cart": "سلة التسوق",
    "Home /": "الرئيسية /",
    Name: "الاسم",
    Email: "البريد الإلكتروني",
    Phone: "الهاتف",
    Subject: "الموضوع",
    Message: "الرسالة",
    Send: "إرسال",
    Password: "كلمة المرور",
    "Confirm Password": "تأكيد كلمة المرور",
    "Reset Password": "إعادة تعيين كلمة المرور",
    "Back to Log in": "العودة لتسجيل الدخول",
    "Don’t have an account?": "ليس لديك حساب؟",
    "Already have an account?": "لديك حساب بالفعل؟",
    "Powered by Odoo": "يعمل بواسطة Odoo",
    "Happy Customers": "عميل سعيد",
    Products: "منتج",
    Satisfaction: "نسبة الرضا",
    Support: "الدعم",
    "Frequently Asked Questions": "الأسئلة الشائعة",
    "Shop by your favorite brand.": "تسوّق حسب علامتك التجارية المفضلة.",
    "Choose how we should tell you when this product is back in stock. Pick one, or as many as you like.":
      "اختر الطريقة التي نخبرك بها عند عودة هذا المنتج إلى المخزون. اختر واحدة، أو أكثر كما تحب.",
    "We will message this number": "سنراسل هذا الرقم",
    "We will email this address": "سنراسل هذا العنوان",
    "Browser notifications": "إشعارات المتصفح",
    "Alert me in this browser": "نبّهني في هذا المتصفح",
    "You are on the list": "أنت على القائمة",
    "Remove notification": "إلغاء التنبيه",
    "Email address": "عنوان البريد الإلكتروني",
    "WhatsApp number": "رقم واتساب",
    "Close notification dialog": "إغلاق نافذة التنبيه",
    "Please enter a valid WhatsApp number.": "من فضلك أدخل رقم واتساب صحيحًا.",
    "Please enter a valid email address.":
      "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.",
    "Choose at least one way to be notified: WhatsApp, email, or browser notifications.":
      "اختر وسيلة واحدة على الأقل للتنبيه: واتساب أو البريد أو إشعارات المتصفح.",
    "Subscribe to our weekly newsletter": "اشترك في نشرتنا الأسبوعية",
    "Get offers and new arrivals in your inbox.":
      "تصلك العروض والمنتجات الجديدة في بريدك.",
    "Your email address": "عنوان بريدك الإلكتروني",
    Subscribe: "اشترك",
    "Electronics, computers, phones and accessories.":
      "إلكترونيات وكمبيوتر وهواتف وملحقات.",
    "Account Info": "معلومات الحساب",
    "Useful Links": "روابط مفيدة",
    Disclaimer: "إخلاء مسؤولية",
    "Demo design reference with virtual placeholder images. Replace content, prices and images before production.":
      "مرجع تصميم تجريبي بصور افتراضية مؤقتة. استبدل المحتوى والأسعار والصور قبل الإطلاق.",
    "Copyright © Prime Electronics": "حقوق النشر © برايم للإلكترونيات",
    "6.9-inch QHD+ display with Privacy Display, 200MP wide camera, built-in S Pen, Armor Aluminum frame, 5G and USB-C.":
      "شاشة QHD+ مقاس 6.9 بوصة مع وضع الخصوصية، وكاميرا واسعة 200 ميجابكسل، وقلم S Pen مدمج، وإطار Armor Aluminum، و5G وUSB-C.",
    "Apple's first foldable iPhone: titanium design, A20 Pro chip, Center Stage camera, 5G, MagSafe and USB-C.":
      "أول آيفون قابل للطي من Apple: تصميم من التيتانيوم، وشريحة A20 Pro، وكاميرا Center Stage، و5G وMagSafe وUSB-C.",
    "BUY MORE, SAVE MORE": "اشترِ أكثر، ووفّر أكثر",
    "Select a tier to set the quantity": "اختر شريحة لتحديد الكمية",
    "/ Units": "/ للقطعة",
    "1–2 Units at": "1–2 قطعة بسعر",
    "3–4 Units at": "3–4 قطع بسعر",
    "5–9 Units at": "5–9 قطع بسعر",
    "10+ Units at": "10 قطع فأكثر بسعر",
    "Color -": "اللون -",
    "In your wishlist": "في قائمة المفضلة",
    "Added to compare": "أُضيف للمقارنة",
    "Genuine Samsung product, covered by the standard 1-year brand warranty.":
      "منتج Samsung أصلي، مشمول بضمان العلامة القياسي لمدة سنة.",
    "Genuine Apple product, covered by the standard 1-year brand warranty.":
      "منتج Apple أصلي، مشمول بضمان العلامة القياسي لمدة سنة.",
    'Use code "': "استخدم الكود «",
    '" for discount 15% on your first order.':
      "» للحصول على خصم 15% على أول طلب.",
    Extra: "خصم إضافي",
    "5% off": "5%",
    "on credit cards.": "عند الدفع بالبطاقات الائتمانية.",
    Details: "التفاصيل",
    "Get prime plus": "احصل على عضوية Prime Plus",
    membership: "العضوية",
    "for extra discount.": "لخصم إضافي.",
    "The extra 5% is applied at checkout when you pay by credit card, on top of the price shown here.":
      "تُطبَّق نسبة 5% الإضافية عند إتمام الشراء بالبطاقة الائتمانية، فوق السعر المعروض هنا.",
    "Members get an extra discount on every order, early access to drops like this one, and free express delivery.":
      "يحصل الأعضاء على خصم إضافي على كل طلب، ووصول مبكر للإصدارات مثل هذه، وتوصيل سريع مجاني.",
    "Estimate delivery times:": "أوقات التوصيل التقديرية:",
    "12-26 days": "12-26 يوم",
    "(International)": "(دولي)",
    "3-6 days": "3-6 أيام",
    "(Domestic).": "(محلي).",
    Guaranteed: "إتمام شراء",
    "Safe Checkout": "آمن ومضمون",
    SKU: "رمز المنتج",
    "USB-C, Stylus Support, OLED, 5G, Telephoto":
      "USB-C، دعم القلم، OLED، 5G، عدسة مقربة",
    "USB-C, 5G, Titanium, Foldable": "USB-C، 5G، تيتانيوم، قابل للطي",
    "Out of stock — leave your WhatsApp, email or browser notifications and we'll tell you the moment it's back.":
      "غير متوفر حاليًا — اترك واتساب أو بريدك أو فعّل إشعارات المتصفح، وسنخبرك لحظة عودته.",
    Description: "الوصف",
    Specifications: "المواصفات",
    "Reviews & Rating": "المراجعات والتقييم",
    "Shipping & Delivery": "الشحن والتوصيل",
    Discover: "اكتشف",
    "We add new products every day. Explore our great range of products.":
      "نضيف منتجات جديدة كل يوم. استكشف تشكيلتنا الكبيرة من المنتجات.",
    "Best in Performance": "الأفضل في الأداء",
    "A 6.9-inch QHD+ screen that keeps your work private, a 200MP wide camera with telephoto reach, and the S Pen built into an Armor Aluminum frame — the Galaxy built for people who do everything on their phone.":
      "شاشة QHD+ مقاس 6.9 بوصة تحافظ على خصوصية عملك، وكاميرا واسعة 200 ميجابكسل بمدى مقرب، وقلم S Pen مدمج في إطار Armor Aluminum — هاتف Galaxy المصمم لمن ينجز كل شيء من هاتفه.",
    "A titanium foldable that opens into a full tablet-sized display and closes into a pocketable iPhone, with the A20 Pro chip, a Center Stage camera, MagSafe and USB-C.":
      "هاتف قابل للطي من التيتانيوم ينفتح ليصبح شاشة بحجم جهاز لوحي، ويُغلق ليعود آيفون في جيبك، مع شريحة A20 Pro وكاميرا Center Stage وMagSafe وUSB-C.",
    "Spatial sound that moves around you, from films to games.":
      "صوت محيطي يتحرك حولك، من الأفلام إلى الألعاب.",
    "Fast, stable wireless for streaming, calls and downloads.":
      "اتصال لاسلكي سريع ومستقر للبث والمكالمات والتنزيلات.",
    "Low-energy pairing for earbuds, watches and accessories.":
      "اقتران منخفض الطاقة للسماعات والساعات والملحقات.",
    "Ultra 4K Ready": "جاهز لـ 4K فائق",
    "Capture and play back sharp 4K video without breaking a sweat.":
      "صوّر وشغّل فيديو 4K حادًا من دون أي مجهود.",
    "Based on 2 reviews for the Samsung Galaxy S26 Ultra.":
      "بناءً على مراجعتين لهاتف Samsung Galaxy S26 Ultra.",
    "Based on 2 reviews for the Apple iPhone Duo.":
      "بناءً على مراجعتين لهاتف Apple iPhone Duo.",
    "Fast Service": "خدمة سريعة",
    "Within 48 hours": "خلال 48 ساعة",
    "In-stock orders leave the warehouse within 48 hours, packed and tracked from the moment they ship.":
      "تغادر الطلبات المتوفرة المخزن خلال 48 ساعة، معبأة ومتتبعة من لحظة شحنها.",
    "Domestic:": "محلي:",
    "International:": "دولي:",
    "Returns:": "الإرجاع:",
    "30 days from delivery": "30 يومًا من الاستلام",
    "Support:": "الدعم:",
    "24 x 7, every day of the week": "على مدار الساعة، كل أيام الأسبوع",
    "Next: Apple iPhone Duo": "التالي: Apple iPhone Duo",
    "Next: Samsung Galaxy S26 Ultra": "التالي: Samsung Galaxy S26 Ultra",
    Breadcrumb: "مسار التنقّل",
    "Product images": "صور المنتج",
    "Product information": "معلومات المنتج",
    "Previous image": "الصورة السابقة",
    "Next image": "الصورة التالية",
  };
  (Object.assign(e, {
    "Free Delivery 24 x 7 Support": "توصيل مجاني   دعم 24×7",
    "Questions about an order, delivery, a return or a product? Reach us by phone or WhatsApp, or email the right team below.":
      "عندك سؤال عن طلب أو توصيل أو استرجاع أو منتج؟ كلمنا تليفون أو واتساب، أو ابعت إيميل للفريق المناسب تحت.",
    "Send us a message": "ابعت لنا رسالة",
    "This opens your email app with your message ready to send.":
      "ده هيفتح تطبيق الإيميل عندك ورسالتك جاهزة للإرسال.",
    "Order, return, warranty...": "طلب، استرجاع، ضمان...",
    "Send by email": "ابعت بالإيميل",
    "For an order or return, add your order number so we can help faster.":
      "لو الموضوع عن طلب أو استرجاع، اكتب رقم الطلب عشان نساعدك أسرع.",
    "Contact details": "بيانات التواصل",
    "Phone & WhatsApp": "الهاتف وواتساب",
    "Call or message us about orders, delivery and returns.":
      "اتصل أو ابعت لنا عن الطلبات والتوصيل والاسترجاع.",
    "Support email": "إيميل الدعم",
    "Orders, returns, exchanges and warranty.":
      "الطلبات والاسترجاع والاستبدال والضمان.",
    "General email": "الإيميل العام",
    "General questions and business enquiries.":
      "الأسئلة العامة واستفسارات الأعمال.",
    "Call now": "اتصل دلوقتي",
    "Request our location": "اطلب موقعنا",
    "A store map is not available yet because we have not published a walk-in address on this page. For pickup or a visit, message us first and we will send the exact location and directions.":
      "خريطة المتجر مش متاحة لسه لأننا لسه ما نشرناش عنوان زيارة على الصفحة دي. للاستلام أو الزيارة، ابعت لنا الأول وهنبعت لك الموقع بالظبط وطريقة الوصول.",
    "Search our number in Maps": "ابحث برقمنا في الخرائط",
    "Ask for location": "اطلب الموقع",
    "This searches Maps for": "ده بيبحث في الخرائط عن",
    "; it is not a confirmed store pin yet.":
      "؛ وده لسه مش موقع متجر مؤكد على الخريطة.",
    "Returns & exchanges": "الاسترجاع والاستبدال",
    "You have 30 days from delivery to request a return or exchange. Read the conditions, steps and refund timing before you send anything back.":
      "عندك 30 يوم من الاستلام تطلب فيهم استرجاع أو استبدال. اقرأ الشروط والخطوات وموعد رد الفلوس قبل ما ترجع أي حاجة.",
    "Read the policy": "اقرأ السياسة",
    "How long do I have to return an item?": "عندي قد إيه عشان أرجع منتج؟",
    "You have 30 calendar days from the delivery date to request a return or exchange, subject to the condition requirements in our policy.":
      "عندك 30 يوم تقويمي من تاريخ الاستلام تطلب فيهم استرجاع أو استبدال، حسب شروط حالة المنتج في السياسة.",
    "How do I start a return or exchange?": "أبدأ الاسترجاع أو الاستبدال إزاي؟",
    "Message us on WhatsApp or email support@zon.eg with your order number and the item you want to return. We will send the return instructions before you ship anything.":
      "ابعت لنا واتساب أو إيميل على support@zon.eg برقم الطلب والمنتج اللي عايز ترجعه، وهنبعت لك تعليمات الإرجاع قبل ما تشحن أي حاجة.",
    "What if my item arrives damaged, wrong or faulty?":
      "لو المنتج وصل تالف أو غلط أو فيه عيب؟",
    "Contact us as soon as possible with photos or a short video. You can choose a replacement, subject to stock, or a refund, and we cover the return shipping.":
      "كلمنا في أسرع وقت بصور أو فيديو قصير. تقدر تختار استبدال حسب التوفر أو استرداد الفلوس، وإحنا بنتحمل شحن الإرجاع.",
    "When will I receive my refund?": "هستلم فلوسي إمتى؟",
    "After we receive and inspect the item and approve the return, we process the refund within 7 business days to the original payment method where possible. Your bank or payment provider may take longer to show it.":
      "بعد ما نستلم المنتج ونفحصه ونوافق على الاسترجاع، بنحوّل الفلوس خلال 7 أيام عمل لوسيلة الدفع الأصلية لو أمكن. البنك أو مزود الدفع ممكن ياخد وقت أطول عشان تظهر عندك.",
    "Changed your mind, received the wrong item, or found a fault? This page explains the return window, item condition, shipping costs and refund timing.":
      "غيّرت رأيك، أو وصلك منتج غلط، أو لقيت عيب؟ الصفحة دي بتشرح مدة الاسترجاع وحالة المنتج وتكلفة الشحن وموعد رد الفلوس.",
    "Return window": "مدة الاسترجاع",
    "30 days from delivery": "30 يوم من الاستلام",
    "Your choice": "اختيارك",
    "Refund or exchange": "استرداد أو استبدال",
    "Faulty or wrong item": "منتج تالف أو غلط",
    "Return shipping is on us": "شحن الإرجاع علينا",
    "Start a return on WhatsApp": "ابدأ الاسترجاع على واتساب",
    "Email support": "ابعت للدعم",
    "Last updated: 23 December 2026": "آخر تحديث: 23 ديسمبر 2026",
    "1. Return window and condition": "1. مدة الاسترجاع وحالة المنتج",
    "Request the return or exchange within": "اطلب الاسترجاع أو الاستبدال خلال",
    "30 calendar days": "30 يوم تقويمي",
    "of the delivery date.": "من تاريخ الاستلام.",
    "The item must be unused and undamaged, with all accessories, manuals and gifts included, in its original packaging where possible.":
      "المنتج لازم يكون غير مستخدم وسليم، مع كل ملحقاته وكتيباته وهداياه، وفي علبته الأصلية لو أمكن.",
    "Opening the box to inspect the item is fine. Items that have been installed, used, damaged or returned with missing parts may be refused or refunded at a reduced amount after inspection; we will explain the reason first.":
      "فتح العلبة لمعاينة المنتج عادي. المنتجات اللي اتركبت أو اتستخدمت أو اتلفت أو رجعت ناقصة ممكن تترفض أو يرجع مبلغ أقل بعد الفحص، وهنوضح السبب الأول.",
    "Keep your order number or invoice ready so we can identify the purchase.":
      "خلي رقم الطلب أو الفاتورة جاهزين عشان نعرف عملية الشراء.",
    "For hygiene reasons, opened earbuds, headphones and personal-care items can only be returned if they are faulty or we sent the wrong item.":
      "لأسباب صحية، السماعات ومنتجات العناية الشخصية المفتوحة بتترجع بس لو فيها عيب أو بعتنا منتج غلط.",
    "Software, digital codes, gift cards and made-to-order items cannot be returned unless they are faulty, wrong or the law gives you that right.":
      "البرامج والأكواد الرقمية وكروت الهدايا والمنتجات المصنوعة بالطلب ما بتترجعش إلا لو فيها عيب أو غلط أو القانون بيديك الحق ده.",
    "2. Damaged, wrong or faulty items":
      "2. المنتجات التالفة أو الغلط أو اللي فيها عيب",
    "Tell us as soon as possible. For visible damage or a wrong item, contact us within":
      "بلغنا في أسرع وقت. لو التلف ظاهر أو المنتج غلط، كلمنا خلال",
    "48 hours": "48 ساعة",
    "of delivery where possible.": "من الاستلام لو أمكن.",
    "Send your order number with clear photos or a short video showing the problem.":
      "ابعت رقم الطلب مع صور واضحة أو فيديو قصير بيبين المشكلة.",
    "You can choose a replacement, subject to stock, or a full refund for the affected item.":
      "تقدر تختار استبدال حسب التوفر، أو استرداد كامل لقيمة المنتج المتأثر.",
    "We arrange or cover the return shipping for damaged, wrong or faulty items.":
      "إحنا بنرتب أو بنتحمل شحن إرجاع المنتجات التالفة أو الغلط أو اللي فيها عيب.",
    "After the 30-day return window, faults are handled under the product warranty where one applies.":
      "بعد مدة الاسترجاع الـ30 يوم، الأعطال بتتعالج ضمن ضمان المنتج لو موجود.",
    "3. How to return an item": "3. إزاي ترجع منتج",
    "Contact us first": "كلمنا الأول",
    "on WhatsApp at": "على واتساب على",
    "or by email at": "أو بالإيميل على",
    ", with your order number and the reason for the return.":
      "، برقم الطلب وسبب الاسترجاع.",
    "Wait for our instructions.": "استنى تعليماتنا.",
    "We will confirm the return method and any reference number to write on the parcel.":
      "هنأكد طريقة الإرجاع وأي رقم مرجعي تكتبه على الطرد.",
    "Pack the item securely": "غلّف المنتج كويس",
    "with all accessories and the invoice or order number inside the parcel.":
      "مع كل ملحقاته والفاتورة أو رقم الطلب جوه الطرد.",
    "Hand it to the courier or drop it off": "سلّمه للمندوب أو ودّيه بنفسك",
    "exactly as instructed, and keep the receipt or tracking number until the return is complete.":
      "زي ما هنقول لك بالظبط، واحتفظ بالإيصال أو رقم التتبع لحد ما الاسترجاع يخلص.",
    "Please do not send an item back before contacting us, so your parcel can be matched to your order without delay.":
      "من فضلك ما ترجعش أي منتج قبل ما تكلمنا، عشان الطرد يتربط بطلبك من غير تأخير.",
    "4. Exchanges": "4. الاستبدال",
    "We can exchange the item for the same product, another variant or a different product, subject to stock.":
      "ممكن نبدل المنتج بنفس المنتج أو نسخة تانية أو منتج مختلف، حسب التوفر.",
    "If the replacement costs more, you pay the difference. If it costs less, we refund the difference.":
      "لو البديل أغلى، بتدفع الفرق. ولو أرخص، بنرجع لك الفرق.",
    "If the replacement is unavailable, you can choose another item or a refund.":
      "لو البديل مش متوفر، تقدر تختار منتج تاني أو تسترد فلوسك.",
    "5. Refunds and shipping costs": "5. رد الفلوس وتكلفة الشحن",
    "We inspect the item after it reaches us and notify you whether the return is approved.":
      "بنفحص المنتج بعد ما يوصلنا ونبلغك إذا كان الاسترجاع اتوافق عليه.",
    "Approved refunds are processed within": "الفلوس المعتمدة بتتحول خلال",
    "7 business days": "7 أيام عمل",
    "to the original payment method where possible. Cash-on-delivery orders are refunded by bank or wallet transfer to details you confirm with us.":
      "لوسيلة الدفع الأصلية لو أمكن. طلبات الدفع عند الاستلام بتترد بتحويل بنكي أو محفظة على بيانات تأكدها معانا.",
    "Your bank or payment provider may need extra time to show the refund after we process it.":
      "البنك أو مزود الدفع ممكن يحتاج وقت إضافي عشان الفلوس تظهر بعد ما نحوّلها.",
    "For a change-of-mind return, you pay the return shipping. The original delivery fee is not refunded unless the whole order was damaged, wrong, faulty or cancelled because of our error.":
      "لو الاسترجاع بسبب تغيير رأيك، بتدفع شحن الإرجاع. رسوم التوصيل الأصلية ما بتتردش إلا لو الطلب كله كان تالف أو غلط أو فيه عيب أو اتلغى بسبب خطأ من عندنا.",
    "6. Warranty and your rights": "6. الضمان وحقوقك",
    "This policy does not limit any product warranty or consumer right that applies to your purchase. For warranty service, email":
      "السياسة دي ما بتقللش أي ضمان منتج أو حق مستهلك ينطبق على شرائك. لخدمة الضمان، ابعت إيميل على",
    "or message us on WhatsApp with your order number and a description of the fault.":
      "أو ابعت لنا واتساب برقم الطلب ووصف العيب.",
    "Need help with a return?": "محتاج مساعدة في الاسترجاع؟",
    "Call or WhatsApp us on": "اتصل أو ابعت واتساب على",
    ", or email": ", أو ابعت إيميل على",
    "You have 30 days from delivery to request a return or exchange. Message us with your order number first, and we will send the return instructions.":
      "عندك 30 يوم من الاستلام تطلب فيهم استرجاع أو استبدال. ابعت لنا رقم الطلب الأول، وهنبعت لك تعليمات الإرجاع.",
  }),
    Object.assign(e, {
      "Before you buy: the full picture": "قبل ما تشتري: الصورة كاملة",
      "Key specs, everyday uses, how it works, compatibility checks, setup tips and the questions customers ask us most.":
        "أهم المواصفات والاستخدامات اليومية وطريقة التشغيل وتنبيهات التوافق ونصائح التركيب والأسئلة اللي بتتكرر من العملاء.",
      "Not sure it fits your setup? Book a call":
        "مش متأكد إنه يناسب عندك؟ احجز مكالمة",
      "What you can do with it": "تقدر تعمل بيه إيه",
      "How it works": "بيشتغل إزاي",
      "Check compatibility first": "اتأكد من التوافق الأول",
      "Setup & installation tips": "نصائح الإعداد والتركيب",
      "Questions about this product": "أسئلة عن المنتج ده",
      Display: "الشاشة",
      "6.9-inch QHD+ with Privacy Display": "6.9 بوصة QHD+ مع وضع الخصوصية",
      Camera: "الكاميرا",
      "200MP wide camera with telephoto":
        "كاميرا واسعة 200 ميجابكسل بعدسة مقربة",
      "Storage & memory": "التخزين والذاكرة",
      "12 GB + 256 GB up to 16 GB + 1 TB":
        "12 جيجا + 256 جيجا لحد 16 جيجا + 1 تيرا",
      "Frame & pen": "الإطار والقلم",
      "Armor Aluminum, built-in S Pen": "Armor Aluminum وقلم S Pen مدمج",
      "Which storage size should I choose?": "أختار مساحة تخزين قد إيه؟",
      "256 GB suits most people. Step up to 512 GB or 1 TB if you shoot a lot of video, keep offline media, or plan to keep the phone for several years.":
        "256 جيجا مناسبة لأغلب الناس. اطلع لـ512 جيجا أو 1 تيرا لو بتصوّر فيديو كتير أو بتحتفظ بملفات أوفلاين أو ناوي تخلي الموبايل معاك سنين.",
      "Does it work with my current SIM and number?":
        "هيشتغل بشريحتي ورقمي الحاليين؟",
      "Yes — move your SIM over, or ask your carrier to convert it to an eSIM if you prefer. Your number and plan stay the same.":
        "أيوه، انقل شريحتك زي ما هي، أو اطلب من الشبكة تحويلها لـeSIM لو تفضل كده. رقمك وباقتك هيفضلوا زي ما هما.",
      "What warranty do I get?": "الضمان إيه؟",
      "A standard 1-year brand warranty, plus 30-day returns with us if you change your mind and the phone is unused.":
        "ضمان علامة قياسي لمدة سنة، وكمان إرجاع خلال 30 يوم عندنا لو غيّرت رأيك والموبايل غير مستخدم.",
      "Work on documents and split-screen apps, then jot notes with the S Pen without opening a laptop.":
        "اشتغل على مستندات وتطبيقات بشاشة مقسومة، ودوّن ملاحظاتك بقلم S Pen من غير ما تفتح لابتوب.",
      "Shoot detailed photos and zoom in from far away with the telephoto camera.":
        "صوّر صور مليانة تفاصيل وقرّب من بعيد بالعدسة المقربة.",
      "Keep banking and messages private on the train or in a café with Privacy Display.":
        "حافظ على خصوصية البنك والرسائل في المواصلات أو الكافيه بوضع الخصوصية.",
      "Pick your storage and colour above — the price updates with your choice.":
        "اختار مساحة التخزين واللون فوق، والسعر بيتحدث مع اختيارك.",
      "Sign in with your Google or Samsung account and transfer your data from your old phone during setup.":
        "سجّل دخولك بحساب Google أو Samsung وانقل بياناتك من موبايلك القديم أثناء الإعداد.",
      "The S Pen lives inside the phone: pull it out to write, sketch, or control the camera remotely.":
        "قلم S Pen عايش جوه الموبايل: اسحبه للكتابة أو الرسم أو التحكم في الكاميرا عن بُعد.",
      "Check your carrier supports 5G in your area if 5G speed is a reason you are buying.":
        "اتأكد إن شبكتك بتدعم 5G في منطقتك لو سرعة 5G سبب من أسباب الشراء.",
      "Charging is USB-C; if your old charger is a different plug, add a USB-C charger and cable.":
        "الشحن USB-C؛ لو الشاحن القديم عندك بفيشة مختلفة، زوّد شاحن وكابل USB-C.",
      "Cases and screen guards must be made for this exact model so the S Pen slot and cameras stay clear.":
        "الجرابات وواقيات الشاشة لازم تكون معمولة للموديل ده بالظبط عشان مكان القلم والكاميرات يفضلوا مكشوفين.",
      "Charge it fully and run the software update before you move your data over.":
        "اشحنه بالكامل واعمل تحديث النظام قبل ما تنقل بياناتك.",
      "Set up fingerprint and face unlock, then turn on Privacy Display for the apps that need it.":
        "فعّل البصمة وفتح الوجه، وبعدين شغّل وضع الخصوصية للتطبيقات اللي محتاجاه.",
      "Fit a case and screen guard from day one — the display is the most expensive part to replace.":
        "ركّب جراب وواقي شاشة من أول يوم، لأن الشاشة أغلى جزء في الاستبدال.",
      Design: "التصميم",
      "Foldable titanium body": "جسم تيتانيوم قابل للطي",
      Chip: "الشريحة",
      "A20 Pro": "A20 Pro",
      Storage: "مساحة التخزين",
      "256 GB up to 2 TB": "256 جيجا لحد 2 تيرا",
      "Charging & port": "الشحن والمنفذ",
      "MagSafe and USB-C, 5G": "MagSafe وUSB-C و5G",
      "Is the folding screen durable for daily use?":
        "الشاشة القابلة للطي تستحمل الاستخدام اليومي؟",
      "It is built for everyday folding, and the titanium body protects it when closed. Like any foldable, keep sharp objects and grit away from the inner display.":
        "مصممة للفتح والقفل اليومي، وجسم التيتانيوم بيحميها وهي مقفولة. وزي أي موبايل قابل للطي، ابعد الحاجات الحادة والرمل عن الشاشة الداخلية.",
      "Can I move everything from my old iPhone?":
        "أقدر أنقل كل حاجة من الآيفون القديم؟",
      "Yes — Quick Start copies your apps, photos, messages and settings during setup, or you can restore from an iCloud backup.":
        "أيوه، Quick Start بينسخ التطبيقات والصور والرسائل والإعدادات أثناء الإعداد، أو تقدر تسترجع من نسخة iCloud.",
      "What if my colour is out of stock?": "لو اللون اللي عايزه مش متوفر؟",
      "Use Notify me on this page and we will message you on WhatsApp, email or browser notifications the moment it is back.":
        "استخدم «نبّهني» في الصفحة دي وهنبعت لك واتساب أو إيميل أو إشعار متصفح أول ما يرجع يتوفر.",
      "Open it up for a tablet-sized screen for reading, video and split-screen work.":
        "افتحه لشاشة بحجم تابلت للقراءة والفيديو والشغل بشاشة مقسومة.",
      "Close it down to a pocketable iPhone for calls, messages and photos on the go.":
        "اقفله ويرجع آيفون في جيبك للمكالمات والرسائل والصور وانت بره.",
      "Snap it onto MagSafe chargers, wallets and stands without cables.":
        "ثبّته على شواحن ومحافظ وحوامل MagSafe من غير كابلات.",
      "Choose storage and colour above; stock is shown per colour before you order.":
        "اختار مساحة التخزين واللون فوق؛ التوفر ظاهر لكل لون قبل ما تطلب.",
      "Set up with your Apple ID and transfer directly from your current iPhone, or restore from iCloud.":
        "اعمل الإعداد بـApple ID وانقل مباشرة من آيفونك الحالي، أو استرجع من iCloud.",
      "Apps adapt as you fold and unfold — start a video closed, open it to watch bigger.":
        "التطبيقات بتتأقلم مع الفتح والقفل: ابدأ فيديو وهو مقفول وافتحه تتفرج أكبر.",
      "MagSafe accessories need to be MagSafe-compatible; plain cases block the magnetic snap.":
        "إكسسوارات MagSafe لازم تكون متوافقة مع MagSafe؛ الجرابات العادية بتمنع التثبيت المغناطيسي.",
      "Cases must be made for this folding model — regular iPhone cases will not fit.":
        "الجرابات لازم تكون معمولة للموديل القابل للطي ده؛ جرابات الآيفون العادية مش هتركب.",
      "Check your carrier plan if you want to use 5G or convert your SIM to eSIM.":
        "راجع باقتك مع الشبكة لو عايز تستخدم 5G أو تحوّل شريحتك لـeSIM.",
      "Update iOS and finish the data transfer before you wipe or sell your old phone.":
        "حدّث iOS وخلّص نقل البيانات قبل ما تمسح موبايلك القديم أو تبيعه.",
      "Turn on Find My and iCloud backup so the phone is protected from day one.":
        "فعّل Find My والنسخ الاحتياطي على iCloud عشان الموبايل يبقى محمي من أول يوم.",
      "Fit a case made for the folding body and keep the hinge area free of dust and grit.":
        "ركّب جراب معمول للجسم القابل للطي وحافظ على منطقة المفصلة بعيد عن التراب والرمل.",
      Gangs: "عدد الخطوط",
      "1 to 4 gangs": "من 1 لـ4 خطوط",
      Connectivity: "الاتصال",
      "Wi-Fi, Zigbee, Matter or Z-Wave": "Wi-Fi أو Zigbee أو Matter أو Z-Wave",
      "Wall box": "علبة الحيطة",
      "86 × 86 mm, at least 35 mm deep": "86 × 86 مم وبعمق 35 مم على الأقل",
      "Load & wiring": "الحمل والتوصيل",
      "800 W per gang, no neutral needed": "800 وات لكل خط، من غير سلك نيوترال",
      "What happens when the power cuts out?":
        "إيه اللي بيحصل لما الكهربا تقطع؟",
      "The touch panel works again as soon as power returns, and the switch reconnects to your app or hub by itself. Schedules resume from the next set time.":
        "اللوحة اللمسية بتشتغل تاني أول ما الكهربا ترجع، والمفتاح بيرجع يتصل بالتطبيق أو الهب لوحده. والجداول بتكمل من أقرب موعد جاي.",
      "Can one switch control a whole room?":
        "مفتاح واحد يقدر يتحكم في غرفة كاملة؟",
      "Yes — choose the gang count that matches the light circuits in that room, then group them into one scene in the app so a single tap or voice command runs them together.":
        "أيوه، اختار عدد الخطوط اللي يناسب دوائر النور في الغرفة، وبعدين اجمعهم في مشهد واحد في التطبيق عشان لمسة واحدة أو أمر صوتي يشغلهم مع بعض.",
      "Can you install it for me?": "تقدروا تركبوه لي؟",
      "Yes. Send us a photo of your current switch and wall box on WhatsApp, or book a call from the contact page, and we will confirm the right version before installation.":
        "أيوه. ابعت لنا صورة المفتاح الحالي وعلبة الحيطة على واتساب، أو احجز مكالمة من صفحة التواصل، وهنأكد النسخة الصح قبل التركيب.",
      "Turn lights on and off from the wall, the app, or your voice — without getting up.":
        "شغّل واطفي النور من الحيطة أو التطبيق أو بصوتك، من غير ما تقوم.",
      "Set timers and schedules: hallway lights at sunset, everything off when you leave.":
        "اعمل مؤقتات وجداول: نور الطرقة مع الغروب، وكل حاجة تطفي وانت خارج.",
      "Build scenes with other smart devices — one tap for movie night or bedtime.":
        "اعمل مشاهد مع باقي الأجهزة الذكية: لمسة واحدة لليلة فيلم أو وقت النوم.",
      "Touch the glass panel, tap in the app, or ask Alexa or Google — the switch responds instantly.":
        "المس اللوحة الزجاجية أو دوس في التطبيق أو اطلب من Alexa أو Google، والمفتاح بيستجيب فورًا.",
      "Wi-Fi versions connect straight to your router; Zigbee, Matter and Z-Wave versions join a hub for a steadier mesh.":
        "نسخ Wi-Fi بتتصل بالراوتر مباشرة، ونسخ Zigbee وMatter وZ-Wave بتدخل على هب لشبكة أثبت.",
      "Timers and schedules keep running on their own, and the LED ring shows the state at a glance.":
        "المؤقتات والجداول بتشتغل لوحدها، وحلقة LED بتوضح الحالة من نظرة واحدة.",
      "Measure your wall box first: this square panel needs an 86 × 86 mm box at least 35 mm deep.":
        "قيس علبة الحيطة الأول: الوش المربع ده محتاج علبة 86 × 86 مم وبعمق 35 مم على الأقل.",
      "Lighting only, up to 800 W per gang — do not wire heaters, AC units or sockets through it.":
        "للإضاءة بس، لحد 800 وات لكل خط؛ ما توصّلش عليه سخانات أو تكييفات أو برايز.",
      "Zigbee, Matter and Z-Wave versions need a compatible hub; the Wi-Fi version needs 2.4 GHz Wi-Fi.":
        "نسخ Zigbee وMatter وZ-Wave محتاجة هب متوافق؛ ونسخة Wi-Fi محتاجة شبكة 2.4 جيجاهرتز.",
      "Switch the breaker off before you open the wall box, and photograph the old wiring before you disconnect anything.":
        "افصل القاطع قبل ما تفتح علبة الحيطة، وصوّر التوصيلات القديمة قبل ما تفك أي سلك.",
      "Count the gangs by the lights each switch controls today, not by the size of the plate.":
        "احسب عدد الخطوط بعدد الأنوار اللي كل مفتاح بيتحكم فيها دلوقتي، مش بحجم الوش.",
      "After fitting, pair the switch in the app while you are still next to it, then name each gang by room.":
        "بعد التركيب، اعمل الإقران في التطبيق وانت لسه جنبه، وسمّي كل خط باسم الغرفة.",
      "Model & plate": "الموديل والوش",
      "AVATTO TS02RD, US Standard rectangular":
        "AVATTO TS02RD، وش مستطيل US Standard",
      "Wi-Fi or Zigbee, RF433 remote": "Wi-Fi أو Zigbee وريموت RF433",
      "This is the US Standard rectangular plate (70 × 120 mm for 1 gang, wider per extra gang) — it does not fit square 86 × 86 mm boxes.":
        "ده الوش المستطيل US Standard ‏(70 × 120 مم لخط واحد وبيزيد مع كل خط)؛ ما بيركبش على العلب المربعة 86 × 86 مم.",
      "The Zigbee version needs a Zigbee hub; the Wi-Fi version connects to 2.4 GHz Wi-Fi directly.":
        "نسخة Zigbee محتاجة هب Zigbee؛ ونسخة Wi-Fi بتتصل بشبكة 2.4 جيجاهرتز مباشرة.",
      "Model & plates": "الموديل والأوشاش",
      "AVATTO TS02 — UK/EU square or US rectangular":
        "AVATTO TS02 — مربع UK/EU أو مستطيل US",
      "UK/EU 1–3 · US 1–4": "UK/EU من 1 لـ3 · US من 1 لـ4",
      "Wi-Fi or Zigbee": "Wi-Fi أو Zigbee",
      "Pick the plate that matches your wall box: UK/EU square, or US rectangular. They are not interchangeable.":
        "اختار الوش اللي يناسب علبة الحيطة عندك: مربع UK/EU أو مستطيل US، ودول مش بيتبدلوا مع بعض.",
      Voice: "الصوت",
      "Arabic voice assistant": "مساعد صوتي بالعربي",
      "Wi-Fi and Bluetooth": "Wi-Fi وBluetooth",
      Colours: "الألوان",
      "Black, White, Gray, Blue": "أسود وأبيض ورمادي وأزرق",
      Warranty: "الضمان",
      "1 year, 30-day replacement": "سنة، واستبدال خلال 30 يوم",
      "Does Yasmina understand Egyptian Arabic?":
        "ياسمينا بتفهم العربي المصري؟",
      "Yes — she is made to be spoken to in Arabic, including everyday requests for music, timers, weather and smart-home control.":
        "أيوه، معمولة عشان تكلمها بالعربي، بما فيه الطلبات اليومية للمزيكا والمؤقتات والطقس والتحكم في البيت الذكي.",
      "Can she control my smart switches?":
        "تقدر تتحكم في المفاتيح الذكية عندي؟",
      "Yes, once the switches are linked in the app. Then a voice command can run a single light or a whole scene.":
        "أيوه، أول ما المفاتيح ترتبط في التطبيق. وبعدين أمر صوتي واحد يشغّل نور واحد أو مشهد كامل.",
      "What if my colour sells out?": "لو اللون اللي عايزه خلص؟",
      "Stock is shown per colour on this page. Use Notify me and we will tell you the moment your colour is back.":
        "التوفر ظاهر لكل لون في الصفحة دي. استخدم «نبّهني» وهنقول لك أول ما لونك يرجع يتوفر.",
      "Ask for music, radio, weather, news and timers in Arabic — hands free.":
        "اطلب مزيكا وراديو وطقس وأخبار ومؤقتات بالعربي، من غير ما تستخدم إيدك.",
      "Control smart lights, switches and scenes by voice from the sofa or bed.":
        "اتحكم في النور والمفاتيح والمشاهد الذكية بصوتك من الكنبة أو السرير.",
      "Set reminders and alarms for the kitchen, study time, or leaving the house.":
        "اعمل تذكيرات ومنبهات للمطبخ أو وقت المذاكرة أو قبل ما تخرج من البيت.",
      "Plug it in, connect it to your Wi-Fi in the app, and Yasmina is ready to listen.":
        "وصّلها بالكهربا واربطها بالواي فاي من التطبيق، وياسمينا جاهزة تسمعك.",
      "Say the wake word, then your request in Arabic — music, a timer, or a smart-home command.":
        "قول كلمة التنبيه وبعدين طلبك بالعربي: مزيكا أو مؤقت أو أمر للبيت الذكي.",
      "Link your smart switches and lights in the app once, then control them by room name.":
        "اربط المفاتيح والأنوار الذكية في التطبيق مرة واحدة، وبعدين اتحكم فيها باسم الغرفة.",
      "Needs a stable Wi-Fi connection where you place it; thick walls and distance weaken voice responses.":
        "محتاجة اتصال واي فاي ثابت في مكانها؛ الحيطة السميكة والبعد بيضعفوا استجابة الصوت.",
      "Smart-home control works with the devices linked in the app — check your switches and lights can be added.":
        "التحكم في البيت الذكي بيشتغل مع الأجهزة المرتبطة في التطبيق؛ اتأكد إن المفاتيح والأنوار عندك تقدر تتضاف.",
      "Bluetooth covers pairing a phone for audio; voice features themselves run over Wi-Fi.":
        "Bluetooth لاقتران الموبايل للصوت؛ ومزايا الصوت نفسها بتشتغل على الواي فاي.",
      "Place it where you talk most — living room or kitchen — away from the TV speakers.":
        "حطها في المكان اللي بتتكلم فيه أكتر، الصالة أو المطبخ، بعيد عن سماعات التلفزيون.",
      "Name rooms and devices clearly in the app so voice commands land first time.":
        "سمّي الغرف والأجهزة بوضوح في التطبيق عشان الأوامر الصوتية تتنفذ من أول مرة.",
      "Try a few commands after setup: a timer, music, and one light — then adjust placement if needed.":
        "جرّب كام أمر بعد الإعداد: مؤقت ومزيكا ونور واحد، وبعدين عدّل مكانها لو احتجت.",
      "Sales & product advice": "المبيعات ونصيحة المنتج",
      "Choosing between models, compatibility, or a bundle for your home.":
        "الاختيار بين موديلات أو التوافق أو باقة لبيتك.",
      "Order status & delivery": "حالة الطلب والتوصيل",
      "Where your order is, delivery timing, or changing an address.":
        "طلبك وصل لفين أو موعد التوصيل أو تغيير العنوان.",
      "Installation & setup": "التركيب والإعداد",
      "Fitting a switch, pairing devices, or booking an installer.":
        "تركيب مفتاح أو ربط أجهزة أو حجز فني تركيب.",
      "Warranty, returns & faults": "الضمان والاسترجاع والأعطال",
      "A faulty item, a return or exchange, or a warranty claim.":
        "منتج فيه عيب أو استرجاع أو استبدال أو طلب ضمان.",
      "Projects & business": "المشاريع والأعمال",
      "A villa, office, shop or compound — design, quote and installation.":
        "فيلا أو مكتب أو محل أو كمبوند: تصميم وعرض سعر وتركيب.",
      "Something else": "حاجة تانية",
      "Anything that does not fit the topics above.":
        "أي حاجة مش داخلة في المواضيع اللي فوق.",
      "What is this about?": "الموضوع عن إيه؟",
      "Pick a topic and we route you to the right team — the form, email and WhatsApp below update to match.":
        "اختار الموضوع وهنوصّلك للفريق الصح؛ النموذج والإيميل وواتساب تحت هيتظبطوا على اختيارك.",
      "You are contacting us about:": "انت بتتواصل معانا بخصوص:",
      "Fastest way:": "أسرع طريقة:",
      "WhatsApp us": "كلمنا واتساب",
      "Email this team": "ابعت إيميل للفريق ده",
      Call: "اتصل",
      "Prefer we call you?": "تفضل إحنا نكلمك؟",
      "Leave your number, the topic, and a time that suits you. This opens WhatsApp with your request ready to send — we confirm the exact call time there.":
        "سيب رقمك والموضوع والوقت اللي يناسبك. ده هيفتح واتساب وطلبك جاهز للإرسال، وهنأكد موعد المكالمة بالظبط هناك.",
      "Mobile number": "رقم الموبايل",
      "Preferred day": "اليوم المفضل",
      "Preferred time": "الوقت المفضل",
      "Anything we should know first? (optional)":
        "في حاجة لازم نعرفها الأول؟ (اختياري)",
      "Request the call on WhatsApp": "اطلب المكالمة على واتساب",
      "Request by email instead": "اطلب بالإيميل بدل كده",
      "As soon as possible": "في أسرع وقت",
      Today: "النهارده",
      Tomorrow: "بكرة",
      "This week": "الأسبوع ده",
      Morning: "الصبح",
      Afternoon: "بعد الضهر",
      Evening: "بالليل",
      "Any time": "أي وقت",
      "Projects & Solutions": "المشاريع والحلول",
      "Smart homes and workplaces, designed end to end":
        "بيوت وأماكن شغل ذكية، مصممة من الأول للآخر",
      "One product is easy. A whole home, office or shop that works together takes design: the right switches, hubs and scenes, wiring checked before anything is ordered, and everything configured and handed over working.":
        "منتج واحد سهل. لكن بيت أو مكتب أو محل كامل يشتغل مع بعضه محتاج تصميم: المفاتيح والهبات والمشاهد الصح، وفحص التوصيلات قبل ما أي حاجة تتطلب، وكل حاجة تتظبط وتتسلم شغالة.",
      "Request a project quote": "اطلب عرض سعر لمشروع",
      "Book a consultation call": "احجز مكالمة استشارة",
      "What every project includes": "كل مشروع بيشمل إيه",
      "A device list matched to your rooms, wall boxes and wiring — checked before you pay.":
        "قائمة أجهزة مناسبة لغرفك وعلب الحيطة والتوصيلات عندك، ومتفحصة قبل ما تدفع.",
      "One clear quote: devices, installation and configuration, item by item.":
        "عرض سعر واحد واضح: الأجهزة والتركيب والإعداد، بند بند.",
      "Installation and app setup, with rooms and scenes named the way you use them.":
        "تركيب وإعداد التطبيق، مع تسمية الغرف والمشاهد بالطريقة اللي بتستخدمها.",
      "Handover walkthrough plus warranty and support after we leave.":
        "شرح عند التسليم، وضمان ودعم بعد ما نمشي.",
      "Who we build for": "بنبني لمين",
      "The same building blocks, sized and priced for the space. Pick the closest match — the quote form below starts from there.":
        "نفس المكونات، بحجم وسعر يناسبوا المكان. اختار الأقرب ليك، ونموذج عرض السعر تحت بيبدأ من هناك.",
      "Apartments & villas": "شقق وفيلات",
      "Lighting scenes, voice control and switches the whole family can use — fitted room by room or all at once.":
        "مشاهد إضاءة وتحكم صوتي ومفاتيح كل العيلة تقدر تستخدمها، غرفة غرفة أو مرة واحدة.",
      "Offices & clinics": "مكاتب وعيادات",
      "Meeting-room scenes, lights that follow working hours, and one app for the whole floor.":
        "مشاهد لغرف الاجتماعات، ونور يمشي مع مواعيد الشغل، وتطبيق واحد للدور كله.",
      "Retail & cafés": "محلات وكافيهات",
      "Opening and closing scenes, display lighting on schedule, and control from the counter or your phone.":
        "مشاهد فتح وقفل، وإضاءة عرض بجدول، وتحكم من الكاونتر أو موبايلك.",
      "Developers & compounds": "مطورين وكمبوندات",
      "Repeatable unit packages with per-unit device lists, so every handover is the same standard.":
        "باقات وحدات قابلة للتكرار بقائمة أجهزة لكل وحدة، عشان كل تسليم يبقى بنفس المستوى.",
      "Three levels of smart": "ثلاث مستويات من الذكاء",
      "Start where your budget is comfortable. Every level can grow later — devices from the first level keep working in the next.":
        "ابدأ من اللي يناسب ميزانيتك. كل مستوى يقدر يكبر بعدين، وأجهزة المستوى الأول بتفضل شغالة في اللي بعده.",
      "Start with this level": "ابدأ بالمستوى ده",
      "Smart switches in the rooms you use most":
        "مفاتيح ذكية في الغرف اللي بتستخدمها أكتر",
      "App and voice control, timers included":
        "تحكم بالتطبيق والصوت، والمؤقتات جاهزة",
      "No rewiring in most homes": "من غير إعادة توصيل في أغلب البيوت",
      "Start smart": "ابدأ بذكاء",
      "Best for: first rooms and rentals": "الأفضل لـ: أول غرف والإيجار",
      "Switches and lighting across the whole home":
        "مفاتيح وإضاءة في البيت كله",
      "Hub-based mesh for a steadier connection": "شبكة بهب لاتصال أثبت",
      "Scenes for morning, movie night and bedtime":
        "مشاهد للصبح وليلة الفيلم ووقت النوم",
      "Voice assistant in the main living space":
        "مساعد صوتي في مساحة المعيشة الرئيسية",
      "Comfort home": "بيت مريح",
      "Best for: full apartments and villas": "الأفضل لـ: شقق وفيلات كاملة",
      "Every circuit planned room by room": "كل دائرة مخططة غرفة غرفة",
      "Schedules tied to opening and working hours":
        "جداول مربوطة بمواعيد الفتح والشغل",
      "Staff and family access, room by room":
        "صلاحيات للموظفين والعيلة، غرفة غرفة",
      "Priority support after handover": "دعم بأولوية بعد التسليم",
      "Full control": "تحكم كامل",
      "Best for: offices, retail and large homes":
        "الأفضل لـ: مكاتب ومحلات وبيوت كبيرة",
      "How a project runs": "المشروع بيمشي إزاي",
      "Tell us about the space": "قول لنا عن المكان",
      "Rooms, city, and what you want to control. Photos of your current switches help a lot.":
        "الغرف والمدينة وعايز تتحكم في إيه. صور المفاتيح الحالية بتساعد جدًا.",
      "Survey & design": "معاينة وتصميم",
      "We check wall boxes, wiring, loads and Wi-Fi coverage, then design the device list.":
        "بنفحص علب الحيطة والتوصيلات والأحمال وتغطية الواي فاي، وبعدين نصمم قائمة الأجهزة.",
      "Clear quote": "عرض سعر واضح",
      "Devices, installation and configuration priced item by item. No surprises later.":
        "الأجهزة والتركيب والإعداد مسعّرة بند بند. من غير مفاجآت بعدين.",
      "Install & configure": "تركيب وإعداد",
      "Fitting, pairing and scenes set up room by room, tested as we go.":
        "تركيب وربط ومشاهد بتتظبط غرفة غرفة، وبتتجرب أول بأول.",
      "Handover & support": "تسليم ودعم",
      "A walkthrough for everyone who will use it, plus warranty and a team you can call.":
        "شرح لكل اللي هيستخدم النظام، وضمان وفريق تقدر تكلمه.",
      "Tell us about your project": "قول لنا عن مشروعك",
      "This opens WhatsApp with your project details ready to send. Prefer email? Send the same details to info@zon.eg instead.":
        "ده هيفتح واتساب وتفاصيل مشروعك جاهزة للإرسال. تفضل الإيميل؟ ابعت نفس التفاصيل على info@zon.eg بدل كده.",
      "Project type": "نوع المشروع",
      "City / area": "المدينة / المنطقة",
      "Size (rooms or units)": "الحجم (غرف أو وحدات)",
      "Level you are thinking of": "المستوى اللي بتفكر فيه",
      "When do you want to start?": "عايز تبدأ إمتى؟",
      "What do you want to control?": "عايز تتحكم في إيه؟",
      "Send project details on WhatsApp": "ابعت تفاصيل المشروع على واتساب",
      "Send by email instead": "ابعت بالإيميل بدل كده",
      Apartment: "شقة",
      Villa: "فيلا",
      "Office or clinic": "مكتب أو عيادة",
      "Shop or café": "محل أو كافيه",
      "Compound / multiple units": "كمبوند / وحدات متعددة",
      "Within a month": "خلال شهر",
      "In 1–3 months": "خلال 1–3 شهور",
      "Just planning": "لسه بخطط",
      "Not sure yet": "لسه مش متأكد",
      "Project questions": "أسئلة المشاريع",
      "Do I need to rewire my home?": "لازم أعيد توصيل البيت؟",
      "Usually not. Our switches work without a neutral wire in most existing wall boxes. The survey confirms your boxes and loads before we quote, so you know before you commit.":
        "غالبًا لأ. مفاتيحنا بتشتغل من غير سلك نيوترال في أغلب علب الحيطة الموجودة. والمعاينة بتأكد العلب والأحمال عندك قبل عرض السعر، فبتعرف قبل ما تلتزم.",
      "Can I start with a few rooms and expand later?":
        "أقدر أبدأ بكام غرفة وأكبر بعدين؟",
      "Yes — that is exactly what the levels are for. Devices installed first keep working when you add rooms, a hub, or scenes later.":
        "أيوه، وده بالظبط دور المستويات. الأجهزة اللي اتركبت الأول بتفضل شغالة لما تزود غرف أو هب أو مشاهد بعدين.",
      "How is the quote calculated?": "عرض السعر بيتحسب إزاي؟",
      "Per device, plus installation and configuration, itemised in one quote. The survey fixes the device list first, so the price you approve is the price you pay.":
        "لكل جهاز، زائد التركيب والإعداد، وكل ده مفصّل في عرض سعر واحد. المعاينة بتثبت قائمة الأجهزة الأول، فالسعر اللي توافق عليه هو اللي بتدفعه.",
      "What support do I get after handover?": "الدعم بعد التسليم شكله إيه؟",
      "A walkthrough at handover, warranty on the devices, and our team on phone and WhatsApp at 01070009600 for questions, changes and faults.":
        "شرح عند التسليم، وضمان على الأجهزة، وفريقنا على التليفون وواتساب على 01070009600 للأسئلة والتعديلات والأعطال.",
      "Planning a smart home or workplace?": "بتخطط لبيت أو مكان شغل ذكي؟",
      "We design, supply, install and configure complete projects — apartments, villas, offices and shops — with one clear quote before you commit.":
        "بنصمم ونورّد ونركّب ونظبط مشاريع كاملة: شقق وفيلات ومكاتب ومحلات، بعرض سعر واحد واضح قبل ما تلتزم.",
      "Explore projects & solutions": "استكشف المشاريع والحلول",
      "Survey first: wiring and wall boxes checked":
        "معاينة الأول: التوصيلات وعلب الحيطة بتتفحص",
      "Devices, installation and setup in one quote":
        "الأجهزة والتركيب والإعداد في عرض سعر واحد",
      "Handover walkthrough and ongoing support": "شرح عند التسليم ودعم مستمر",
    }));
  let s = {
      "home-1": "الرئيسية 1 | برايم للإلكترونيات",
      "home-2": "الرئيسية 2 | برايم للإلكترونيات",
      shop: "المتجر | برايم للإلكترونيات",
      category: "الكمبيوتر وملحقاته | برايم للإلكترونيات",
      subcategory: "اللابتوبات | برايم للإلكترونيات",
      product: "Samsung Galaxy S26 Ultra | برايم للإلكترونيات",
      "product-iphone": "Apple iPhone Duo | برايم للإلكترونيات",
      "product-switch": "Smart Touch Switch | برايم للإلكترونيات",
      "product-switch-us": "مفتاح لمس ذكي (US Standard) | برايم للإلكترونيات",
      "product-switch-ts02": "مفتاح لمس ذكي AVATTO TS02 | برايم للإلكترونيات",
      "product-yasmina": "المساعد الصوتي ياسمينا | برايم للإلكترونيات",
      brands: "كل العلامات التجارية | برايم للإلكترونيات",
      "brand-avatto": "AVATTO | برايم للإلكترونيات",
      projects: "المشاريع والحلول | برايم للإلكترونيات",
      contact: "اتصل بنا | برايم للإلكترونيات",
      returns: "الاسترجاع والاستبدال | برايم للإلكترونيات",
      cart: "السلة | برايم للإلكترونيات",
      wishlist: "المفضلة | برايم للإلكترونيات",
      login: "تسجيل الدخول | برايم للإلكترونيات",
      signup: "إنشاء حساب | برايم للإلكترونيات",
      "reset-password": "إعادة تعيين كلمة المرور | برايم للإلكترونيات",
      account: "حسابي | برايم للإلكترونيات",
      orders: "الطلبات | برايم للإلكترونيات",
      invoices: "الفواتير | برايم للإلكترونيات",
      addresses: "العناوين | برايم للإلكترونيات",
      "payment-methods": "طرق الدفع | برايم للإلكترونيات",
      security: "الاتصال والأمان | برايم للإلكترونيات",
      "warranty-check": "فحص الضمان | برايم للإلكترونيات",
      "track-order": "تتبع طلبك | برايم للإلكترونيات",
      points: "النقاط والمحفظة | برايم للإلكترونيات",
      alerts: "المفضلة والتنبيهات | برايم للإلكترونيات",
      notifications: "الإشعارات | برايم للإلكترونيات",
      "my-warranty": "ضماني | برايم للإلكترونيات",
      reviews: "تقييماتي | برايم للإلكترونيات",
      settings: "الإعدادات | برايم للإلكترونيات",
    },
    l = { ...ot },
    c = (t) => e[t] || t,
    f = (t, C, n, g) => (t === 1 ? C : t >= 3 && t <= 10 ? n : g),
    S = [
      [/^\(?(\d+)% OFF\)?$/, (t) => "خصم " + t[1] + "٪"],
      [
        /^(.+) - (\d+) items?$/,
        (t) =>
          c(t[1]) + " - " + t[2] + " " + f(+t[2], "منتج", "منتجات", "منتج"),
      ],
      [
        /^Showing (\d+) of (\d+) results$/,
        (t) => "عرض " + t[1] + " من " + t[2] + " نتيجة",
      ],
      [/^Show (\d+) results?$/, (t) => "عرض " + t[1] + " نتيجة"],
      [/^See all (\d+) results?$/, (t) => "عرض كل " + t[1] + " نتيجة"],
      [/^(\d+) result\(s\)$/, (t) => t[1] + " نتيجة"],
      [
        /^(\d+) Products$/,
        (t) => t[1] + " " + f(+t[1], "منتج", "منتجات", "منتج"),
      ],
      [
        /^(\d+) items?$/,
        (t) => t[1] + " " + f(+t[1], "منتج", "منتجات", "منتج"),
      ],
      [
        /^\((\d+) items?\)$/,
        (t) => "(" + t[1] + " " + f(+t[1], "منتج", "منتجات", "منتج") + ")",
      ],
      [
        /^(\d+) reviews?$/,
        (t) => (t[1] === "2" ? "مراجعتان" : t[1] + " مراجعة"),
      ],
      [
        /^(\d+) sold in last 24 hours$/,
        (t) => "بيع " + t[1] + " في آخر 24 ساعة",
      ],
      [
        /^(\d+) people are viewing this right now$/,
        (t) => t[1] + " أشخاص يشاهدون هذا الآن",
      ],
      [/^Question (\d+)$/, (t) => "السؤال " + t[1]],
      [/^Save (.+)$/, (t) => "وفّر " + t[1]],
      [/^Starting at (.+)$/, (t) => "يبدأ من " + t[1]],
      [/^(\d+) stars & up$/, (t) => t[1] + " نجوم فأكثر"],
      [/^(\d+) inch$/, (t) => t[1] + " بوصة"],
      [
        /^Ends in (\d+)d (\d+)h (\d+)m (\d+)s$/,
        (t) =>
          "ينتهي خلال " + t[1] + "ي " + t[2] + "س " + t[3] + "د " + t[4] + "ث",
      ],
      [
        /^(\d+)d (\d+)h (\d+)m (\d+)s$/,
        (t) => t[1] + "ي " + t[2] + "س " + t[3] + "د " + t[4] + "ث",
      ],
      [/^›\s*(.+)$/, (t) => "‹ " + c(t[1])],
      [
        /^(.+) \((\d+)\)$/,
        (t) => (e[t[1]] ? e[t[1]] + " (" + t[2] + ")" : null),
      ],
      [/^View product: (.+)$/, (t) => "عرض المنتج: " + t[1]],
      [/^View (.+)$/, (t) => "عرض " + t[1]],
      [
        /^Color: (.+) — out of stock$/,
        (t) => "اللون: " + c(t[1]) + " — غير متوفر",
      ],
      [/^Color: (.+)$/, (t) => "اللون: " + c(t[1])],
      [/^(.+) — out of stock$/, (t) => c(t[1]) + " — غير متوفر"],
      [/^Previous product: (.+)$/, (t) => "المنتج السابق: " + t[1]],
      [/^Rated ([\d.]+) out of 5$/, (t) => "التقييم " + t[1] + " من 5"],
      [/^Show image (\d+): (.+)$/, (t) => "عرض الصورة " + t[1] + ": " + t[2]],
      [/^Notify me when available: (.+)$/, (t) => "نبّهني عند التوفر: " + t[1]],
      [/^Notification set for (.+)$/, (t) => "تم ضبط التنبيه لـ " + t[1]],
      [/^Remove (.+) from cart$/, (t) => "إزالة " + t[1] + " من السلة"],
      [/^Decrease quantity of (.+)$/, (t) => "تقليل كمية " + t[1]],
      [/^Increase quantity of (.+)$/, (t) => "زيادة كمية " + t[1]],
      [/^Quantity of (.+)$/, (t) => "كمية " + t[1]],
      [
        /^We will notify you (.+) as soon as (.+) is back in stock\.$/,
        (t) =>
          "سنخبرك " +
          t[1]
            .replace("on WhatsApp at", "على واتساب على الرقم")
            .replace("by email at", "بالبريد على")
            .replace("in this browser", "في هذا المتصفح")
            .replace(/ and /g, " و")
            .replace(/, /g, "، ") +
          " بمجرد عودة " +
          t[2] +
          " إلى المخزون.",
      ],
    ];
  (Object.assign(e, {
    "Your account": "حسابك",
    "Refunds & replacements": "الاسترداد والاستبدال",
    "Order tracking": "تتبع الطلب",
    "Delivery info": "معلومات التوصيل",
    "Taxes & fees": "الضرائب والرسوم",
    Blog: "المدونة",
    Community: "المجتمع",
    Forums: "المنتديات",
    "Pricing and Plans": "الأسعار والخطط",
    "All product names, logos, brands, images, and product ratings used on this demo website are for demonstration purposes only and the property of their respective owners.":
      "جميع أسماء المنتجات والشعارات والعلامات التجارية والصور وتقييمات المنتجات المستخدمة في هذا الموقع التجريبي هي لأغراض العرض فقط، وهي ملك لأصحابها.",
    "These brands are not affiliated with or do not endorse this product. Demo products and images are not part of the theme purchase.":
      "هذه العلامات التجارية غير مرتبطة بهذا المنتج ولا تؤيده. والمنتجات والصور التجريبية ليست جزءًا من شراء القالب.",
    "Delivery is free on qualifying orders. Domestic orders arrive in 3–6 days and international ones in 12–26 days, with support on hand 24 x 7.":
      "التوصيل مجاني على الطلبات المؤهلة. الطلبات المحلية بتوصل في 3–6 أيام والدولية في 12–26 يوم، والدعم موجود على مدار الساعة.",
    "Shipping and taxes are calculated at checkout, so you see the full total before you pay. Every invoice stays in your account afterwards.":
      "الشحن والضرائب بيتحسبوا عند إتمام الشراء، فبتشوف الإجمالي كامل قبل ما تدفع. وكل فاتورة بتفضل موجودة في حسابك بعدها.",
    "New arrivals, buying guides and the tech we’re excited about. The quickest way to see what’s just landed is the shop itself.":
      "وصل حديثًا، وأدلة شراء، والتقنيات اللي متحمسين لها. وأسرع طريقة تشوف بيها اللي لسه واصل هي المتجر نفسه.",
    "Questions about a product, an order or a setup at home? Our team answers 24 x 7, every day of the week.":
      "عندك سؤال عن منتج أو طلب أو تجهيزة في البيت؟ فريقنا بيرد على مدار الساعة، كل أيام الأسبوع.",
    "Comparing two models or stuck on a setup? Send us the question and we’ll help you pick, connect and configure it.":
      "بتقارن بين موديلين أو واقف في تجهيزة؟ ابعتلنا السؤال وهنساعدك تختار وتوصل وتضبط كل حاجة.",
    "Prices show in EGP (Egyptian pounds). Switch the language to Arabic and they show as ج.م.":
      "الأسعار بتظهر بالجنيه المصري (ج.م).",
    "Scroll for more": "مرّر للمزيد",
    "Edit profile": "تعديل الملف الشخصي",
    "All Products": "كل المنتجات",
    Brand: "العلامة التجارية",
    Storage: "التخزين",
    "Display Size": "مقاس الشاشة",
    Color: "اللون",
    Availability: "التوفر",
    Rating: "التقييم",
    Tags: "الوسوم",
    RESET: "إعادة تعيين",
    "In stock": "متوفر",
    "Out of stock": "غير متوفر",
    "Low stock": "مخزون قليل",
    "& above": "فأكثر",
    "Clear Filters": "مسح الفلاتر",
    "Clear filters": "مسح الفلاتر",
    Filters: "الفلاتر",
    "Close filters": "إغلاق الفلاتر",
    New: "جديد",
    Arrival: "وصل للتو",
    "New Arrival": "وصل للتو",
    "Desktop PCs": "أجهزة سطح المكتب",
    Monitors: "الشاشات",
    Printers: "الطابعات",
    "Cases & Covers": "الجرابات والأغطية",
    "Screen Guards": "حماية الشاشة",
    "Smart TV": "التلفزيون الذكي",
    "Sound Systems": "أنظمة الصوت",
    "Home Theaters": "المسارح المنزلية",
    "Photo Cameras": "كاميرات التصوير",
    "Video Cameras": "كاميرات الفيديو",
    "DSLR Cameras": "كاميرات DSLR",
    Earbuds: "سماعات الأذن",
    "Over-Ear Headphones": "سماعات فوق الأذن",
    "Bluetooth Headsets": "سماعات بلوتوث",
    "Smart Watches": "الساعات الذكية",
    "Fitness Trackers": "أجهزة تتبع اللياقة",
    Pink: "وردي",
    Silver: "فضي",
    Gray: "رمادي",
    Yellow: "أصفر",
    Gold: "ذهبي",
    Orange: "برتقالي",
    Green: "أخضر",
    Blue: "أزرق",
    Red: "أحمر",
    Purple: "بنفسجي",
    Navy: "كحلي",
    Black: "أسود",
    White: "أبيض",
    "Face Recognition": "التعرف على الوجه",
    "Stylus Support": "دعم القلم",
    "Fingerprint Sensor": "مستشعر بصمة",
    "Wireless Charging": "شحن لاسلكي",
    Subwoofer: "مضخم صوت",
    Device: "جهاز",
    Electric: "كهربائي",
    Gadget: "أداة ذكية",
    Exclusive: "حصري",
    "Full-Frame": "إطار كامل",
    "Image Stabilization": "تثبيت الصورة",
    "Voice Assistant": "مساعد صوتي",
    "Noise Cancellation": "إلغاء الضوضاء",
    "Heart Rate": "نبض القلب",
    Aluminum: "ألومنيوم",
    "Sleep Tracking": "تتبع النوم",
    "Haptic Feedback": "اهتزاز لمسي",
    Best: "الأفضل",
    Telephoto: "عدسة مقربة",
    Titanium: "تيتانيوم",
    Foldable: "قابل للطي",
    "Newest Arrivals": "الأحدث وصولًا",
    "Name (A-Z)": "الاسم (أ-ي)",
    "Price - Low to High": "السعر - من الأقل للأعلى",
    "Price - High to Low": "السعر - من الأعلى للأقل",
    "No products match these filters": "لا توجد منتجات مطابقة لهذه الفلاتر",
    "Try removing a filter, or clear them all to see the full list again.":
      "جرّب إزالة فلتر، أو امسحها كلها لرؤية القائمة كاملة مرة أخرى.",
    Orders: "الطلبات",
    Invoices: "الفواتير",
    Addresses: "العناوين",
    "Payment Methods": "طرق الدفع",
    "Connection & Security": "الاتصال والأمان",
    "Your details, the way the store knows you.": "بياناتك كما يعرفها المتجر.",
    "Profile details": "بيانات الملف الشخصي",
    "Full name": "الاسم الكامل",
    Phone: "الهاتف",
    "Save changes": "حفظ التغييرات",
    "Saved. The account drawer shows the new name already.":
      "اتحفظت. درج الحساب بيعرض الاسم الجديد دلوقتي.",
    "Quick links": "روابط سريعة",
    "Every order on this account, newest first.":
      "كل طلبات الحساب ده، الأحدث الأول.",
    "Order #SO1042": "طلب #SO1042",
    "Order #SO1031": "طلب #SO1031",
    "Order #SO1007": "طلب #SO1007",
    "18 December 2026": "18 ديسمبر 2026",
    "2 December 2026": "2 ديسمبر 2026",
    "14 November 2026": "14 نوفمبر 2026",
    "On its way": "في الطريق",
    Delivered: "اتسلّم",
    "View invoice": "عرض الفاتورة",
    "Buy again": "اشتري تاني",
    Total: "الإجمالي",
    "Qty 1": "الكمية 1",
    "A copy of every invoice, ready to download.":
      "نسخة من كل فاتورة، جاهزة للتنزيل.",
    Paid: "مدفوعة",
    Download: "تنزيل",
    "Where your orders go. The default one is picked for you at checkout.":
      "عناوين توصيل طلباتك. الافتراضي بيتم اختياره ليك عند الدفع.",
    "Home address": "عنوان البيت",
    Office: "المكتب",
    Default: "الافتراضي",
    "Make default": "اجعله الافتراضي",
    "Add a new address": "إضافة عنوان جديد",
    Label: "اسم العنوان",
    "Street address": "العنوان",
    City: "المدينة",
    "Postal code": "الرمز البريدي",
    "Save address": "حفظ العنوان",
    "Address added above.": "العنوان اتضاف فوق.",
    "Home, Office, Mother…": "البيت، المكتب، بيت الوالدة…",
    "Street, building, floor, apartment": "الشارع، المبنى، الدور، الشقة",
    Cairo: "القاهرة",
    "How you pay at checkout. Card details never sit on this page.":
      "طرق الدفع عند إتمام الطلب. بيانات الكارت مش بتتخزن في الصفحة دي أبدًا.",
    "Card ending 4242": "كارت ينتهي بـ 4242",
    "Expires 08/2028": "ينتهي في 08/2028",
    "Cash on delivery": "الدفع عند الاستلام",
    "Pay the courier when your order arrives": "ادفع للمندوب لما الطلب يوصلك",
    "Vodafone Cash": "فودافون كاش",
    "A new card is added at checkout, on the payment provider's own page.":
      "الكارت الجديد بيتضاف عند الدفع، في صفحة مقدم خدمة الدفع نفسه.",
    "Your sign-in, your password, and the devices still connected.":
      "تسجيل دخولك وكلمة المرور والأجهزة اللي لسه متصلة.",
    "Change password": "تغيير كلمة المرور",
    "Current password": "كلمة المرور الحالية",
    "New password": "كلمة المرور الجديدة",
    "Password changed. Other devices will ask you to sign in again.":
      "كلمة المرور اتغيرت. الأجهزة التانية هتطلب تسجيل الدخول من جديد.",
    "Connected devices": "الأجهزة المتصلة",
    "This device": "الجهاز ده",
    Current: "الحالي",
    "Browser • Cairo, Egypt • Active now": "متصفح • القاهرة، مصر • نشط دلوقتي",
    "Android phone": "هاتف أندرويد",
    "Chrome • Cairo, Egypt • 2 hours ago": "Chrome • القاهرة، مصر • من ساعتين",
    "Windows laptop": "لابتوب ويندوز",
    "Edge • Giza, Egypt • Yesterday": "Edge • الجيزة، مصر • امبارح",
    "Sign out": "تسجيل الخروج",
    "Sign out everywhere else": "تسجيل الخروج من كل الأجهزة التانية",
    "Only this device is still connected.": "الجهاز ده بس اللي لسه متصل.",
  }),
    S.push(
      [/^Show (\d+) results?$/, (t) => "عرض " + t[1] + " نتيجة"],
      [/^Remove filter: (.+)$/, (t) => "إزالة الفلتر: " + (e[t[1]] || t[1])],
      [
        /^Show subcategories: (.+)$/,
        (t) => "عرض التصنيفات الفرعية: " + (e[t[1]] || t[1]),
      ],
      [
        /^Order (#\S+) • (.+)$/,
        (t) => "طلب " + t[1] + " • " + (e[t[2]] || t[2]),
      ],
      [/^(.+) ★ & above$/, (t) => t[1] + " ★ فأكثر"],
    ),
    Object.assign(e, {
      "Free Delivery": "توصيل مجاني",
      "24 x 7 Support": "دعم 24×7",
      "30 Days Return": "إرجاع خلال 30 يوم",
      "Find Your Next Favourite.": "اكتشف مفضلتك الجاية.",
      "From everyday essentials to exciting upgrades, explore it all.":
        "من الأساسيات اليومية لأحدث الترقيات، استكشف كل حاجة.",
      "See All": "عرض الكل",
      "Show Filters": "عرض الفلاتر",
      "Quick Access": "وصول سريع",
      Offers: "العروض",
      Orders: "الطلبات",
      Back: "رجوع",
      Cancel: "إلغاء",
      "Clear search": "مسح البحث",
      Close: "إغلاق",
      Menu: "القائمة",
      BROWSE: "تصفح",
      "MY ACCOUNT": "حسابي",
      "Shop by category": "تسوّق حسب التصنيف",
      "Computers & Accessories, Smartphones & Tablets, TV, Video & Audio…":
        "الكمبيوتر وملحقاته، الهواتف والأجهزة اللوحية، التلفزيون والصوت…",
      "Trending now": "الأكثر رواجًا دلوقتي",
      "Quick View": "عرض سريع",
      OTHERS: "أخرى",
      BRANDS: "العلامات التجارية",
      PRODUCTS: "المنتجات",
      SUGGESTIONS: "اقتراحات",
      "Search products...": "ابحث عن منتجات...",
      "Search products": "البحث عن منتجات",
      "No results found for": "مفيش نتائج لـ",
      "Please try another search.": "جرّب تبحث بكلمة تانية.",
      "See all products": "عرض كل المنتجات",
      "Search results": "نتائج البحث",
      "to navigate": "للتنقل",
      "to select": "للاختيار",
      "to close": "للإغلاق",
      "Lowest price": "الأقل سعرًا",
      "Highest price": "الأعلى سعرًا",
      "Name A-Z": "الاسم أ-ي",
      "Back to top": "العودة إلى الأعلى",
      "1 Product": "منتج واحد",
    }));
  let q = (t) =>
    t === 1
      ? "باقية قطعة واحدة"
      : t === 2
        ? "باقي قطعتين"
        : "باقي " + t + " قطع";
  (S.push(
    [
      /^Low stock · (\d+) left$/,
      (t) =>
        "مخزون قليل · " +
        (+t[1] === 1 ? "قطعة واحدة" : +t[1] === 2 ? "قطعتين" : t[1] + " قطع"),
    ],
    [/^Only (\d+) left$/, (t) => q(+t[1]) + " بس"],
    [/^(\d+) items found\.$/, (t) => "لقينا " + t[1] + " منتج."],
    [
      /^(\d+) products$/,
      (t) => t[1] + " " + f(+t[1], "منتج", "منتجات", "منتج"),
    ],
    [
      /^(\d+) Products$/,
      (t) => t[1] + " " + f(+t[1], "منتج", "منتجات", "منتج"),
    ],
    [/^Product actions: (.+)$/, (t) => "إجراءات المنتج: " + t[1]],
    [/^Rated ([\d.]+) out of 5$/, (t) => "التقييم " + t[1] + " من 5"],
  ),
    Object.assign(e, {
      "WhatsApp notifications": "إشعارات واتساب",
      "Email notifications": "إشعارات البريد الإلكتروني",
      "All channels are off. Turn on at least one to get notified.":
        "جميع القنوات متوقفة. فعّل قناة واحدة على الأقل ليصلك الإشعار.",
      "Please fill in at least one of the channels you turned on.":
        "من فضلك املأ قناة واحدة على الأقل من القنوات المفعّلة.",
      "View all in this category": "عرض كل منتجات التصنيف",
      "No other products in this category yet.":
        "مفيش منتجات تانية في التصنيف ده لحد دلوقتي.",
      "1 product": "منتج واحد",
      "Waiting for your browser to ask you…": "مستني المتصفح يسألك…",
      "Notifications are allowed in this browser.": "المتصفح سمح بالتنبيهات.",
      "Notifications are blocked for this site, so this switch stayed off. Allow notifications in your browser settings, then turn it on again.":
        "التنبيهات محظورة للموقع ده، فالسويتش فضل مقفول. اسمح بالتنبيهات من إعدادات المتصفح، وبعدين شغّل السويتش تاني.",
      "You didn’t allow notifications, so this switch stayed off. Turn it on again whenever you’re ready.":
        "إنت ما سمحتش بالتنبيهات، فالسويتش فضل مقفول. شغّله تاني وقت ما تكون جاهز.",
      "This browser can’t show notifications for this site, so this switch stayed off. WhatsApp or email will still reach you.":
        "المتصفح ده مش بيقدر يعرض تنبيهات للموقع ده، فالسويتش فضل مقفول. واتساب أو البريد هيوصلوا لك عادي.",
    }),
    Object.assign(e, {
      "Price drop alert": "تنبيه نزول السعر",
      "Price alert set": "تم ضبط تنبيه السعر",
      "PRICE DROP": "نزول السعر",
      "Set price alert": "فعّل تنبيه السعر",
      "Alert me at or below": "نبّهني عند أو أقل من",
      "Target price in Egyptian pounds": "السعر المستهدف بالجنيه المصري",
      "Choose how we should tell you when the price drops. Pick one, or as many as you like.":
        "اختر إزاي نبلّغك لما السعر ينزل. اختر وسيلة واحدة أو أكتر.",
      "Please enter the price you are waiting for.":
        "من فضلك اكتب السعر اللي مستنيه.",
      Colors: "الألوان",
      Features: "المميزات",
      Price: "السعر",
      "Compare products": "قارن المنتجات",
      "Side by side: price, rating and specs.":
        "جنب بعض: السعر والتقييم والمواصفات.",
      "Top rated": "الأعلى تقييمًا",
      Clear: "مسح الكل",
      "Remove All": "شيل الكل",
      "Add one more to compare": "زوّد منتج كمان للمقارنة",
      "You can compare up to 4 products.": "تقدر تقارن لحد 4 منتجات بس.",
      "Remove from compare": "شيل من المقارنة",
      "Close compare": "اقفل المقارنة",
      "Added to wishlist": "اتضاف للمفضلة",
      "Removed from wishlist": "اتشال من المفضلة",
      "View wishlist": "شوف المفضلة",
      "Close similar products": "اقفل المنتجات المشابهة",
    }),
    Object.assign(e, {
      "Smart Home": "المنزل الذكي",
      "Smart Switches": "مفاتيح ذكية",
      Gangs: "الخطوط",
      Connectivity: "الاتصال",
      "Wi-Fi": "واي فاي",
      Zigbee: "زيجبي",
      Touch: "لمس",
      "Glass touch wall switch for smart homes: 1 to 4 gangs, Wi-Fi, Zigbee, Matter or Z-Wave, in white or black. Control lights from the touch panel, the app, or your voice.":
        "مفتاح حائط لمس زجاجي للمنازل الذكية: من 1 إلى 4 خطوط، واي فاي أو زيجبي أو Matter أو Z-Wave، بالأبيض أو الأسود. تحكّم في الإضاءة من اللوحة اللمسية أو التطبيق أو بصوتك.",
      "Prime smart home product, covered by the standard 1-year warranty.":
        "منتج منزل ذكي من Prime، مشمول بضمان قياسي لمدة سنة.",
      "One panel for every light": "لوحة واحدة لكل إضاءة",
      "Pick the number of gangs, the connection and the colour, and the panel follows: touch it, tap it in the app, or ask Alexa or Google to do it. Timers and schedules run themselves, and the LED on each gang shows what is on at a glance.":
        "اختر عدد الخطوط والاتصال واللون، واللوحة هتتبع اختيارك: المسها، أو اضغط من التطبيق، أو اطلب من أليكسا أو جوجل. المؤقتات والجداول بتشتغل لوحدها، ولمبة كل خط بتوضح اللي شغال من نظرة واحدة.",
      "Wi-Fi or Zigbee": "واي فاي أو زيجبي",
      "Wi-Fi connects straight to your router; Zigbee joins a hub for a faster, steadier mesh.":
        "الواي فاي بيوصل مباشرة بالراوتر؛ والزيجبي بينضم لهب لشبكة أسرع وأثبت.",
      "Works with Alexa and Google Home, gang by gang, room by room.":
        "بيشتغل مع أليكسا وجوجل هوم، خط خط وغرفة غرفة.",
      "App & Timers": "التطبيق والمؤقتات",
      "Switch, schedule and set countdowns from the phone, from anywhere.":
        "شغّل وجدول واضبط مؤقتات من الموبايل، من أي مكان.",
      "LED Indicator": "لمبة مؤشر",
      "A soft light on every gang, so the switch is easy to find at night.":
        "إضاءة خفيفة على كل خط، عشان تلاقي المفتاح بسهولة بالليل.",
      Selected: "المختار",
      Load: "الحمل",
      "Maximum load": "الحمل الأقصى",
      "800 W per gang — lighting only": "800 واط لكل خط — للإضاءة بس",
      "Wi-Fi 2.4 GHz, Zigbee 3.0": "واي فاي 2.4 جيجاهرتز، زيجبي 3.0",
      "1, 2, 3, 4": "1، 2، 3، 4",
      "Based on 12 reviews for the Smart Touch Switch.":
        "بناءً على 12 مراجعة لمفتاح اللمس الذكي.",
      "Gangs -": "الخطوط -",
      "Connectivity -": "الاتصال -",
      "Zigbee Hub": "هب زيجبي",
      "Smart LED Bulb": "لمبة LED ذكية",
      "Door Window Sensor": "حساس باب وشباك",
    }),
    Object.assign(e, {
      "Before you choose": "قبل ما تختار",
      "Neutral wire — not needed": "النيوترال — مش محتاجه",
      "Works on the live and load wires already in your wall box. No rewiring, no extra capacitor.":
        "بيشتغل على سلك الكهربا والحمل الموجودين أصلًا في علبة الحيطة. من غير تعديل أسلاك ولا مكثف إضافي.",
      "No hub needed": "مش محتاج هب",
      "Wi-Fi connects straight to your home router.":
        "الواي فاي بيوصل مباشرة براوتر البيت.",
      "Hub required": "محتاج هب",
      "Zigbee needs a Zigbee hub — add one below under Complete your setup.":
        "الزيجبي محتاج هب زيجبي — ضيفه من تحت في «كمّل منظومتك».",
      "Maximum load — 800 W per gang": "الحمل الأقصى — 800 واط لكل خط",
      "For lighting: LED, halogen and ceiling lights. Not for heaters, kettles or air conditioners.":
        "للإضاءة: LED وهالوجين وإضاءة سقف. مش للسخانات والغلايات والتكييفات.",
      "Wall box — 86 × 86 mm": "علبة الحيطة — 86 × 86 مم",
      "Fits a standard square wall box at least 35 mm deep. Measure yours before ordering.":
        "بيركب في علبة حيطة مربعة قياسية عمقها 35 مم على الأقل. قيس علبتك قبل ما تطلب.",
      "Works with": "بيشتغل مع",
      "Mobile app": "تطبيق الموبايل",
      "1-year warranty": "ضمان سنة",
      "· 30-day replacement if it arrives faulty, and 30-day returns.":
        "· استبدال خلال 30 يوم لو وصلك فيه عيب، واسترجاع خلال 30 يوم.",
      "Buy a bundle and save": "اشتري طقم ووفّر",
      "Same choice, every switch": "نفس الاختيار لكل سويتش",
      Single: "واحد",
      "Standard price": "السعر العادي",
      "Bundle of 3": "طقم 3",
      "Bundle of 5": "طقم 5",
      "Bundle size": "حجم الطقم",
      "How to install": "طريقة التركيب",
      "Cut the power": "افصل الكهربا",
      "Switch off the lighting breaker and test that the old switch is dead.":
        "نزّل قاطع الإضاءة واتأكد إن السويتش القديم مفيهوش كهربا.",
      "Remove the old switch": "فك السويتش القديم",
      "Unscrew it and take a photo of the wires before disconnecting anything.":
        "فك مساميره وصوّر الأسلاك قبل ما تفصل أي حاجة.",
      "Connect live and load": "وصّل الكهربا والحمل",
      "No neutral wire is needed. Connect the live wire to L and each light to L1–L4, then screw the panel to the wall box.":
        "مش محتاج نيوترال. وصّل سلك الكهربا في L وكل إضاءة في L1–L4، وبعدين ثبّت اللوحة في علبة الحيطة.",
      "Pair it": "عرّفه على الشبكة",
      "Restore power, hold the touch area until the LED blinks, then add it in the app — Wi-Fi straight to your router, Zigbee, Matter and Z-Wave through your hub or controller.":
        "رجّع الكهربا، ودوس على منطقة اللمس لحد ما اللمبة تنوّر وتطفي، وبعدين ضيفه في التطبيق — الواي فاي على الراوتر مباشرة، والزيجبي عن طريق الهب.",
      "Not sure which wire is live? Stop and call an electrician — mains wiring is not a guessing game.":
        "مش متأكد أنهي سلك فيه كهربا؟ وقّف وكلّم كهربائي — أسلاك الكهربا مفيهاش تخمين.",
      "Check your wall box": "اتأكد من علبة الحيطة",
      "Fits a standard 86 × 86 mm square wall box at least 35 mm deep, so the panel sits flush with the wall.":
        "بيركب في علبة حيطة مربعة قياسية 86 × 86 مم وعمقها 35 مم على الأقل، عشان اللوحة تبقى مستوية مع الحيطة.",
      "Frequently asked questions": "أسئلة شائعة",
      "Do I need a neutral wire?": "محتاج نيوترال؟",
      "No. This switch works on the live and load wires already in your wall box, so it fits most homes without rewiring.":
        "لا. السويتش ده بيشتغل على سلك الكهربا والحمل الموجودين أصلًا في علبة الحيطة، فبيركب في أغلب البيوت من غير تعديل أسلاك.",
      "Do I need a hub?": "محتاج هب؟",
      "Only for Zigbee. The Wi-Fi version connects straight to your router; the Zigbee version joins a Zigbee hub for a faster, steadier mesh.":
        "للزيجبي بس. نسخة الواي فاي بتوصل مباشرة بالراوتر؛ ونسخة الزيجبي بتنضم لهب زيجبي لشبكة أسرع وأثبت.",
      "Does it work without internet?": "بيشتغل من غير إنترنت؟",
      "Yes — the touch panel switches your lights with no internet at all. App and voice control need your Wi-Fi or hub online.":
        "أيوه — لوحة اللمس بتشغّل الإضاءة من غير إنترنت خالص. التحكم من التطبيق والصوت محتاج الواي فاي أو الهب شغالين.",
      "Does it work with LED bulbs?": "ينفع مع لمبات LED؟",
      "Yes. It is made for LED lighting, up to 800 W on each gang.":
        "أيوه. هو معمول لإضاءة LED، لحد 800 واط لكل خط.",
      "What if my wall box is a different size?":
        "لو علبة الحيطة عندي مقاسها مختلف؟",
      "Measure it first: this panel fits a standard 86 × 86 mm square box at least 35 mm deep. If yours is smaller or round, talk to us before ordering.":
        "قيسها الأول: اللوحة دي بتركب في علبة مربعة قياسية 86 × 86 مم وعمقها 35 مم على الأقل. لو علبتك أصغر أو دائرية، كلّمنا قبل ما تطلب.",
      "What warranty and replacement do I get?": "الضمان والاستبدال إيه؟",
      "A 1-year warranty, replacement within 30 days if it arrives faulty, and 30-day returns.":
        "ضمان سنة، واستبدال خلال 30 يوم لو وصلك فيه عيب، واسترجاع خلال 30 يوم.",
      "Complete your setup": "كمّل منظومتك",
      "Needed for Zigbee": "لازم للزيجبي",
      "Needed for every Zigbee switch": "لازم لكل سويتش زيجبي",
      "Dimmable light for scenes and timers":
        "إضاءة قابلة للتعتيم للمشاهد والمؤقتات",
      "Know when a door or window opens": "اعرف لما باب أو شباك يفتح",
      "Add to cart": "أضف إلى السلة",
      "Neutral wire": "النيوترال",
      "Not needed": "مش محتاج",
      Hub: "الهب",
      "Not needed with Wi-Fi": "مش محتاج مع الواي فاي",
      "Required with Zigbee": "لازم مع الزيجبي",
      "Alexa, Google Home, Home Assistant, mobile app":
        "Alexa وGoogle Home وHome Assistant وتطبيق الموبايل",
      "Wall box": "علبة الحيطة",
      "86 × 86 mm, at least 35 mm deep": "86 × 86 مم، عمق 35 مم على الأقل",
      Warranty: "الضمان",
      "1 year, with 30-day replacement": "سنة، مع استبدال خلال 30 يوم",
      "No neutral wire needed · No hub needed":
        "مش محتاج نيوترال · مش محتاج هب",
      "No neutral wire needed · Zigbee hub required":
        "مش محتاج نيوترال · محتاج هب زيجبي",
    }),
    Object.assign(e, {
      "Yasmina Voice Assistant": "المساعد الصوتي ياسمينا",
      "Voice Assistants": "المساعدات الصوتية",
      "View product: Yasmina Voice Assistant":
        "عرض المنتج: المساعد الصوتي ياسمينا",
      "Previous product: Smart Touch Switch":
        "المنتج السابق: Smart Touch Switch",
      "Next product: Samsung Galaxy S26 Ultra":
        "المنتج التالي: Samsung Galaxy S26 Ultra",
      "Show image 1: Yasmina Voice Assistant, front":
        "عرض الصورة 1: المساعد الصوتي ياسمينا، من الأمام",
      "Show image 2: Yasmina Voice Assistant, side":
        "عرض الصورة 2: المساعد الصوتي ياسمينا، من الجنب",
      "A smart speaker that speaks Arabic: ask Yasmina for music, timers, weather and news, and control your smart home by voice — lights, switches and scenes, hands free.":
        "سماعة ذكية بتتكلم عربي: اطلب من ياسمينا موسيقى ومؤقتات وطقس وأخبار، وتحكم في بيتك الذكي بصوتك — إضاءة وسويتشات ومشاهد، من غير ما تلمس حاجة.",
      "Color -": "اللون -",
      "Arabic voice control": "تحكم صوتي بالعربي",
      "Music & radio": "موسيقى وراديو",
      "Smart home": "البيت الذكي",
      "Timers & reminders": "مؤقتات وتذكيرات",
      "Yasmina smart speaker, covered by the standard 1-year warranty.":
        "سماعة ياسمينا الذكية، مشمولة بضمان قياسي لمدة سنة.",
      "Voice Assistant, Smart Speaker, Wi-Fi, Bluetooth":
        "مساعد صوتي، سماعة ذكية، واي فاي، بلوتوث",
      "Just ask Yasmina": "اسأل ياسمينا بس",
      "Music, timers, weather, news and your smart home — in Arabic, by voice. Pick the colour that fits your room; stock is shown for every colour, so a sold-out colour never surprises you at checkout.":
        "موسيقى ومؤقتات وطقس وأخبار وبيتك الذكي — بالعربي وبصوتك. اختر اللون اللي يناسب أوضتك؛ المخزون باين لكل لون، فاللون الخلصان مش هيفاجئك عند الدفع.",
      "Arabic Voice": "صوت عربي",
      "Understands Arabic commands for music, questions and everyday help.":
        "بتفهم أوامر عربي للموسيقى والأسئلة والمساعدة اليومية.",
      "Music & Radio": "الموسيقى والراديو",
      "Stream songs and radio stations with room-filling sound.":
        "شغّل أغاني ومحطات راديو بصوت يملأ الأوضة.",
      "Smart Home Control": "التحكم في البيت الذكي",
      "Switch lights and scenes by voice, room by room.":
        "شغّل الإضاءة والمشاهد بصوتك، أوضة أوضة.",
      "Mic Mute": "كتم المايك",
      "One tap mutes the microphone when you want privacy.":
        "دوسة واحدة بتكتم المايك لما تحتاج خصوصية.",
      "Black, White, Gray, Blue": "أسود، أبيض، رمادي، أزرق",
      Voice: "الصوت",
      "Arabic voice assistant": "مساعد صوتي عربي",
      "Based on 26 reviews for the Yasmina Voice Assistant.":
        "بناءً على 26 مراجعة للمساعد الصوتي ياسمينا.",
      "Control it by voice with Yasmina": "تحكم فيه بصوتك مع ياسمينا",
    }),
    Object.assign(e, {
      "Smart Touch Switch (US Standard)": "مفتاح لمس ذكي (US Standard)",
      "The same glass touch switch in the US Standard rectangular plate: 1 to 4 gangs, Wi-Fi, Zigbee, Matter or Z-Wave, in white or black. Control lights from the touch panel, the app, or your voice.":
        "نفس مفتاح اللمس الزجاجي بلوحة مستطيلة مقاس أمريكي US Standard — من 1 إلى 4 خطوط، واي فاي أو زيجبي أو Matter أو Z-Wave، بالأبيض أو الأسود. تحكّم في الإضاءة من اللوحة اللمسية أو التطبيق أو بصوتك.",
      "US Standard plate — 70 × 120 mm":
        "لوحة أمريكية US Standard — 70 × 120 مم",
      "The 1-gang plate is 70 × 120 mm and each extra gang widens it. It fits a US Standard rectangular wall box — not the square 86 × 86 mm box. Measure yours before ordering.":
        "لوحة الخط الواحد 70 × 120 مم، وكل خط إضافي بيزوّد عرضها. بتركب في علبة حيطة مستطيلة مقاس أمريكي US Standard — مش العلبة المربعة 86 × 86 مم. قيس علبتك قبل ما تطلب.",
      "The US Standard fit": "المقاس الأمريكي US Standard",
      "Same touch switch, American plate: a tall 70 × 120 mm rectangle for one gang, wider for every gang you add. Pick the number of gangs, the connection and the colour, then touch it, tap it in the app, or ask Alexa or Google to do it.":
        "نفس مفتاح اللمس بلوحة أمريكية: مستطيل طويل 70 × 120 مم لخط واحد، وبيعرض مع كل خط تزوده. اختر عدد الخطوط والاتصال واللون، وبعدين المسه أو اضغط من التطبيق أو اطلب من أليكسا أو جوجل.",
      "70 mm": "70 مم",
      "120 mm": "120 مم",
      "Fits a US Standard rectangular wall box at least 35 mm deep: the 1-gang plate is 70 × 120 mm, and 2, 3 and 4 gangs widen the plate, so check the width as well as the height.":
        "بيركب في علبة حيطة مستطيلة مقاس أمريكي US Standard وعمقها 35 مم على الأقل: لوحة الخط الواحد 70 × 120 مم، و2 و3 و4 خطوط بيعرضوا اللوحة، فاتأكد من العرض زي الطول.",
      Standard: "المقاس القياسي",
      "US Standard (rectangular plate)": "US Standard (لوحة مستطيلة)",
      "US Standard rectangular box, at least 35 mm deep":
        "علبة مستطيلة US Standard، عمق 35 مم على الأقل",
      "Plate size": "مقاس اللوحة",
      "70 × 120 mm (1 gang), wider per extra gang":
        "70 × 120 مم (خط واحد)، وبتعرض مع كل خط إضافي",
      "Wi-Fi, Zigbee, Matter, Z-Wave, RF433, Voice Assistant, Touch, US Standard":
        "واي فاي، زيجبي، مساعد صوتي، لمس، US Standard",
      "Measure it first: this plate fits a US Standard rectangular box — 70 × 120 mm for 1 gang, wider for more gangs, at least 35 mm deep. If your box is the square 86 × 86 mm type, pick the square Smart Touch Switch instead.":
        "قيسها الأول: اللوحة دي بتركب في علبة مستطيلة مقاس أمريكي US Standard — 70 × 120 مم لخط واحد، وأعرض لخطوط أكتر، وعمقها 35 مم على الأقل. لو علبتك مربعة 86 × 86 مم، اختر مفتاح اللمس الذكي المربع بدلها.",
      "What is the difference from the square switch?":
        "إيه الفرق عن السويتش المربع؟",
      "Only the plate and the wall box it fits: this one is the tall US Standard rectangle (70 × 120 mm for 1 gang), the other is the square 86 × 86 mm panel. Gangs, Wi-Fi or Zigbee, colours and app control are the same.":
        "الفرق اللوحة وعلبة الحيطة اللي بتركب فيها بس: دي مستطيل أمريكي طويل US Standard ‏(70 × 120 مم لخط واحد)، والتانية لوحة مربعة 86 × 86 مم. الخطوط والواي فاي أو الزيجبي والألوان والتحكم من التطبيق زي بعض.",
      "Based on 8 reviews for the Smart Touch Switch (US Standard).":
        "بناءً على 8 مراجعات لمفتاح اللمس الذكي (US Standard).",
      "Smart Touch Switch 3 Gang Zigbee (US Standard)":
        "مفتاح لمس ذكي 3 خطوط زيجبي (US Standard)",
      "Smart Touch Switch 4 Gang (US Standard)":
        "مفتاح لمس ذكي 4 خطوط (US Standard)",
      "AVATTO TS02RD glass touch switch in the US Standard rectangular plate: 1 to 4 gangs, Wi-Fi or Zigbee, in white or black. Control lights from the touch panel, the app, or your voice.":
        "مفتاح لمس زجاجي AVATTO TS02RD بلوحة مستطيلة مقاس أمريكي US Standard — من 1 إلى 4 خطوط، واي فاي أو زيجبي، بالأبيض أو الأسود. تحكّم في الإضاءة من اللوحة اللمسية أو التطبيق أو بصوتك.",
      "AVATTO TS02RD smart switch, covered by the standard 1-year warranty.":
        "مفتاح ذكي AVATTO TS02RD، مشمول بضمان قياسي لمدة سنة.",
      "AVATTO, TS02RD, Wi-Fi, Zigbee, RF433, Voice Assistant, Touch, US Standard":
        "AVATTO، TS02RD، واي فاي، زيجبي، RF433، مساعد صوتي، لمس، US Standard",
      "Wi-Fi or Zigbee": "واي فاي أو زيجبي",
      "Wi-Fi connects straight to your router; Zigbee joins a hub for a faster, steadier mesh. The Zigbee version also answers an RF433 remote — the badge by the choices says which.":
        "الواي فاي بيوصل مباشرة بالراوتر؛ والزيجبي بينضم لهب لشبكة أسرع وأثبت. ونسخة الزيجبي بترد كمان على ريموت RF433 — الشارة جنب الاختيارات بتقول أنهي نسخة.",
      "Only for Zigbee. The Wi-Fi version connects straight to your router; the Zigbee version joins a hub for a faster, steadier mesh.":
        "للزيجبي بس. نسخة الواي فاي بتوصل مباشرة بالراوتر؛ ونسخة الزيجبي بتنضم لهب لشبكة أسرع وأثبت.",
      "Restore power, hold the touch area until the LED blinks, then add it in the app — Wi-Fi straight to your router, Zigbee through your hub.":
        "رجّع الكهربا، ودوس على منطقة اللمس لحد ما اللمبة تنوّر وتطفي، وبعدين ضيفه في التطبيق — الواي فاي على الراوتر مباشرة، والزيجبي عن طريق الهب.",
      Model: "الموديل",
      "Shop by brand": "تسوّق حسب البراند",
      "9 brands": "9 براندات",
      "Every brand in the store in one place — pick a logo to see its products, models and variants.":
        "كل براندات المتجر في مكان واحد — اختر لوجو عشان تشوف منتجاته وموديلاته ونسخه.",
      "1 Product": "منتج واحد",
      "1 model": "موديل واحد",
      "16 variants": "16 نسخة",
      "Focus on smart home. AVATTO glass touch switches for the US Standard plate — pick your gangs, colour and connection on one product, no duplicate listings.":
        "التركيز على المنزل الذكي. مفاتيح لمس زجاجية AVATTO للوحة الأمريكية US Standard — اختر عدد الخطوط واللون والاتصال في منتج واحد، من غير تكرار.",
      "Shop the TS02RD": "تسوّق TS02RD",
      "Shop AVATTO in store": "تسوّق AVATTO في المتجر",
      "One model, sixteen variants: 1 to 4 gangs, white or black glass, in Wi-Fi or Zigbee. Every variant below is the same product — choose on the product page or jump straight to a variant.":
        "موديل واحد و16 نسخة: من 1 إلى 4 خطوط، زجاج أبيض أو أسود، واي فاي أو زيجبي. كل النسخ اللي تحت لنفس المنتج — اختر من صفحة المنتج أو روح للنسخة على طول.",
      "US Standard rectangular plate, 70 × 120 mm for 1 gang":
        "لوحة مستطيلة US Standard، ‏70 × 120 مم لخط واحد",
      "Wi-Fi connects straight to your router, no hub needed":
        "الواي فاي بيوصل مباشرة بالراوتر، من غير هب",
      "Zigbee joins a hub and also answers an RF433 remote":
        "الزيجبي بينضم لهب وبيرد كمان على ريموت RF433",
      "Touch panel, mobile app and voice control":
        "لوحة لمس وتطبيق موبايل وتحكم صوتي",
      "View full product": "عرض المنتج كامل",
      "All models & variants": "كل الموديلات والنسخ",
      "TS02RD — every gang, colour and connection with its price and availability.":
        "TS02RD — كل عدد خطوط ولون واتصال بسعره وتوفره.",
      "Wi-Fi variants": "نسخ الواي فاي",
      "Zigbee variants": "نسخ الزيجبي",
      View: "عرض",
    }),
    Object.assign(e, {
      Matter: "Matter",
      "Z-Wave": "Z-Wave",
      "RF433 remote": "ريموت RF433",
      "RF433 remote -": "ريموت RF433 -",
      Supported: "بيدعم",
      "Not supported": "مش بيدعم",
      "Works with an RF433 remote": "بيشتغل بريموت RF433",
      "No RF433 remote support on this version":
        "النسخة دي مش بتدعم ريموت RF433",
      "Supported on this version": "مدعوم في النسخة دي",
      "Not supported on this version": "مش مدعوم في النسخة دي",
      "Wi-Fi 2.4 GHz, Zigbee 3.0, Matter, Z-Wave":
        "واي فاي 2.4 جيجاهرتز، زيجبي 3.0، Matter، Z-Wave",
      "Wi-Fi, Zigbee, Matter, Z-Wave, RF433, Voice Assistant, Touch":
        "واي فاي، زيجبي، Matter، Z-Wave، RF433، مساعد صوتي، لمس",
      "Wi-Fi, Zigbee, Matter, Z-Wave, RF433, Voice Assistant, Touch, US Standard":
        "واي فاي، زيجبي، Matter، Z-Wave، RF433، مساعد صوتي، لمس، US Standard",
      "Wi-Fi, Zigbee, Matter or Z-Wave": "واي فاي أو زيجبي أو Matter أو Z-Wave",
      "Wi-Fi connects straight to your router; Zigbee, Matter and Z-Wave join a hub or controller for a faster, steadier mesh. Some versions also answer an RF433 remote — the badge by the choices says which.":
        "الواي فاي بيوصل مباشرة بالراوتر؛ والزيجبي وMatter وZ-Wave بينضموا لهب أو كنترولر لشبكة أسرع وأثبت. وفي نسخ بترد على ريموت RF433 — الشارة جنب الاختيارات بتقول أنهي نسخة.",
      "Only for Zigbee, Matter and Z-Wave. The Wi-Fi version connects straight to your router; the others join a hub or controller for a faster, steadier mesh.":
        "للزيجبي وMatter وZ-Wave بس. نسخة الواي فاي بتوصل مباشرة بالراوتر؛ والباقي بينضم لهب أو كنترولر لشبكة أسرع وأثبت.",
      "Does it work with an RF433 remote?": "بيشتغل بريموت RF433؟",
      "Some versions do and some do not — it depends on the connection you pick. The RF433 choice appears only when the selected version supports it.":
        "في نسخ بتدعم ونسخ لا — على حسب الاتصال اللي تختاره. اختيار RF433 بيظهر بس لما النسخة المختارة تدعمه.",
      "Restore power, hold the touch area until the LED blinks, then add it in the app — Wi-Fi straight to your router, Zigbee, Matter and Z-Wave through your hub or controller.":
        "رجّع الكهربا، ودوس على منطقة اللمس لحد ما اللمبة تنوّر وتطفي، وبعدين ضيفه في التطبيق — الواي فاي على الراوتر مباشرة، والزيجبي وMatter وZ-Wave عن طريق الهب أو الكنترولر.",
      "Matter needs a Matter controller or border router on your home network.":
        "Matter محتاج كنترولر Matter أو بوردر راوتر على شبكة البيت.",
      "Z-Wave needs a Z-Wave hub or controller on your home network.":
        "Z-Wave محتاج هب أو كنترولر Z-Wave على شبكة البيت.",
      "Controller required": "محتاج كنترولر",
      "Required with Matter": "لازم مع Matter",
      "Required with Z-Wave": "لازم مع Z-Wave",
      "No neutral wire needed · Matter controller required":
        "مش محتاج نيوترال · محتاج كنترولر Matter",
      "No neutral wire needed · Z-Wave hub required":
        "مش محتاج نيوترال · محتاج هب Z-Wave",
    }),
    Object.assign(e, {
      "AVATTO TS02 Smart Touch Switch": "مفتاح لمس ذكي AVATTO TS02",
      "View product: AVATTO TS02 Smart Touch Switch":
        "عرض المنتج: مفتاح لمس ذكي AVATTO TS02",
      "Previous product: AVATTO TS02 Smart Touch Switch":
        "المنتج السابق: مفتاح لمس ذكي AVATTO TS02",
      "Next product: AVATTO TS02 Smart Touch Switch":
        "المنتج التالي: مفتاح لمس ذكي AVATTO TS02",
      "Show image 1: AVATTO TS02 Smart Touch Switch, front":
        "عرض الصورة 1: مفتاح لمس ذكي AVATTO TS02، من الأمام",
      "Show image 2: AVATTO TS02 Smart Touch Switch, brand":
        "عرض الصورة 2: مفتاح لمس ذكي AVATTO TS02، البراند",
      "Standard -": "المقاس -",
      "AVATTO TS02 glass touch switch in two plate standards: UK/EU square with 1 to 3 gangs, or US rectangular with 1 to 4 gangs. Wi-Fi or Zigbee, in white or black — control lights from the touch panel, the app, or your voice.":
        "مفتاح لمس زجاجي AVATTO TS02 بمقاسين للوحة: UK/EU مربعة من 1 إلى 3 خطوط، أو US مستطيلة من 1 إلى 4 خطوط. واي فاي أو زيجبي، بالأبيض أو الأسود — تحكّم في الإضاءة من اللوحة اللمسية أو التطبيق أو بصوتك.",
      "UK/EU square plate — 1 to 3 gangs": "لوحة UK/EU مربعة — من 1 إلى 3 خطوط",
      "The UK/EU plate is square and comes in 1, 2 or 3 gangs. Choose US for the rectangular plate in 1 to 4 gangs. Measure your wall box before ordering.":
        "لوحة UK/EU مربعة وموجودة 1 أو 2 أو 3 خطوط. اختر US للوحة المستطيلة من 1 إلى 4 خطوط. قيس علبة الحيطة قبل ما تطلب.",
      "US rectangular plate — 1 to 4 gangs":
        "لوحة US مستطيلة — من 1 إلى 4 خطوط",
      "The US plate is rectangular and comes in 1, 2, 3 or 4 gangs. Choose UK/EU for the square plate in 1 to 3 gangs. Measure your wall box before ordering.":
        "لوحة US مستطيلة وموجودة 1 أو 2 أو 3 أو 4 خطوط. اختر UK/EU للوحة المربعة من 1 إلى 3 خطوط. قيس علبة الحيطة قبل ما تطلب.",
      "AVATTO TS02 smart switch, covered by the standard 1-year warranty.":
        "مفتاح ذكي AVATTO TS02، مشمول بضمان قياسي لمدة سنة.",
      "AVATTO, TS02, Wi-Fi, Zigbee, Voice Assistant, Touch, UK/EU, US":
        "AVATTO، TS02، واي فاي، زيجبي، مساعد صوتي، لمس، UK/EU، US",
      "One switch, two plate standards": "مفتاح واحد بمقاسين للوحة",
      "Pick the plate that fits your wall box first: UK/EU is the square plate in 1, 2 or 3 gangs, and US is the tall rectangular plate in 1 to 4 gangs. Then choose Wi-Fi or Zigbee and white or black glass, and touch it, tap it in the app, or ask Alexa or Google to do it.":
        "اختار اللوحة اللي تركب في علبة الحيطة الأول: UK/EU هي اللوحة المربعة 1 أو 2 أو 3 خطوط، وUS هي اللوحة المستطيلة الطويلة من 1 إلى 4 خطوط. بعدين اختر واي فاي أو زيجبي وزجاج أبيض أو أسود، والمسه أو اضغط من التطبيق أو اطلب من أليكسا أو جوجل.",
      "Wi-Fi connects straight to your router with no hub; Zigbee joins a hub for a faster, steadier mesh. Both come in the UK/EU and US plates.":
        "الواي فاي بيوصل مباشرة بالراوتر من غير هب؛ والزيجبي بينضم لهب لشبكة أسرع وأثبت. والاتنين موجودين بلوحتي UK/EU وUS.",
      "No neutral wire is needed. Connect the live wire to L and each light to L1–L4, then screw the plate you picked — UK/EU square or US rectangular — to the wall box.":
        "مش محتاج نيوترال. وصّل السلك الحي بـ L وكل لمبة بـ L1–L4، وبعدين ثبّت اللوحة اللي اخترتها — UK/EU المربعة أو US المستطيلة — في علبة الحيطة.",
      "Square · 1–3 gangs": "مربعة · 1–3 خطوط",
      "Rectangular · 1–4 gangs": "مستطيلة · 1–4 خطوط",
      "The UK/EU plate is square and stops at 3 gangs; the US plate is rectangular and is the one to pick for 4 gangs. Measure your wall box and match the plate shape before ordering.":
        "لوحة UK/EU مربعة وآخرها 3 خطوط؛ ولوحة US مستطيلة وهي اللي تختارها لو محتاج 4 خطوط. قيس علبة الحيطة وطابق شكل اللوحة قبل ما تطلب.",
      "UK/EU (square plate)": "UK/EU (لوحة مربعة)",
      "US (rectangular plate)": "US (لوحة مستطيلة)",
      "1, 2, 3 on UK/EU · 1, 2, 3, 4 on US":
        "1 و2 و3 في UK/EU · 1 و2 و3 و4 في US",
      "UK/EU square wall box": "علبة حيطة مربعة UK/EU",
      "US rectangular wall box": "علبة حيطة مستطيلة US",
      "Plate options": "اختيارات اللوحة",
      "UK/EU square (1–3 gangs) · US rectangular (1–4 gangs)":
        "UK/EU مربعة (1–3 خطوط) · US مستطيلة (1–4 خطوط)",
      "Based on 8 reviews for the AVATTO TS02 Smart Touch Switch.":
        "بناءً على 8 مراجعات لمفتاح اللمس الذكي AVATTO TS02.",
      "Which standard do I pick, UK/EU or US?":
        "أختار أنهي مقاس، UK/EU ولا US؟",
      "Match the plate shape to your wall box: UK/EU is the square plate and comes in 1, 2 or 3 gangs; US is the tall rectangular plate and comes in 1 to 4 gangs. If you need 4 gangs, pick US.":
        "طابق شكل اللوحة مع علبة الحيطة: UK/EU هي اللوحة المربعة وموجودة 1 أو 2 أو 3 خطوط؛ وUS هي اللوحة المستطيلة الطويلة وموجودة من 1 إلى 4 خطوط. لو محتاج 4 خطوط، اختر US.",
      "What is the difference from the TS02RD?": "إيه الفرق عن TS02RD؟",
      "The TS02 gives you the plate choice on one product — UK/EU square in 1 to 3 gangs or US rectangular in 1 to 4 gangs, in Wi-Fi or Zigbee and white or black. The TS02RD is the separate US Standard model.":
        "الـ TS02 بيخليك تختار اللوحة في منتج واحد — UK/EU مربعة من 1 إلى 3 خطوط أو US مستطيلة من 1 إلى 4 خطوط، واي فاي أو زيجبي وأبيض أو أسود. أما TS02RD فهو موديل US Standard المنفصل.",
      "AVATTO TS02 — US 4 Gang": "AVATTO TS02 — US ‏4 خطوط",
      "2 models": "موديلان",
      "44 variants": "44 نسخة",
      "28 variants": "28 نسخة",
      "Focus on smart home. AVATTO glass touch switches in two models: TS02 with UK/EU and US plate choices, and TS02RD for the US Standard plate — pick your gangs, colour and connection on one product, no duplicate listings.":
        "التركيز على المنزل الذكي. مفاتيح لمس زجاجية AVATTO في موديلين: TS02 باختيار لوحة UK/EU أو US، وTS02RD للوحة الأمريكية US Standard — اختر عدد الخطوط واللون والاتصال في منتج واحد، من غير تكرار.",
      "Shop the TS02": "تسوّق TS02",
      "One model, twenty-eight variants: UK/EU square plate in 1 to 3 gangs or US rectangular plate in 1 to 4 gangs, white or black glass, in Wi-Fi or Zigbee. The 4-gang version is US only.":
        "موديل واحد و28 نسخة: لوحة UK/EU مربعة من 1 إلى 3 خطوط أو لوحة US مستطيلة من 1 إلى 4 خطوط، زجاج أبيض أو أسود، واي فاي أو زيجبي. ونسخة الـ 4 خطوط US بس.",
      "UK/EU square plate — 1, 2 or 3 gangs":
        "لوحة UK/EU مربعة — 1 أو 2 أو 3 خطوط",
      "US rectangular plate — 1, 2, 3 or 4 gangs":
        "لوحة US مستطيلة — 1 أو 2 أو 3 أو 4 خطوط",
      "Zigbee joins a hub for a faster, steadier mesh":
        "الزيجبي بينضم لهب لشبكة أسرع وأثبت",
      "White or black glass, touch panel, mobile app and voice control":
        "زجاج أبيض أو أسود، لوحة لمس وتطبيق موبايل وتحكم صوتي",
      "TS02 and TS02RD — every standard, gang, colour and connection with its price and availability.":
        "TS02 وTS02RD — كل مقاس وعدد خطوط ولون واتصال بسعره وتوفره.",
      "TS02 variants": "نسخ TS02",
      "TS02RD variants": "نسخ TS02RD",
      "UK/EU variants": "نسخ UK/EU",
      "US variants": "نسخ US",
    }),
    S.push(
      [
        /^(UK\/EU|US) · (\d) Gang · (Wi-Fi|Zigbee) · (White|Black)$/,
        (t) =>
          t[1] +
          " · " +
          t[2] +
          " خط · " +
          { "Wi-Fi": "واي فاي", Zigbee: "زيجبي" }[t[3]] +
          " · " +
          (t[4] === "White" ? "أبيض" : "أسود"),
      ],
      [
        /^(UK\/EU|US) · (Wi-Fi|Zigbee) · (White|Black)$/,
        (t) =>
          t[1] +
          " · " +
          { "Wi-Fi": "واي فاي", Zigbee: "زيجبي" }[t[2]] +
          " · " +
          (t[3] === "White" ? "أبيض" : "أسود"),
      ],
      [
        /^(Decrease quantity|Increase quantity|Quantity): (UK\/EU|US) · (\d) Gang · (Wi-Fi|Zigbee) · (White|Black)$/,
        (t) =>
          ({
            "Decrease quantity": "تقليل كمية",
            "Increase quantity": "زيادة كمية",
            Quantity: "الكمية",
          })[t[1]] +
          ": " +
          t[2] +
          " · " +
          t[3] +
          " خط · " +
          { "Wi-Fi": "واي فاي", Zigbee: "زيجبي" }[t[4]] +
          " · " +
          (t[5] === "White" ? "أبيض" : "أسود"),
      ],
      [
        /^(UK\/EU|US) · No neutral wire needed · No hub needed$/,
        (t) => t[1] + " · مش محتاج نيوترال · مش محتاج هب",
      ],
      [
        /^(UK\/EU|US) · No neutral wire needed · Zigbee hub required$/,
        (t) => t[1] + " · مش محتاج نيوترال · محتاج هب زيجبي",
      ],
    ),
    S.push([
      /^Bundle price applied — (.+) per switch\.$/,
      (t) => "تم تطبيق سعر الطقم — " + t[1] + " للسويتش الواحد.",
    ]),
    S.push(
      [/^(\d) Gang$/, (t) => t[1] + " خط"],
      [
        /^(\d) Gang · (Wi-Fi|Zigbee|Matter|Z-Wave) · (White|Black)$/,
        (t) =>
          t[1] +
          " خط · " +
          {
            "Wi-Fi": "واي فاي",
            Zigbee: "زيجبي",
            Matter: "Matter",
            "Z-Wave": "Z-Wave",
          }[t[2]] +
          " · " +
          (t[3] === "White" ? "أبيض" : "أسود"),
      ],
      [/^Now (.+)$/, (t) => "دلوقتي " + t[1]],
      [/^Compare \((\d+)\/(\d+)\)$/, (t) => "قارن (" + t[1] + "/" + t[2] + ")"],
      [/^Price drop alert: (.+)$/, (t) => "تنبيه نزول السعر: " + t[1]],
      [/^Price alert set for (.+)$/, (t) => "تم ضبط تنبيه السعر لـ " + t[1]],
      [/^(\d+) products$/, (t) => t[1] + " منتجات"],
      [/^View product: (.+)$/, (t) => "عرض المنتج: " + t[1]],
      [
        /^Enter a price below the current price \((.+)\)\.$/,
        (t) => "اكتب سعر أقل من السعر الحالي (" + t[1] + ").",
      ],
      [
        /^We will notify you (.+) as soon as (.+) drops to (.+) or below\.$/,
        (t) =>
          "سنخبرك " +
          t[1]
            .replace("on WhatsApp at", "على واتساب على الرقم")
            .replace("by email at", "بالبريد على")
            .replace("in this browser", "في المتصفح ده")
            .replace(" and ", " و") +
          " أول ما سعر " +
          t[2] +
          " ينزل لـ " +
          t[3] +
          " أو أقل.",
      ],
    ),
    Object.assign(e, {
      "Select multiple variants": "اختر أكثر من نسخة",
      "Select multiple products": "اختر أكثر من منتج",
      "Select variants & products": "اختيار النسخ والمنتجات",
      "Choose a quantity for each variant. You can add other products too.":
        "حدد الكمية لكل نسخة، وتقدر تضيف منتجات تانية كمان.",
      "Add another product": "ضيف منتج تاني",
      "Search products": "ابحث عن منتج",
      Variants: "النسخ",
      "Clear all": "امسح الكل",
      "Send inquiry on WhatsApp": "أرسل استفسار واتساب",
      "Add all to cart": "أضف الكل إلى السلة",
      "Selected total": "إجمالي المختار",
      "No items selected yet": "لسه ما اخترتش حاجة",
      "Close variant selection": "اقفل اختيار النسخ",
      Quantity: "الكمية",
      "3+ of the same variant save 10% · 5+ save 15%":
        "3 أو أكتر من نفس النسخة خصم 10% · 5 أو أكتر خصم 15%",
      "Smart Touch Switch": "مفتاح لمس ذكي",
    }),
    S.push(
      [
        /^(\d+) items? · (\d+) variants?$/,
        (t) =>
          t[1] +
          " " +
          f(+t[1], "قطعة", "قطع", "قطعة") +
          " · " +
          t[2] +
          " " +
          f(+t[2], "نسخة", "نسخ", "نسخة"),
      ],
      [
        /^(Wi-Fi|Zigbee|Matter|Z-Wave) · (White|Black)$/,
        (t) =>
          ({
            "Wi-Fi": "واي فاي",
            Zigbee: "زيجبي",
            Matter: "Matter",
            "Z-Wave": "Z-Wave",
          })[t[1]] +
          " · " +
          (t[2] === "White" ? "أبيض" : "أسود"),
      ],
      [
        /^(Decrease quantity|Increase quantity|Quantity): (\d) Gang · (Wi-Fi|Zigbee|Matter|Z-Wave) · (White|Black)$/,
        (t) =>
          ({
            "Decrease quantity": "تقليل كمية",
            "Increase quantity": "زيادة كمية",
            Quantity: "الكمية",
          })[t[1]] +
          ": " +
          t[2] +
          " خط · " +
          {
            "Wi-Fi": "واي فاي",
            Zigbee: "زيجبي",
            Matter: "Matter",
            "Z-Wave": "Z-Wave",
          }[t[3]] +
          " · " +
          (t[4] === "White" ? "أبيض" : "أسود"),
      ],
      [/^Decrease quantity: (.+)$/, (t) => "تقليل كمية: " + c(t[1])],
      [/^Increase quantity: (.+)$/, (t) => "زيادة كمية: " + c(t[1])],
      [/^Quantity: (.+)$/, (t) => "الكمية: " + c(t[1])],
    ),
    Object.assign(e, {
      "Warranty check": "فحص الضمان",
      "Track your order": "تتبع طلبك",
      "Track order": "تتبع الطلب",
      "Check your warranty": "افحص ضمانك",
      "Check warranty": "افحص الضمان",
      "Enter the serial number from the box or the device itself and see if it is still covered, until when, and what the warranty includes. No account needed.":
        "اكتب الرقم التسلسلي (السيريال) من العلبة أو الجهاز نفسه وشوف لسه في الضمان ولا لأ، ولحد إمتى، والضمان بيغطي إيه. من غير حساب.",
      "Serial number": "الرقم التسلسلي (السيريال)",
      "e.g. AVT-TS02-884120": "مثال: AVT-TS02-884120",
      "Try an example:": "جرّب مثال:",
      "Find the serial": "هات السيريال",
      "It is printed on the box label and on the back of the device, next to the model name.":
        "مكتوب على ملصق العلبة وعلى ضهر الجهاز، جنب اسم الموديل.",
      "Enter it above": "اكتبه فوق",
      "Type it exactly as printed. Capital letters and dashes do not matter.":
        "اكتبه زي ما هو مكتوب. الحروف الكبيرة والشرطات مش فارقة.",
      "See your coverage": "شوف التغطية",
      "You get the end date, what is covered, and how to request service if you need it.":
        "هيظهرلك تاريخ انتهاء الضمان، وبيغطي إيه، وإزاي تطلب صيانة لو احتجت.",
      "What the warranty covers": "الضمان بيغطي إيه",
      "Manufacturing defects": "عيوب الصناعة",
      "Parts and labour for faults that come from the factory, for the full warranty period.":
        "قطع الغيار والمصنعية لأي عطل من المصنع، طول فترة الضمان.",
      Covered: "مغطى",
      "Not covered": "مش مغطى",
      "Dead on arrival": "عطل عند الاستلام",
      "If it arrives faulty, we replace it within 30 days instead of repairing it.":
        "لو وصلك فيه عطل، بنستبدله خلال 30 يوم بدل ما نصلحه.",
      "Accidental damage": "التلف العرضي",
      "Drops, water and wrong-voltage damage are repaired at cost, with a quote first.":
        "الوقوع والمياه والفولت الغلط بيتصلحوا بتكلفة، وبنبعتلك السعر قبل ما نبدأ.",
      "Bought from us before?": "اشتريت مننا قبل كده؟",
      "Register the product to your account": "سجّل المنتج في حسابك",
      "and we will remind you before the warranty ends.":
        "وهنفكرك قبل ما الضمان يخلص.",
      "Warranty active": "الضمان ساري",
      "Warranty expired": "الضمان انتهى",
      "Serial not found": "السيريال مش موجود",
      "Check the number and try again, or contact support with a photo of the label.":
        "اتأكد من الرقم وجرّب تاني، أو كلّم الدعم بصورة الملصق.",
      "Contact support": "كلّم الدعم",
      "Purchase date": "تاريخ الشراء",
      "Warranty ends": "الضمان بينتهي",
      Coverage: "التغطية",
      "1-year warranty": "ضمان سنة",
      Replacement: "الاستبدال",
      "30 days if faulty on arrival": "30 يوم لو فيه عطل عند الاستلام",
      "Already in your account": "مسجل في حسابك",
      "Register to my account": "سجّله في حسابي",
      "Request service": "اطلب صيانة",
      "Download warranty card": "نزّل بطاقة الضمان",
      "Ordered as a guest? Enter your order number and the mobile number you ordered with, and follow the parcel step by step. No account needed.":
        "طلبت كزائر؟ اكتب رقم الطلب ورقم الموبايل اللي طلبت بيه، وتابع الشحنة خطوة بخطوة. من غير حساب.",
      "Order number": "رقم الطلب",
      "e.g. SO1042": "مثال: SO1042",
      "Mobile number": "رقم الموبايل",
      "It is in the confirmation message and email, and starts with SO.":
        "موجود في رسالة وإيميل التأكيد، وبيبدأ بـ SO.",
      "Use the same number you gave at checkout, so only you can see the order.":
        "استخدم نفس الرقم اللي كتبته عند الشراء، عشان انت بس اللي تشوف الطلب.",
      "Follow the parcel": "تابع الشحنة",
      "Every step from packing to your door, with the expected delivery day.":
        "كل خطوة من التجهيز لحد باب بيتك، مع يوم التوصيل المتوقع.",
      "Have an account?": "عندك حساب؟",
      "See all your orders": "شوف كل طلباتك",
      "with invoices and one-tap reordering.":
        "مع الفواتير وإعادة الطلب بضغطة واحدة.",
      "We could not find that order": "مش لاقيين الطلب ده",
      "Check the order number and mobile number, or contact support and we will find it for you.":
        "اتأكد من رقم الطلب ورقم الموبايل، أو كلّم الدعم وهنلاقيهولك.",
      Processing: "قيد التجهيز",
      Cancelled: "اتلغى",
      "Order placed": "تم استلام الطلب",
      Confirmed: "تم التأكيد",
      Packing: "بيتجهز",
      Packed: "اتجهز",
      Shipped: "اتشحن",
      "Out for delivery": "خارج للتوصيل",
      "We are preparing your parcel": "بنجهز طلبك دلوقتي",
      "Expected delivery": "التوصيل المتوقع",
      "Delivery address": "عنوان التوصيل",
      Courier: "شركة الشحن",
      Payment: "الدفع",
      "Cash on delivery": "الدفع عند الاستلام",
      "Paid by card": "مدفوع بالكارت",
      "Refunded to wallet": "اترد للمحفظة",
      "Need help?": "محتاج مساعدة؟",
      "Home · Garden City, Cairo": "البيت · جاردن سيتي، القاهرة",
      "Office · Smart Village, Giza": "المكتب · القرية الذكية، الجيزة",
      Overview: "نظرة عامة",
      "My Orders": "طلباتي",
      "Points & Wallet": "النقاط والمحفظة",
      "Wishlist & Alerts": "المفضلة والتنبيهات",
      Notifications: "الإشعارات",
      "My Warranty": "ضماني",
      "My Reviews": "تقييماتي",
      Settings: "الإعدادات",
      "Your orders, points, alerts and warranties at a glance.":
        "طلباتك ونقاطك وتنبيهاتك وضماناتك في نظرة واحدة.",
      "Orders in progress": "طلبات جارية",
      "1 arrives tomorrow": "واحد يوصل بكرة",
      Points: "نقطة",
      "Wallet balance": "رصيد المحفظة",
      "Pays at checkout": "بيتدفع بيه عند الشراء",
      "Active alerts": "تنبيهات مفعلة",
      "2 price · 1 stock": "2 سعر · 1 توفر",
      "On its way": "في الطريق",
      "All orders": "كل الطلبات",
      "Warranty ending soon": "الضمان قرب يخلص",
      "Ending soon": "قرب ينتهي",
      "Check a serial": "افحص سيريال",
      "Latest notifications": "أحدث الإشعارات",
      "See all": "شوف الكل",
      "Your order is on its way": "طلبك في الطريق",
      "Price drop on your alert": "السعر نزل على تنبيهك",
      "2 hours ago": "من ساعتين",
      Yesterday: "إمبارح",
      "Every order earns points. Points turn into wallet balance, and wallet balance pays at checkout.":
        "كل طلب بيكسبك نقاط. النقاط بتتحول لرصيد محفظة، ورصيد المحفظة بيتدفع بيه عند الشراء.",
      "Your points": "نقاطك",
      points: "نقطة",
      "Member level": "مستوى العضوية",
      "Next level": "المستوى اللي جاي",
      Silver: "فضي",
      Gold: "ذهبي",
      "Spend EGP 2,750 more to reach Gold and earn double points.":
        "اصرف 2,750 ج.م كمان عشان توصل للذهبي وتكسب نقاط مضاعفة.",
      "Convert points to wallet": "حوّل النقاط للمحفظة",
      "1 point = EGP 1. Converted balance never expires and can pay for up to 30% of an order, together with a coupon.":
        "النقطة = 1 ج.م. الرصيد المحول مش بينتهي، وبيغطي لحد 30٪ من الطلب، مع الكوبون كمان.",
      "Points to convert": "النقاط اللي هتحولها",
      "Convert to wallet": "حوّل للمحفظة",
      "How points work": "النقاط بتشتغل إزاي",
      "Earn on every order": "اكسب من كل طلب",
      "1 point for every EGP 100 you spend, added when the order is delivered.":
        "نقطة لكل 100 ج.م تصرفها، وبتتضاف لما الطلب يتسلّم.",
      "Spend like money": "اصرفها زي الفلوس",
      "1 point = EGP 1, up to 30% of the order total at checkout.":
        "النقطة = 1 ج.م، لحد 30٪ من إجمالي الطلب عند الشراء.",
      "Review and earn": "قيّم واكسب",
      "50 points for a review with a photo of the product at home.":
        "50 نقطة لتقييم بصورة المنتج في بيتك.",
      Expiry: "الانتهاء",
      "Points stay valid for 12 months from the day you earn them.":
        "النقاط صالحة 12 شهر من يوم ما تكسبها.",
      "Points history": "سجل النقاط",
      "Review with photo": "تقييم بصورة",
      "Converted to wallet": "اتحولت للمحفظة",
      "Wallet history": "سجل المحفظة",
      "Refund to wallet": "رد للمحفظة",
      "Points converted": "نقاط اتحولت",
      "Products you saved, and the price and stock alerts watching them for you.":
        "المنتجات اللي حفظتها، وتنبيهات السعر والتوفر اللي بتراقبها ليك.",
      "Price & stock alerts": "تنبيهات السعر والتوفر",
      "Delete alert": "احذف التنبيه",
      "Price drop alert for AVATTO TS02 Smart Touch Switch":
        "تنبيه انخفاض سعر AVATTO TS02",
      "Back in stock alert for Yasmina Voice Assistant": "تنبيه توفر Yasmina",
      "Price drop alert for Smart LED Bulb": "تنبيه انخفاض سعر اللمبة الذكية",
      "No alerts yet": "مفيش تنبيهات لسه",
      "Open any product and tap the bell to watch its price or stock.":
        "افتح أي منتج ودوس على الجرس عشان تراقب سعره أو توفره.",
      "Open wishlist": "افتح المفضلة",
      "View product": "شوف المنتج",
      "Order updates, price drops and back-in-stock news, on the channels you choose.":
        "تحديثات الطلبات وانخفاض الأسعار ورجوع المنتجات للمخزون، على القنوات اللي تختارها.",
      Inbox: "الوارد",
      "Mark all as read": "علّم الكل كمقروء",
      "All read": "الكل مقروء",
      "Points added": "اتضافت نقاط",
      "Warranty reminder": "تذكير بالضمان",
      Channels: "القنوات",
      Topics: "المواضيع",
      "Browser push": "إشعارات المتصفح",
      SMS: "رسائل SMS",
      "Order updates and alerts on +20 100 000 0000":
        "تحديثات الطلبات والتنبيهات على +20 100 000 0000",
      "Invoices, warranty cards and offers": "الفواتير وبطاقات الضمان والعروض",
      "Price drops and back-in-stock, even when the tab is closed":
        "انخفاض السعر ورجوع المخزون، حتى لو التاب مقفول",
      "Delivery codes and courier updates": "أكواد التوصيل وتحديثات المندوب",
      "Orders & delivery": "الطلبات والتوصيل",
      "Confirmation, shipping and delivery": "التأكيد والشحن والتوصيل",
      "The alerts you set on products": "التنبيهات اللي عملتها على المنتجات",
      "Warranty reminders": "تذكيرات الضمان",
      "Before a registered warranty ends": "قبل ما ضمان مسجل يخلص",
      "Offers & new arrivals": "العروض والجديد",
      "Weekly offers, never more than once a week":
        "عروض أسبوعية، مرة واحدة في الأسبوع بالكتير",
      "Preference saved for this session.": "اتحفظ الاختيار للجلسة دي.",
      "WhatsApp notifications": "إشعارات واتساب",
      "Email notifications": "إشعارات الإيميل",
      "Browser push notifications": "إشعارات المتصفح",
      "SMS notifications": "إشعارات SMS",
      "Orders and delivery notifications": "إشعارات الطلبات والتوصيل",
      "Price and stock alert notifications": "إشعارات تنبيهات السعر والتوفر",
      "Warranty reminder notifications": "إشعارات تذكير الضمان",
      "Offers and new arrivals notifications": "إشعارات العروض والجديد",
      "Products registered to your account, with their warranty end dates and paperwork.":
        "المنتجات المسجلة في حسابك، بتواريخ انتهاء ضمانها وورقها.",
      "Register a product": "سجّل منتج",
      "Add a serial number and we keep its warranty here, with a reminder before it ends.":
        "ضيف الرقم التسلسلي وهنحتفظ بضمانه هنا، مع تذكير قبل ما يخلص.",
      "e.g. LED-BULB-2210": "مثال: LED-BULB-2210",
      "Register product": "سجّل المنتج",
      "Not sure about a product?": "مش متأكد من منتج؟",
      "Check any serial number": "افحص أي رقم تسلسلي",
      "without registering it.": "من غير ما تسجله.",
      "Serial not found. Check the number, or contact support with a photo of the label.":
        "السيريال مش موجود. اتأكد من الرقم، أو كلّم الدعم بصورة الملصق.",
      "This product is already registered to your account.":
        "المنتج ده مسجل في حسابك أصلًا.",
      "Product registered. We will remind you before the warranty ends.":
        "المنتج اتسجل. هنفكرك قبل ما الضمان يخلص.",
      "Review what you bought, help the next customer, and earn 50 points for a review with a photo.":
        "قيّم اللي اشتريته، ساعد العميل اللي بعدك، واكسب 50 نقطة لتقييم بصورة.",
      "Waiting for your review": "مستني تقييمك",
      "Your rating": "تقييمك",
      "Your review": "تقييمك",
      "What did you like? How is it after a few days?":
        "إيه اللي عجبك؟ عامل إيه بعد كام يوم؟",
      "Publish review": "انشر التقييم",
      "All reviewed": "قيّمت الكل",
      "Nothing is waiting. New deliveries will show up here.":
        "مفيش حاجة مستنية. التسليمات الجديدة هتظهر هنا.",
      "Your published reviews": "تقييماتك المنشورة",
      "Delete review": "احذف التقييم",
      "Sound is clear, battery easily lasts the week, and pairing was instant.":
        "الصوت واضح، والبطارية بتكمل الأسبوع بسهولة، والاقتران كان فوري.",
      "Bright screen and accurate sleep tracking. The strap could be softer.":
        "شاشة ساطعة وتتبع نوم دقيق. الحزام كان ممكن يكون أنعم.",
      "Pick a star rating first.": "اختار تقييم بالنجوم الأول.",
      "Review published. Thank you!": "التقييم اتنشر. شكرًا!",
      "Your details, language, appearance and account security.":
        "بياناتك واللغة والمظهر وأمان حسابك.",
      Preferences: "التفضيلات",
      Language: "اللغة",
      "Store language and direction": "لغة المتجر واتجاهه",
      English: "English",
      Appearance: "المظهر",
      "Light or dark mode for this visit": "الوضع الفاتح أو الليلي للزيارة دي",
      Light: "فاتح",
      Dark: "ليلي",
      Currency: "العملة",
      "Prices show in Egyptian pounds": "الأسعار بالجنيه المصري",
      Account: "الحساب",
      All: "الكل",
      "Search orders": "ابحث في الطلبات",
      "Search by order number or product": "ابحث برقم الطلب أو المنتج",
      "No orders match": "مفيش طلبات مطابقة",
      "Try another status or search word.": "جرّب حالة تانية أو كلمة بحث تانية.",
      Governorate: "المحافظة",
      "Landmark (optional)": "علامة مميزة (اختياري)",
      "Near the metro station, opposite the pharmacy…":
        "جنب محطة المترو، قدام الصيدلية…",
      "Pin my location": "ثبّت موقعي",
      "Location pinned for this session. The courier will see the pin with this address.":
        "الموقع اتثبت للجلسة دي. المندوب هيشوف الدبوس مع العنوان ده.",
      Cairo: "القاهرة",
      Giza: "الجيزة",
      Alexandria: "الإسكندرية",
      Dakahlia: "الدقهلية",
      Sharqia: "الشرقية",
      Gharbia: "الغربية",
      Qalyubia: "القليوبية",
      Beheira: "البحيرة",
      Fayoum: "الفيوم",
      Minya: "المنيا",
      Assiut: "أسيوط",
      Sohag: "سوهاج",
      Qena: "قنا",
      Luxor: "الأقصر",
      Aswan: "أسوان",
      "Port Said": "بورسعيد",
      Ismailia: "الإسماعيلية",
      Suez: "السويس",
      "Red Sea": "البحر الأحمر",
      "New Valley": "الوادي الجديد",
      Matrouh: "مطروح",
      "North Sinai": "شمال سيناء",
      "South Sinai": "جنوب سيناء",
      "Kafr El Sheikh": "كفر الشيخ",
      "Beni Suef": "بني سويف",
      Monufia: "المنوفية",
      Damietta: "دمياط",
      Egypt: "مصر",
    }));
  let L = {
      January: "يناير",
      February: "فبراير",
      March: "مارس",
      April: "أبريل",
      May: "مايو",
      June: "يونيو",
      July: "يوليو",
      August: "أغسطس",
      September: "سبتمبر",
      October: "أكتوبر",
      November: "نوفمبر",
      December: "ديسمبر",
    },
    b = (t) =>
      t.replace(
        /(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})/g,
        (C, n, g, N) => n + " " + L[g] + " " + N,
      ),
    T = (t) => {
      let C = b(t);
      return (
        (C = C.replace(/Order #/g, "طلب #")
          .replace(/\border #/g, "طلب #")
          .replace(/Expected delivery:/g, "التوصيل المتوقع:")
          .replace(/Covered until/g, "مغطى لحد")
          .replace(/Coverage ended on/g, "التغطية انتهت في")
          .replace(/Warranty ended on/g, "الضمان انتهى في")
          .replace(
            /(\d+) days left of 1-year warranty/g,
            "فاضل $1 يوم من ضمان السنة",
          )
          .replace(/(\d+) days left/g, "فاضل $1 يوم")
          .replace(/^Ends /, "بينتهي ")
          .replace(/^Serial /, "السيريال ")
          .replace(/^Bought /, "اشتريته في ")
          .replace(/^Delivered /, "اتسلّم ")
          .replace(/Arrives tomorrow,/g, "يوصل بكرة،")
          .replace(/Earned on delivery/g, "اتكسبت عند التسليم")
          .replace(/Review with photo/g, "تقييم بصورة")
          .replace(/Returned case,/g, "جراب مرتجع،")
          .replace(/(\d+) points/g, "$1 نقطة")
          .replace(
            /(\d+) people found this helpful/g,
            "$1 شخص لقوا التقييم مفيد",
          )
          .replace(/Just published/g, "اتنشر دلوقتي")
          .replace(/Price drop alert/g, "تنبيه انخفاض سعر")
          .replace(/Alert me at or below/g, "نبّهني عند أو أقل من")
          .replace(/Back in stock alert/g, "تنبيه رجوع للمخزون")
          .replace(
            /We will tell you the moment it returns/g,
            "هنقولك أول ما يرجع",
          )
          .replace(/Out for delivery/g, "خارج للتوصيل")
          .replace(/In stock/g, "متوفر")
          .replace(/Low stock/g, "مخزون قليل")
          .replace(/WhatsApp · Email/g, "WhatsApp · البريد الإلكتروني")
          .replace(/Email · Browser/g, "البريد الإلكتروني · المتصفح")
          .replace(/ · Email/g, " · البريد الإلكتروني")
          .replace(/ · Browser/g, " · المتصفح")
          .replace(/ · Blue/g, " · أزرق")
          .replace(/ · Black/g, " · أسود")
          .replace(/ · White/g, " · أبيض")
          .replace(/ · Gray/g, " · رمادي")
          .replace(/Qty (\d+)/g, "الكمية $1")
          .replace(/^Yesterday/, "إمبارح")
          .replace(/^2 hours ago/, "من ساعتين")
          .replace(/· Now /g, "· دلوقتي ")
          .replace(/(\d) Gang/g, "$1 خط")
          .replace(/^Worth /, "قيمتها ")),
        C === t ? null : C
      );
    };
  (S.push(
    [/^Order #(.+)$/, (t) => "طلب #" + t[1]],
    [
      /^Showing (\d+) of (\d+) orders$/,
      (t) => "عرض " + t[1] + " من " + t[2] + " طلب",
    ],
    [/^(\d+) active$/, (t) => t[1] + " مفعلة"],
    [/^(\d+) unread$/, (t) => t[1] + " غير مقروءة"],
    [/^(\d+) products$/, (t) => t[1] + " منتجات"],
    [/^1 product$/, () => "منتج واحد"],
    [/^(\d) stars$/, (t) => t[1] + " نجوم"],
    [/^Worth (.+) at checkout$/, (t) => "قيمتها " + t[1] + " عند الشراء"],
    [
      /^Converted ([\d,]+) points\. Wallet balance is now (.+)\.$/,
      (t) => "اتحولت " + t[1] + " نقطة. رصيد المحفظة دلوقتي " + t[2] + ".",
    ],
    [
      /^Enter an amount between 1 and ([\d,]+) points\.$/,
      (t) => "اكتب عدد بين 1 و" + t[1] + " نقطة.",
    ],
    [/^(.+)$/, (t) => T(t[1])],
  ),
    Object.assign(e, {
      "Order #SO1042 left our warehouse and arrives tomorrow, 23 December 2026.":
        "طلب #SO1042 خرج من المخزن ويوصل بكرة، 23 ديسمبر 2026.",
      "AVATTO TS02 Smart Touch Switch is now EGP 520.00, closer to your EGP 450.00 target.":
        "مفتاح AVATTO TS02 بقى بـ 520.00 ج.م، قرب من هدفك 450.00 ج.م.",
      "You earned 13 points from order #SO1042. Your balance is 1,250 points.":
        "كسبت 13 نقطة من طلب #SO1042. رصيدك 1,250 نقطة.",
      "Your Yasmina Voice Assistant warranty ends on 5 March 2027. Register it to keep the paperwork in one place.":
        "ضمان Yasmina بينتهي في 5 مارس 2027. سجّله عشان ورقه يبقى في مكان واحد.",
      "Samsung Galaxy S26 Ultra + case": "Samsung Galaxy S26 Ultra + جراب",
      "26 November 2026 · Refunded to your wallet":
        "26 نوفمبر 2026 · اترد لمحفظتك",
    }),
    Object.assign(e, {
      SERVICES: "خدمات",
      SHOPPING: "التسوق",
      ACCOUNT: "الحساب",
      "Filter orders by status": "فلترة الطلبات حسب الحالة",
      "Explore All Categories": "استكشف كل التصنيفات",
      "Login / Signup": "تسجيل الدخول / إنشاء حساب",
      "Login / Sign up": "تسجيل الدخول / إنشاء حساب",
      FEATURE: "مميز",
    }));
  let A = (t) =>
    t
      .replace(/EGP ([\d,]+(?:\.\d+)?)/g, "$1 ج.م")
      .replace(/([\d,]+(?:\.\d+)?) EGP/g, "$1 ج.م")
      .replace(/\bEGP\b/g, "ج.م");
  function V(t) {
    let C = t.replace(/ /g, " ").replace(/\s+/g, " ").trim();
    if (!C || C === "EGP · ج.م") return null;
    if (e[C]) return A(e[C]);
    for (let [n, g] of S) {
      let N = C.match(n);
      if (N) {
        let U = g(N);
        if (U) return A(U);
      }
    }
    return C.includes("EGP") ? A(C) : null;
  }
  (document.querySelectorAll("option").forEach((t) => {
    if (!t.value || t.value === t.textContent) t.value = t.textContent.trim();
  }),
    document
      .querySelectorAll('a[href="#/category"],a[href="#/subcategory"]')
      .forEach((t) => {
        if (t.dataset.category || t.dataset.subcategory) return;
        let C = (t.querySelector("b")?.textContent || t.textContent)
          .replace(/\s+/g, " ")
          .replace(/›/g, "")
          .replace(/\(\d+\)\s*$/, "")
          .replace(/\d+\s*items$/i, "")
          .trim();
        if (!C) return;
        if (t.getAttribute("href") === "#/subcategory")
          t.dataset.subcategory = C;
        else t.dataset.category = C;
      }));
  let Y = !1,
    I = new WeakMap(),
    te = new WeakMap(),
    ge = ["placeholder", "aria-label", "title"],
    j = new Set(["SCRIPT", "STYLE", "SVG"]);
  function x(t) {
    if (!t.parentElement || j.has(t.parentElement.tagName)) return;
    if (t.parentElement.closest(".utility .dropdown-menu")) return;
    if (Y) {
      let C = I.has(t) ? I.get(t) : t.nodeValue,
        n = V(C);
      if (n === null) return;
      if (!I.has(t)) I.set(t, t.nodeValue);
      let g = (C.match(/^\s*/) || [""])[0],
        N = (C.match(/\s*$/) || [""])[0],
        U = g + n + N;
      if (t.nodeValue !== U) t.nodeValue = U;
    } else if (I.has(t)) t.nodeValue = I.get(t);
  }
  function J(t) {
    if (!t.getAttribute) return;
    let C = te.get(t);
    ge.forEach((n) => {
      let g = t.getAttribute(n);
      if (g === null) return;
      if (Y) {
        let N = C && n in C ? C[n] : g,
          U = V(N);
        if (U === null) return;
        if (!C) ((C = {}), te.set(t, C));
        if (!(n in C)) C[n] = g;
        if (g !== U) t.setAttribute(n, U);
      } else if (C && n in C) t.setAttribute(n, C[n]);
    });
  }
  function re(t) {
    if (t.nodeType === 3) {
      x(t);
      return;
    }
    if (t.nodeType !== 1) return;
    J(t);
    let C = document.createTreeWalker(
        t,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      ),
      n,
      g = [];
    while ((n = C.nextNode())) g.push(n);
    g.forEach((N) => (N.nodeType === 3 ? x(N) : J(N)));
  }
  new MutationObserver((t) => {
    if (!Y) return;
    t.forEach((C) => {
      if (C.type === "characterData") {
        let n = I.get(C.target);
        if (n !== void 0 && V(n) === C.target.nodeValue.trim()) return;
        (I.delete(C.target), x(C.target));
      } else if (C.type === "attributes") {
        let n = te.get(C.target);
        if (
          n &&
          C.attributeName in n &&
          V(n[C.attributeName]) === C.target.getAttribute(C.attributeName)
        )
          return;
        if (n) delete n[C.attributeName];
        J(C.target);
      } else C.addedNodes.forEach(re);
    });
  }).observe(document.body, {
    childList: !0,
    subtree: !0,
    characterData: !0,
    attributes: !0,
    attributeFilter: ge,
  });
  function be(t) {
    if (t === Y) return;
    ((Y = t),
      (document.documentElement.lang = Y ? "ar" : "en"),
      (document.documentElement.dir = Y ? "rtl" : "ltr"),
      Object.assign(ot, Y ? s : l),
      re(document.body),
      (document.title = ot[nt()] || document.title));
  }
  document.querySelectorAll(".utility .dropdown-menu a").forEach((t) => {
    t.addEventListener("click", () => {
      let C = t.textContent.trim();
      if (C === "العربية") be(!0);
      else if (C === "English (US)") be(!1);
    });
  });
})();
(function () {
  let e = (o, i) => (i || document).querySelector(o),
    s = (o, i) => [...(i || document).querySelectorAll(o)],
    l = (o) =>
      String(o ?? "").replace(
        /[&<>"]/g,
        (i) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[i],
      ),
    c = {
      truck:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h11v11h-11zM13.5 10h4l3.5 3.5V17h-7.5"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
      support:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/></svg>',
      ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 1 2.3 5.6"/><path d="M4 12h5M4 12l3.5-3.5"/><path d="M12 8v4.5l3 2"/></svg>',
      search:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.2-4.2"/></svg>',
      burger:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"/></svg>',
      home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 10.5 8.5-7 8.5 7"/><path d="M5.5 9v11h13V9"/><path d="M9.5 20v-6h5v6"/></svg>',
      shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 7.5 5.5 3.5h13l2 4"/><path d="M3.5 7.5c0 1.9 1.3 3.2 2.9 3.2 1.2 0 2.2-.7 2.8-1.8.6 1.1 1.6 1.8 2.8 1.8s2.2-.7 2.8-1.8c.6 1.1 1.6 1.8 2.8 1.8 1.6 0 2.9-1.3 2.9-3.2"/><path d="M5.5 13.2V20.5h13v-7.3"/><path d="M10 20.5v-4.2h4v4.2"/></svg>',
      heart:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C7 16.5 3 13.3 3 9.6 3 7 5 5 7.5 5c1.7 0 3.4 1 4.5 2.6C13.1 6 14.8 5 16.5 5 19 5 21 7 21 9.6c0 3.7-4 6.9-9 10.9Z"/></svg>',
      user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/></svg>',
      grid9:
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        [5, 12, 19]
          .map((o) =>
            [5, 12, 19]
              .map((i) => '<circle cx="' + i + '" cy="' + o + '" r="1.9"/>')
              .join(""),
          )
          .join("") +
        "</svg>",
      funnel:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 5h17l-6.7 7.8v5L10.2 20v-7.2Z"/></svg>',
      sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M4 12h7M4 17h4M17 5v13M13.5 14.5 17 18l3.5-3.5"/></svg>',
      cardMenu:
        '<span class="m-card-menu-face" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="m-menu-layer-low" d="m4.6 16.4 7.4 4 7.4-4"/><path class="m-menu-layer-mid" d="m4.6 12.2 7.4 4 7.4-4"/><path class="m-menu-layer-top" d="M12 3.6 19.4 7.6 12 11.6 4.6 7.6Z"/><path class="m-menu-arrow" d="M12 9.9V6.3M10.1 7.5 12 5.7l1.9 1.8"/></svg></span>',
      cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M2.5 3.5h2l2.6 11.9a1.5 1.5 0 0 0 1.5 1.1h7.9a1.5 1.5 0 0 0 1.5-1.2L19.5 7H6"/></svg>',
      eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
      compare:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h13M13 3l4 4-4 4"/><path d="M20 17H7M11 13l-4 4 4 4"/></svg>',
      similar:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      layers:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
      price:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6.5 6 6 4-4 8 8"/><path d="M21 10.5v6h-6"/></svg>',
      bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.5v-5a6 6 0 1 0-12 0v5l-1.7 2.6a.7.7 0 0 0 .6 1.1h14.2a.7.7 0 0 0 .6-1.1Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
      bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4.5 13.5H11L9.5 22 18 10h-6.5Z"/></svg>',
      tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12.5v-9h9l8 8-9 9Z"/><circle cx="8" cy="8" r="1.6"/></svg>',
      grid4:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
      doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5h8L19 8v13.5H6Z"/><path d="M13.5 2.5V8H19M9 13h6M9 17h6"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>',
      chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
      back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>',
    },
    f = document.createElement("button");
  ((f.type = "button"),
    (f.className = "m-to-top"),
    (f.hidden = !0),
    f.setAttribute("aria-label", "Back to top"),
    (f.title = "Back to top"),
    (f.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>'),
    f.addEventListener("click", () => {
      let o = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: o ? "auto" : "smooth" });
    }),
    document.body.appendChild(f));
  let S = !1,
    q = !1,
    L = !1,
    b = 0;
  function T() {
    q = !1;
    let o = window.scrollY;
    if (!S && o > 64) S = !0;
    else if (S && o < 16) S = !1;
    document.body.classList.toggle("m-head-small", S);
    let i = document.documentElement.scrollHeight - window.innerHeight,
      m = i > 240 && o >= i - 320;
    if (m === L) return;
    if (((L = m), clearTimeout(b), m))
      ((f.hidden = !1),
        requestAnimationFrame(() => {
          if (L) f.classList.add("show");
        }));
    else
      (f.classList.remove("show"),
        (b = setTimeout(() => {
          if (!L) f.hidden = !0;
        }, 320)));
  }
  (window.addEventListener(
    "scroll",
    () => {
      if (q) return;
      ((q = !0), requestAnimationFrame(T));
    },
    { passive: !0 },
  ),
    window.addEventListener("resize", T),
    window.addEventListener("hashchange", () => setTimeout(T, 80)),
    T());
  let A = [
      [
        "Computers & Accessories",
        13,
        10,
        "#0a6b57",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMWQ0ZWQ4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkxhcHRvcDwvdGV4dD48L3N2Zz4=",
      ],
      [
        "Smartphones & Tablets",
        17,
        13,
        "#12b5c9",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2U4ZTllYSIvPjxzdG9wIG9mZnNldD0iMC41MCIgc3RvcC1jb2xvcj0iI2M5Y2JjZSIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2E5YWRiMyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJzY3IiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAuMDAiIHN0b3AtY29sb3I9IiNkOWQzZDgiLz48c3RvcCBvZmZzZXQ9IjAuMzMiIHN0b3AtY29sb3I9IiNiOGI0YzQiLz48c3RvcCBvZmZzZXQ9IjAuNjciIHN0b3AtY29sb3I9IiM3ZTdkOTUiLz48c3RvcCBvZmZzZXQ9IjEuMDAiIHN0b3AtY29sb3I9IiNlNmM5YmQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic2NyMiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2NmZTBlZiIvPjxzdG9wIG9mZnNldD0iMC41MCIgc3RvcC1jb2xvcj0iIzhmYThjOCIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iIzViNmY5MiIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0ic2giIHg9Ii0zMCUiIHk9Ii0zMCUiIHdpZHRoPSIxNjAlIiBoZWlnaHQ9IjE2MCUiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxOCIgc3RkRGV2aWF0aW9uPSIxOCIgZmxvb2QtY29sb3I9IiMwZjE3MmEiIGZsb29kLW9wYWNpdHk9IjAuMTgiLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iMTAwMCIgZmlsbD0iI2YzZjRmNCIvPgogICAgICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxnIHRyYW5zZm9ybT0icm90YXRlKDkgMjA1IDcwMCkiPjxyZWN0IHg9IjE5NiIgeT0iNDMwIiB3aWR0aD0iMTUiIGhlaWdodD0iNDcwIiByeD0iNyIgZmlsbD0iIzNhM2Q0MiIvPjxyZWN0IHg9IjE5NiIgeT0iNDMwIiB3aWR0aD0iMTUiIGhlaWdodD0iNDYiIHJ4PSI3IiBmaWxsPSIjMjIyNTJhIi8+PHBhdGggZD0iTTE5NiA5MDBoMTVsLTcgMzR6IiBmaWxsPSIjMjIyNTJhIi8+PHJlY3QgeD0iMjAzIiB5PSI1MjAiIHdpZHRoPSI0IiBoZWlnaHQ9IjUyIiByeD0iMiIgZmlsbD0iIzZiNzA3NyIvPjwvZz48L2c+CiAgICAgICAgPGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMjUyIiB5PSIxNTgiIHdpZHRoPSIzMzAiIGhlaWdodD0iNzAwIiByeD0iNDIiIGZpbGw9IiM4YjkwOTYiLz48cmVjdCB4PSIyNjAiIHk9IjE2NiIgd2lkdGg9IjMxNCIgaGVpZ2h0PSI2ODQiIHJ4PSIzNiIgZmlsbD0idXJsKCNiKSIvPgogICAgICAgIDxwYXRoIGQ9Ik0yNjAgMjAyYTM2IDM2IDAgMCAxIDM2LTM2aDkwTDMwMCA4NTBoLTRhMzYgMzYgMCAwIDEtMzYtMzZ6IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIuMjIiLz4KICAgICAgICA8Y2lyY2xlIGN4PSIzNDUiIGN5PSIyNTIuMCIgcj0iNDcuODQiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIyNTIuMCIgcj0iNDAuNDgwMDAwMDAwMDAwMDA0IiBmaWxsPSIjMTQxNjFhIi8+PGNpcmNsZSBjeD0iMzQ1IiBjeT0iMjUyLjAiIHI9IjIyLjA4MDAwMDAwMDAwMDAwMiIgZmlsbD0iIzIzMmEzNSIvPjxjaXJjbGUgY3g9IjMzNy42NCIgY3k9IjI0NC42NCIgcj0iOC4yODAwMDAwMDAwMDAwMDEiIGZpbGw9IiM0ZDZhOGEiLz48Y2lyY2xlIGN4PSIzNTEuNDQiIGN5PSIyNTcuNTIiIHI9IjMuNjgiIGZpbGw9IiNhZWJmZDIiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIzNjAuNTYiIHI9IjQ3Ljg0IiBmaWxsPSIjOWFhMGE2Ii8+PGNpcmNsZSBjeD0iMzQ1IiBjeT0iMzYwLjU2IiByPSI0MC40ODAwMDAwMDAwMDAwMDQiIGZpbGw9IiMxNDE2MWEiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIzNjAuNTYiIHI9IjIyLjA4MDAwMDAwMDAwMDAwMiIgZmlsbD0iIzIzMmEzNSIvPjxjaXJjbGUgY3g9IjMzNy42NCIgY3k9IjM1My4yIiByPSI4LjI4MDAwMDAwMDAwMDAwMSIgZmlsbD0iIzRkNmE4YSIvPjxjaXJjbGUgY3g9IjM1MS40NCIgY3k9IjM2Ni4wOCIgcj0iMy42OCIgZmlsbD0iI2FlYmZkMiIvPjxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2OS4xMiIgcj0iNDcuODQiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSI0NjkuMTIiIHI9IjQwLjQ4MDAwMDAwMDAwMDAwNCIgZmlsbD0iIzE0MTYxYSIvPjxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2OS4xMiIgcj0iMjIuMDgwMDAwMDAwMDAwMDAyIiBmaWxsPSIjMjMyYTM1Ii8+PGNpcmNsZSBjeD0iMzM3LjY0IiBjeT0iNDYxLjc2IiByPSI4LjI4MDAwMDAwMDAwMDAwMSIgZmlsbD0iIzRkNmE4YSIvPjxjaXJjbGUgY3g9IjM1MS40NCIgY3k9IjQ3NC42NCIgcj0iMy42OCIgZmlsbD0iI2FlYmZkMiIvPjxjaXJjbGUgY3g9IjQyOS42NCIgY3k9IjI5OS44NDAwMDAwMDAwMDAwMyIgcj0iMjMuOTIiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSI0MjkuNjQiIGN5PSIyOTkuODQwMDAwMDAwMDAwMDMiIHI9IjE4LjQwMDAwMDAwMDAwMDAwMiIgZmlsbD0iIzE3MWExZiIvPjxjaXJjbGUgY3g9IjQyNC4xMiIgY3k9IjI5NC4zMjAwMDAwMDAwMDAwNSIgcj0iNS41MjAwMDAwMDAwMDAwMDA1IiBmaWxsPSIjNTQ2YTgyIi8+PGNpcmNsZSBjeD0iNDI5LjY0IiBjeT0iNDA2LjU2IiByPSIyMy45MiIgZmlsbD0iIzlhYTBhNiIvPjxjaXJjbGUgY3g9IjQyOS42NCIgY3k9IjQwNi41NiIgcj0iMTguNDAwMDAwMDAwMDAwMDAyIiBmaWxsPSIjMTcxYTFmIi8+PGNpcmNsZSBjeD0iNDI0LjEyIiBjeT0iNDAxLjA0IiByPSI1LjUyMDAwMDAwMDAwMDAwMDUiIGZpbGw9IiM1NDZhODIiLz48Y2lyY2xlIGN4PSI0MjkuNjQiIGN5PSIzNTMuMiIgcj0iOC4yODAwMDAwMDAwMDAwMDEiIGZpbGw9IiNlOWUyYzgiLz4KICAgICAgICA8dGV4dCB4PSI0MTciIHk9Ijc2MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjIxIiBsZXR0ZXItc3BhY2luZz0iNiIgZmlsbD0iIzhiOTA5NiIgb3BhY2l0eT0iLjc1Ij5HQUxBWFk8L3RleHQ+PC9nPgogICAgICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxyZWN0IHg9IjUyOCIgeT0iMTUwIiB3aWR0aD0iMzM2IiBoZWlnaHQ9IjcxMiIgcng9IjQ0IiBmaWxsPSIjMjYyODJkIi8+CiAgICAgICAgPGNsaXBQYXRoIGlkPSJjIj48cmVjdCB4PSI1MzgiIHk9IjE2MCIgd2lkdGg9IjMxNiIgaGVpZ2h0PSI2OTIiIHJ4PSIzNiIvPjwvY2xpcFBhdGg+CiAgICAgICAgPGcgY2xpcC1wYXRoPSJ1cmwoI2MpIj48cmVjdCB4PSI1MzgiIHk9IjE2MCIgd2lkdGg9IjMxNiIgaGVpZ2h0PSI2OTIiIGZpbGw9InVybCgjc2NyKSIvPgogICAgICAgIDxwYXRoIGQ9Ik04NTAgMTgwQzcwMCAyNjAgNjIwIDMzMCA2NjAgNDcwYzM0IDEyMCAxNjAgMTMwIDE1MCAyNTAtOCA5Ni0xMjAgMTQwLTI3MiAxMzJ2LTY5MnoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii4yOCIvPgogICAgICAgIDxwYXRoIGQ9Ik01NjAgODUwYzEyMC0zMCAxOTAtOTAgMTgwLTE5MC04LTg2LTExMC0xMTAtMTIwLTIwMC05LTgyIDYwLTE4MCAxODAtMjYwbDU0LTQwdjY5MnoiIGZpbGw9IiM0YjRhNjMiIG9wYWNpdHk9Ii4zNCIvPgogICAgICAgIDxwYXRoIGQ9Ik01MzggNzAwYzExMCAxMCAyMTAtNDAgMjQwLTEzMCAyNC03Mi0xMC0xNDAtNjAtMTkwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmMGQ1YzYiIHN0cm9rZS13aWR0aD0iNDYiIG9wYWNpdHk9Ii41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+CiAgICAgICAgPGNpcmNsZSBjeD0iNjk2IiBjeT0iMTg4IiByPSI5IiBmaWxsPSIjMTAxMjE2Ii8+PGNpcmNsZSBjeD0iNjk2IiBjeT0iMTg4IiByPSI0IiBmaWxsPSIjMmQzYTRhIi8+PC9nPjwvc3ZnPg==",
      ],
      [
        "TV, Video & Audio",
        6,
        7,
        "#f5b93f",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMDM2OWExIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDZiNmQ0Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlRWICZhbXA7IEF1ZGlvPC90ZXh0Pjwvc3ZnPg==",
      ],
      [
        "Camera",
        4,
        4,
        "#8b5cf6",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMzM0MTU1Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNjQ3NDhiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkNhbWVyYTwvdGV4dD48L3N2Zz4=",
      ],
      [
        "Headphones",
        4,
        4,
        "#5b7186",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2YyYzZhZSIvPjxzdG9wIG9mZnNldD0iMC41MCIgc3RvcC1jb2xvcj0iI2Q5OWE3YyIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2I5N2E1YyIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0ic2giIHg9Ii0zMCUiIHk9Ii0zMCUiIHdpZHRoPSIxNjAlIiBoZWlnaHQ9IjE2MCUiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxOCIgc3RkRGV2aWF0aW9uPSIxOCIgZmxvb2QtY29sb3I9IiMwZjE3MmEiIGZsb29kLW9wYWNpdHk9IjAuMTgiLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iMTAwMCIgZmlsbD0iI2YzZjRmNCIvPjxnIGZpbHRlcj0idXJsKCNzaCkiPjxwYXRoIGQ9Ik0yNTAgNzAwVjUyMGEyNTAgMjUwIDAgMCAxIDUwMCAwdjE4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZDk5YTdjIiBzdHJva2Utd2lkdGg9IjQyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggZD0iTTI1MCA3MDBWNTIwYTI1MCAyNTAgMCAwIDEgNTAwIDB2MTgwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmMGMzYWIiIHN0cm9rZS13aWR0aD0iMTYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8cmVjdCB4PSIxNzYiIHk9IjU2MCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSIyNzAiIHJ4PSI3NSIgZmlsbD0idXJsKCNiKSIvPjxyZWN0IHg9IjY3NCIgeT0iNTYwIiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjI3MCIgcng9Ijc1IiBmaWxsPSJ1cmwoI2IpIi8+CjxyZWN0IHg9IjIwNiIgeT0iNjAwIiB3aWR0aD0iOTAiIGhlaWdodD0iMTkwIiByeD0iNDUiIGZpbGw9IiNiOTdhNWMiLz48cmVjdCB4PSI3MDQiIHk9IjYwMCIgd2lkdGg9IjkwIiBoZWlnaHQ9IjE5MCIgcng9IjQ1IiBmaWxsPSIjYjk3YTVjIi8+PC9nPjwvc3ZnPg==",
      ],
      [
        "Wearable Electronics",
        6,
        6,
        "#f2c9b8",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2Q5ZDlkNiIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2I5YmFiNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJmIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjMzE1MDZlIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjMTAxYzJhIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJzaCIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjE4IiBzdGREZXZpYXRpb249IjE4IiBmbG9vZC1jb2xvcj0iIzBmMTcyYSIgZmxvb2Qtb3BhY2l0eT0iMC4xOCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PHBhdGggZD0iTTQyMCA5MGgxNjBsMjYgMjUwSDM5NHoiIGZpbGw9InVybCgjYikiLz48cGF0aCBkPSJNMzk0IDY2MGgyMTJMNTgwIDkyMEg0MjB6IiBmaWxsPSJ1cmwoI2IpIi8+CiAgICA8ZyBmaWxsPSIjMGYxNzJhIiBvcGFjaXR5PSIuMTgiPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjcwMCIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI3NDQiIHI9IjExIi8+PGNpcmNsZSBjeD0iNTAwIiBjeT0iNzg4IiByPSIxMSIvPjxjaXJjbGUgY3g9IjUwMCIgY3k9IjgzMiIgcj0iMTEiLz48Y2lyY2xlIGN4PSI1MDAiIGN5PSI4NzYiIHI9IjExIi8+PC9nPgogICAgPGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMzAwIiB5PSIzMDAiIHdpZHRoPSI0MDAiIGhlaWdodD0iNDMwIiByeD0iMTIwIiBmaWxsPSIjOGY5Mjk2Ii8+CiAgICA8cmVjdCB4PSIzMjIiIHk9IjMyMiIgd2lkdGg9IjM1NiIgaGVpZ2h0PSIzODYiIHJ4PSIxMDAiIGZpbGw9IiMwZDBmMTMiLz4KICAgIDxjbGlwUGF0aCBpZD0iYyI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiByeD0iMTAwIi8+PC9jbGlwUGF0aD4KICAgIDxnIGNsaXAtcGF0aD0idXJsKCNjKSI+PHJlY3QgeD0iMzIyIiB5PSIzMjIiIHdpZHRoPSIzNTYiIGhlaWdodD0iMzg2IiBmaWxsPSJ1cmwoI2YpIi8+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjUyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiI+MTA8L3RleHQ+CiAgICA8dGV4dCB4PSI1MDAiIHk9IjY0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjEzMCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjgyIj4wOTwvdGV4dD48L2c+CiAgICA8cmVjdCB4PSI3MDAiIHk9IjQyMCIgd2lkdGg9IjE4IiBoZWlnaHQ9IjgwIiByeD0iOSIgZmlsbD0iIzhmOTI5NiIvPjwvZz48L3N2Zz4=",
      ],
      [
        "Others",
        5,
        6,
        "#9aa1ad",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzRiNTU2MyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzExMTgyNyIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0ic2giIHg9Ii0zMCUiIHk9Ii0zMCUiIHdpZHRoPSIxNjAlIiBoZWlnaHQ9IjE2MCUiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxNiIgc3RkRGV2aWF0aW9uPSIxNiIgZmxvb2QtY29sb3I9IiMwZjE3MmEiIGZsb29kLW9wYWNpdHk9IjAuMiIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHBhdGggZD0iTTMwMCAzMjBoNDAwYzkwIDAgMTUwIDYwIDE4MCAxOTBsMzQgMTUwYzEwIDQ2LTE4IDg4LTYyIDk2LTM0IDYtNjYtOC05NC0zNGwtNjItNThIMzA0bC02MiA1OGMtMjggMjYtNjAgNDAtOTQgMzQtNDQtOC03Mi01MC02Mi05NmwzNC0xNTBjMzAtMTMwIDkwLTE5MCAxODAtMTkweiIgZmlsbD0idXJsKCNiKSIvPjxyZWN0IHg9IjQzMCIgeT0iMzYwIiB3aWR0aD0iMTQwIiBoZWlnaHQ9IjcwIiByeD0iMTQiIGZpbGw9IiMxZjI5MzciLz48cGF0aCBkPSJNMjYwIDQ0MGg0NnYtNDZoNTJ2NDZoNDZ2NTJoLTQ2djQ2aC01MnYtNDZoLTQ2eiIgZmlsbD0iI2U1ZTdlYiIvPjxjaXJjbGUgY3g9IjcwMCIgY3k9IjQyMCIgcj0iMzAiIGZpbGw9IiMyMmM1NWUiLz48Y2lyY2xlIGN4PSI3NjgiIGN5PSI0ODgiIHI9IjMwIiBmaWxsPSIjZWY0NDQ0Ii8+PGNpcmNsZSBjeD0iNzAwIiBjeT0iNTU2IiByPSIzMCIgZmlsbD0iIzNiODJmNiIvPjxjaXJjbGUgY3g9IjYzMiIgY3k9IjQ4OCIgcj0iMzAiIGZpbGw9IiNmNTllMGIiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSI1OTAiIHI9IjUyIiBmaWxsPSIjMWYyOTM3Ii8+PGNpcmNsZSBjeD0iNDAwIiBjeT0iNTkwIiByPSIzNCIgZmlsbD0iIzM3NDE1MSIvPjxjaXJjbGUgY3g9IjU2MCIgY3k9IjU5MCIgcj0iNTIiIGZpbGw9IiMxZjI5MzciLz48Y2lyY2xlIGN4PSI1NjAiIGN5PSI1OTAiIHI9IjM0IiBmaWxsPSIjMzc0MTUxIi8+PC9nPjwvc3ZnPg==",
      ],
      [
        "Smart Home",
        1,
        1,
        "#0f9d63",
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZjRmYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2Q5ZTZmNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJwYW5lbFciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlZWYyZjciLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0icGFuZWxCIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMmEyZjM4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMTAxMzE4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjYmcpIi8+PGNpcmNsZSBjeD0iNjYwIiBjeT0iMTIwIiByPSIxNTAiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9IjAuMDgiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI2OTAiIHI9IjEyMCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iMC4wOCIvPjxnIHRyYW5zZm9ybT0icm90YXRlKDAgNDAwIDM3MCkiPjxyZWN0IHg9IjE5NS4wIiB5PSIxNzEuMCIgd2lkdGg9IjQzMCIgaGVpZ2h0PSI0MzAiIHJ4PSIzNCIgZmlsbD0iIzBmMTcyYSIgb3BhY2l0eT0iMC4xNCIvPjxyZWN0IHg9IjE4NS4wIiB5PSIxNTUuMCIgd2lkdGg9IjQzMCIgaGVpZ2h0PSI0MzAiIHJ4PSIzNCIgZmlsbD0idXJsKCNwYW5lbFcpIiBzdHJva2U9IiNkN2RlZTgiIHN0cm9rZS13aWR0aD0iMyIvPjxyZWN0IHg9IjE5OS4wIiB5PSIxNjkuMCIgd2lkdGg9IjQwMiIgaGVpZ2h0PSI0MDIiIHJ4PSIyNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTZlY2Y0IiBzdHJva2Utd2lkdGg9IjIiLz48Y2lyY2xlIGN4PSIzMDYuNSIgY3k9IjM1MiIgcj0iNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2MzY2VkZCIgc3Ryb2tlLXdpZHRoPSI1Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTI5MC43NzUyIDMzOS45ODhhMjEuODQgMjEuODQgMCAxIDAgMzEuNDQ5NiAwIi8+PHBhdGggZD0iTTMwNi41IDMyNC43djIyLjkzMjAwMDAwMDAwMDAwMiIvPjwvZz48Y2lyY2xlIGN4PSIzMDYuNSIgY3k9IjQ1NiIgcj0iOCIgZmlsbD0iIzJmN2JmZiIvPjxjaXJjbGUgY3g9IjMwNi41IiBjeT0iNDU2IiByPSIxNiIgZmlsbD0iIzJmN2JmZiIgb3BhY2l0eT0iMC4xOCIvPjxsaW5lIHgxPSI0MDAuMCIgeTE9IjE5OS4wIiB4Mj0iNDAwLjAiIHkyPSI1NDEuMCIgc3Ryb2tlPSIjZTJlOWYyIiBzdHJva2Utd2lkdGg9IjMiLz48Y2lyY2xlIGN4PSI0OTMuNSIgY3k9IjM1MiIgcj0iNTIiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2MzY2VkZCIgc3Ryb2tlLXdpZHRoPSI1Ii8+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PHBhdGggZD0iTTQ3Ny43NzUyIDMzOS45ODhhMjEuODQgMjEuODQgMCAxIDAgMzEuNDQ5NiAwIi8+PHBhdGggZD0iTTQ5My41IDMyNC43djIyLjkzMjAwMDAwMDAwMDAwMiIvPjwvZz48Y2lyY2xlIGN4PSI0OTMuNSIgY3k9IjQ1NiIgcj0iOCIgZmlsbD0iI2QzZGJlNiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDYwOS4wIDE2MS4wKSBzY2FsZSgwLjkyKSI+PHJlY3QgeD0iLTMwIiB5PSItMzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcng9IjE2IiBmaWxsPSIjZmZmZmZmIiBzdHJva2U9IiNkYmUzZWUiIHN0cm9rZS13aWR0aD0iMiIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzFkNGVkOCIgc3Ryb2tlLXdpZHRoPSI1IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxwYXRoIGQ9Ik0tMTYgLTRhMjIgMjIgMCAwIDEgMzIgMCIvPjxwYXRoIGQ9Ik0tMTAgNGExNCAxNCAwIDAgMSAyMCAwIi8+PC9nPjxjaXJjbGUgY3g9IjAiIGN5PSIxMiIgcj0iNCIgZmlsbD0iIzFkNGVkOCIvPjwvZz48L2c+PHRleHQgeD0iNDAwIiB5PSI2ODgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSI0MCIgZm9udC13ZWlnaHQ9IjcwMCIgZmlsbD0iIzMzNDE1NSI+U21hcnQgVG91Y2ggU3dpdGNoPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iNzM0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMzAiIGZpbGw9IiM2NDc0OGIiPjIgR2FuZ3MgwrcgV2ktRmk8L3RleHQ+PC9zdmc+",
      ],
    ],
    V = [
      [
        ["Desktop PCs", 2, "#0a6b57", "desktop-pcs"],
        ["Laptops", 8, "#12b5c9", "laptops"],
        ["Gaming Laptops", 1, "#8b5cf6", "gaming-laptops"],
        ["Monitors", 1, "#f5b93f", "monitors"],
        ["Printers", 1, "#5b7186", "printers"],
      ],
      [
        ["Smartphones", 13, "#12b5c9", "smartphones"],
        ["Tablets", 2, "#0a6b57", "tablets"],
        ["Cases & Covers", 1, "#f07c1f", "cases-covers"],
        ["Screen Guards", 1, "#0f9d63", "screen-guards"],
      ],
      [
        ["Smart TV", 2, "#f5b93f", "smart-tv"],
        ["Sound Systems", 1, "#0a6b57", "sound-systems"],
        ["Home Theaters", 1, "#8b5cf6", "home-theaters"],
      ],
      [
        ["Photo Cameras", 1, "#8b5cf6", "photo-cameras"],
        ["Video Cameras", 1, "#5b7186", "video-cameras"],
        ["DSLR Cameras", 1, "#d6408f", "dslr-cameras"],
      ],
      [
        ["Earbuds", 1, "#0f9d63", "earbuds"],
        ["Over-Ear Headphones", 2, "#5b7186", "over-ear-headphones"],
        ["Bluetooth Headsets", 1, "#0a6b57", "bluetooth-headsets"],
      ],
      [
        ["Smart Watches", 3, "#f2c9b8", "smart-watches"],
        ["Fitness Trackers", 3, "#0f9d63", "fitness-trackers"],
      ],
      [],
      [["Smart Switches", 1, "#0f9d63", "smart-switches"]],
    ],
    Y = ["shop", "category", "subcategory"],
    I = () => (e("[data-page]:not([hidden])") || {}).dataset?.page || "home-1",
    te = () => e("[data-page]:not([hidden])"),
    ge = document.createElement("div");
  ((ge.className = "m-backdrop"), document.body.appendChild(ge));
  let j = null;
  function x() {
    if (
      (s(".m-sheet.open").forEach((o) => o.classList.remove("open")),
      ge.classList.remove("open"),
      (j = null),
      !e(".m-screen.open") && !e(".m-search.open"))
    )
      document.body.classList.remove("m-lock");
  }
  function J(o) {
    (x(),
      o.classList.add("open"),
      ge.classList.add("open"),
      document.body.classList.add("m-lock"),
      (j = o));
  }
  (ge.addEventListener("click", x),
    document.addEventListener("keydown", (o) => {
      if (o.key !== "Escape") return;
      if (j) x();
      else if (e(".m-search.open")) R();
      else if (N.classList.contains("open")) H();
      else if (n.classList.contains("open")) Oe();
      else if (e(".m-screen.open")) U();
    }));
  let re = (o, i) => {
      let m = document.createElement("div");
      return (
        (m.className = o),
        (m.innerHTML = i),
        document.body.appendChild(m),
        m
      );
    },
    Ee = e(".utility-in");
  if (Ee) {
    let o = document.createElement("div");
    ((o.className = "m-utility"),
      (o.innerHTML =
        "<span>" +
        c.truck +
        "<span>Free Delivery</span></span><span>" +
        c.support +
        '<span>24 x 7 Support</span></span><a href="#/returns">' +
        c.ret +
        "<span>30 Days Return</span></a>"),
      Ee.appendChild(o));
  }
  let be = e(".actions-nav"),
    t = document.createElement("button");
  ((t.type = "button"),
    (t.className = "m-icon-btn"),
    t.setAttribute("aria-label", "Search"),
    (t.innerHTML = c.search));
  let C = document.createElement("button");
  if (
    ((C.type = "button"),
    (C.className = "m-icon-btn"),
    C.setAttribute("aria-label", "Menu"),
    (C.innerHTML = c.burger),
    be)
  )
    (be.prepend(t), be.appendChild(C));
  s(".category-grid").forEach((o) => {
    let i = document.createElement("div");
    ((i.className = "m-fav"),
      (i.innerHTML =
        "<h2>Find Your Next Favourite.</h2><p>From everyday essentials to exciting upgrades, explore it all.</p><i></i>"),
      o.before(i),
      s("a", o).forEach((m) => {
        let y = (m.dataset.category || e("span", m)?.textContent || "").trim(),
          k = A.find((M) => M[0] === y);
        if (k && !e(".m-cat-count", m)) {
          let M = document.createElement("span");
          ((M.className = "m-cat-count"),
            (M.textContent = k[1] + " products"),
            m.appendChild(M));
        }
      }));
  });
  let n = re(
      "m-screen m-cats",
      '<div class="m-screen-head"><button type="button" class="m-back" data-m-cat-back>' +
        c.back +
        '<span>Back</span></button><h2>Categories</h2></div><div class="m-cat-list">' +
        A.map(
          (o, i) =>
            '<button type="button" data-m-cat="' +
            i +
            '"><img src="' +
            o[4] +
            '" alt=""><b>' +
            l(o[0]) +
            " <span>(" +
            o[1] +
            ")</span></b>" +
            (V[i]?.length ? c.chev : "") +
            "</button>",
        ).join("") +
        "</div>",
    ),
    g = (o, i, m, y) =>
      "<a " +
      o +
      '><img src="' +
      y +
      '" alt=""><b>' +
      l(i) +
      " <span>(" +
      m +
      ")</span></b>" +
      c.chev +
      "</a>",
    N = re(
      "m-screen",
      '<div class="m-screen-head"><button type="button" class="m-back" data-m-sub-back>' +
        c.back +
        '<span>Back</span></button><h2 class="m-sub-title" data-m-sub-title></h2></div><div class="m-cat-list" data-m-sub-list></div>',
    );
  function slideIn(m) {
    let rtl = getComputedStyle(m).direction === "rtl",
      from = rtl ? "translateX(100%)" : "translateX(-100%)";
    m.getAnimations().forEach((a) => a.cancel());
    m.classList.remove("closing");
    m.classList.add("open", "in");
    m.animate(
      [{ transform: from }, { transform: "translateX(0)" }],
      { duration: 350, easing: "ease", fill: "both" },
    );
  }
  function slideOut(m, done) {
    if (!m.classList.contains("open") || m.classList.contains("closing"))
      return;
    let rtl = getComputedStyle(m).direction === "rtl",
      to = rtl ? "translateX(100%)" : "translateX(-100%)";
    m.classList.add("closing");
    m.getAnimations().forEach((a) => a.cancel());
    let anim = m.animate(
      [{ transform: "translateX(0)" }, { transform: to }],
      { duration: 350, easing: "ease", fill: "forwards" },
    );
    let finish = () => {
      m.classList.remove("open", "closing", "in");
      anim.cancel();
      done && done();
    };
    anim.finished.then(finish).catch(finish);
    setTimeout(() => {
      if (m.classList.contains("closing")) finish();
    }, 450);
  }
  function U() {
    let o = e(".m-menu.open");
    if (o)
      slideOut(o, () => document.body.classList.remove("m-lock"));
    (s(".m-screen.open:not(.m-menu)").forEach((m) =>
      m.classList.contains("m-cats")
        ? slideOut(m)
        : m.classList.remove("open", "in"),
    ),
      o || document.body.classList.remove("m-lock"));
  }
  let de = 0,
    P = "page";
  function Le(o, i) {
    if ((x(), i)) P = i;
    else if (o !== !0) P = "page";
    (s(".m-screen.open:not(.m-menu):not(.m-cats)").forEach((m) =>
        m.classList.remove("open", "in"),
      ),
      slideIn(n),
      (n.scrollTop = o === !0 ? de : 0),
      document.body.classList.add("m-lock"));
  }
  e("[data-m-cat-back]", n).addEventListener("click", Oe);
  function Oe() {
    if (P === "menu") {
      document.querySelector(".m-menu")?.classList.add("open", "in");
      document.body.classList.add("m-lock");
      slideOut(n);
    } else U();
  }
  function je(o) {
    U();
    let i = s('a[href="#/category"]').find(
      (m) => m.dataset.category === o && !m.closest(".m-screen"),
    );
    if (i) i.click();
    else location.hash = "#/category";
  }
  function W(o) {
    let i = A[o],
      m = V[o] || [];
    if (!m.length) {
      je(i[0]);
      return;
    }
    ((de = n.scrollTop),
      (e("[data-m-sub-title]", N).textContent = i[0]),
      (e("[data-m-sub-list]", N).innerHTML =
        m
          .map((y) =>
            g(
              'href="#/subcategory" data-subcategory="' +
                l(y[0]) +
                '" data-m-sub-go',
              y[0],
              y[1],
              "assets/img/sub/" + y[3] + ".svg",
            ),
          )
          .join("") +
        g(
          'href="#/category" data-category="' + l(i[0]) + '" data-m-sub-go',
          "All Products",
          i[1],
          i[4],
        )),
      s("[data-m-sub-go]", N).forEach((y) => y.addEventListener("click", U)),
      x(),
      s(".m-screen.open").forEach((y) => y.classList.remove("open")),
      N.classList.add("open"),
      (N.scrollTop = 0),
      document.body.classList.add("m-lock"));
  }
  function H() {
    Le(!0);
  }
  (s("[data-m-cat]", n).forEach((o) =>
    o.addEventListener("click", () => W(+o.dataset.mCat)),
  ),
    e("[data-m-sub-back]", N).addEventListener("click", H));
  let ne = re(
    "m-sheet",
    '<div class="m-sheet-grab"></div><div class="m-sheet-head"><h2>Sort By</h2><button type="button" class="m-x" data-m-x aria-label="Close">' +
      c.x +
      "</button></div><div data-m-sort-list></div>",
  );
  e("[data-m-x]", ne).addEventListener("click", x);
  function ue() {
    let o = e(".filters", te() || document);
    if (!o) return;
    (s("details.filter-card", o).forEach((i) => {
      i.open = i.dataset.filterCard === "Brand";
    }),
      o.classList.add("open"),
      (o.scrollTop = 0));
  }
  function Se() {
    let o = e(".shop-toolbar select", te() || document);
    if (!o) return;
    let i = e("[data-m-sort-list]", ne);
    ((i.innerHTML = s("option", o)
      .map(
        (m) =>
          '<button type="button" class="m-action" data-m-sort="' +
          l(m.value) +
          '"><span>' +
          l(m.textContent.trim()) +
          "</span>" +
          (m.value === o.value ? '<span class="m-check">✓</span>' : "") +
          "</button>",
      )
      .join("")),
      s("[data-m-sort]", i).forEach((m) =>
        m.addEventListener("click", () => {
          ((o.value = m.dataset.mSort),
            o.dispatchEvent(new Event("change", { bubbles: !0 })),
            De(),
            x());
        }),
      ),
      J(ne));
  }
  let Ye = {
    Featured: "Featured",
    "Newest Arrivals": "Newest",
    "Name (A-Z)": "Name A-Z",
    "Price - Low to High": "Lowest price",
    "Price - High to Low": "Highest price",
  };
  function De() {
    let o = e(".shop-toolbar select", te() || document),
      i = e("[data-m-sort-label]");
    if (o && i) i.textContent = Ye[o.value] || o.value;
  }
  (Y.forEach((o) => {
    let i = e('[data-page="' + o + '"]');
    if (!i) return;
    let m = e(".shop-toolbar", i);
    if (!m) return;
    let y = document.createElement("div");
    ((y.className = "m-shop-head"),
      (y.innerHTML =
        '<div class="m-shop-title"><h1 data-m-title>Shop</h1><span data-m-count></span></div><div class="m-shop-tools"><button type="button" data-m-filters>' +
        c.funnel +
        '<span>Show Filters</span><span class="filters-badge"></span></button><button type="button" data-m-sortby>' +
        c.sort +
        '<span>Sort By</span></button></div><div class="m-shop-actions"><div class="m-view-toggle" data-m-view-toggle></div></div>'),
      m.before(y),
      e("[data-m-filters]", y).addEventListener("click", ue),
      e("[data-m-sortby]", y).addEventListener("click", Se),
      window.PrimeShopView?.mount(e("[data-m-view-toggle]", y)));
    let k = e("h1", m),
      M = () => {
        let K = (k?.textContent || "").match(/^(.+?) - (\d+) items?$/),
          me = k?.dataset.shopTitle || (K ? K[1] : "Shop"),
          fe =
            k?.dataset.shopTotal !== void 0
              ? +k.dataset.shopTotal
              : K
                ? +K[2]
                : 0,
          Pe =
            o === "shop" &&
            me === "All Products" &&
            !e(".filters input[type=checkbox]:checked", i);
        ((e("[data-m-title]", y).textContent = Pe ? "Shop" : me),
          (e("[data-m-count]", y).textContent = fe + " items found."));
        let Ae = e(".filters-badge", y),
          we = e("[data-open-filters] .filters-badge", i);
        ((Ae.textContent = we?.textContent || ""),
          e("[data-m-filters]", y).classList.toggle(
            "has-filters",
            !!Ae.textContent,
          ));
      };
    if (k)
      new MutationObserver(M).observe(k, {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["data-shop-title", "data-shop-total"],
      });
    M();
  }),
    s(".cat-strip-wrap").forEach((o) => {
      let i = e(".cat-strip-title", o);
      if (!i) return;
      let m = document.createElement("div");
      ((m.className = "cat-strip-head"), i.before(m), m.appendChild(i));
      let y = document.createElement("button");
      ((y.type = "button"),
        (y.className = "m-see-all"),
        (y.innerHTML = "<span>See All</span>" + c.chev),
        y.addEventListener("click", Le),
        m.appendChild(y));
    }));
  let xe = re(
    "m-shopbar",
    '<button type="button" data-m-bar-filters>' +
      c.funnel +
      '<span>Filters</span></button><button type="button" data-m-bar-sort>' +
      c.sort +
      "<span data-m-sort-label>Featured</span></button>",
  );
  (e("[data-m-bar-filters]", xe).addEventListener("click", ue),
    e("[data-m-bar-sort]", xe).addEventListener("click", Se));
  let ye = e(".mobile-nav");
  if (ye)
    ye.innerHTML =
      '<a href="#/shop" data-m-toggle>' +
      c.shop +
      '<span>Shop</span></a><button type="button" data-m-nav-search>' +
      c.search +
      '<span>Search</span></button><button type="button" class="m-circle" data-m-quick aria-label="Quick Access">' +
      c.grid9 +
      '</button><a href="#/wishlist" data-m-nav="wishlist">' +
      c.heart +
      '<span>Wishlist</span></a><a href="#/login" data-m-nav="login">' +
      c.user +
      "<span>Log in</span></a>";
  let Me = re(
    "m-sheet",
    '<div class="m-sheet-head"><h2>Quick Access</h2><button type="button" class="m-x" data-m-x aria-label="Close">' +
      c.x +
      '</button></div><div class="m-quick-grid"><a href="#/shop" data-m-go><i>' +
      c.bolt +
      '</i><span>Offers</span></a><a href="#/brands" data-m-go><i>' +
      c.tag +
      '</i><span>Brands</span></a><button type="button" data-m-category><i>' +
      c.grid4 +
      '</i><span>Category</span></button><a href="#/orders" data-m-go><i>' +
      c.doc +
      '</i><span>Orders</span></a><a href="#/track-order" data-m-go><i>' +
      c.truck +
      '</i><span>Track order</span></a><a href="#/warranty-check" data-m-go><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8V11c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg></i><span>Warranty check</span></a></div>',
  );
  (e("[data-m-x]", Me).addEventListener("click", x),
    s("[data-m-go]", Me).forEach((o) => o.addEventListener("click", x)),
    e("[data-m-category]", Me).addEventListener("click", Le),
    ye
      ?.querySelector("[data-m-quick]")
      ?.addEventListener("click", () => J(Me)));
  let _e = (o) =>
      '<div class="m-submenu" hidden>' +
      o
        .map(
          (i) =>
            '<a href="' +
            i[0] +
            '"' +
            (i[2] ? ' data-category="' + l(i[2]) + '"' : "") +
            " data-m-go>" +
            l(i[1]) +
            "</a>",
        )
        .join("") +
      "</div>",
    ie = re(
      "m-screen m-menu",
      '<div class="m-menu-head"><a class="logo" href="#/home-1" data-m-go><span class="zon-mark zon-mark--menu zon-mark--white" role="img" aria-label="Zon"></span></a><button type="button" class="m-lang-btn" data-m-langbtn aria-expanded="false"><span class="m-flag" aria-hidden="true"></span><span data-m-langlabel>EN | EGP</span>' +
        c.chev +
        '</button><button type="button" class="m-x" data-m-close aria-label="Close">' +
        c.x +
        '</button></div><div class="m-lang-panel" data-m-langpanel hidden><button type="button" data-m-pick="English (US)">English (US)</button>' +
        '<button type="button" data-m-pick="العربية">العربية</button><hr>' +
        '<button type="button" data-m-pick="EGP · ج.م">EGP · ج.م</button></div>' +
        '<div class="m-menu-tiles">' +
        A.slice(0, 6)
          .map(
            (o) =>
              '<a class="m-menu-tile" href="#/category" data-category="' +
              l(o[0]) +
              '" data-m-go><img src="' +
              o[4] +
              '" alt=""><span>' +
              l(o[0]) +
              "</span></a>",
          )
          .join("") +
        '</div><button type="button" class="m-explore" data-m-menu-cats><i>' +
        c.grid4 +
        '</i><span>Explore All Categories</span></button><nav class="m-menu-nav"><a class="m-menu-row" href="#/home-1" data-m-row="home-1" data-m-go><span>Home</span></a><a class="m-menu-row" href="#/shop" data-m-row="shop" data-m-go><span>Shop</span></a><button type="button" class="m-menu-row" data-m-expand aria-expanded="false"><span>Trending</span><span class="m-feature">FEATURE</span>' +
        c.chev +
        "</button>" +
        _e([
          ["#/shop", "Trending now"],
          ["#/category", "Smartphones & Tablets", "Smartphones & Tablets"],
          ["#/category", "Wearable Electronics", "Wearable Electronics"],
          ["#/category", "Headphones", "Headphones"],
        ]) +
        '<a class="m-menu-row" href="#/contact" data-m-row="contact" data-m-go><span>Contact us</span></a><a class="m-menu-row" href="#/brands" data-m-row="brands" data-m-go><span>Brands</span><span class="m-hot">HOT</span></a></nav><div class="m-menu-extra"><button type="button" class="m-menu-row" data-m-expand aria-expanded="false"><span>Popular</span><span class="m-hot">HOT</span>' +
        c.chev +
        "</button>" +
        _e(A.slice(0, 6).map((o) => ["#/category", o[0], o[0]])) +
        '<a class="m-menu-row" href="#/projects" data-m-row="projects" data-m-go><span>Projects & Solutions</span></a><button type="button" class="m-menu-row" data-m-expand aria-expanded="false"><span>Collection</span><span class="m-best">BEST</span>' +
        c.chev +
        "</button>" +
        _e([
          ["#/category", "Watches", "Wearable Electronics"],
          ["#/category", "Tablets", "Smartphones & Tablets"],
          ["#/category", "Gaming", "Computers & Accessories"],
          ["#/category", "Laptops", "Computers & Accessories"],
        ]) +
        '<a class="m-menu-row" href="#/returns" data-m-row="returns" data-m-go><span>Returns &amp; exchanges</span></a></div>' +
        '<h3>MY ACCOUNT</h3><div class="m-menu-card m-menu-account"><a class="m-menu-row m-row-wish" href="#/wishlist" data-m-go>' +
        c.heart.replace("<svg", '<svg class="m-row-ic"') +
        '<span>My Wishlist</span><span class="m-menu-count" data-zh-wishlist-count>0</span></a><a class="m-menu-row m-row-cart" href="#/cart" data-m-go>' +
        c.cart.replace("<svg", '<svg class="m-row-ic"') +
        '<span>My Cart</span><span class="m-menu-count" data-cart-count>0</span></a><a class="m-menu-row" href="#/orders" data-m-go>' +
        c.doc.replace("<svg", '<svg class="m-row-ic"') +
        '<span>Orders</span></a><a class="m-menu-row" href="#/account" data-m-go>' +
        c.user.replace("<svg", '<svg class="m-row-ic"') +
        '<span>My Account</span></a><a class="m-menu-row" href="#/points" data-m-go>' +
        c.bolt.replace("<svg", '<svg class="m-row-ic"') +
        '<span>Points &amp; Wallet</span></a><a class="m-menu-row" href="#/notifications" data-m-go>' +
        c.bell.replace("<svg", '<svg class="m-row-ic"') +
        '<span>Notifications</span></a><a class="m-menu-row" href="#/my-warranty" data-m-go><svg class="m-row-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8V11c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg><span>My Warranty</span></a><a class="m-menu-row" href="#/track-order" data-m-go>' +
        c.truck.replace("<svg", '<svg class="m-row-ic"') +
        '<span>Track your order</span></a><a class="m-menu-row" href="#/warranty-check" data-m-go><svg class="m-row-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8V11c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg><span>Warranty check</span></a><a class="m-menu-row" href="#/settings" data-m-go>' +
        c.grid4.replace("<svg", '<svg class="m-row-ic"') +
        '<span>Settings</span></a></div><div class="m-auth m-auth-bottom"><a class="m-login" href="#/login" data-m-go>Login / Signup</a></div>',
    );
  (e("[data-m-close]", ie).addEventListener("click", U),
    s("[data-m-go]", ie).forEach((o) => o.addEventListener("click", U)),
    e("[data-m-menu-cats]", ie).addEventListener("click", () => Le(!1, "menu")),
    s("[data-m-expand]", ie).forEach((o) =>
      o.addEventListener("click", () => {
        let i = o.nextElementSibling,
          m = i.hidden;
        (s(".m-submenu", ie).forEach((y) => (y.hidden = !0)),
          s("[data-m-expand]", ie).forEach((y) =>
            y.setAttribute("aria-expanded", "false"),
          ),
          (i.hidden = !m),
          o.setAttribute("aria-expanded", String(m)));
      }),
    ));
  let Ve = e("[data-m-langpanel]", ie);
  function et() {
    let o = e(".utility .dropdown-toggle");
    if (o)
      e("[data-m-langlabel]", ie).textContent = o.textContent
        .replace("▾", "")
        .trim();
    let i = s(".utility .dropdown-menu a.selected").map((m) =>
      m.textContent.trim(),
    );
    s("[data-m-pick]", ie).forEach((m) =>
      m.classList.toggle("m-on", i.includes(m.dataset.mPick)),
    );
  }
  (e("[data-m-langbtn]", ie).addEventListener("click", (o) => {
    ((Ve.hidden = !Ve.hidden),
      o.currentTarget.setAttribute("aria-expanded", String(!Ve.hidden)));
  }),
    s("[data-m-pick]", ie).forEach((o) =>
      o.addEventListener("click", () => {
        (s(".utility .dropdown-menu a")
          .find((i) => i.textContent.trim() === o.dataset.mPick)
          ?.click(),
          et());
      }),
    ),
    C.addEventListener("click", () => {
      (x(), (Ve.hidden = !0), et());
      let o = I();
      (s("[data-m-row]", ie).forEach((i) =>
        i.classList.toggle(
          "m-active",
          i.dataset.mRow === o ||
            (i.dataset.mRow === "home-1" && o === "home-2"),
        ),
      ),
        slideIn(ie),
        (ie.scrollTop = 0),
        document.body.classList.add("m-lock"));
    }));
  let Ke = re(
      "m-sheet",
      '<div class="m-sheet-grab"></div><div data-m-prod></div>',
    ),
    Re = re(
      "m-sheet m-sim-sheet",
      '<div class="m-sheet-grab"></div><div data-m-sim></div>',
    ),
    tt = (o) =>
      o
        ? '<span class="m-prod-rating" role="img" aria-label="Rated ' +
          o.toFixed(1) +
          ' out of 5">' +
          '<span class="m-stars" dir="ltr" aria-hidden="true">★★★★★<i style="width:' +
          Math.min(100, Math.max(0, (o / 5) * 100)) +
          '%">★★★★★</i></span>' +
          '<span aria-hidden="true">' +
          o.toFixed(1) +
          "</span></span>"
        : "",
    He = (o, i) =>
      '<span class="m-prod-stock' +
      (i ? " out" : o?.lowStock ? " low" : "") +
      '"><i></i><span>' +
      (i
        ? "Out of stock"
        : o?.lowStock
          ? "Only " + o.stock + " left"
          : "In stock") +
      "</span>" +
      (!i && o?.lowStock
        ? '<span class="m-stock-bar" aria-hidden="true"><b style="width:' +
          Math.min(90, o.stock * 12) +
          '%"></b></span>'
        : "") +
      "</span>";
  function Ue(o) {
    let i = o._p?.title || e("h3", o)?.textContent.trim() || "Product",
      m = o._p?.category || e(".meta span", o)?.textContent.trim() || "",
      y =
        o._p?.rating ||
        parseFloat(
          (e(".rating", o)?.textContent || "").replace(/[^0-9.]/g, ""),
        ) ||
        0,
      k = tt(y),
      M = e("[data-m-prod]", Ke);
    M.innerHTML =
      '<div class="m-prod-head"><img data-m-prod-img alt=""><div class="m-prod-info"><b>' +
      l(i) +
      "</b>" +
      (m || k
        ? '<div class="m-prod-meta">' +
          (m ? '<span class="m-prod-cat">' + l(m) + "</span>" : "") +
          k +
          "</div>"
        : "") +
      '<div class="m-prod-price-row" data-m-price-row></div><div class="m-prod-colors" data-m-colors role="group" aria-label="Color options" hidden><span class="m-prod-color-name" data-m-color-name></span></div></div></div><button type="button" class="m-action m-blue" data-m-act="cart" data-m-buy></button><button type="button" class="m-action" data-m-act="quick">' +
      c.eye +
      '<span>Quick View</span></button><button type="button" class="m-action" data-m-act="compare">' +
      c.compare +
      '<span>Compare</span></button><button type="button" class="m-action" data-m-act="wishlist">' +
      c.heart +
      '<span>Add to wishlist</span></button><button type="button" class="m-action" data-m-act="price">' +
      c.price +
      "<span>" +
      (window.PrimeNotify?.hasPrice(o)
        ? "Price alert set"
        : "Price drop alert") +
      '</span></button><button type="button" class="m-action" data-m-act="similar">' +
      c.similar +
      "<span>Similar Products</span></button>";
    let K = e("[data-m-colors]", M),
      me = e("[data-m-color-name]", M),
      fe = [];
    (o.querySelectorAll(".swatch").forEach((ke) => {
      let B = ke.cloneNode(!0);
      (B.classList.remove("swatch-fourth"),
        B.removeAttribute("data-last-pointer"),
        B.removeAttribute("data-last-touch-at"),
        B.addEventListener("click", () => {
          (ke.click(), Qe());
        }),
        K.insertBefore(B, me),
        fe.push(B));
    }),
      (K.hidden = !fe.length));
    let Pe = e("[data-m-prod-img]", M),
      Ae = e("[data-m-price-row]", M),
      we = e("[data-m-buy]", M);
    function Qe() {
      let ke =
          o.classList.contains("is-out-of-stock") ||
          o.classList.contains("is-color-out-selected"),
        B = e(".img-primary", o)?.getAttribute("src") || "";
      if (B && Pe.getAttribute("src") !== B)
        ((Pe.src = B),
          Pe.classList.remove("m-swap"),
          Pe.offsetWidth,
          Pe.classList.add("m-swap"));
      let se = e(".price strong", o)?.textContent.trim() || "",
        Ce = e(".price del", o)?.textContent.trim() || "";
      Ae.innerHTML =
        (se
          ? '<span class="price m-prod-price"><strong>' +
            l(se) +
            "</strong>" +
            (Ce ? "<del>" + l(Ce) + "</del>" : "") +
            "</span>"
          : "") + He(o._p, ke);
      let Ne = o.querySelector(".swatch.active")?.dataset.colorName || "";
      if (
        (fe.forEach((Ze) => {
          let Ge = !!Ne && Ze.dataset.colorName === Ne;
          (Ze.classList.toggle("active", Ge),
            Ze.setAttribute("aria-pressed", String(Ge)));
        }),
        fe.length)
      )
        me.textContent = Ne || "Color";
      ((we.dataset.mAct = ke ? "notify" : "cart"),
        (we.innerHTML = ke
          ? c.bell + "<span>Notify me when available</span>"
          : c.cart + "<span>Add to cart</span>"));
    }
    Qe();
    let We = {
      cart: "[data-add-cart]",
      notify: "[data-notify]",
      quick: "[data-quick-view]",
      compare: "[data-compare]",
      wishlist: "[data-wishlist]",
      price: "[data-price-alert]",
    };
    (s("[data-m-act]", M).forEach((ke) =>
      ke.addEventListener("click", () => {
        if (ke.dataset.mAct === "similar") {
          w(o);
          return;
        }
        if (ke.dataset.mAct === "multi") {
          (x(), window.PrimeMultiSelect?.open(o, ke));
          return;
        }
        (x(), e(We[ke.dataset.mAct], o)?.click());
      }),
    ),
      J(Ke));
  }
  let r = {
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
  function w(o) {
    let i = o._p || {},
      m = i.category || e(".meta span", o)?.textContent.trim() || "",
      y = (B) =>
        (i.sub && B.sub === i.sub ? 4 : 0) +
        (i.brand && B.brand === i.brand ? 2 : 0) +
        (B.inStock ? 1 : 0),
      k = (B, se) =>
        Math.abs(B._p.price - (i.price || 0)) -
        Math.abs(se._p.price - (i.price || 0)),
      M = s('[data-page="shop"] .product-card').filter(
        (B) =>
          B !== o &&
          B._p &&
          !(B._p.title === i.title && B._p.price === i.price),
      ),
      K = M.filter((B) => B._p.category === m).sort(
        (B, se) => y(se._p) - y(B._p) || k(B, se),
      ),
      me = r[m] || [],
      fe = (B) => {
        let se = me.indexOf(B.category);
        return se < 0 ? me.length : se;
      },
      Pe = M.filter((B) => B._p.category !== m).sort(
        (B, se) =>
          fe(B._p) - fe(se._p) ||
          (i.brand && se._p.brand === i.brand) -
            (i.brand && B._p.brand === i.brand) ||
          se._p.inStock - B._p.inStock ||
          k(B, se) ||
          (se._p.rating || 0) - (B._p.rating || 0),
      ),
      Ae = [...K, ...Pe],
      we = [],
      Qe = new Set();
    for (let B of Ae) {
      if (we.length >= 7) break;
      if (Qe.has(B._p.title)) continue;
      (Qe.add(B._p.title), we.push(B));
    }
    for (let B of Ae) {
      if (we.length >= 7) break;
      if (!we.includes(B)) we.push(B);
    }
    let We = (B, se) => {
        let Ce = B._p,
          Ne =
            B.classList.contains("is-out-of-stock") ||
            B.classList.contains("is-color-out-selected"),
          Ze = e(".price strong", B)?.textContent.trim() || "",
          Ge = e(".price del", B)?.textContent.trim() || "";
        return (
          '<article class="m-sim"><button type="button" class="m-sim-img" data-m-sim-open="' +
          se +
          '" aria-label="View product: ' +
          l(Ce.title) +
          '"><img src="' +
          l(e(".img-primary", B)?.getAttribute("src") || "") +
          '" alt=""></button><div class="m-sim-info">' +
          (Ce.brand || Ce.sub
            ? '<div class="m-sim-meta">' +
              (Ce.brand ? "<b>" + l(Ce.brand) + "</b>" : "") +
              (Ce.brand && Ce.sub ? "<i></i>" : "") +
              (Ce.sub ? "<span>" + l(Ce.sub) + "</span>" : "") +
              "</div>"
            : "") +
          '<button type="button" class="m-sim-title" data-m-sim-open="' +
          se +
          '">' +
          l(Ce.title) +
          '</button><div class="m-sim-rating-row">' +
          tt(Ce.rating) +
          He(Ce, Ne) +
          "</div>" +
          (Ze
            ? '<div class="m-prod-price-row"><span class="price m-prod-price"><strong>' +
              l(Ze) +
              "</strong>" +
              (Ge ? "<del>" + l(Ge) + "</del>" : "") +
              "</span></div>"
            : "") +
          (Ne
            ? '<button type="button" class="m-sim-btn notify" data-m-sim-buy="' +
              se +
              '">' +
              c.bell +
              "<span>Notify me when available</span></button>"
            : '<button type="button" class="m-sim-btn" data-m-sim-buy="' +
              se +
              '">' +
              c.cart +
              "<span>Add to cart</span></button>") +
          "</div></article>"
        );
      },
      ke = e("[data-m-sim]", Re);
    ((ke.innerHTML =
      '<div class="m-sim-head"><button type="button" class="m-sim-back" data-m-sim-back aria-label="Back">' +
      c.back +
      '</button><div class="m-sim-titles"><h2>Similar Products</h2>' +
      (m
        ? "<p><span>" +
          l(m) +
          "</span>" +
          (we.length
            ? "<i></i><span>" +
              (we.length === 1 ? "1 product" : we.length + " products") +
              "</span>"
            : "") +
          "</p>"
        : "") +
      '</div><button type="button" class="m-x" data-m-sim-x aria-label="Close">' +
      c.x +
      "</button></div>" +
      (we.length
        ? '<div class="m-sim-list">' + we.map(We).join("") + "</div>"
        : '<p class="m-sim-empty">No other products in this category yet.</p>') +
      (m
        ? '<button type="button" class="m-sim-all" data-m-sim-all><span>View all in this category</span>' +
          c.chev +
          "</button>"
        : "")),
      e("[data-m-sim-back]", ke).addEventListener("click", () => J(Ke)),
      e("[data-m-sim-x]", ke).addEventListener("click", x),
      s("[data-m-sim-open]", ke).forEach((B) =>
        B.addEventListener("click", () => {
          let se = we[+B.dataset.mSimOpen];
          x();
          {
            let Ce = e("h3 a", se);
            if (Ce) Ce.click();
            else location.hash = "#/product";
          }
        }),
      ),
      s("[data-m-sim-buy]", ke).forEach((B) =>
        B.addEventListener("click", () => {
          let se = we[+B.dataset.mSimBuy];
          (x(),
            e(
              se.classList.contains("is-out-of-stock") ||
                se.classList.contains("is-color-out-selected")
                ? "[data-notify]"
                : "[data-add-cart]",
              se,
            )?.click());
        }),
      ),
      e("[data-m-sim-all]", ke)?.addEventListener("click", () => {
        x();
        let B = s('a[href="#/category"]').find(
          (se) => se.dataset.category === m,
        );
        if (B) B.click();
        else location.hash = "#/category";
      }),
      (Re.scrollTop = 0),
      J(Re));
  }
  s(".product-card").forEach((m) => {
    m.addEventListener("click", (k) => {
      if (!window.matchMedia("(max-width: 767.98px)").matches) return;
      if (
        k.target.closest(
          "button, input, select, textarea, .swatch, [data-add-cart], [data-notify], [data-quick-view], [data-compare], [data-wishlist], [data-similar], [data-price-alert]",
        )
      )
        return;
      (k.preventDefault(), k.stopPropagation(), Ue(m));
    });
  });
  let v = (o) =>
      Number(o || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + " EGP",
    F = new Set([
      "Best",
      "Exclusive",
      "New",
      "Trending",
      "Sale",
      "Device",
      "Gadget",
      "Electric",
      "Storage",
    ]),
    D = s('[data-page="shop"] .product-card').map((o) => {
      let i = o._p || {},
        m =
          (i.brand && !i.title.startsWith(i.brand) ? i.brand + " " : "") +
          (i.title || "Product"),
        y = i.displays || [],
        k =
          [
            y.length
              ? (y.length > 1 ? y[0] + "–" + y[y.length - 1] : y[0]) +
                '" display'
              : "",
            (i.storages || []).slice(0, 2).join(" / "),
            (i.tags || []).filter((M) => !F.has(M)).join(", "),
          ]
            .filter(Boolean)
            .join(" · ") ||
          i.sub ||
          i.category ||
          "";
      return {
        card: o,
        name: m,
        brand: i.brand || "",
        sub: i.sub || i.category || "",
        cat: i.category || "",
        price: v(i.price),
        img: e(".img-primary", o)?.getAttribute("src") || "",
        desc: k,
      };
    }),
    ee = (o, i, m, y) =>
      '<path transform="translate(' +
      o +
      " " +
      i +
      ") scale(" +
      m +
      ')" fill="' +
      y +
      '" d="M0-8C1.2-2.4 2.4-1.2 8 0 2.4 1.2 1.2 2.4 0 8-1.2 2.4-2.4 1.2-8 0-2.4-1.2-1.2-2.4 0-8Z"/>',
    oe =
      '<svg viewBox="0 0 240 162" fill="none" aria-hidden="true"><circle cx="118" cy="80" r="77" stroke="#c7d2ec" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.1 6.5"/><circle cx="118" cy="80" r="66" fill="#edf1fd"/><ellipse cx="118" cy="142" rx="58" ry="5" fill="#dde4f3"/><rect x="52" y="32" width="102" height="102" rx="10" fill="#fff" stroke="#d9dfee"/><rect x="65" y="44" width="76" height="17" rx="8.5" fill="#eef1f8"/><circle cx="76" cy="52.5" r="4" stroke="#9aa5bd" stroke-width="1.6"/><path d="m79.2 55.7 3 3" stroke="#9aa5bd" stroke-width="1.6" stroke-linecap="round"/><rect x="88" y="50.5" width="34" height="4.5" rx="2.25" fill="#c9d1e3"/>' +
      [72, 93, 114]
        .map(
          (o) =>
            '<rect x="65" y="' +
            o +
            '" width="14" height="14" rx="3.5" fill="#f7f9fd" stroke="#bcc6da" stroke-dasharray="3 3"/><rect x="87" y="' +
            (o + 1.5) +
            '" width="50" height="4.5" rx="2.25" fill="#d3daea"/><rect x="87" y="' +
            (o + 8.5) +
            '" width="33" height="4.5" rx="2.25" fill="#e4e9f4"/>',
        )
        .join("") +
      '<path d="m178 111 22 22" stroke="#465064" stroke-width="10.5" stroke-linecap="round"/><circle cx="157" cy="90" r="33" fill="#fff" fill-opacity=".88" stroke="#0a6b57" stroke-width="7"/><text x="157" y="92" text-anchor="middle" dominant-baseline="central" font-family="Montserrat,Alexandria,Arial,sans-serif" font-size="37" font-weight="700" fill="#0a6b57">?</text>' +
      ee(34, 50, 0.8, "#8fb0f2") +
      ee(208, 40, 1, "#5b83e8") +
      ee(42, 126, 0.65, "#b9c8ec") +
      '<circle cx="26" cy="90" r="2.4" fill="#c3cfe9"/><circle cx="222" cy="74" r="2.2" fill="#c3cfe9"/><circle cx="60" cy="14" r="2" fill="#c3cfe9"/></svg>',
    a = re(
      "m-search",
      '<div class="m-search-card"><div class="m-search-bar">' +
        c.search +
        '<input type="search" placeholder="Search products..." aria-label="Search products" autocomplete="off" enterkeyhint="search"><button type="button" class="m-search-cancel" data-m-cancel>Cancel</button></div><div class="m-search-body" data-m-results hidden></div></div>',
    ),
    u = e("input", a),
    d = e("[data-m-results]", a),
    h = {
      Apple:
        "data:image/webp;base64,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",
      Canon:
        "data:image/webp;base64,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",
      HP: "data:image/webp;base64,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",
      Microsoft:
        "data:image/webp;base64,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",
      Nothing:
        "data:image/webp;base64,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",
      Samsung:
        "data:image/webp;base64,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",
      Sony: "data:image/webp;base64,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",
      Sennheiser:
        "data:image/webp;base64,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",
      Prime:
        "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNjAiIGhlaWdodD0iMTIwIiB2aWV3Qm94PSIwIDAgMzYwIDEyMCI+PHJlY3QgeD0iNiIgeT0iMTgiIHdpZHRoPSI4NCIgaGVpZ2h0PSI4NCIgcng9IjE0IiBmaWxsPSIjMWQ0ZWQ4Ii8+PHRleHQgeD0iNDgiIHk9IjgyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNTgiIGZvbnQtd2VpZ2h0PSI4MDAiIGZpbGw9IiNmZmZmZmYiPlA8L3RleHQ+PHRleHQgeD0iMTA2IiB5PSI4MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjUyIiBmb250LXdlaWdodD0iODAwIiBmaWxsPSIjMTYyMzNmIj5QcmltZTwvdGV4dD48L3N2Zz4=",
      AVATTO:
        "data:image/webp;base64,UklGRhARAABXRUJQVlA4WAoAAAAQAAAAZwEAVAAAQUxQSJQDAAABkCDAbdxG+v+nsUdsgQNY3nsjAoIjyXGbFolxCAveWa7oi84D1q/2Q5djGFWBLc6yGx9/pKOG/Lu3giGzdmZxZ7OlMArAuUc7EXELhOUylI4a9B7r0kT6FF0lMkc4atQ71Flr1X3qTGGkija7NLlePjSpy36UjtpwPskG1dGhpGKr7LGYP1HQ2R9JHs5y+oVqb9RE4dFFTkhOQctPBOvjRjssPIX08WCoDjTaICB16kzWA4E60pDkdwnlYmT53ND+yk6hi+WxMJ1vdt3CQx1jM3QewNfkgL3aId7BU0EUk3GR88JrwPJpWDAd05giYvlhAEq2uTn8lF5d64XQDRFRTZ/I+8AbR0lZPg/4h614vQJSojM5Bmoh+P6xV9c6PYNqzQmpMcvvQuYDkcAHvTnLh2ZkjD+FJ2D5RdANWYmPEfIerFUs6afv0yCWSJ0CgmnS8ltQ8N1AWpmhY6I73CKND7Wc471AOAwKIRJgqGNsuKSe4HOVPCX7HivG7I2lh6FB86cU6HwD7yFQhXr7O0mpUFueRbrNZkx3Pd1adDTzB0SmQl3oKQml0SEQ1DUay0vgITjWk4g2xcaukZHCPUQOPWAfVDQ8cdoggTHrLm5Qx0FkRyEbpQh+/k+wT9VdBOhroqGKYLUa8EHZGfZdO0t9S0dFqNJvtc5B6Edllb/TCu+euAlpIvW/1+hoVi7KpP3neOdgBbqSv4jD6bLcTkPzUtEltB6M/A2vlvvbGmh2DsqJt6ZMiGzRSRieUk72RjQRidcpzIvC2CQ8GqicCRK+oKgeZrmjdoKX9g/z8d9//q2Fv9FhF50T2ucDOPFyVpfjwguasr+PZpbYyf/CN/PKuR5vsKM2+3nBfYDuXnOM7V0AQXspMpGXWRpdmKaLxYzEy7+JGy+Ruv08TXCc7XG20Y0v0s/k0DjpslzPvv23ne2sMXCp+0yFB1QZBEsqYrw4RTFCdS8/d5KIMZNvUXBZ3y/Ue1SFN3Njxos0BTJMcOdmg0LDl7rYJM5LhxiMYKfcut5PYyXGHUOsGfsaQpCTjToufl3Sf2jCbS1k/mCuQqsumAxf1xQALzCKwrtojxNcjjXAsn/Lx6DDPuUBZGAvszjO6ybrBYYV3X1w+FObY0LYaRbbiXFQCitdW1aK2VZ4JBIbzwTE+C3lzf2ccjcWgfjrdnMl9K/iAcj7fTGRZPbc3iQTi3jLwggNO+naslx+XR8LVlA4IFYNAABwTwCdASpoAVUAPlEgjUUjoi6T+H906AUEspOBbiGMtJx4jx2vD1+k/9HTAM0A/gGTa6BeDv1H/leoEcK/mf4gfrN/mdiA/DP6QIJH/IPxuhD/7lpr/dPyV5hTWvuj6gO2yK/1N/mfuA94H8A9gHmAfot/nf6/1r/MB/M/8L/yP857z3SAfy7++9ZT6AH7gelx+1XwSft3+23tC//XOQ/6b+I/6feVP+D/HP9gP6x1/vdH0JZGndO/nLAsv8UPBb+Hp979QD+R+ix/g+Nn8u/1/sB/yf+uelB7NP2u9hX9x00I+hje+Z6uzwIUkbd7e3kCJqQAFZ6mX0pDBhZhn6D0UGXIliTFR0Z6dddf+X0SM8yVECrb7cMvg/ORUsDG9G9EKegxMLPjPH20Y+C6oAAgbZk3S43g38ka/X/90tuR6qPYc8ZT03iV+Hx83o13f7Inte5FZpqa3k1stH0q21MARWnwsuoDTSdZ7IoqBxH2bxWgwI+ut9PJAkdhioPTlRXfAOzY2ucr0GZJVGiCbDDzEcbFYSB4V566j92SrpoXSxC/vMecgUIiAZldX4fQPrUG/yNvEoigF/JaSNxqjsX8qAta0wqwjrrkZdEV8a4f7Gpmj4JJQLMz6pXjNojcTk8xFl259Udxpqj4iLbUrpR6v7HhXvJgvSDzR8Xnu3a6zfQnlLUhTbIZgU0iIzamH4T4o0FRuvh+CegoQWGIBe7aw8ceUU9CSIKkpHiCRXPxGyABR4KMS52NzR9Fhg9xIqriff6Rz90G2Xsqjud4Z6N+6RFMlmElZ7U69aj0I6H93JMTs2l+AmwjGMKBUf99PVs3RLloqQxvGV5KgYJxpnhSN2f6gAD+NC1yx98lEEeuYsu7c+idKhvq3f9PKEItayXbScZBFnI8K1aL3d35eCVAcWuhrz3Q0wKIUiR/D1syMUn26E50Ot6qnkSBRxgOkjasgtcFNoZwNHMhWy5tAS3kpHzihh28hiqmUySfGYSxuAntYvzEbOd7kr7F9nXhpIbyuXwDAiH1+DhveBGzfr6ZmguBb/GG3N4hKoUqmxjdZtIW7rGhJ3itDa9sTGX6Xn8hsitgKJ3WrW2z0aXq0R+MwTy/vAGGr9wHJVjwMFbdHc2uzkjvfK1Be8mkjM9e2dBGtVxadS/faiY2QacXzwhvp3U4+y1b//tKpxqosJr8y2NTPOPkeiewK0lYGBy07BplIDjTvG2V72qw68NXjxMnUSe08tdqXw/nbUrTJe022ygQexxUM+sKgJ/vQSBvGJZKy/b3iCEhD/xOEdBRCqTzao/zGVDMwMje69jMLIPEyd3OEIAKSO2jovoBEJqL80dU5V3Tp+cnr8UHE5cUn4AFvIN3jrL1I3rn+VPjQmqo2b3Jegae564J58QF+qZgdUvP2kKxn9+IRG80So6nVIRV/WvsT+9UHep1zxTQW1ZsR/WYqnwBaodGpvLJgabbPmlNw8CEntGn9DDGQpqgn4EEnsTb5KSJ4dkz8WwUnYkStStv4+1mNOeRNiqvbGoNxF3K5p55j0K5y6KC3vEQWcUsON4tDKskGj/GDl6ye5JAmnffmp6Nhhhoa5GKPlQeN86H5DnqruVWVVj2R2Uq1OfGkpKkYgJxgpf/eRcMgr5slaITT24Lcl4CXuvf/VCUD+5+DHURQOCA85vCvMm5VsooAsC1WC/PyDsT0gNsa7odZOH37YhTNaya4GZ3J3Q1l8rNDqL8bP1MexoPMfiDOXbgNVceiMMjHA4hG5NXjsASyn4WkKBlSFFRXOs0AglXWwD1HvHL76uX/YCWbEnKeY4rqezC7cVpr/k8BFm0V1x6YfDE0ut+DFwClC7XxdgM2RgFzsA7xkGEjZkOGXqH6NUrBiAof7PggTgC9bOTDAgK1DwsU+agyuSD6rUeQHVeqZxZ6Tw3WYo7XBwbAY3o7azJQCWAb4RDtGw7g+TYkMH8CLgKNV2XS/xvIVGTWAzrwoTG6b5TrMOPAA8gE24kaJc5VoaN/Z9eXtA58r1ABHQdjGzcVBGYVH/ryvtZox0r/kv/lgQzkVDXtmLT4hQEcvbCKfVOQXakeuXMqdLdz5nA+iJEDRHzEeSx02DCnXzuZfFTMSbKuMnXB1sSz2NsygRErfpXp3IPtqXRofksO2Ie2fPI4lHgH3OkMGAk3AZDRK7vLgjMT7PM7+RParO+WyWPM41m/sMY9mQp8hauUGQzfeho67qOG7UAYFRIDGZ0send6tyOTfZgG7cYl6NLJ/I5R55bqfXD05tBlme4+R7OMk9qUJuM3MsPNZZ8cL7gLRQx1Yzhntu7GskmJwOGLvqDlmSROtuGsiqhwq6wVOrXvljMiwnc6i2CVMK/NLZpVxeD0DGGOdAiD5pxzckvYiGK0ieC+1YvIRMjCwf+wZulvqn2jme+EHuf6s07CPfz0bFClDK01P/6y/w/EchGTsP59Lw//+DjJgsKEqlru3BcqmcRnVHAYcyLFTg8uTp0IKljhbtsp/ouovqcEz5y0O97srmDNCkD10U2PV5R77q4vEvq/3u8WKqXxesFSuKNXsoUvVH6f/6qm08NmTA6eYR+k+XrFQ0Ua+dTagHOLt9vIuB+mjmEZMhfxuvlIWLg8kZsTpJI8z2LL4fAVdCMqg1988XI4I/LfXbtvP5z2rQ35K94Floq6s7i6zJ3s9vLX1yTnFzxKfHd/u3BRpS4kDHvpMWqToLiACKG8ySyFSVDgM9+TlPQSBrUHhihzEBZGpPkNutHKLOeZZf0NjFOrStQRYTIjRgfc1AQhkDvCcXpVVk3+008Kis1mDtetRyrtFIFOiTNFEiXy6OYBpxSIq23v3K/9n9PxIwOV3o3Xk69FVnOIHggDCB7LK4lscya3wyDAJoGvcVoupodUVeh+SnAzYD2PyK+kqt5ARjTccYYD55kNUc5dXsKjaxK+RzCwEv9KlX22rHJMSTPZQyBQu52bCoQjVCCDUyqEVNyDU+4Bq/5Jx6/K+Mtc40E6ruU85E/46aDZGjK0smUoNt6RtXoA4/E5U7nYB3dC0Zv1ROT3/HokC5wki+O2K7RyWaHU6q90QTGNrfIpyxknsIUHpLQYhFscImYnxmOUbhOdA7JXcVfDkVsyka15KCaxOvumS70rC2a5pczmHdCSR0UBkCl5Tv/bAsLu++oVLN/B4zkDGaz/kGmm4o8D+VWt79xxehUcTUyUy4t7hRA5dzKsR1eUXv+L3gQDrqtKGEgtYg0oEW0kvv/ryeKm5YbZ1WYpeKDy76GqU3l48aG3pyqSyTFsGUL5medc4fRhwPqnD1uKEGskXXp7AbUdXw5AmRRajvOz9LgfZSq+5yddlx9Hs1fBsOmk+ZKPaifuibkcNK2IHTf88AyV/1pm+ZHTBk/pmF92pDIuiRwFgWHqUCKGD4MbZMELTQdAbDXj2d9t+kleHigBQ8tdnitXoCvh04k0eFYUhoXPxaF5Hccq5mtYwqoJR0KPuqsJFIxweOz59Exs/h43s83JPeJnqTyT5s+QgSxzfR8XaQbVAYni2ck6lpCkH3dCZdqt4bDf80ikCbQuSp+Z+0fpYZTI0OiFF/VfibJji4+h+7AsJ8xJHxZU76YyXOAMvP8/0iFymx+EqiLvkiEgE22K+vm5nV0NM0+EfvSjMV/Mv7FiNVw2hfG82GQG5CQto88aHGHFqnoQ94FMrHezeGgwzcNNRvVcYWJmDFM+AFi7Ve2ZVevBZPElcYHcYjNRxAdqYsUYUZUz+kSIP80F4dcd2pEawKE6ExqLXg05FjUySIBPMwkuL8EuVgURlbsHbbQSZc4vgBKyAUfR1LgMJGiy0rPueei3bk8WxTQ8b4oiS8uKWuQZbZ0g22aOw7Gnj9zlk2VI9duR6BXmtHyL4G8wGp3BVIfAyDrlajPtExqdMTTOKOYUz84voNBZpp9v2inQ27wy2FfPNPzP1mc1HR0zE7BG6B/f8LCbw7mo9zaP8bjcMOhj97PRDXXUEwdTLuqckTRqitioQ7LLMgWIWJXq6ml78MeI7ei0fdmkurXF4moWvj2IRIsFk+Aq8fG4YnVZA9Ok+Nlc1FMGFm5VDFoPCGIaZgWosBBD3ifq1Pqmz8dGz4rkr8ezHTioSWiQ/o3XRAWT0QenRVeNlSay4cKC4+oblkG3RbUMwfHokec2OCG3YwHt4eNWc2nx33QRhyMz/Xhs2mmbPe5bFBlrrbviBOLlP8SmtJTghwpZgCLaEQ0PnIT58Vc8Bw/NbXruhYKlZ1EkCzWZRoDlch5+kCSrt4Y6ket7u2JomigXxlBVbKyqKhVl+JXEnCNazCHHGfQAYivXb9HNgWgo8wyuLedSdoUTovY0pj+qa8qY79jyfY01wf6vWg7CJ4GdTcwPCPvJu8+romV3VMy7hbYy/hQBl9w1bhiE/1vVKx9r/RjjlhizTuSSmMrTn8TgATcRDYa5QtzBVb17qtLq//RCCptEtOUsPhVEH6Y7qkI74ne+VeVh4I9qD19J5U3aB+L2gFCTDyO0Ch4uXjFEeAign1FIkiSHgU4U8PXmYX0rasUAAA=",
    },
    p = [];
  function X() {
    ((p = []), d.replaceChildren(), (d.hidden = !0), (d.scrollTop = 0));
  }
  function O(o) {
    ((d.innerHTML = o), (d.hidden = !1), (d.scrollTop = 0));
  }
  function R() {
    if ((a.classList.remove("open"), (u.value = ""), X(), !e(".m-screen.open")))
      document.body.classList.remove("m-lock");
  }
  function z(o) {
    if ((R(), location.hash !== "#/shop")) location.hash = "#/shop";
    setTimeout(() => {
      (o && o(), window.scrollTo(0, 0));
    }, 60);
  }
  function ce(o, i) {
    let m = e('[data-page="shop"] .filters');
    if (!m) return;
    if ((e("[data-filters-reset]", m)?.click(), i)) {
      let y = s("input[data-cat-radio]", m).find(
        (k) => k.value === i && !k.dataset.sub,
      );
      if (y)
        ((y.checked = !0),
          y.dispatchEvent(new Event("change", { bubbles: !0 })));
    }
    if (o) {
      let y = s('input[data-filter-group="Brand"]', m).find(
        (k) => k.dataset.filterValue === o,
      );
      if (y && !y.checked)
        ((y.checked = !0),
          y.dispatchEvent(new Event("change", { bubbles: !0 })));
    }
  }
  function Be() {
    let o = u.value.trim().toLowerCase();
    if (!o) {
      X();
      return;
    }
    if (
      ((p = D.filter((k) =>
        (k.name + " " + k.brand + " " + k.sub + " " + k.cat)
          .toLowerCase()
          .includes(o),
      ).sort((k, M) => k.name.localeCompare(M.name))),
      !p.length)
    ) {
      (O(
        '<div class="m-search-none">' +
          oe +
          '<p>No results found for <b dir="auto">‘' +
          l(u.value.trim()) +
          "’</b>." +
          '<small>Please try another search.</small></p><button type="button" class="m-search-all" data-m-all-products>See all products' +
          c.chev +
          "</button></div>",
      ),
        e("[data-m-all-products]", d).addEventListener("click", () =>
          z(() => ce(null, null)),
        ));
      return;
    }
    let i = [...new Set(p.map((k) => k.brand).filter(Boolean))],
      m = new Map();
    p.forEach((k) => {
      if (!k.brand) return;
      let M = k.brand + " " + (k.sub || k.cat),
        K = m.get(M) || { brand: k.brand, rest: k.sub || k.cat, n: 0, hit: k };
      (K.n++, m.set(M, K));
    });
    let y = [...m.values()]
      .sort(
        (k, M) =>
          M.n - k.n ||
          k.brand.localeCompare(M.brand) ||
          k.rest.localeCompare(M.rest),
      )
      .slice(0, 6);
    (O(
      (i.length
        ? '<h3>BRANDS</h3><div class="m-brand-chips">' +
          i
            .map(
              (k) =>
                '<button type="button" data-m-brand="' +
                l(k) +
                '" aria-label="' +
                l(k) +
                '">' +
                (h[k]
                  ? '<img src="' + h[k] + '" alt="">'
                  : "<b>" + l(k) + "</b>") +
                "<span>" +
                D.filter((M) => M.brand === k).length +
                "</span></button>",
            )
            .join("") +
          "</div>"
        : "") +
        "<h3>PRODUCTS</h3>" +
        p
          .slice(0, 6)
          .map(
            (k, M) =>
              '<button type="button" class="m-result" data-m-hit="' +
              M +
              '"><img src="' +
              l(k.img) +
              '" alt=""><span><b>' +
              l(k.name) +
              "</b><small>" +
              l(k.desc) +
              "</small></span><strong>" +
              l(k.price) +
              "</strong></button>",
          )
          .join("") +
        (y.length
          ? "<h3>SUGGESTIONS</h3>" +
            y
              .map(
                (k, M) =>
                  '<button type="button" class="m-suggest" data-m-sug="' +
                  M +
                  '"><span><b>' +
                  l(k.brand) +
                  "</b> " +
                  l(k.rest) +
                  '</span><span class="m-sug-count">' +
                  k.n +
                  "</span></button>",
              )
              .join("")
          : ""),
    ),
      s("[data-m-brand]", d).forEach((k) =>
        k.addEventListener("click", () => z(() => ce(k.dataset.mBrand, null))),
      ),
      s("[data-m-sug]", d).forEach((k) =>
        k.addEventListener("click", () => {
          let M = y[+k.dataset.mSug];
          z(() => ce(M.brand, M.hit.cat || null));
        }),
      ),
      s("[data-m-hit]", d).forEach((k) =>
        k.addEventListener("click", () => {
          let M = p[+k.dataset.mHit];
          R();
          {
            let K = e("h3 a", M.card);
            if (K) K.click();
            else location.hash = "#/product";
          }
        }),
      ));
  }
  (["input", "search", "compositionend"].forEach((o) =>
    u.addEventListener(o, Be),
  ),
    u.addEventListener("keydown", (o) => {
      if (o.key !== "Enter" || !p.length) return;
      o.preventDefault();
      let i = [...new Set(p.map((m) => m.brand).filter(Boolean))];
      z(() => ce(i.length === 1 ? i[0] : null, null));
    }),
    e("[data-m-cancel]", a).addEventListener("click", R),
    a.addEventListener("click", (o) => {
      if (o.target === a) R();
    }));
  function Q() {
    ((u.value = ""),
      X(),
      x(),
      a.classList.add("open"),
      document.body.classList.add("m-lock"),
      setTimeout(() => u.focus({ preventScroll: !0 }), 40));
  }
  (t.addEventListener("click", Q),
    ye?.querySelector("[data-m-nav-search]")?.addEventListener("click", Q));
  let E = e(".main-header .search");
  if (E) {
    let We = function () {
        if (
          ((Ae = !1),
          (Pe = -1),
          (y.hidden = !0),
          o.setAttribute("aria-expanded", "false"),
          o.removeAttribute("aria-activedescendant"),
          we !== -1)
        )
          ((we = -1), (i.innerHTML = m), (k.textContent = ""));
      },
      ke = function () {
        ((o.value = ""), (M = []), We());
      },
      B = function () {
        let G = E.getBoundingClientRect(),
          pe = Math.min(860, window.innerWidth - 24);
        y.style.width = pe + "px";
        let qe = Math.min(
          Math.max(12, G.left + G.width / 2 - pe / 2),
          Math.max(12, window.innerWidth - 12 - pe),
        );
        y.style.left = qe - G.left + "px";
      },
      se = function (G, pe) {
        let qe = G.name.toLowerCase(),
          Fe = G.brand.toLowerCase();
        if (qe.startsWith(pe)) return 0;
        if (Fe.startsWith(pe)) return 1;
        if (qe.split(/[^a-z0-9]+/).some((Xe) => Xe.startsWith(pe))) return 2;
        if ((G.sub + " " + G.cat).toLowerCase().startsWith(pe)) return 3;
        if (qe.includes(pe)) return 4;
        return 5;
      },
      Ce = function (G) {
        return (
          '<div class="d-search-foot"><button type="button" class="d-search-all" role="option" aria-selected="false" data-d-item data-d-kind="all">' +
          l(G) +
          '</button><div class="d-search-hints" aria-hidden="true">' +
          "<span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>" +
          "<span><kbd>↵</kbd> to select</span>" +
          "<span><kbd>esc</kbd> to close</span></div></div>"
        );
      },
      Ne = function () {
        let G = o.value.trim(),
          pe = G.toLowerCase();
        if (!pe || !Qe.matches) {
          ((M = []), We());
          return;
        }
        M = D.filter((Z) =>
          (Z.name + " " + Z.brand + " " + Z.sub + " " + Z.cat)
            .toLowerCase()
            .includes(pe),
        ).sort(
          (Z, Te) => se(Z, pe) - se(Te, pe) || Z.name.localeCompare(Te.name),
        );
        let qe = new Map();
        (M.forEach((Z) => {
          if (Z.brand) qe.set(Z.brand, (qe.get(Z.brand) || 0) + 1);
        }),
          (K = [...qe.entries()]
            .map(([Z, Te]) => ({ brand: Z, n: Te }))
            .sort((Z, Te) => Te.n - Z.n || Z.brand.localeCompare(Te.brand))));
        let Fe = new Map();
        (M.forEach((Z) => {
          if (!Z.brand) return;
          let Te = Z.brand + " " + (Z.sub || Z.cat),
            gt = Fe.get(Te) || {
              brand: Z.brand,
              rest: Z.sub || Z.cat,
              n: 0,
              hit: Z,
            };
          (gt.n++, Fe.set(Te, gt));
        }),
          (me = [...Fe.values()]
            .sort(
              (Z, Te) =>
                Te.n - Z.n ||
                Z.brand.localeCompare(Te.brand) ||
                Z.rest.localeCompare(Te.rest),
            )
            .slice(0, 5)));
        let Xe = pe.length >= 2 && (me.length || K.length);
        if (!M.length)
          y.innerHTML =
            '<div class="d-search-main"><div class="d-search-none">' +
            oe +
            '<p>No results found for <b dir="auto">‘' +
            l(G) +
            "’</b>." +
            "<small>Please try another search.</small></p></div></div>" +
            Ce("See all products");
        else
          y.innerHTML =
            '<div class="d-search-main' +
            (Xe ? " has-side" : "") +
            '">' +
            (Xe
              ? '<div class="d-search-side" role="group" aria-label="SUGGESTIONS">' +
                (me.length
                  ? "<h3>SUGGESTIONS</h3>" +
                    me
                      .map(
                        (Z, Te) =>
                          '<button type="button" class="d-suggest" role="option" aria-selected="false" data-d-item data-d-kind="sug" data-d-i="' +
                          Te +
                          '"><span><b>' +
                          l(Z.brand) +
                          "</b> " +
                          l(Z.rest) +
                          '</span><span class="d-sug-count">' +
                          Z.n +
                          "</span></button>",
                      )
                      .join("")
                  : "") +
                (K.length
                  ? '<h3>BRANDS</h3><div class="d-brand-chips">' +
                    K.map(
                      (Z, Te) =>
                        '<button type="button" role="option" aria-selected="false" data-d-item data-d-kind="brand" data-d-i="' +
                        Te +
                        '" aria-label="' +
                        l(Z.brand) +
                        '">' +
                        (h[Z.brand]
                          ? '<img src="' + h[Z.brand] + '" alt="">'
                          : "<b>" + l(Z.brand) + "</b>") +
                        "<span>" +
                        Z.n +
                        "</span></button>",
                    ).join("") +
                    "</div>"
                  : "") +
                "</div>"
              : "") +
            '<div class="d-search-products" role="group" aria-label="PRODUCTS"><h3>PRODUCTS</h3>' +
            M.slice(0, 6)
              .map(
                (Z, Te) =>
                  '<button type="button" class="d-result" role="option" aria-selected="false" data-d-item data-d-kind="hit" data-d-i="' +
                  Te +
                  '"><img src="' +
                  l(Z.img) +
                  '" alt=""><span><b>' +
                  l(Z.name) +
                  "</b>" +
                  (Z.desc ? "<small>" + l(Z.desc) + "</small>" : "") +
                  "</span><strong>" +
                  l(Z.price) +
                  "</strong></button>",
              )
              .join("") +
            "</div></div>" +
            Ce(
              "See all " + M.length + (M.length === 1 ? " result" : " results"),
            );
        if (
          ((fe = s("[data-d-item]", y)),
          fe.forEach((Z, Te) => {
            Z.id = "d-search-opt-" + Te;
          }),
          (Pe = -1),
          o.removeAttribute("aria-activedescendant"),
          we !== M.length)
        )
          ((we = M.length),
            (i.innerHTML =
              '<span class="d-search-count">' + we + " result(s)</span>"),
            (k.textContent = we + " result(s)"));
        ((y.hidden = !1),
          (Ae = !0),
          o.setAttribute("aria-expanded", "true"),
          B());
      },
      Ze = function (G) {
        if (
          ((Pe = G),
          fe.forEach((pe, qe) => {
            (pe.classList.toggle("is-active", qe === G),
              pe.setAttribute("aria-selected", String(qe === G)));
          }),
          G >= 0)
        )
          (o.setAttribute("aria-activedescendant", fe[G].id),
            fe[G].scrollIntoView({ block: "nearest" }));
        else o.removeAttribute("aria-activedescendant");
      },
      Ge = function (G) {
        if ((ke(), location.hash !== "#/shop")) location.hash = "#/shop";
        setTimeout(() => {
          (G && G(), window.scrollTo(0, 0));
        }, 60);
      },
      it = function () {
        if (!M.length) {
          Ge(() => ce(null, null));
          return;
        }
        let G = o.value.trim(),
          pe = M.map((qe) => qe.card);
        Ge(() => {
          if (!window.PrimeShopSearch?.show(G, pe)) ce(null, null);
        });
      },
      pt = function (G) {
        if (!G) return;
        let pe = G.dataset.dKind,
          qe = +G.dataset.dI;
        if (pe === "hit") {
          let Fe = M[qe];
          ke();
          {
            let Xe = e("h3 a", Fe.card);
            if (Xe) Xe.click();
            else location.hash = "#/product";
          }
        } else if (pe === "brand") {
          let Fe = K[qe].brand;
          Ge(() => ce(Fe, null));
        } else if (pe === "sug") {
          let Fe = me[qe];
          Ge(() => ce(Fe.brand, Fe.hit.cat || null));
        } else it();
      };
    var xt = We,
      Wt = ke,
      Mt = B,
      At = se,
      Pt = Ce,
      Bt = Ne,
      Ct = Ze,
      Tt = Ge,
      qt = it,
      Lt = pt;
    let o = e("input", E),
      i = e("button", E),
      m = i.innerHTML,
      y = document.createElement("div");
    ((y.className = "d-search-drop"),
      (y.id = "dSearchDrop"),
      (y.hidden = !0),
      y.setAttribute("role", "listbox"),
      y.setAttribute("aria-label", "Search results"));
    let k = document.createElement("span");
    ((k.className = "d-search-live"),
      k.setAttribute("aria-live", "polite"),
      E.append(y, k),
      o.setAttribute("role", "combobox"),
      o.setAttribute("aria-expanded", "false"),
      o.setAttribute("aria-controls", "dSearchDrop"),
      o.setAttribute("aria-autocomplete", "list"),
      o.setAttribute("autocomplete", "off"));
    let M = [],
      K = [],
      me = [],
      fe = [],
      Pe = -1,
      Ae = !1,
      we = -1,
      Qe = window.matchMedia("(min-width:0px)"); /* search drawer: rich search at every width */
    (["input", "search", "compositionend"].forEach((G) =>
      o.addEventListener(G, Ne),
    ),
      o.addEventListener("focus", () => {
        if (o.value.trim() && !Ae) Ne();
      }),
      o.addEventListener("keydown", (G) => {
        if (G.key === "Escape" && Ae)
          (G.preventDefault(), G.stopPropagation(), We());
        else if (G.key === "ArrowDown" || G.key === "ArrowUp") {
          if (!o.value.trim()) return;
          if ((G.preventDefault(), !Ae)) {
            if ((Ne(), !Ae)) return;
          }
          let pe = G.key === "ArrowDown" ? 1 : -1;
          Ze((Pe + pe + fe.length) % fe.length);
        } else if (G.key === "Enter" && o.value.trim())
          if ((G.preventDefault(), Ae && Pe >= 0)) pt(fe[Pe]);
          else {
            if (!Ae) Ne();
            it();
          }
        else if (G.key === "Tab" && Ae) We();
      }),
      y.addEventListener("click", (G) => pt(G.target.closest("[data-d-item]"))),
      y.addEventListener("mouseover", (G) => {
        let pe = G.target.closest("[data-d-item]");
        if (pe) Ze(fe.indexOf(pe));
      }),
      document.addEventListener(
        "submit",
        (G) => {
          if (G.target !== E) return;
          if ((G.preventDefault(), G.stopPropagation(), o.value.trim())) {
            if (!Ae) Ne();
            it();
          } else (We(), (location.hash = "#/shop"));
        },
        !0,
      ),
      document.addEventListener("pointerdown", (G) => {
        if (Ae && !E.contains(G.target)) We();
      }),
      document.addEventListener("focusin", (G) => {
        if (Ae && !E.contains(G.target)) We();
      }),
      window.addEventListener("resize", () => {
        if (!Ae) return;
        if (!Qe.matches) We();
        else B();
      }),
      window.addEventListener("hashchange", () => {
        if (Ae) We();
      }));
  }
  let _ = [{ hash: location.hash || "#/home-1", y: window.scrollY }],
    le = 0,
    ve = null,
    Ie = () => {
      let o = _[le];
      if (o && o.hash === (location.hash || "#/home-1")) o.y = window.scrollY;
    },
    he = !1;
  (window.addEventListener(
    "scroll",
    () => {
      if (he) return;
      ((he = !0),
        requestAnimationFrame(() => {
          ((he = !1), Ie());
        }));
    },
    { passive: !0 },
  ),
    document.addEventListener("click", Ie, !0),
    window.addEventListener("hashchange", () => {
      let o = location.hash || "#/home-1";
      if (_[le]?.hash !== o)
        if (_[le - 1]?.hash === o) le--;
        else if (_[le + 1]?.hash === o) le++;
        else (_.splice(le + 1), _.push({ hash: o, y: 0 }), le++);
      if (!ve) return;
      let { y: i, forward: m } = ve;
      ((ve = null),
        requestAnimationFrame(() => {
          window.scrollTo(0, i || 0);
          let y = te();
          if (!y) return;
          (document.body.classList.add("m-swipe-nav"),
            y.classList.remove("m-page-in-back", "m-page-in-forward"),
            y.offsetWidth,
            y.classList.add(m ? "m-page-in-forward" : "m-page-in-back"),
            y.addEventListener(
              "animationend",
              () => {
                (y.classList.remove("m-page-in-back", "m-page-in-forward"),
                  document.body.classList.remove("m-swipe-nav"));
              },
              { once: !0 },
            ),
            setTimeout(
              () => document.body.classList.remove("m-swipe-nav"),
              400,
            ));
        }));
    }));
  function at() {
    let o = [
      ["#notifyView.open", "[data-close-notify]"],
      ["#quickView.open", "[data-close-modal]"],
      ["#cartDrawer.open", "[data-close-cart]"],
      ["#accountDrawer.open", "[data-close-account]"],
    ]
      .map(([i, m]) => {
        let y = e(i);
        return y ? () => (e(m, y)?.click(), y.classList.remove("open")) : null;
      })
      .find(Boolean);
    if (o) return o;
    if (e(".filters.open"))
      return () =>
        s(".filters.open").forEach((i) => i.classList.remove("open"));
    if (e(".m-sheet.open")) return x;
    if (e(".m-search.open")) return R;
    if (N.classList.contains("open")) return H;
    if (n.classList.contains("open")) return Oe;
    if (e(".m-screen.open")) return U;
    return null;
  }
  let $e = re(
    "m-swipe",
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5"/><path d="m11 5-7 7 7 7"/></svg>',
  );
  $e.setAttribute("aria-hidden", "true");
  let wt = window.matchMedia("(max-width:767.98px)"),
    ut = 70,
    ae = null;
  function St(o) {
    if (!o || !o.closest) return !0;
    if (
      o.closest(
        "input,textarea,select,[contenteditable],.mobile-nav,.m-shopbar",
      )
    )
      return !0;
    for (let i = o; i && i !== document.body; i = i.parentElement)
      if (i.scrollWidth > i.clientWidth + 4) {
        let m = getComputedStyle(i).overflowX;
        if (m === "auto" || m === "scroll") return !0;
      }
    return !1;
  }
  function kt() {
    let { forward: o, allowed: i, dx: m, y } = ae,
      k = Math.abs(m),
      M = Math.min(1, k / ut),
      K = Math.min(78, k * 0.62) * (i ? 1 : 0.38),
      me = i && k >= ut;
    if (me && !ae.ready && navigator.vibrate) navigator.vibrate(8);
    ((ae.ready = me),
      ($e.className =
        "m-swipe" +
        (o ? " is-forward" : "") +
        (i ? "" : " is-blocked") +
        (me ? " is-ready" : "")),
      ($e.style.top =
        Math.max(84, Math.min(window.innerHeight - 132, y - 24)) + "px"),
      ($e.style.opacity = String(Math.min(1, M * 1.6))),
      ($e.style.transform =
        "translateX(" +
        (o ? 56 - K : K - 56) +
        "px) scale(" +
        (0.78 + 0.22 * M) +
        ")"));
  }
  function mt(o) {
    let i = ae;
    if (
      ((ae = null),
      $e.classList.add("is-settling"),
      ($e.style.opacity = "0"),
      ($e.style.transform =
        "translateX(" + (i.forward ? 56 : -56) + "px) scale(.78)"),
      setTimeout(() => $e.classList.remove("is-settling"), 220),
      !o || !i.allowed)
    )
      return;
    if (!i.forward && i.layer) {
      i.layer();
      return;
    }
    (Ie(), (le += i.forward ? 1 : -1));
    let m = _[le];
    if (!m) return;
    ((ve = { y: m.y, forward: i.forward }), (location.hash = m.hash));
  }
  (document.addEventListener(
    "touchstart",
    (o) => {
      if (((ae = null), !wt.matches || o.touches.length !== 1)) return;
      if (St(o.target)) return;
      let i = o.touches[0];
      ae = {
        x: i.clientX,
        y: i.clientY,
        dx: 0,
        locked: !1,
        ready: !1,
        moves: [{ x: i.clientX, at: o.timeStamp }],
      };
    },
    { passive: !0 },
  ),
    document.addEventListener(
      "touchmove",
      (o) => {
        if (!ae || o.touches.length !== 1) return;
        let i = o.touches[0],
          m = i.clientX - ae.x,
          y = i.clientY - ae.y;
        if (!ae.locked) {
          if (Math.max(Math.abs(m), Math.abs(y)) < 12) return;
          if (Math.abs(m) <= Math.abs(y) * 1.2) {
            ae = null;
            return;
          }
          ((ae.locked = !0),
            (ae.forward = m < 0),
            (ae.layer = ae.forward ? null : at()),
            (ae.allowed = ae.forward
              ? !at() && le < _.length - 1
              : !!ae.layer || le > 0),
            (ae.y = i.clientY));
        }
        if (
          ((ae.dx = ae.forward ? Math.min(0, m) : Math.max(0, m)),
          ae.moves.push({ x: i.clientX, at: o.timeStamp }),
          ae.moves.length > 6)
        )
          ae.moves.shift();
        (o.preventDefault(), kt());
      },
      { passive: !1 },
    ),
    document.addEventListener(
      "touchend",
      (o) => {
        if (!ae) return;
        if (!ae.locked) {
          ae = null;
          return;
        }
        o.preventDefault();
        let i = ae.moves[0],
          m = ae.moves[ae.moves.length - 1],
          y = m.at > i.at ? Math.abs(m.x - i.x) / (m.at - i.at) : 0,
          k =
            Math.abs(ae.dx) >= 36 &&
            y > 0.45 &&
            (ae.forward ? m.x < i.x : m.x > i.x);
        mt(Math.abs(ae.dx) >= ut || k);
      },
      { passive: !1 },
    ),
    document.addEventListener("touchcancel", () => {
      if (ae?.locked) mt(!1);
      else ae = null;
    }));
  let ze = e(".m-footer");
  if (ze) {
    let k = function () {
        let K = e(".utility .dropdown-toggle");
        if (K) {
          let fe = K.textContent.replace("▾", "").trim();
          ((e("[data-m-foot-label]", ze).textContent = fe),
            e("[data-m-foot-flag]", ze).classList.toggle(
              "is-ar",
              fe.startsWith("AR"),
            ));
        }
        let me = s(".utility .dropdown-menu a.selected").map((fe) =>
          fe.textContent.trim(),
        );
        s("[data-m-foot-pick]", ze).forEach((fe) =>
          fe.classList.toggle("m-on", me.includes(fe.dataset.mFootPick)),
        );
      },
      M = function () {
        ((y.hidden = !0), m.setAttribute("aria-expanded", "false"));
      };
    var Ot = k,
      Nt = M;
    let o = {
        refunds: [
          "Returns & exchanges",
          "You have 30 days from delivery to request a return or exchange. Message us with your order number first, and we will send the return instructions.",
          "#/returns",
          "Read the policy",
        ],
        delivery: [
          "Delivery info",
          "Delivery is free on qualifying orders. Domestic orders arrive in 3–6 days and international ones in 12–26 days, with support on hand 24 x 7.",
          "#/contact",
          "Contact us",
        ],
        taxes: [
          "Taxes & fees",
          "Shipping and taxes are calculated at checkout, so you see the full total before you pay. Every invoice stays in your account afterwards.",
          "#/invoices",
          "Invoices",
        ],
        blog: [
          "Blog",
          "New arrivals, buying guides and the tech we’re excited about. The quickest way to see what’s just landed is the shop itself.",
          "#/shop",
          "Shop",
        ],
        community: [
          "Community",
          "Questions about a product, an order or a setup at home? Our team answers 24 x 7, every day of the week.",
          "#/contact",
          "Contact us",
        ],
        forums: [
          "Forums",
          "Comparing two models or stuck on a setup? Send us the question and we’ll help you pick, connect and configure it.",
          "#/contact",
          "Contact us",
        ],
        pricing: [
          "Pricing and Plans",
          "Prices show in EGP (Egyptian pounds). Switch the language to Arabic and they show as ج.م.",
          "#/shop",
          "Shop",
        ],
      },
      i = re(
        "m-sheet m-foot-sheet",
        '<div class="m-sheet-grab"></div><div data-m-foot-body></div>',
      );
    s("[data-m-foot-info]", ze).forEach((K) =>
      K.addEventListener("click", () => {
        let me = o[K.dataset.mFootInfo];
        if (!me) return;
        ((e("[data-m-foot-body]", i).innerHTML =
          '<div class="m-sheet-head"><h2>' +
          l(me[0]) +
          '</h2><button type="button" class="m-x" data-m-foot-x aria-label="Close">' +
          c.x +
          "</button></div><p>" +
          l(me[1]) +
          '</p><a class="btn" href="' +
          me[2] +
          '" data-m-foot-go>' +
          l(me[3]) +
          "</a>"),
          e("[data-m-foot-x]", i).addEventListener("click", x),
          e("[data-m-foot-go]", i).addEventListener("click", x),
          J(i));
      }),
    );
    let m = e("[data-m-foot-langbtn]", ze),
      y = e("[data-m-foot-panel]", ze);
    (m.addEventListener("click", () => {
      let K = y.hidden;
      if (((y.hidden = !K), m.setAttribute("aria-expanded", String(K)), K)) k();
    }),
      s("[data-m-foot-pick]", ze).forEach((K) =>
        K.addEventListener("click", () => {
          (s(".utility .dropdown-menu a")
            .find((me) => me.textContent.trim() === K.dataset.mFootPick)
            ?.click(),
            k());
        }),
      ),
      s(".utility .dropdown-menu a").forEach((K) =>
        K.addEventListener("click", () => setTimeout(k, 0)),
      ),
      document.addEventListener("click", (K) => {
        if (
          !y.hidden &&
          !K.target.closest(".m-foot-lang,.utility .dropdown-menu")
        )
          M();
      }),
      document.addEventListener("keydown", (K) => {
        if (K.key === "Escape") M();
      }),
      window.addEventListener("hashchange", M),
      k());
  }
  function ft() {
    let o = I();
    (document.body.classList.toggle("m-on-shop", Y.includes(o)),
      x(),
      U(),
      R(),
      s("[data-m-nav]", ye || document).forEach((m) =>
        m.classList.toggle("m-nav-on", m.dataset.mNav === o),
      ));
    let i = ye?.querySelector("[data-m-toggle]");
    if (i) {
      let m = o === "home-1" || o === "home-2" ? "shop" : "home";
      if (i.dataset.mTarget !== m) {
        let y = !!i.dataset.mTarget;
        if (
          ((i.dataset.mTarget = m),
          i.setAttribute("href", m === "shop" ? "#/shop" : "#/home-1"),
          (i.innerHTML =
            m === "shop"
              ? c.shop + "<span>Shop</span>"
              : c.home + "<span>Home</span>"),
          y)
        )
          (i.classList.remove("m-nav-pop"),
            i.offsetWidth,
            i.classList.add("m-nav-pop"));
      }
    }
    De();
  }
  (window.addEventListener("hashchange", () => setTimeout(ft, 0)), ft());
})();
(() => {
  let e = document.querySelector('[data-page="brands"]');
  if (e) {
    let s = [...e.querySelectorAll("[data-brand-letter]")],
      l = [...e.querySelectorAll("[data-brand-group]")],
      c = e.querySelector("[data-brands-empty]"),
      f = e.querySelector("[data-brands-query]"),
      S = "ALL",
      q = () => {
        let L = (f?.value || "").trim().toLowerCase(),
          b = 0;
        if (
          (l.forEach((T) => {
            let A = 0;
            (T.querySelectorAll(".brand-card").forEach((V) => {
              let Y =
                (S === "ALL" || T.dataset.brandGroup === S) &&
                (!L || V.dataset.brandName.includes(L));
              if (((V.hidden = !Y), Y)) A++;
            }),
              (T.hidden = A === 0),
              (b += A));
          }),
          c)
        )
          c.hidden = b > 0;
      };
    (s.forEach((L) =>
      L.addEventListener("click", () => {
        ((S = L.dataset.brandLetter),
          s.forEach((b) => {
            let T = b === L;
            (b.classList.toggle("is-active", T),
              b.setAttribute("aria-pressed", String(T)));
          }),
          q());
      }),
    ),
      f?.addEventListener("input", q),
      e
        .querySelector("[data-brands-search]")
        ?.addEventListener("submit", (L) => {
          (L.preventDefault(), q());
        }));
  }
  document.querySelectorAll("[data-brand-link]").forEach((s) => {
    s.addEventListener("click", (l) => {
      l.preventDefault();
      let c = s.dataset.brandLink;
      if (
        (s.closest(".dropdown")?.classList.remove("open"),
        location.hash !== "#/shop")
      )
        location.hash = "#/shop";
      setTimeout(() => {
        let f = document.querySelector('[data-page="shop"] .filters');
        if (f) {
          f.querySelector("[data-filters-reset]")?.click();
          let S = [
            ...f.querySelectorAll('input[data-filter-group="Brand"]'),
          ].find((q) => q.dataset.filterValue === c);
          if (S && !S.checked)
            ((S.checked = !0),
              S.dispatchEvent(new Event("change", { bubbles: !0 })));
        }
        window.scrollTo(0, 0);
      }, 80);
    });
  });
})();
(function () {
  var e = window.matchMedia("(prefers-reduced-motion: reduce)"),
    s = {
      "anim-bell": 1000,
      "anim-heart": 700,
      "anim-cart": 750,
      "anim-search": 700,
      "anim-menu": 800,
      "anim-badge": 650,
      "m-nav-pop": 600,
    };
  function l(c, f) {
    if (!c || e.matches) return;
    (c.classList.remove(f),
      c.offsetWidth,
      c.classList.add(f),
      clearTimeout(c._animTimer),
      (c._animTimer = setTimeout(
        function () {
          c.classList.remove(f);
        },
        (s[f] || 800) + 60,
      )));
  }
  (document.addEventListener("click", function (c) {
    var f = c.target;
    if (!f || !f.closest) return;
    var S;
    if (
      (l(f.closest(".mobile-nav > a,.mobile-nav > button"), "m-nav-pop"),
      (S = f.closest('[data-notify],[data-m-act="notify"],.m-sim-btn.notify')))
    ) {
      if (!(
        S.classList.contains("pd-notify") && S.classList.contains("is-set")
      ))
        l(S, "anim-bell");
      return;
    }
    if (
      (S = f.closest(
        '[data-wishlist],[data-pd-wishlist],[data-mini-wishlist],[data-m-act="wishlist"],[data-m-nav="wishlist"],.actions-nav a[href="#/wishlist"]',
      ))
    ) {
      l(S, "anim-heart");
      var q = document.querySelector('[data-m-nav="wishlist"]');
      if (q && q !== S) l(q, "anim-heart");
      var L = document.querySelector('.actions-nav a[href="#/wishlist"]');
      if (L && L !== S) l(L, "anim-heart");
      return;
    }
    if (
      (S = f.closest(
        '[data-add-cart],[data-mini-add],[data-m-act="cart"],.actions-nav a[href="#/cart"]',
      ))
    ) {
      if ((l(S, "anim-cart"), !S.matches(".actions-nav a")))
        (l(
          document.querySelector('.actions-nav a[href="#/cart"]'),
          "anim-cart",
        ),
          document
            .querySelectorAll("[data-cart-count],[data-cart-head-count]")
            .forEach(function (b) {
              l(b, "anim-badge");
            }));
      return;
    }
    if (
      (S = f.closest(
        '.search button,.brands-search button,[data-m-nav-search],.m-icon-btn[aria-label="Search"]',
      ))
    ) {
      l(S, "anim-search");
      return;
    }
    if ((S = f.closest('.m-icon-btn[aria-label="Menu"],[data-m-quick]'))) {
      l(S, "anim-menu");
      return;
    }
  }),
    document.addEventListener("focusin", function (c) {
      var f = c.target;
      if (!f || !f.matches) return;
      if (f.matches(".m-search-bar input"))
        l(f.closest(".m-search-bar"), "anim-search");
      else if (f.matches(".search input,.brands-search input")) {
        var S = f.closest("form");
        l(S && S.querySelector("button"), "anim-search");
      }
    }));
})();
(function () {
  document.querySelectorAll(".pd-pager a").forEach(function (e) {
    if (!e.querySelector(".pd-peek")) return;
    (e.addEventListener("pointerenter", function (s) {
      if (s.pointerType === "touch") return;
      e.classList.add("is-peeking");
    }),
      e.addEventListener("pointerleave", function () {
        e.classList.remove("is-peeking");
      }),
      e.addEventListener("focus", function () {
        e.classList.add("is-peeking");
      }),
      e.addEventListener("blur", function () {
        e.classList.remove("is-peeking");
      }));
  });
})();
(function () {
  var e = function (s) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      (s < 0 ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7") +
      '"/></svg>'
    );
  };
  document.querySelectorAll(".cat-strip-wrap").forEach(function (s) {
    var l = s.querySelector(".chips.cat-strip");
    if (!l || s.querySelector(".cat-strip-viewport")) return;
    var c = document.createElement("div");
    ((c.className = "cat-strip-viewport"), l.before(c), c.appendChild(l));
    var f = document.createElement("button");
    ((f.type = "button"),
      (f.className = "cat-strip-arrow prev"),
      f.setAttribute("aria-label", "Scroll categories back"),
      (f.innerHTML = e(-1)));
    var S = document.createElement("button");
    ((S.type = "button"),
      (S.className = "cat-strip-arrow next"),
      S.setAttribute("aria-label", "Scroll categories forward"),
      (S.innerHTML = e(1)),
      c.appendChild(f),
      c.appendChild(S));
    var q = document.createElement("div");
    ((q.className = "cat-strip-rail"), q.setAttribute("aria-hidden", "true"));
    var L = document.createElement("div");
    ((L.className = "cat-strip-thumb"), q.appendChild(L), c.after(q));
    var b = function () {
        return document.documentElement.dir === "rtl";
      },
      T = !1;
    function A() {
      T = !1;
      var x = l.scrollWidth - l.clientWidth;
      if ((s.classList.toggle("no-overflow", x <= 4), x <= 4)) return;
      var J = Math.min(1, Math.max(0, Math.abs(l.scrollLeft) / x));
      if (J > 0.01) s.classList.add("has-scrolled");
      ((f.disabled = J <= 0.001), (S.disabled = J >= 0.999));
      var re = Math.max(0.12, Math.min(1, l.clientWidth / l.scrollWidth));
      L.style.width = re * 100 + "%";
      var Ee = q.clientWidth - L.offsetWidth,
        be = (b() ? 1 - J : J) * Ee;
      L.style.transform = "translateX(" + be + "px)";
    }
    function V() {
      if (T) return;
      ((T = !0), requestAnimationFrame(A));
    }
    if (
      (l.addEventListener("scroll", V, { passive: !0 }),
      window.addEventListener("resize", V),
      window.addEventListener("hashchange", function () {
        setTimeout(V, 60);
      }),
      window.ResizeObserver)
    )
      new ResizeObserver(V).observe(l);
    if (window.MutationObserver)
      new MutationObserver(V).observe(document.documentElement, {
        attributes: !0,
        attributeFilter: ["dir"],
      });
    var Y = function () {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    };
    function I(x) {
      var J = Math.max(180, l.clientWidth * 0.7);
      l.scrollBy({
        left: (b() ? -x : x) * J,
        behavior: Y() ? "auto" : "smooth",
      });
    }
    (f.addEventListener("click", function () {
      I(-1);
    }),
      S.addEventListener("click", function () {
        I(1);
      }));
    var te = null,
      ge = !1;
    (l.addEventListener("dragstart", function (x) {
      x.preventDefault();
    }),
      l.addEventListener("pointerdown", function (x) {
        if (x.pointerType !== "mouse" || x.button !== 0) return;
        te = { x: x.clientX, left: l.scrollLeft, moved: !1 };
      }),
      window.addEventListener("pointermove", function (x) {
        if (!te) return;
        var J = x.clientX - te.x;
        if (!te.moved && Math.abs(J) < 6) return;
        if (!te.moved)
          ((te.moved = !0),
            l.classList.add("is-dragging"),
            s.classList.add("has-scrolled"));
        l.scrollLeft = te.left - J;
      }));
    function j() {
      if (!te) return;
      if (te.moved) ge = !0;
      ((te = null), l.classList.remove("is-dragging"));
    }
    (window.addEventListener("pointerup", j),
      window.addEventListener("pointercancel", j),
      l.addEventListener(
        "click",
        function (x) {
          if (!ge) return;
          ((ge = !1), x.preventDefault(), x.stopPropagation());
        },
        !0,
      ),
      A());
  });
})();
(function () {
  let s = (n) =>
      String(n ?? "").replace(
        /[&<>"]/g,
        (g) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[g],
      ),
    l = (n) =>
      "EGP " +
      Number(n || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
  (document.querySelectorAll(".product-card .actions").forEach((n) => {
    if (n.querySelector("[data-price-alert]")) return;
    let g = document.createElement("button");
    ((g.type = "button"),
      (g.dataset.priceAlert = ""),
      g.setAttribute("aria-label", "Price drop alert"),
      (g.title = "Price drop alert"),
      g.setAttribute("aria-pressed", "false"),
      g.setAttribute("aria-haspopup", "dialog"),
      (g.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6.5 6 6 4-4 8 8"/><path d="M21 10.5v6h-6"/></svg>'),
      g.addEventListener("click", (N) => {
        (N.preventDefault(),
          N.stopPropagation(),
          window.PrimeNotify?.openPrice(g.closest(".product-card"), g));
      }),
      n.appendChild(g));
  }),
    document.querySelectorAll("[data-page] .pd-links").forEach((n) => {
      if (n.querySelector("[data-pd-price-alert]")) return;
      let g = document.createElement("button");
      ((g.type = "button"),
        (g.dataset.pdPriceAlert = ""),
        g.setAttribute("aria-pressed", "false"),
        g.setAttribute("aria-haspopup", "dialog"),
        (g.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6.5 6 6 4-4 8 8"/><path d="M21 10.5v6h-6"/></svg><span>Price drop alert</span>'),
        g.addEventListener("click", () => {
          window.PrimeNotify?.openPrice(g.closest("[data-page]"), g);
        }),
        n.appendChild(g));
    }),
    window.PrimeNotify?.sync());
  let c = 4,
    f = new Map(),
    S = document.createElement("div");
  ((S.className = "cmp-tray"),
    (S.hidden = !0),
    S.setAttribute("role", "region"),
    S.setAttribute("aria-label", "Compare products"),
    (S.innerHTML =
      '<div class="cmp-tray-in"><div class="cmp-tray-items"></div><div class="cmp-tray-actions"><span class="cmp-tray-hint">Add one more to compare</span><button type="button" class="cmp-open"><span>Compare</span><b class="cmp-count">0</b></button><button type="button" class="cmp-clear">Remove All</button></div></div>'),
    document.body.appendChild(S));
  let q = document.createElement("div");
  ((q.className = "cmp-toast"),
    q.setAttribute("role", "status"),
    document.body.appendChild(q));
  let L = null;
  function b(n) {
    ((q.textContent = n),
      q.classList.add("show"),
      clearTimeout(L),
      (L = setTimeout(() => q.classList.remove("show"), 2600)));
  }
  let T = document.createElement("div");
  ((T.className = "cmp-modal"),
    T.setAttribute("role", "dialog"),
    T.setAttribute("aria-modal", "true"),
    T.setAttribute("aria-labelledby", "cmpTitle"),
    (T.innerHTML =
      '<div class="cmp-card">' +
      '<button type="button" class="close" data-cmp-close aria-label="Close compare">×</button>' +
      '<h2 id="cmpTitle">Compare products</h2><p class="cmp-sub">Side by side: price, rating and specs.</p><div data-cmp-body></div></div>'),
    document.body.appendChild(T));
  let A = null;
  function V(n) {
    let g = n._p || {};
    return {
      key: g.stockKey || g.title,
      source: n,
      title:
        (g.title || "Product") +
        (n.dataset.variantLabel ? " — " + n.dataset.variantLabel : ""),
      price: g.price || 0,
      oldText: n.querySelector(".price del")?.textContent.trim() || "",
      img: n.querySelector(".img-primary")?.getAttribute("src") || "",
      brand: g.brand || "",
      category: g.category || "",
      sub: g.sub || "",
      rating: g.rating || 0,
      storages: g.storages || [],
      displays: g.displays || [],
      colors: g.colors || [],
      tags: g.tags || [],
      stock: g.stock,
      inStock: !!g.inStock,
      lowStock: !!g.lowStock,
    };
  }
  function Y(n) {
    let g =
        n.querySelector(".product-info h1,h1")?.textContent.trim() || "Product",
      N =
        parseFloat(
          (n.querySelector("[data-pd-price]")?.textContent || "").replace(
            /[^0-9.]/g,
            "",
          ),
        ) || 0,
      U =
        parseFloat(
          (
            n.querySelector(".pd-stars")?.getAttribute("aria-label") || ""
          ).replace(/[^0-9.]/g, ""),
        ) || 0,
      de = !!n.querySelector(".pd-stockout:not([hidden])");
    return {
      key: g + "|pd",
      source: n,
      title: g,
      price: N,
      oldText: n.querySelector(".pd-price del")?.textContent.trim() || "",
      img: n.querySelector(".main-image")?.getAttribute("src") || "",
      brand: n.querySelector(".pd-brand a")?.textContent.trim() || "",
      category: "",
      sub: "",
      rating: U,
      storages: [...n.querySelectorAll(".pd-pills button")].map((P) =>
        P.textContent.trim(),
      ),
      displays: [],
      colors: [...n.querySelectorAll("[data-pd-color]")].map(
        (P) => P.dataset.pdColor,
      ),
      tags: [],
      stock: de ? 0 : n.dataset.stock ? Number(n.dataset.stock) : null,
      inStock: !de,
      lowStock: !de && !!n.dataset.stock && Number(n.dataset.stock) < 5,
    };
  }
  function I() {
    (document.querySelectorAll(".product-card").forEach((n) => {
      let g = n.querySelector("[data-compare]");
      if (!g) return;
      let N = f.has(n._p?.stockKey);
      (g.classList.toggle("active", N),
        g.setAttribute("aria-pressed", String(N)));
    }),
      document.querySelectorAll("[data-pd-compare]").forEach((n) => {
        let g = n.closest("[data-page]");
        if (!g) return;
        let N = g.querySelector(".product-info h1,h1")?.textContent.trim(),
          U = f.has(N + "|pd");
        n.setAttribute("aria-pressed", String(U));
        let de = n.querySelector("span");
        if (de) de.textContent = U ? "Added to compare" : "Compare";
      }));
  }
  function te() {
    let n = [...f.values()];
    ((S.hidden = !n.length),
      S.classList.toggle("show", !!n.length),
      (S.querySelector(".cmp-tray-items").innerHTML = n
        .map(
          (N) =>
            '<div class="cmp-item"><img src="' +
            s(N.img) +
            '" alt=""><span class="cmp-item-text"><span class="cmp-item-name" title="' +
            s(N.title) +
            '">' +
            s(N.title) +
            '</span><span class="cmp-item-prices"><b class="cmp-item-price">' +
            l(N.price) +
            "</b>" +
            (N.oldText
              ? '<del class="cmp-item-old">' + s(N.oldText) + "</del>"
              : "") +
            '</span></span><button type="button" data-cmp-remove="' +
            s(N.key) +
            '" aria-label="Remove from compare" title="Remove from compare">×</button></div>',
        )
        .join("")),
      (S.querySelector(".cmp-tray-hint").hidden = n.length !== 1));
    let g = S.querySelector(".cmp-open");
    ((g.querySelector(".cmp-count").textContent = n.length),
      (g.disabled = n.length < 2),
      x());
  }
  let ge = document.querySelector("footer"),
    j = 0;
  function x() {
    if (S.hidden || !ge) {
      S.style.bottom = "";
      return;
    }
    S.style.bottom = "";
    let n = parseFloat(getComputedStyle(S).bottom) || 0,
      g = window.innerHeight - ge.getBoundingClientRect().top;
    S.style.bottom = Math.max(n, g) + "px";
  }
  function J() {
    if (j) return;
    j = requestAnimationFrame(() => {
      ((j = 0), x());
    });
  }
  if (
    (window.addEventListener("scroll", J, { passive: !0 }),
    window.addEventListener("resize", J),
    window.addEventListener("hashchange", J),
    window.ResizeObserver)
  )
    new ResizeObserver(J).observe(document.body);
  function re() {
    (I(), te());
  }
  (document.addEventListener("click", (n) => {
    let g = n.target.closest?.("[data-compare]"),
      N = n.target.closest?.("[data-pd-compare]");
    if (!g && !N) return;
    let U = g ? V(g.closest(".product-card")) : Y(N.closest("[data-page]"));
    if (f.has(U.key)) f.delete(U.key);
    else if (f.size >= c) b("You can compare up to " + c + " products.");
    else f.set(U.key, U);
    re();
  }),
    S.addEventListener("click", (n) => {
      let g = n.target.closest("[data-cmp-remove]");
      if (g) {
        (f.delete(g.dataset.cmpRemove), re());
        return;
      }
      if (n.target.closest(".cmp-clear")) {
        (f.clear(), re());
        return;
      }
      if (n.target.closest(".cmp-open")) t(n.target.closest(".cmp-open"));
    }));
  let Ee = (n) =>
    n.length
      ? n.map((g) => '<span class="cmp-chip">' + s(g) + "</span>").join("")
      : "—";
  function be() {
    let n = [...f.values()],
      g = Math.min(...n.map((P) => P.price || 1 / 0)),
      N = Math.max(...n.map((P) => P.rating || 0)),
      U = (P, Le) =>
        '<div class="cmp-cell cmp-label">' +
        P +
        "</div>" +
        Le.map((Oe) => '<div class="cmp-cell">' + Oe + "</div>").join(""),
      de = (P) =>
        !P.inStock
          ? '<span class="cmp-stock-out">Out of stock</span>'
          : P.lowStock
            ? '<span class="cmp-stock-low">Only ' +
              P.stock +
              ' left</span><div class="qv-stock-bar" aria-hidden="true"><b style="width:' +
              Math.min(90, P.stock * 12) +
              '%"></b></div>'
            : '<span class="cmp-stock-in">In stock</span>';
    T.querySelector("[data-cmp-body]").innerHTML =
      '<div class="cmp-grid" data-count="' +
      n.length +
      '" style="grid-template-columns:minmax(76px,.55fr) repeat(' +
      n.length +
      ',1fr)"><div class="cmp-cell cmp-label cmp-head"></div>' +
      n
        .map(
          (P) =>
            '<div class="cmp-cell cmp-head"><button type="button" class="cmp-remove" data-cmp-remove="' +
            s(P.key) +
            '" aria-label="Remove from compare">×</button>' +
            '<img src="' +
            s(P.img) +
            '" alt=""><b>' +
            s(P.title) +
            '</b><span class="cmp-price">' +
            l(P.price) +
            "</span>" +
            (P.oldText
              ? '<span class="cmp-old">' + s(P.oldText) + "</span>"
              : "") +
            "</div>",
        )
        .join("") +
      U(
        "Price",
        n.map(
          (P) =>
            '<span class="cmp-price-cell">' +
            l(P.price) +
            "</span>" +
            (P.price === g && n.length > 1
              ? '<span class="cmp-best">Lowest price</span>'
              : ""),
        ),
      ) +
      U(
        "Rating",
        n.map(
          (P) =>
            (P.rating ? "★ " + P.rating.toFixed(1) : "—") +
            (P.rating &&
            P.rating === N &&
            n.some((Le) => Le !== P && Le.rating < P.rating)
              ? '<span class="cmp-best">Top rated</span>'
              : ""),
        ),
      ) +
      U(
        "Brand",
        n.map((P) => s(P.brand) || "—"),
      ) +
      U(
        "Category",
        n.map((P) =>
          P.category
            ? "<span>" +
              s(P.category) +
              "</span>" +
              (P.sub ? " · <span>" + s(P.sub) + "</span>" : "")
            : "—",
        ),
      ) +
      U(
        "Storage",
        n.map((P) => Ee(P.storages)),
      ) +
      U(
        "Display Size",
        n.map((P) => Ee(P.displays.map((Le) => Le + "″"))),
      ) +
      U(
        "Colors",
        n.map((P) => Ee(P.colors)),
      ) +
      U("Availability", n.map(de)) +
      U(
        "Features",
        n.map((P) => Ee(P.tags.slice(0, 6))),
      ) +
      '<div class="cmp-cell cmp-label"></div>' +
      n
        .map(
          (P) =>
            '<div class="cmp-cell">' +
            (P.inStock
              ? '<button type="button" class="cmp-buy" data-cmp-buy="' +
                s(P.key) +
                '">Add to Cart</button>'
              : '<button type="button" class="cmp-buy notify" data-cmp-notify="' +
                s(P.key) +
                '">Notify me when available</button>') +
            "</div>",
        )
        .join("") +
      "</div>";
  }
  function t(n) {
    if (f.size < 2) return;
    ((A = n || document.activeElement),
      be(),
      T.classList.add("open"),
      document.body.classList.add("modal-open"),
      T.querySelector("[data-cmp-close]")?.focus({ preventScroll: !0 }));
  }
  function C() {
    if (!T.classList.contains("open")) return;
    if (
      (T.classList.remove("open"),
      !document.querySelector("#notifyView.open,#quickView.open"))
    )
      document.body.classList.remove("modal-open");
    if (A && document.contains(A)) A.focus({ preventScroll: !0 });
  }
  (T.addEventListener("click", (n) => {
    if (n.target === T || n.target.closest("[data-cmp-close]")) {
      C();
      return;
    }
    let g = n.target.closest("[data-cmp-remove]");
    if (g) {
      if ((f.delete(g.dataset.cmpRemove), re(), f.size < 2)) C();
      else be();
      return;
    }
    let N = n.target.closest("[data-cmp-buy]");
    if (N) {
      let de = f.get(N.dataset.cmpBuy);
      if (!de) return;
      if ((C(), de.source.classList.contains("product-card")))
        window.PrimeCart?.addFromCard(de.source);
      else de.source.querySelector("[data-add-cart]")?.click();
      return;
    }
    let U = n.target.closest("[data-cmp-notify]");
    if (U) {
      let de = f.get(U.dataset.cmpNotify);
      if (!de) return;
      de.source.querySelector("[data-notify]")?.click();
    }
  }),
    document.addEventListener("keydown", (n) => {
      if (
        n.key === "Escape" &&
        T.classList.contains("open") &&
        !document.querySelector("#notifyView.open")
      )
        C();
    }),
    (window.PrimeCompare = { sync: I }),
    re());
})();
