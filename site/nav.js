/* the active link always carries the dot: while the contact blades are out, that is "Say hello" */
(function () {
  var was = false;
  function links() { return [].slice.call(document.querySelectorAll(".head-nav a[data-nav]")); }
  function sync() {
    var open = !!document.querySelector(".kc"), L = links(); if (!L.length) return;
    var contact = L.filter(function (a) { return a.dataset.nav === "contact"; })[0]; if (!contact) return;
    if (open && !was) { was = true; L.forEach(function (a) { a.removeAttribute("aria-current"); }); contact.setAttribute("aria-current", "page"); }
    else if (!open && was) { was = false; var v = document.body.dataset.view || "work"; contact.removeAttribute("aria-current");
      var t = L.filter(function (a) { return a.dataset.nav === v; })[0] || L.filter(function (a) { return a.dataset.nav === "work"; })[0]; if (t) t.setAttribute("aria-current", "page"); }
  }
  new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("hashchange", function () { setTimeout(sync, 50); });
})();

/* hover on the header blades (Mail. Phone. LinkedIn. Instagram.): the word tips like a blade, its dot swells */
(function () {
  function wrap(b) {
    if (b._kt) return; b._kt = 1; var d = b.querySelector(".kd"); if (!d || !b.textContent.trim()) return;
    var t = document.createElement("span"); t.className = "kt";
    while (b.firstChild && b.firstChild !== d) t.append(b.firstChild);
    b.insertBefore(t, d);
  }
  function scan() { [].slice.call(document.querySelectorAll(".kx .kb")).forEach(wrap); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

/* the footer of the home page: one new line of copy, contacts as small rows */
(function () {
  var COPY = "I love working with brands that stand for something, organisations that make a difference and agencies that share my curiosity for good ideas. And I’m always happy to meet other curious human beings over tea or beer.";
  function scan() {
    [].slice.call(document.querySelectorAll(".fx nav a")).forEach(function (a, i) { a.style.setProperty("--i", i); });
    var p = document.querySelector(".fx .copy p"); if (p && !p._c) { p._c = 1; p.textContent = COPY; }
  }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true }); scan();
})();

/* footer headline: "Untitled." turns through creative products; no more words on click */
(function () {
  var W = ["Untitled.", "Campaign.", "Sticker.", "Brand Identity.", "Film.", "Postcard.", "Website.", "Packaging.", "Game.", "Logo.", "Magazine.", "Activation.", "Animation.", "Name.", "Poster.", "Interactive Story.", "Rebrand.", "Invitation.", "Key Visual.", "Book."], i = 0;
  var rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".fx") && !e.target.closest("a,button")) e.stopPropagation(); }, true);
  /* long words shrink to fit the width; short ones keep the full size */
  function fit(h) { h.style.fontSize = ""; if (!document.querySelector(".ink.full")) return; var m = h.parentNode.clientWidth * .92; if (m > 200 && h.scrollWidth > m) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * m / h.scrollWidth) + "px"; }
  addEventListener("resize", function () { var h = document.querySelector(".fx h2"); if (h) fit(h); });
  function init(h) {
    if (h._w) return; h._w = 1; if (rm) return;
    h.style.willChange = "opacity";
    setInterval(function () {
      if (document.hidden) return; if (!document.querySelector(".ink.full")) { h.style.fontSize = ""; return; } if (!h.offsetWidth) return;
      i = (i + 1) % W.length;
      /* hard cut: the next word simply replaces the last */
      h.textContent = W[i]; fit(h);
    }, 1300);
  }
  function scan() { var h = document.querySelector(".fx h2"); if (h) init(h); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true }); scan();
})();

/* hovering the contact rows no longer changes the headline above */
["pointerenter", "pointerleave", "focus", "blur"].forEach(function (t) {
  document.addEventListener(t, function (e) { if (e.target && e.target.closest && e.target.closest(".fx a") && !e.target.closest(".head")) e.stopImmediatePropagation(); }, true);
});

/* "Say hello": only the contact table drops in under the header (no footer, no scrolling) */
(function () {
  var panel = null, prev = [], rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function rows() {
    var C = (window.SITE && window.SITE.contact) || [];
    return C.map(function (c, i) {
      var a = document.createElement("a"); a.href = c.href || "#"; a.style.setProperty("--i", i);
      if (/^http/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; }
      var b = document.createElement("b"); b.textContent = c.label;
      var s = document.createElement("small"); s.textContent = c.label === "LinkedIn" ? (window.SITE.name || "Stephanie L\u00fcscher") : c.value;
      a.append(b, s); return a;
    });
  }
  function link() { return document.querySelector('.head-nav a[data-nav="contact"]'); }
  function open() {
    if (panel) return;
    var head = document.querySelector(".head"), top = head ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    panel = document.createElement("div"); panel.className = "hello"; panel.setAttribute("role", "region"); panel.setAttribute("aria-label", "Contact");
    panel.style.top = top + "px";
    rows().forEach(function (a) { panel.append(a); });
    document.body.append(panel);
    var l = link(); if (l) { l.setAttribute("aria-expanded", "true"); prev = [].slice.call(document.querySelectorAll(".head-nav a[aria-current]")); prev.forEach(function (a) { a.removeAttribute("aria-current"); }); l.setAttribute("aria-current", "page"); }
    document.body.classList.add("hello-on");
    requestAnimationFrame(function () { requestAnimationFrame(function () { panel && panel.classList.add("in"); }); });
  }
  function close() {
    if (!panel) return; var p = panel; panel = null; p.classList.remove("in");
    var l = link(); if (l) { l.setAttribute("aria-expanded", "false"); l.removeAttribute("aria-current"); var v = document.body.dataset.view || "work", t = prev.filter(function (a) { return a !== l; });
      if (!t.length) t = [].slice.call(document.querySelectorAll('.head-nav a[data-nav="' + v + '"]')); if (!t.length) t = [].slice.call(document.querySelectorAll('.head-nav a[data-nav="work"]')); t.forEach(function (a) { a.setAttribute("aria-current", "page"); }); prev = []; }
    document.body.classList.remove("hello-on");
    setTimeout(function () { p.remove(); }, rm ? 0 : 450);
  }
  window.HELLO = { open: open, close: close, isOpen: function () { return !!panel; } };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  addEventListener("resize", function () { if (panel) { var h = document.querySelector(".head"); panel.style.top = (h ? h.getBoundingClientRect().bottom : 0) + "px"; } });
})();

/* the same word cycle in the footer at the end of "Who's this?" (only while it is on screen) */
(function () {
  var W = ["Untitled.", "Campaign.", "Sticker.", "Brand Identity.", "Film.", "Postcard.", "Website.", "Packaging.", "Game.", "Logo.", "Magazine.", "Activation.", "Animation.", "Name.", "Poster.", "Interactive Story.", "Rebrand.", "Invitation.", "Key Visual.", "Book."], i = 0;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  function fit(h) { h.style.fontSize = ""; var m = h.parentNode.clientWidth * .92; if (m > 200 && h.scrollWidth > m) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * m / h.scrollWidth) + "px"; }
  setInterval(function () {
    var h = document.querySelector(".abt-ft2 h2"); if (!h || document.hidden) return;
    var r = h.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    i = (i + 1) % W.length; h.textContent = W[i]; fit(h);
  }, 1300);
})();

/* Who's this?: the line under the header is the progress bar */
(function () {
  var raf = 0;
  function upd() {
    raf = 0;
    var b = document.body; if (b.dataset.view !== "about") { b.style.removeProperty("--aprog"); return; }
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    b.style.setProperty("--aprog", p.toFixed(4));
  }
  function req() { if (!raf) raf = requestAnimationFrame(upd); }
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); addEventListener("hashchange", function () { setTimeout(req, 60); });
  new MutationObserver(req).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });
  req();
})();
