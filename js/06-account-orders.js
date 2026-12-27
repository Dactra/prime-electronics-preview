/* Account/orders helpers. Load order matters. */
(function () {
  let n = (e, t) => (t || document).querySelector(e),
    o = (e, t) => [...(t || document).querySelectorAll(e)],
    i = (e) =>
      String(e ?? "").replace(
        /[&<>"']/g,
        (t) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[t],
      ),
    m = (e) =>
      "EGP " +
      Number(e).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    j = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    d = (e) => {
      let t = new Date(e + "T12:00:00");
      return t.getDate() + " " + j[t.getMonth()] + " " + t.getFullYear();
    },
    C = (e) => Math.ceil((new Date(e + "T23:59:59") - Date.now()) / 86400000),
    Q =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    Y =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8V11c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg>',
    I =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 22 20H2Z"/><path d="M12 10v4.5M12 17.4h.01"/></svg>',
    g = {
      "AVT-TS02-884120": {
        product: "AVATTO TS02 Smart Touch Switch",
        model: "TS02 · UK/EU · 3 Gang · Wi-Fi · White",
        img: "data:image/webp;base64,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",
        bought: "2026-06-10",
        ends: "2027-06-10",
        order: "SO0871",
        registered: !0,
      },
      "YSM-5519-2026": {
        product: "Yasmina Voice Assistant",
        model: "Yasmina · Blue",
        img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZjRmYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2Q5ZTZmNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJib2R5IiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjM2I2ZmM0Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMWU0MzkwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjYmcpIi8+PGNpcmNsZSBjeD0iNjYwIiBjeT0iMTIwIiByPSIxNTAiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9IjAuMDgiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI2OTAiIHI9IjEyMCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iMC4wOCIvPjxlbGxpcHNlIGN4PSI0MDAiIGN5PSI2NDAiIHJ4PSIxODUiIHJ5PSIzNCIgZmlsbD0iIzBmMTcyYSIgb3BhY2l0eT0iMC4xNCIvPjxwYXRoIGQ9Ik0yNTUgMzAwYzAtNzAgNjUtMTE1IDE0NS0xMTVzMTQ1IDQ1IDE0NSAxMTV2MjUwYzAgNjItNjUgOTUtMTQ1IDk1cy0xNDUtMzMtMTQ1LTk1WiIgZmlsbD0idXJsKCNib2R5KSIgc3Ryb2tlPSIjY2JkNWUxIiBzdHJva2Utd2lkdGg9IjMiLz48ZWxsaXBzZSBjeD0iNDAwIiBjeT0iMzAwIiByeD0iMTQ1IiByeT0iNDIiIGZpbGw9IiMxZTQzOTAiIG9wYWNpdHk9IjAuNTUiLz48ZWxsaXBzZSBjeD0iNDAwIiBjeT0iMjkyIiByeD0iMTA4IiByeT0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzJmN2JmZiIgc3Ryb2tlLXdpZHRoPSI5IiBvcGFjaXR5PSIwLjkiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSIzMzAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSIzNjgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSI0MDYiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSI0NDQiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSI0ODIiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSI1MjAiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMDAiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzMzgiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSIzNzYiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MTQiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0NTIiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0OTAiIGN5PSI1NTgiIHI9IjUiIGZpbGw9IiNmOGZhZmMiIG9wYWNpdHk9IjAuMTYiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSI1ODUiIHI9IjkiIGZpbGw9IiMyZjdiZmYiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSI1ODUiIHI9IjE5IiBmaWxsPSIjMmY3YmZmIiBvcGFjaXR5PSIwLjIiLz48L3N2Zz4=",
        bought: "2026-03-05",
        ends: "2027-03-05",
        order: "SO0610",
        registered: !0,
      },
      "SN-WH1000-77341": {
        product: "Wireless Headphones",
        model: "WH-1000 · Black",
        img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMGY3NjZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjJjNTVlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkhlYWRwaG9uZXM8L3RleHQ+PC9zdmc+",
        bought: "2025-11-14",
        ends: "2026-11-14",
        order: "SO0412",
        registered: !1,
      },
      "LED-BULB-2210": {
        product: "Smart LED Bulb",
        model: "E27 · Wi-Fi · RGB",
        img: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2VlZjRmYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2Q5ZTZmNSIvPjwvbGluZWFyR3JhZGllbnQ+PHJhZGlhbEdyYWRpZW50IGlkPSJnbG93IiBjeD0iMC41IiBjeT0iMC40MiIgcj0iMC41NSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZmZmN2Q2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmZlOWE4Ii8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjYmcpIi8+PGNpcmNsZSBjeD0iNjYwIiBjeT0iMTIwIiByPSIxNTAiIGZpbGw9IiMxZDRlZDgiIG9wYWNpdHk9IjAuMDgiLz48Y2lyY2xlIGN4PSIxMTAiIGN5PSI2OTAiIHI9IjEyMCIgZmlsbD0iIzBmOWQ2MyIgb3BhY2l0eT0iMC4wOCIvPjxnIHN0cm9rZT0iI2Y1YTYyMyIgc3Ryb2tlLXdpZHRoPSIxNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNNDAwIDk1djU1TTIwNSAxNzVsNDAgNDBNNTk1IDE3NWwtNDAgNDBNMTUwIDM2MGg1OE01OTIgMzYwaDU4Ii8+PC9nPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjM3NSIgcj0iMTg1IiBmaWxsPSJ1cmwoI2dsb3cpIiBzdHJva2U9IiNmMGQ0OGEiIHN0cm9rZS13aWR0aD0iNCIvPjxwYXRoIGQ9Ik0zNDAgNTIwaDEyMGwtMTIgNjJIMzUyWiIgZmlsbD0iI2VlZjJmNyIgc3Ryb2tlPSIjZDdkZWU4IiBzdHJva2Utd2lkdGg9IjMiLz48ZyBzdHJva2U9IiNjM2NlZGQiIHN0cm9rZS13aWR0aD0iOSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBkPSJNMzQ4IDU0NWgxMDRNMzU0IDU3MGg5MiIvPjwvZz48cmVjdCB4PSIzNzIiIHk9IjU5MiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjM0IiByeD0iMTIiIGZpbGw9IiM5NGEzYjgiLz48cGF0aCBkPSJNMzU1IDQzMGMwLTU1IDkwLTU1IDkwIDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Y1YTYyMyIgc3Ryb2tlLXdpZHRoPSIxMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+Cg==",
        bought: "2026-09-01",
        ends: "2027-09-01",
        order: "SO0920",
        registered: !1,
      },
    },
    P = (e) =>
      String(e || "")
        .trim()
        .toUpperCase()
        .replace(/\s+/g, ""),
    B = (e) => g[Object.keys(g).find((t) => P(t) === P(e)) || ""] || null,
    N = (e) => Object.keys(g).find((t) => g[t] === e) || "";
  function F(e, t, a) {
    let s =
        `Prime Electronics
Warranty card
Product: ` +
        e +
        `
Serial: ` +
        t +
        `
Warranty ends: ` +
        a +
        `
Keep this card with your invoice. For service, contact support with the serial number.
`,
      r = document.createElement("a");
    ((r.href = URL.createObjectURL(new Blob([s], { type: "text/plain" }))),
      (r.download = "warranty-" + t + ".txt"),
      document.body.appendChild(r),
      r.click(),
      r.remove(),
      setTimeout(() => URL.revokeObjectURL(r.href), 4000));
  }
  document.addEventListener("click", (e) => {
    let t = e.target.closest("[data-warranty-card]");
    if (!t) return;
    let [a, s, r] = (t.dataset.warrantyCard || "").split("|");
    F(a, s, r);
  });
  let p = n("[data-warranty-form]"),
    h = n("[data-warranty-result]");
  function U(e) {
    if (!h) return;
    let t = B(e);
    if (((h.hidden = !1), !t)) {
      h.innerHTML =
        '<div class="svc-banner warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 22 20H2Z"/><path d="M12 10v4.5M12 17.4h.01"/></svg><div><b>Serial not found</b>Check the number and try again, or contact support with a photo of the label.</div></div><a class="btn outline" href="#/contact">Contact support</a>';
      return;
    }
    let a = C(t.ends),
      s = a >= 0,
      r = N(t),
      l = Math.max(
        1,
        Math.round((new Date(t.ends) - new Date(t.bought)) / 86400000),
      ),
      v = Math.min(100, Math.max(0, Math.round(((l - a) / l) * 100)));
    ((h.innerHTML =
      '<div class="svc-banner ' +
      (s ? "ok" : "bad") +
      '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 2.8V11c0 4.6-3 8.6-7 10-4-1.4-7-5.4-7-10V5.8Z"/><path d="m9 11.6 2.2 2.2 4-4.2"/></svg><div><b>' +
      (s ? "Warranty active" : "Warranty expired") +
      "</b>" +
      (s
        ? "Covered until " + d(t.ends) + " · " + a + " days left"
        : "Coverage ended on " + d(t.ends)) +
      '</div></div><div class="account-card"><div class="order-line"><img src="' +
      t.img +
      '" alt=""><div><b>' +
      i(t.product) +
      "</b><small>" +
      i(t.model) +
      '</small></div><span class="status ' +
      (s ? "active" : "expired") +
      '">' +
      (s ? "Warranty active" : "Warranty expired") +
      '</span></div><div class="ac-progress ' +
      (s ? (a <= 90 ? "amber" : "green") : "") +
      '"><i style="width:' +
      v +
      '%"></i></div><div class="svc-facts"><div class="svc-fact"><small>Serial number</small><b>' +
      i(r) +
      '</b></div><div class="svc-fact"><small>Purchase date</small><b>' +
      d(t.bought) +
      '</b></div><div class="svc-fact"><small>Warranty ends</small><b>' +
      d(t.ends) +
      '</b></div><div class="svc-fact"><small>Order</small><b>#' +
      i(t.order) +
      '</b></div><div class="svc-fact"><small>Coverage</small><b>1-year warranty</b></div><div class="svc-fact"><small>Replacement</small><b>30 days if faulty on arrival</b></div></div><div class="order-foot">' +
      (t.registered
        ? '<span class="ac-tag green">Already in your account</span>'
        : '<a class="btn small" href="#/my-warranty">Register to my account</a>') +
      '<a class="btn small outline" href="#/contact">Request service</a><button type="button" class="btn small outline" data-warranty-card="' +
      i(t.product) +
      "|" +
      i(r) +
      "|" +
      d(t.ends) +
      '">Download warranty card</button></div></div>'),
      h.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }
  (p?.addEventListener("submit", (e) => {
    e.preventDefault();
    let t = p.serial.value.trim();
    if (!t) {
      p.serial.focus();
      return;
    }
    U(t);
  }),
    o("[data-serial-example]").forEach((e) =>
      e.addEventListener("click", () => {
        if (p) p.serial.value = e.dataset.serialExample;
        U(e.dataset.serialExample);
      }),
    ));
  let G = {
      SO1055: {
        status: "Processing",
        cls: "processing",
        placed: "20 December 2026",
        eta: "24 December 2026",
        courier: "Prime Express",
        pay: "Cash on delivery",
        address: "Home · Garden City, Cairo",
        total: 1040,
        items: [
          [
            "AVATTO TS02 Smart Touch Switch",
            "UK/EU · 3 Gang · Wi-Fi · White · Qty 2",
            "data:image/webp;base64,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",
            1040,
          ],
        ],
        steps: [
          ["Order placed", "20 December 2026 · 10:24", "done"],
          ["Confirmed", "20 December 2026 · 11:02", "done"],
          ["Packing", "We are preparing your parcel", "now"],
          ["Shipped", "", "todo"],
          ["Out for delivery", "", "todo"],
          ["Delivered", "", "todo"],
        ],
      },
      SO1042: {
        status: "On its way",
        cls: "shipping",
        placed: "18 December 2026",
        eta: "23 December 2026",
        courier: "Prime Express",
        pay: "Paid by card",
        address: "Home · Garden City, Cairo",
        total: 1312.02,
        items: [
          [
            "Samsung Galaxy S26 Ultra",
            "16 GB + 1 TB · Silver · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2U4ZTllYSIvPjxzdG9wIG9mZnNldD0iMC41MCIgc3RvcC1jb2xvcj0iI2M5Y2JjZSIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2E5YWRiMyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJzY3IiIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAuMDAiIHN0b3AtY29sb3I9IiNkOWQzZDgiLz48c3RvcCBvZmZzZXQ9IjAuMzMiIHN0b3AtY29sb3I9IiNiOGI0YzQiLz48c3RvcCBvZmZzZXQ9IjAuNjciIHN0b3AtY29sb3I9IiM3ZTdkOTUiLz48c3RvcCBvZmZzZXQ9IjEuMDAiIHN0b3AtY29sb3I9IiNlNmM5YmQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic2NyMiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2NmZTBlZiIvPjxzdG9wIG9mZnNldD0iMC41MCIgc3RvcC1jb2xvcj0iIzhmYThjOCIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iIzViNmY5MiIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0ic2giIHg9Ii0zMCUiIHk9Ii0zMCUiIHdpZHRoPSIxNjAlIiBoZWlnaHQ9IjE2MCUiPjxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxOCIgc3RkRGV2aWF0aW9uPSIxOCIgZmxvb2QtY29sb3I9IiMwZjE3MmEiIGZsb29kLW9wYWNpdHk9IjAuMTgiLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMDAiIGhlaWdodD0iMTAwMCIgZmlsbD0iI2YzZjRmNCIvPgogICAgICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxnIHRyYW5zZm9ybT0icm90YXRlKDkgMjA1IDcwMCkiPjxyZWN0IHg9IjE5NiIgeT0iNDMwIiB3aWR0aD0iMTUiIGhlaWdodD0iNDcwIiByeD0iNyIgZmlsbD0iIzNhM2Q0MiIvPjxyZWN0IHg9IjE5NiIgeT0iNDMwIiB3aWR0aD0iMTUiIGhlaWdodD0iNDYiIHJ4PSI3IiBmaWxsPSIjMjIyNTJhIi8+PHBhdGggZD0iTTE5NiA5MDBoMTVsLTcgMzR6IiBmaWxsPSIjMjIyNTJhIi8+PHJlY3QgeD0iMjAzIiB5PSI1MjAiIHdpZHRoPSI0IiBoZWlnaHQ9IjUyIiByeD0iMiIgZmlsbD0iIzZiNzA3NyIvPjwvZz48L2c+CiAgICAgICAgPGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMjUyIiB5PSIxNTgiIHdpZHRoPSIzMzAiIGhlaWdodD0iNzAwIiByeD0iNDIiIGZpbGw9IiM4YjkwOTYiLz48cmVjdCB4PSIyNjAiIHk9IjE2NiIgd2lkdGg9IjMxNCIgaGVpZ2h0PSI2ODQiIHJ4PSIzNiIgZmlsbD0idXJsKCNiKSIvPgogICAgICAgIDxwYXRoIGQ9Ik0yNjAgMjAyYTM2IDM2IDAgMCAxIDM2LTM2aDkwTDMwMCA4NTBoLTRhMzYgMzYgMCAwIDEtMzYtMzZ6IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIuMjIiLz4KICAgICAgICA8Y2lyY2xlIGN4PSIzNDUiIGN5PSIyNTIuMCIgcj0iNDcuODQiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIyNTIuMCIgcj0iNDAuNDgwMDAwMDAwMDAwMDA0IiBmaWxsPSIjMTQxNjFhIi8+PGNpcmNsZSBjeD0iMzQ1IiBjeT0iMjUyLjAiIHI9IjIyLjA4MDAwMDAwMDAwMDAwMiIgZmlsbD0iIzIzMmEzNSIvPjxjaXJjbGUgY3g9IjMzNy42NCIgY3k9IjI0NC42NCIgcj0iOC4yODAwMDAwMDAwMDAwMDEiIGZpbGw9IiM0ZDZhOGEiLz48Y2lyY2xlIGN4PSIzNTEuNDQiIGN5PSIyNTcuNTIiIHI9IjMuNjgiIGZpbGw9IiNhZWJmZDIiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIzNjAuNTYiIHI9IjQ3Ljg0IiBmaWxsPSIjOWFhMGE2Ii8+PGNpcmNsZSBjeD0iMzQ1IiBjeT0iMzYwLjU2IiByPSI0MC40ODAwMDAwMDAwMDAwMDQiIGZpbGw9IiMxNDE2MWEiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSIzNjAuNTYiIHI9IjIyLjA4MDAwMDAwMDAwMDAwMiIgZmlsbD0iIzIzMmEzNSIvPjxjaXJjbGUgY3g9IjMzNy42NCIgY3k9IjM1My4yIiByPSI4LjI4MDAwMDAwMDAwMDAwMSIgZmlsbD0iIzRkNmE4YSIvPjxjaXJjbGUgY3g9IjM1MS40NCIgY3k9IjM2Ni4wOCIgcj0iMy42OCIgZmlsbD0iI2FlYmZkMiIvPjxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2OS4xMiIgcj0iNDcuODQiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSIzNDUiIGN5PSI0NjkuMTIiIHI9IjQwLjQ4MDAwMDAwMDAwMDAwNCIgZmlsbD0iIzE0MTYxYSIvPjxjaXJjbGUgY3g9IjM0NSIgY3k9IjQ2OS4xMiIgcj0iMjIuMDgwMDAwMDAwMDAwMDAyIiBmaWxsPSIjMjMyYTM1Ii8+PGNpcmNsZSBjeD0iMzM3LjY0IiBjeT0iNDYxLjc2IiByPSI4LjI4MDAwMDAwMDAwMDAwMSIgZmlsbD0iIzRkNmE4YSIvPjxjaXJjbGUgY3g9IjM1MS40NCIgY3k9IjQ3NC42NCIgcj0iMy42OCIgZmlsbD0iI2FlYmZkMiIvPjxjaXJjbGUgY3g9IjQyOS42NCIgY3k9IjI5OS44NDAwMDAwMDAwMDAwMyIgcj0iMjMuOTIiIGZpbGw9IiM5YWEwYTYiLz48Y2lyY2xlIGN4PSI0MjkuNjQiIGN5PSIyOTkuODQwMDAwMDAwMDAwMDMiIHI9IjE4LjQwMDAwMDAwMDAwMDAwMiIgZmlsbD0iIzE3MWExZiIvPjxjaXJjbGUgY3g9IjQyNC4xMiIgY3k9IjI5NC4zMjAwMDAwMDAwMDAwNSIgcj0iNS41MjAwMDAwMDAwMDAwMDA1IiBmaWxsPSIjNTQ2YTgyIi8+PGNpcmNsZSBjeD0iNDI5LjY0IiBjeT0iNDA2LjU2IiByPSIyMy45MiIgZmlsbD0iIzlhYTBhNiIvPjxjaXJjbGUgY3g9IjQyOS42NCIgY3k9IjQwNi41NiIgcj0iMTguNDAwMDAwMDAwMDAwMDAyIiBmaWxsPSIjMTcxYTFmIi8+PGNpcmNsZSBjeD0iNDI0LjEyIiBjeT0iNDAxLjA0IiByPSI1LjUyMDAwMDAwMDAwMDAwMDUiIGZpbGw9IiM1NDZhODIiLz48Y2lyY2xlIGN4PSI0MjkuNjQiIGN5PSIzNTMuMiIgcj0iOC4yODAwMDAwMDAwMDAwMDEiIGZpbGw9IiNlOWUyYzgiLz4KICAgICAgICA8dGV4dCB4PSI0MTciIHk9Ijc2MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjIxIiBsZXR0ZXItc3BhY2luZz0iNiIgZmlsbD0iIzhiOTA5NiIgb3BhY2l0eT0iLjc1Ij5HQUxBWFk8L3RleHQ+PC9nPgogICAgICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxyZWN0IHg9IjUyOCIgeT0iMTUwIiB3aWR0aD0iMzM2IiBoZWlnaHQ9IjcxMiIgcng9IjQ0IiBmaWxsPSIjMjYyODJkIi8+CiAgICAgICAgPGNsaXBQYXRoIGlkPSJjIj48cmVjdCB4PSI1MzgiIHk9IjE2MCIgd2lkdGg9IjMxNiIgaGVpZ2h0PSI2OTIiIHJ4PSIzNiIvPjwvY2xpcFBhdGg+CiAgICAgICAgPGcgY2xpcC1wYXRoPSJ1cmwoI2MpIj48cmVjdCB4PSI1MzgiIHk9IjE2MCIgd2lkdGg9IjMxNiIgaGVpZ2h0PSI2OTIiIGZpbGw9InVybCgjc2NyKSIvPgogICAgICAgIDxwYXRoIGQ9Ik04NTAgMTgwQzcwMCAyNjAgNjIwIDMzMCA2NjAgNDcwYzM0IDEyMCAxNjAgMTMwIDE1MCAyNTAtOCA5Ni0xMjAgMTQwLTI3MiAxMzJ2LTY5MnoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9Ii4yOCIvPgogICAgICAgIDxwYXRoIGQ9Ik01NjAgODUwYzEyMC0zMCAxOTAtOTAgMTgwLTE5MC04LTg2LTExMC0xMTAtMTIwLTIwMC05LTgyIDYwLTE4MCAxODAtMjYwbDU0LTQwdjY5MnoiIGZpbGw9IiM0YjRhNjMiIG9wYWNpdHk9Ii4zNCIvPgogICAgICAgIDxwYXRoIGQ9Ik01MzggNzAwYzExMCAxMCAyMTAtNDAgMjQwLTEzMCAyNC03Mi0xMC0xNDAtNjAtMTkwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmMGQ1YzYiIHN0cm9rZS13aWR0aD0iNDYiIG9wYWNpdHk9Ii41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L2c+CiAgICAgICAgPGNpcmNsZSBjeD0iNjk2IiBjeT0iMTg4IiByPSI5IiBmaWxsPSIjMTAxMjE2Ii8+PGNpcmNsZSBjeD0iNjk2IiBjeT0iMTg4IiByPSI0IiBmaWxsPSIjMmQzYTRhIi8+PC9nPjwvc3ZnPg==",
            1273.02,
          ],
          [
            "Galaxy S26 Ultra Case",
            "Yellow · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2Y2ZDc0MyIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2UzYjgxYyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJzIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjZjZkNzQzIi8+PHN0b3Agb2Zmc2V0PSIwLjUwIiBzdG9wLWNvbG9yPSIjZTNiODFjIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjYzk5YTEwIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJzaCIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjE4IiBzdGREZXZpYXRpb249IjE4IiBmbG9vZC1jb2xvcj0iIzBmMTcyYSIgZmxvb2Qtb3BhY2l0eT0iMC4xOCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMjcwIiB5PSIxNzAiIHdpZHRoPSIzMDAiIGhlaWdodD0iNjYwIiByeD0iNTIiIGZpbGw9InVybCgjYikiLz4KICAgIDxyZWN0IHg9IjI5OCIgeT0iMTk4IiB3aWR0aD0iMTE4IiBoZWlnaHQ9IjExOCIgcng9IjM0IiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMTQiLz4KICAgIDxjaXJjbGUgY3g9IjMzNSIgY3k9IjIzNSIgcj0iMjciIGZpbGw9IiMxNDE3MWQiLz48Y2lyY2xlIGN4PSIzMzUiIGN5PSIyMzUiIHI9IjEzIiBmaWxsPSIjMmMzYTRjIi8+CiAgICA8Y2lyY2xlIGN4PSIzODIiIGN5PSIyODIiIHI9IjI3IiBmaWxsPSIjMTQxNzFkIi8+PGNpcmNsZSBjeD0iMzgyIiBjeT0iMjgyIiByPSIxMyIgZmlsbD0iIzJjM2E0YyIvPgogICAgPGNpcmNsZSBjeD0iMzgyIiBjeT0iMjI4IiByPSIxMCIgZmlsbD0iI2U5ZTJjOCIvPjwvZz4KICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxyZWN0IHg9IjUwMCIgeT0iMTYwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjY4MCIgcng9IjU0IiBmaWxsPSIjMTQxNzFkIi8+CiAgICA8Y2xpcFBhdGggaWQ9ImMiPjxyZWN0IHg9IjUxMiIgeT0iMTcyIiB3aWR0aD0iMjc2IiBoZWlnaHQ9IjY1NiIgcng9IjQ2Ii8+PC9jbGlwUGF0aD4KICAgIDxnIGNsaXAtcGF0aD0idXJsKCNjKSI+PHJlY3QgeD0iNTEyIiB5PSIxNzIiIHdpZHRoPSIyNzYiIGhlaWdodD0iNjU2IiBmaWxsPSJ1cmwoI3MpIi8+CiAgICA8cGF0aCBkPSJNNTEyIDU2MGM5MC03MCAxODAtNjAgMjc2LTEzMHYzOThINTEyeiIgZmlsbD0iIzBmMTcyYSIgb3BhY2l0eT0iLjMyIi8+CiAgICA8Y2lyY2xlIGN4PSI3MDAiIGN5PSIzODAiIHI9IjEwNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjIyIi8+PC9nPgogICAgPHJlY3QgeD0iNjAyIiB5PSIxOTIiIHdpZHRoPSI5NiIgaGVpZ2h0PSIyNCIgcng9IjEyIiBmaWxsPSIjMGIwZDExIi8+PC9nPjwvc3ZnPg==",
            39,
          ],
        ],
        steps: [
          ["Order placed", "18 December 2026 · 14:10", "done"],
          ["Confirmed", "18 December 2026 · 14:32", "done"],
          ["Packed", "19 December 2026 · 09:15", "done"],
          ["Shipped", "20 December 2026 · 16:40", "done"],
          ["Out for delivery", "Arrives tomorrow, 23 December 2026", "now"],
          ["Delivered", "", "todo"],
        ],
      },
      SO1031: {
        status: "Delivered",
        cls: "",
        placed: "2 December 2026",
        eta: "5 December 2026",
        courier: "Prime Express",
        pay: "Paid by card",
        address: "Home · Garden City, Cairo",
        total: 1175.02,
        items: [
          [
            "MacBook Air",
            "16 GB + 512 GB · Silver · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMWQ0ZWQ4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMzhiZGY4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkxhcHRvcDwvdGV4dD48L3N2Zz4=",
            1175.02,
          ],
        ],
        steps: [
          ["Order placed", "2 December 2026 · 12:05", "done"],
          ["Confirmed", "2 December 2026 · 12:20", "done"],
          ["Packed", "3 December 2026 · 10:00", "done"],
          ["Shipped", "3 December 2026 · 18:25", "done"],
          ["Out for delivery", "5 December 2026 · 09:10", "done"],
          ["Delivered", "5 December 2026 · 13:47", "done"],
        ],
      },
      SO1007: {
        status: "Delivered",
        cls: "",
        placed: "14 November 2026",
        eta: "17 November 2026",
        courier: "Prime Express",
        pay: "Cash on delivery",
        address: "Office · Smart Village, Giza",
        total: 1683,
        items: [
          [
            "Wireless Headphones",
            "Black · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMGY3NjZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjJjNTVlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPkhlYWRwaG9uZXM8L3RleHQ+PC9zdmc+",
            773,
          ],
          [
            "Smart Watch Ultra",
            "Gray · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjk3MzE2Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWY0NDQ0Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9InVybCgjZykiLz48cmVjdCB4PSIxOTAiIHk9IjI1MCIgd2lkdGg9IjQyMCIgaGVpZ2h0PSIyODAiIHJ4PSIyOCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwuOTIpIi8+PHJlY3QgeD0iMjI1IiB5PSIyODUiIHdpZHRoPSIzNTAiIGhlaWdodD0iMTgwIiByeD0iMTQiIGZpbGw9IiNkYmVhZmUiLz48Y2lyY2xlIGN4PSI0MDAiIGN5PSIzNzUiIHI9IjUyIiBmaWxsPSIjMWQ0ZWQ4IiBvcGFjaXR5PSIuODUiLz48cGF0aCBkPSJNMzMwIDUzMGgxNDBsMjggNDJIMzAyeiIgZmlsbD0iIzMzNDE1NSIvPjx0ZXh0IHg9IjQwMCIgeT0iNjQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDIiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiNmZmZmZmYiPlNtYXJ0IFdhdGNoPC90ZXh0Pjwvc3ZnPg==",
            910,
          ],
        ],
        steps: [
          ["Order placed", "14 November 2026 · 11:40", "done"],
          ["Confirmed", "14 November 2026 · 12:02", "done"],
          ["Packed", "15 November 2026 · 09:30", "done"],
          ["Shipped", "15 November 2026 · 17:15", "done"],
          ["Out for delivery", "17 November 2026 · 08:55", "done"],
          ["Delivered", "17 November 2026 · 12:20", "done"],
        ],
      },
      SO0998: {
        status: "Cancelled",
        cls: "cancelled",
        placed: "25 November 2026",
        eta: "",
        courier: "Prime Express",
        pay: "Refunded to wallet",
        address: "Home · Garden City, Cairo",
        total: 140,
        items: [
          [
            "Galaxy S26 Ultra Case",
            "Black · Qty 1",
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAwIiBoZWlnaHQ9IjEwMDAiIHZpZXdCb3g9IjAgMCAxMDAwIDEwMDAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMC4wMCIgc3RvcC1jb2xvcj0iI2Y2ZDc0MyIvPjxzdG9wIG9mZnNldD0iMS4wMCIgc3RvcC1jb2xvcj0iI2UzYjgxYyIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJzIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwLjAwIiBzdG9wLWNvbG9yPSIjZjZkNzQzIi8+PHN0b3Agb2Zmc2V0PSIwLjUwIiBzdG9wLWNvbG9yPSIjZTNiODFjIi8+PHN0b3Agb2Zmc2V0PSIxLjAwIiBzdG9wLWNvbG9yPSIjYzk5YTEwIi8+PC9saW5lYXJHcmFkaWVudD48ZmlsdGVyIGlkPSJzaCIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+PGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjE4IiBzdGREZXZpYXRpb249IjE4IiBmbG9vZC1jb2xvcj0iIzBmMTcyYSIgZmxvb2Qtb3BhY2l0eT0iMC4xOCIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwMCIgaGVpZ2h0PSIxMDAwIiBmaWxsPSIjZjNmNGY0Ii8+PGcgZmlsdGVyPSJ1cmwoI3NoKSI+PHJlY3QgeD0iMjcwIiB5PSIxNzAiIHdpZHRoPSIzMDAiIGhlaWdodD0iNjYwIiByeD0iNTIiIGZpbGw9InVybCgjYikiLz4KICAgIDxyZWN0IHg9IjI5OCIgeT0iMTk4IiB3aWR0aD0iMTE4IiBoZWlnaHQ9IjExOCIgcng9IjM0IiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIuMTQiLz4KICAgIDxjaXJjbGUgY3g9IjMzNSIgY3k9IjIzNSIgcj0iMjciIGZpbGw9IiMxNDE3MWQiLz48Y2lyY2xlIGN4PSIzMzUiIGN5PSIyMzUiIHI9IjEzIiBmaWxsPSIjMmMzYTRjIi8+CiAgICA8Y2lyY2xlIGN4PSIzODIiIGN5PSIyODIiIHI9IjI3IiBmaWxsPSIjMTQxNzFkIi8+PGNpcmNsZSBjeD0iMzgyIiBjeT0iMjgyIiByPSIxMyIgZmlsbD0iIzJjM2E0YyIvPgogICAgPGNpcmNsZSBjeD0iMzgyIiBjeT0iMjI4IiByPSIxMCIgZmlsbD0iI2U5ZTJjOCIvPjwvZz4KICAgIDxnIGZpbHRlcj0idXJsKCNzaCkiPjxyZWN0IHg9IjUwMCIgeT0iMTYwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjY4MCIgcng9IjU0IiBmaWxsPSIjMTQxNzFkIi8+CiAgICA8Y2xpcFBhdGggaWQ9ImMiPjxyZWN0IHg9IjUxMiIgeT0iMTcyIiB3aWR0aD0iMjc2IiBoZWlnaHQ9IjY1NiIgcng9IjQ2Ii8+PC9jbGlwUGF0aD4KICAgIDxnIGNsaXAtcGF0aD0idXJsKCNjKSI+PHJlY3QgeD0iNTEyIiB5PSIxNzIiIHdpZHRoPSIyNzYiIGhlaWdodD0iNjU2IiBmaWxsPSJ1cmwoI3MpIi8+CiAgICA8cGF0aCBkPSJNNTEyIDU2MGM5MC03MCAxODAtNjAgMjc2LTEzMHYzOThINTEyeiIgZmlsbD0iIzBmMTcyYSIgb3BhY2l0eT0iLjMyIi8+CiAgICA8Y2lyY2xlIGN4PSI3MDAiIGN5PSIzODAiIHI9IjEwNSIgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjIyIi8+PC9nPgogICAgPHJlY3QgeD0iNjAyIiB5PSIxOTIiIHdpZHRoPSI5NiIgaGVpZ2h0PSIyNCIgcng9IjEyIiBmaWxsPSIjMGIwZDExIi8+PC9nPjwvc3ZnPg==",
            140,
          ],
        ],
        steps: [
          ["Order placed", "25 November 2026 · 15:22", "done"],
          ["Cancelled", "26 November 2026 · Refunded to your wallet", "now"],
        ],
      },
    },
    u = n("[data-track-form]"),
    f = n("[data-track-result]"),
    q = (e) =>
      String(e || "")
        .replace(/\D/g, "")
        .replace(/^20/, "")
        .replace(/^0/, "");
  function x(e) {
    if (!f) return;
    let t = G[e];
    if (((f.hidden = !1), !t)) {
      f.innerHTML =
        '<div class="svc-banner warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 22 20H2Z"/><path d="M12 10v4.5M12 17.4h.01"/></svg><div><b>We could not find that order</b>Check the order number and mobile number, or contact support and we will find it for you.</div></div><a class="btn outline" href="#/contact">Contact support</a>';
      return;
    }
    let a = t.steps.filter((r) => r[2] === "done").length,
      s =
        t.status === "Cancelled" ? 100 : Math.round((a / t.steps.length) * 100);
    ((f.innerHTML =
      '<div class="account-card"><div class="order-head"><h2>Order #' +
      e +
      "</h2><small>" +
      t.placed +
      '</small><span class="status ' +
      t.cls +
      '">' +
      t.status +
      "</span></div>" +
      (t.eta
        ? '<p style="margin:.4rem 0 0"><b>Expected delivery: ' +
          t.eta +
          "</b></p>"
        : "") +
      '<div class="ac-progress"><i style="width:' +
      s +
      '%"></i></div><ol class="ac-timeline">' +
      t.steps
        .map(
          (r) =>
            '<li class="' +
            r[2] +
            '"><span class="ac-dot">' +
            (r[2] === "done"
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>'
              : "") +
            "</span><b>" +
            r[0] +
            "</b>" +
            (r[1] ? "<small>" + r[1] + "</small>" : "") +
            "</li>",
        )
        .join("") +
      "</ol>" +
      t.items
        .map(
          (r) =>
            '<div class="order-line"><img src="' +
            r[2] +
            '" alt=""><div><b>' +
            i(r[0]) +
            "</b><small>" +
            i(r[1]) +
            '</small></div><span class="price"><strong>' +
            m(r[3]) +
            "</strong></span></div>",
        )
        .join("") +
      '<div class="svc-facts"><div class="svc-fact"><small>Delivery address</small><b>' +
      i(t.address) +
      '</b></div><div class="svc-fact"><small>Courier</small><b>' +
      i(t.courier) +
      '</b></div><div class="svc-fact"><small>Payment</small><b>' +
      i(t.pay) +
      '</b></div></div><div class="order-foot"><a class="btn small outline" href="#/contact">Need help?</a><a class="btn small outline" href="#/invoices">View invoice</a><a class="btn small outline" href="#/shop">Buy again</a><span class="order-total">Total <b>' +
      m(t.total) +
      "</b></span></div></div>"),
      f.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }
  (u?.addEventListener("submit", (e) => {
    e.preventDefault();
    let t = u.order.value
        .trim()
        .toUpperCase()
        .replace(/^#/, "")
        .replace(/\s+/g, ""),
      a = q(u.mobile.value);
    if (!t) {
      u.order.focus();
      return;
    }
    if (a !== "1000000000") {
      x("");
      return;
    }
    x(t);
  }),
    o("[data-track-example]").forEach((e) =>
      e.addEventListener("click", () => {
        if (u)
          ((u.order.value = e.dataset.trackExample),
            (u.mobile.value = "0100 000 0000"));
        x(e.dataset.trackExample);
      }),
    ));
  let D = o("[data-order-card]"),
    O = "all";
  function T() {
    let e = (n("[data-order-search]")?.value || "").trim().toLowerCase(),
      t = 0;
    D.forEach((r) => {
      let l =
        (O === "all" || r.dataset.status === O) &&
        (!e || (r.dataset.search || "").includes(e));
      if (((r.hidden = !l), l)) t++;
    });
    let a = n("[data-orders-empty]");
    if (a) a.hidden = t > 0;
    let s = n("[data-orders-count]");
    if (s) s.textContent = "Showing " + t + " of " + D.length + " orders";
  }
  if (
    (o("[data-order-filter]").forEach((e) =>
      e.addEventListener("click", () => {
        ((O = e.dataset.orderFilter),
          o("[data-order-filter]").forEach((t) =>
            t.classList.toggle("active", t === e),
          ),
          T());
      }),
    ),
    n("[data-order-search]")?.addEventListener("input", T),
    D.length)
  )
    T();
  let c = 1250,
    A = 340;
  function H() {
    (o("[data-points-balance]").forEach(
      (a) => (a.textContent = c.toLocaleString("en-US")),
    ),
      o("[data-points-value]").forEach(
        (a) =>
          (a.textContent = "Worth " + m(c).replace(".00", "") + " at checkout"),
      ),
      o("[data-wallet-balance]").forEach((a) => (a.textContent = m(A))));
    let e = n("[data-convert-range]"),
      t = n("[data-convert-number]");
    if (e) {
      if (((e.max = c), +e.value > c)) e.value = c;
    }
    if (t) {
      if (((t.max = c), +t.value > c)) t.value = c;
    }
  }
  let y = n("[data-convert-range]"),
    b = n("[data-convert-number]");
  (y?.addEventListener("input", () => {
    if (b) b.value = y.value;
  }),
    b?.addEventListener("input", () => {
      if (y) y.value = b.value;
    }),
    n("[data-convert-btn]")?.addEventListener("click", () => {
      let e = Math.floor(Number(b?.value || 0)),
        t = n("[data-convert-note]");
      if (!e || e < 1 || e > c) {
        if (t)
          ((t.textContent =
            "Enter an amount between 1 and " +
            c.toLocaleString("en-US") +
            " points."),
            t.classList.add("show"));
        return;
      }
      ((c -= e), (A += e), H());
      let a = d(new Date().toISOString().slice(0, 10));
      if (
        (n("[data-points-history]")?.insertAdjacentHTML(
          "afterbegin",
          '<div class="ac-row"><div class="ac-row-main"><b>Converted to wallet</b><small>' +
            a +
            '</small></div><span class="ac-minus">-' +
            e.toLocaleString("en-US") +
            "</span></div>",
        ),
        n("[data-wallet-history]")?.insertAdjacentHTML(
          "afterbegin",
          '<div class="ac-row"><div class="ac-row-main"><b>Points converted</b><small>' +
            a +
            " · " +
            e.toLocaleString("en-US") +
            ' points</small></div><span class="ac-plus">' +
            m(e) +
            "</span></div>",
        ),
        t)
      )
        ((t.textContent =
          "Converted " +
          e.toLocaleString("en-US") +
          " points. Wallet balance is now " +
          m(A) +
          "."),
          t.classList.add("show"));
    }),
    H());
  function M() {
    let e = o("[data-alert-row]"),
      t = e.filter(
        (r) =>
          r
            .querySelector("[data-alert-switch]")
            ?.getAttribute("aria-checked") === "true",
      ).length,
      a = n("[data-alerts-count]");
    if (a) a.textContent = t + " active";
    let s = n("[data-alerts-empty]");
    if (s) s.hidden = e.length > 0;
  }
  (o("[data-alert-switch]").forEach((e) =>
    e.addEventListener("click", () => {
      (e.setAttribute(
        "aria-checked",
        e.getAttribute("aria-checked") !== "true" ? "true" : "false",
      ),
        M());
    }),
  ),
    o("[data-alert-delete]").forEach((e) =>
      e.addEventListener("click", () => {
        (e.closest("[data-alert-row]")?.remove(), M());
      }),
    ),
    M());
  function W() {
    let e = o("[data-notif-list] [data-unread-dot]").length;
    (o("[data-notif-count]").forEach(
      (t) => (t.textContent = e ? e + " unread" : "All read"),
    ),
      o("[data-notif-badge]").forEach((t) => {
        ((t.textContent = e), (t.hidden = !e));
      }));
  }
  (o("[data-notif-item]").forEach((e) => {
    let t = () => {
      (e.classList.add("read"),
        e.querySelector("[data-unread-dot]")?.remove(),
        W());
    };
    (e.addEventListener("click", t),
      e.addEventListener("keydown", (a) => {
        if (a.key === "Enter" || a.key === " ") (a.preventDefault(), t());
      }));
  }),
    n("[data-notif-read-all]")?.addEventListener("click", () => {
      (o("[data-notif-item]").forEach((e) => {
        (e.classList.add("read"),
          e.querySelector("[data-unread-dot]")?.remove());
      }),
        W());
    }),
    o("[data-pref-switch]").forEach((e) =>
      e.addEventListener("click", () => {
        (e.setAttribute(
          "aria-checked",
          e.getAttribute("aria-checked") !== "true" ? "true" : "false",
        ),
          n("[data-pref-note]")?.classList.add("show"));
      }),
    ),
    W(),
    o("[data-warranty-left]").forEach((e) => {
      let t = C(e.dataset.ends);
      e.textContent =
        t >= 0
          ? t + " days left of 1-year warranty"
          : "Warranty ended on " + d(e.dataset.ends);
    }));
  let w = n("[data-register-warranty]");
  (w?.addEventListener("submit", (e) => {
    e.preventDefault();
    let t = w.querySelector("[data-form-note]"),
      a = B(w.serial.value),
      s = (V) => {
        if (t) ((t.textContent = V), t.classList.add("show"));
      };
    if (!a) {
      s(
        "Serial not found. Check the number, or contact support with a photo of the label.",
      );
      return;
    }
    let r = N(a);
    if (n('[data-registered-serial="' + r + '"]')) {
      s("This product is already registered to your account.");
      return;
    }
    a.registered = !0;
    let l = C(a.ends),
      v = l >= 0;
    (n("[data-warranty-list]")?.insertAdjacentHTML(
      "afterbegin",
      '<article class="account-card ac-warranty-card" data-registered-serial="' +
        i(r) +
        '"><div class="order-head"><h2>' +
        i(a.product) +
        '</h2><span class="status ' +
        (v ? "active" : "expired") +
        '">' +
        (v ? "Warranty active" : "Warranty expired") +
        '</span></div><div class="order-line"><img src="' +
        a.img +
        '" alt=""><div><b>Serial ' +
        i(r) +
        "</b><small>Bought " +
        d(a.bought) +
        " · Order #" +
        i(a.order) +
        '</small></div><span class="price"><strong>Ends ' +
        d(a.ends) +
        '</strong></span></div><div class="order-foot"><a class="btn small outline" href="#/contact">Request service</a><button type="button" class="btn small outline" data-warranty-card="' +
        i(a.product) +
        "|" +
        i(r) +
        "|" +
        d(a.ends) +
        '">Download warranty card</button></div></article>',
    ),
      s("Product registered. We will remind you before the warranty ends."),
      w.reset());
  }),
    o("[data-stars]").forEach((e) => {
      let t = 0;
      for (let a = 1; a <= 5; a++) {
        let s = document.createElement("button");
        ((s.type = "button"),
          (s.textContent = "★"),
          s.setAttribute("aria-label", a + " stars"),
          s.addEventListener("click", () => {
            ((t = a),
              (e.dataset.rating = a),
              [...e.children].forEach((r, l) =>
                r.classList.toggle("on", l < a),
              ));
          }),
          e.appendChild(s));
      }
    }));
  function R() {
    let e = o("[data-review-form]").length,
      t = n("[data-awaiting-count]");
    if (t) t.textContent = e === 1 ? "1 product" : e + " products";
    let a = n("[data-awaiting-empty]");
    if (a) a.hidden = e > 0;
  }
  (o("[data-review-submit]").forEach((e) =>
    e.addEventListener("click", () => {
      let t = e.closest("[data-review-form]"),
        a = Number(t?.querySelector("[data-stars]")?.dataset.rating || 0),
        s = n("[data-review-note]");
      if (!a) {
        if (s)
          ((s.textContent = "Pick a star rating first."),
            s.classList.add("show"));
        return;
      }
      let r = t.querySelector("textarea")?.value.trim(),
        l = t.querySelector("img")?.getAttribute("src") || "",
        v = d(new Date().toISOString().slice(0, 10));
      if (
        (n("[data-my-reviews]")?.insertAdjacentHTML(
          "afterbegin",
          '<div class="ac-row" data-my-review><img src="' +
            i(l) +
            '" alt=""><div class="ac-row-main"><b>' +
            i(e.dataset.reviewSubmit) +
            '</b><span class="ac-stars-static" aria-label="Rated ' +
            a +
            ' out of 5">' +
            "★★★★★".slice(0, a) +
            "☆☆☆☆☆".slice(0, 5 - a) +
            "</span>" +
            (r ? "<small>" + i(r) + "</small>" : "") +
            "<small>" +
            v +
            " · Just published</small></div>" +
            '<button type="button" class="ac-icon-btn" data-review-delete aria-label="Delete review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7"/></svg></button></div>',
        ),
        t.remove(),
        R(),
        s)
      )
        ((s.textContent = "Review published. Thank you!"),
          s.classList.add("show"));
    }),
  ),
    document.addEventListener("click", (e) => {
      let t = e.target.closest("[data-review-delete]");
      if (t) t.closest("[data-my-review]")?.remove();
    }),
    R());
  function k() {
    let e = document.documentElement.lang === "ar";
    o("[data-lang-pick]").forEach((a) =>
      a.classList.toggle("active", (a.dataset.langPick === "العربية") === e),
    );
    let t = document.documentElement.getAttribute("data-theme") === "dark";
    o("[data-theme-pick]").forEach((a) =>
      a.classList.toggle("active", (a.dataset.themePick === "dark") === t),
    );
  }
  (o("[data-lang-pick]").forEach((e) =>
    e.addEventListener("click", () => {
      (o(".utility .dropdown-menu a")
        .find((t) => t.textContent.trim() === e.dataset.langPick)
        ?.click(),
        setTimeout(k, 50));
    }),
  ),
    o("[data-theme-pick]").forEach((e) =>
      e.addEventListener("click", () => {
        let t = document.documentElement.getAttribute("data-theme") === "dark";
        if ((e.dataset.themePick === "dark") !== t)
          n("[data-theme-toggle]")?.click();
        setTimeout(k, 50);
      }),
    ),
    new MutationObserver(k).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["lang", "data-theme"],
    }),
    k());
  let S = "",
    E = "",
    L = n("[data-address-form]");
  (L?.addEventListener("input", () => {
    ((S = L.governorate?.value || ""), (E = L.landmark?.value.trim() || ""));
  }),
    n("[data-pin-location]")?.addEventListener("click", () => {
      let e = n("[data-pin-note]");
      if (e)
        ((e.textContent =
          "Location pinned for this session. The courier will see the pin with this address."),
          e.classList.add("show"));
    }),
    L?.addEventListener("submit", () => {
      let e = o("[data-address-grid] .address-card"),
        a = e[e.length - 1]?.querySelector("p");
      if (a && (S || E))
        a.insertAdjacentHTML(
          "beforeend",
          "<br>" + i([S, E].filter(Boolean).join(" · ")),
        );
      ((S = ""), (E = ""));
    }));
})();
