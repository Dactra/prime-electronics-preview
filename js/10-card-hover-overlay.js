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

/* Product page completion 2026-12-28 — trial preview data only */
(function(){
 function egp(root){(root||document).querySelectorAll('.pd-page .pd-price,.pd-page .pd-sticky,.pd-page .pd-peek-price,.pd-page .pd-rel-price').forEach(function(el){
  el.querySelectorAll('strong,del,span').forEach(function(n){if(n.children.length)return;var t=n.textContent.trim();var m=t.match(/^([\d,]+\.\d{2})\s*EGP$/);if(m)n.textContent='EGP '+m[1];});
 });}
 function works(){document.querySelectorAll('.pd-page').forEach(function(p){
  if(p.querySelector('.pd-works'))return;
  var anchor=p.querySelector('.pd-links')||p.querySelector('.pd-buy');
  if(!anchor)return;
  var d=document.createElement('div');d.className='pd-works';
  d.innerHTML='<b>Works with</b><span>Mobile app</span><span>Voice control</span><span>1-year warranty</span><span>30-day returns</span>';
  anchor.parentNode.insertBefore(d,anchor);
 });}
 function carousel(){document.querySelectorAll('.pd-related').forEach(function(sec){
  sec.querySelectorAll('.pd-rel-grid').forEach(function(g){
   if(g.dataset.carousel)return;g.dataset.carousel='1';
   var nav=document.createElement('div');nav.className='pd-rel-nav';
   nav.innerHTML='<button type="button" aria-label="Previous related">‹</button><button type="button" aria-label="Next related">›</button>';
   g.parentNode.insertBefore(nav,g);
   nav.children[0].onclick=function(){g.scrollBy({left:-g.clientWidth*.8,behavior:'smooth'});};
   nav.children[1].onclick=function(){g.scrollBy({left:g.clientWidth*.8,behavior:'smooth'});};
  });
 });}
 function enter(){var p=document.querySelector('.pd-page:not([hidden])');if(!p)return;p.classList.remove('pd-enter');void p.offsetWidth;p.classList.add('pd-enter');egp(p);}
 function init(){works();carousel();egp(document);}
 document.addEventListener('DOMContentLoaded',init);
 window.addEventListener('hashchange',function(){setTimeout(function(){init();enter();},30);});
 setTimeout(init,300);
})();
