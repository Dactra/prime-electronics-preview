/* Card DOM restructure: category/title/price/bottom stock+rating. Load order matters. */
/* card-stock-bottom v11+v13 restructure: category(hover,0) / title / price / bottom(stock hover | rating) */
(function () {
  function fix(body) {
    if (!body) return;
    var meta = body.querySelector(":scope > .meta");
    var rating = body.querySelector(".rating");
    var stocks = [].slice.call(
      body.querySelectorAll(".sw-stock,[data-sw-stock],[data-ys-stock]"),
    );
    var stock = stocks[0] || null;
    stocks.slice(1).forEach(function (x) {
      x.remove();
    });
    var cat = body.querySelector(":scope > .card-cat");
    if (!cat && meta) cat = meta.querySelector(":scope > span:not(.rating)");
    if (cat) {
      cat.classList.add("card-cat");
      if (body.firstChild !== cat) body.insertBefore(cat, body.firstChild);
    }
    if (meta) meta.remove();
    var bottom = body.querySelector(":scope > .card-bottom");
    if (!bottom) {
      bottom = document.createElement("div");
      bottom.className = "card-bottom";
    }
    var empty = bottom.querySelector(".card-stock-empty");
    if (empty) empty.remove();
    if (!stock) {
      stock = document.createElement("span");
      stock.className = "sw-stock card-stock-injected";
    }
    if (stock.classList.contains("card-stock-injected")) {
      var card = body.closest(".product-card");
      var ribbon = card ? card.querySelector(".stock-ribbon") : null;
      var rt = ribbon ? ribbon.textContent.trim() : "";
      var out =
        (card && card.classList.contains("is-out-of-stock")) ||
        /out of stock/i.test(rt);
      var low = /low stock|left/i.test(rt);
      stock.classList.toggle("is-out", !!out);
      stock.classList.toggle("is-low", !out && low);
      stock.textContent = out
        ? "\u25cf Out of stock"
        : low
          ? "\u25cf " +
            rt.replace(/\s+/g, " ").replace(/^LOW STOCK/i, "Low stock")
          : "\u25cf In stock";
    }
    if (stock.parentNode !== bottom)
      bottom.insertBefore(stock, bottom.firstChild);
    if (rating && rating.parentNode !== bottom) bottom.appendChild(rating);
    if (body.lastChild !== bottom) body.appendChild(bottom);
    body.dataset.cardV13 = "1";
  }
  function scan(root) {
    if (root && root.querySelectorAll)
      root.querySelectorAll(".product-card .product-body").forEach(fix);
  }
  scan(document);
  var busy = false;
  new MutationObserver(function () {
    if (busy) return;
    busy = true;
    requestAnimationFrame(function () {
      busy = false;
      scan(document);
    });
  }).observe(document.body, { childList: true, subtree: true });
})();
