
(function () {
  var App = window.App = window.App || {};
  var KEY = "xh2", WORDS = [["Creative AI", -98], ["Campaigns & Content", -62], ["Graphic Design", -26], ["Brand & Visual Identity", 18], ["Art Direction", 52], ["Creative Direction", 80]];
  var REST = { a: -4, b: 3 };
  var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var clamp = function (v, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v)); };
  var ease = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var back = function (t) { var c = 1.70158, d = c + 1; return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  var hero, fly, bl = [], dotEl, fdot, hint, wEls = [], G = {}, mx = -999, my = -999, fh = 0, t0 = 0, raf = 0, on = false, done = false;
  function seen() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function mark() { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }
  function wordRect(tn, a, b) { var r = document.createRange(); r.setStart(tn, a); r.setEnd(tn, b); return r.getBoundingClientRect(); }

  function layout() {
    var head = document.querySelector(".head"), hn = document.querySelector('.head-name [data-site="name"]'), hd = document.querySelector(".head-name .dot");
    if (!head || !hn || !hn.firstChild) return;
    var vw = innerWidth, vh = innerHeight, headH = head.offsetHeight, stageH = vh - headH;
    var hr = hn.getBoundingClientRect(), hdr = hd ? hd.getBoundingClientRect() : { left: 24, top: 22, width: 12, height: 12 };
    var hfs = parseFloat(getComputedStyle(hn).fontSize) || 21, tn = hn.firstChild, ra = wordRect(tn, 0, 9), rb = wordRect(tn, 10, 17);
    document.documentElement.style.setProperty("--xh-head", headH + "px");
    hero.querySelector(".xh-st").style.height = stageH + "px";
    G.range = Math.round(vh * 1.15); hero.style.height = stageH + G.range + "px";
    bl.forEach(function (b) { b.in.style.fontSize = "100px"; });
    var wm = Math.max(bl[0].in.offsetWidth, bl[1].in.offsetWidth) / 100 + .3, left = Math.max(hr.left, 16);
    var fs0 = Math.min((vw - left * 2) / wm, stageH * (vw > 699 ? .2 : .13), 210);
    var pivX = left + fs0 * .09, pivY = headH + stageH * (vw > 699 ? .3 : .22);
    G.fs0 = fs0; G.hfs = hfs; G.s = hfs / fs0; G.pivX = pivX; G.pivY = pivY;
    bl.forEach(function (b, i) {
      b.in.style.fontSize = fs0 + "px"; b.el.style.fontSize = fs0 + "px";
      b.x0 = pivX + fs0 * .26; b.y0 = i ? pivY + fs0 * .1 : pivY - fs0 * .86;
      b.x1 = (i ? rb : ra).left; b.y1 = hr.top + hr.height / 2 - hfs / 2;
      b.in.style.transformOrigin = (-fs0 * .26) + "px " + (i ? -fs0 * .1 : fs0 * .86) + "px";
    });
    G.dotS0 = fs0 * .18 / 22; G.hds = (hdr.width || 12) / 22; G.hdx = hdr.left + hdr.width / 2; G.hdy = hdr.top + hdr.height / 2;
    G.px = vw * (vw > 699 ? .7 : .56); G.py = headH + stageH * (vw > 699 ? .88 : .8);
    var fs = clamp(vw * .021, 15, 32); fly.style.setProperty("--xh-fs", fs + "px");
    wEls.forEach(function (w, i) { w.style.padding = WORDS[i][1] > 0 ? "0 0 0 " + fs * .75 + "px" : "0 " + fs * .75 + "px 0 0"; w.wid = w.offsetWidth; w.style.marginTop = -fs / 2 + "px"; w.style.transformOrigin = WORDS[i][1] > 0 ? "0 50%" : "100% 50%"; });
    hint.style.left = left + "px"; hint.style.top = headH + stageH - 52 + "px";
  }

  function render(now) {
    var p = clamp(scrollY / G.range), el = now - t0;
    var fs = clamp(p / .35), dx = mx - G.px, dy = my - G.py, d = Math.sqrt(dx * dx + dy * dy);
    var ft = (p < .02 && !reduced) ? clamp(1 - (d - 70) / 170) : 0; fh += (ft - fh) * .14;
    var nameT = ease(clamp((p - .08) / .78)), dotT = nameT, bX = ease(clamp((p - .08) / .5)), bY = ease(clamp((p - .32) / .56));
    /* the two blades: fold in at the start, then close into the header name as you scroll */
    bl.forEach(function (b, i) {
      var intro = reduced ? 0 : 1 - back(clamp((el - 250 - i * 220) / 900));
      var a = (i ? 90 : -90) * intro + (i ? REST.b : REST.a) * (1 - nameT);
      b.in.style.transform = "rotate(" + a + "deg)";
      b.in.style.opacity = reduced || el > 250 + i * 220 + 8 ? 1 : 0;
      var tx = i ? bX : nameT, ty = i ? bY : nameT, x = b.x0 + (b.x1 - b.x0) * tx, y = b.y0 + (b.y1 - b.y0) * ty, s = 1 + (G.s - 1) * ty;
      b.el.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
    });
    var ds = reduced ? 1 : back(clamp(el / 380)), k = G.dotS0 + (G.hds - G.dotS0) * dotT;
    dotEl.style.transform = "translate(" + (G.pivX + (G.hdx - G.pivX) * dotT) + "px," + (G.pivY + (G.hdy - G.pivY) * dotT) + "px) scale(" + ds * k + ")";
    /* the fan of disciplines around its own dot */
    var introEnd = 700 + 90 * 6 + 1000, introDone = reduced || el > introEnd;
    wEls.forEach(function (w, i) {
      var th = WORDS[i][1], intro = reduced ? 0 : 1 - back(clamp((el - 700 - i * 90) / 950));
      var fold = clamp(clamp(Math.max(fs, fh), 0, 1) + intro, -.12, 1), a = th * (1 - fold);
      if (introDone && p < .02) a += Math.sin(now / 1100 + i * 1.3) * 1.1;
      var rot = th > 0 ? -90 + a : 90 + a, op = 1 - clamp((fold - .5) / .4);
      w.style.opacity = op; w.style.visibility = op <= .01 ? "hidden" : "visible";
      w.style.transform = "translate(" + (th > 0 ? G.px : G.px - w.wid) + "px," + G.py + "px) rotate(" + rot + "deg)";
    });
    var fo = 1 - clamp((p - .2) / .15), fsc = (reduced ? 1 : back(clamp((el - 650) / 380))) * (1 - clamp((p - .25) / .15) * .6);
    fdot.style.opacity = fo; fdot.style.transform = "translate(" + G.px + "px," + G.py + "px) scale(" + fsc + ")";
    hint.style.opacity = 1 - clamp(p / .06); hint.style.visibility = p > .06 ? "hidden" : "visible";
    var gone = p >= .999;
    if (gone !== done) { done = gone; fly.style.display = gone ? "none" : ""; document.body.classList.toggle("xh-on", !gone); if (gone) mark(); }
    return !introDone || p < .02 || Math.abs(ft - fh) > .004;
  }
  function loop(now) { raf = 0; if (!on) return; if (render(now)) raf = requestAnimationFrame(loop); }
  function kick() { if (on && !raf) raf = requestAnimationFrame(loop); }

  function build() {
    var V = document.getElementById("view-work"); if (!V || hero) return;
    hero = document.createElement("section"); hero.id = "x-hero"; hero.setAttribute("aria-hidden", "true");
    hero.innerHTML = '<div class="xh-st"></div>'; V.insertBefore(hero, V.firstChild);
    fly = document.createElement("div"); fly.id = "x-fly"; fly.setAttribute("aria-hidden", "true");
    bl = ["Stephanie", "Lüscher"].map(function (t) { var e = document.createElement("div"); e.className = "xh-bl"; var i = document.createElement("span"); i.className = "in"; i.textContent = t; e.append(i); fly.append(e); return { el: e, in: i }; });
    fdot = document.createElement("i"); fdot.className = "xh-fd"; fly.append(fdot);
    WORDS.forEach(function (w) { var e = document.createElement("span"); e.className = "xh-w"; e.textContent = w[0]; fly.append(e); wEls.push(e); });
    dotEl = document.createElement("i"); dotEl.className = "xh-dot"; fly.append(dotEl);
    hint = document.createElement("button"); hint.type = "button"; hint.className = "xh-hint"; hint.innerHTML = "<i></i>Scroll"; fly.append(hint);
    document.body.append(fly);
    hint.addEventListener("click", function () { scrollTo({ top: G.range + 2, behavior: reduced ? "auto" : "smooth" }); });
    fdot.style.pointerEvents = "auto"; fdot.style.cursor = "pointer";
    fdot.addEventListener("click", function () { fh = fh < .5 ? 1 : 0; kick(); });
    addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; mx = e.clientX; my = e.clientY; kick(); }, { passive: true });
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", function () { if (on) { layout(); kick(); } });
    document.body.classList.add("xh-on"); on = true; done = false; t0 = performance.now();
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { layout(); kick(); });
    layout(); kick();
  }
  function remove() { on = false; if (hero) hero.remove(); if (fly) fly.remove(); hero = fly = null; wEls = []; bl = []; document.body.classList.remove("xh-on"); }
  function start(force) {
    var vv = "zoom"; try { vv = sessionStorage.getItem("xhv") || "zoom"; } catch (e) {}
    if ((vv === "handle" || vv === "zoom") && !force) return;
    var h = location.hash.replace(/^#\/?/, "");
    if (!force && ((h && h !== "work") || seen() || /nointro/.test(location.search) || reduced)) return;
    build();
  }
  App.hero = { replay: function () { try { sessionStorage.removeItem(KEY); } catch (e) {} remove(); scrollTo(0, 0); location.hash = "#work"; start(true); } };
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".head-name .dot") && scrollY < 4) { e.preventDefault(); App.hero.replay(); } }, true);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { start(false); }); else start(false);
})();

;

(function () {
  var App = window.App = window.App || {};
  var NS = "http://www.w3.org/2000/svg";
  var clamp = function (v, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v)); };
  var ease = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var back = function (t) { var c = 1.70158, d = c + 1; return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function s(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  var CH = [
    { sc: 0, d: "Pocket-sized creative department.", p: "I’m Stephanie and work between Amsterdam and Zurich. I’m a Designer when making, an Art Director when shaping and a Creative Director when leading." },
    { sc: 1, d: "I turn complicated things into simple ideas, and simple ideas into things people see, understand and remember.", p: "Sometimes that becomes a campaign. Sometimes an identity, a film, a visual world, or something else entirely." },
    { sc: 2, d: "For clients small and big.", p: "And projects that have a habit of changing size along the way." },
    { sc: 3, d: "Small when small is smarter. Big when the idea needs it.", p: "I like big ideas, minus the big setup. I work independently, but not necessarily alone. I start with what the project needs, then bring in the right people. Copywriter, strategist, photographer, filmmaker, developer, illustrator, stylist, sound designer. Different tools for different jobs." },
    { sc: 4, d: "Sometimes it takes ten people. Sometimes one good brain and a laptop will do." },
    { sc: 5, d: "The idea decides the size.", p: "One creative lead from first thought to final result. With a collective that can grow, shrink and shapeshift around the project." },
    { sc: 6, d: "Basically, a creative Swiss pocket knife." },
    { sc: 6, d: "Small talk. Preferably about big things.", p: "No brief too big. No idea too small. Not everything needs a name, a plan or a purpose just yet. Sometimes a good conversation is enough to get things started.", links: true }
  ];
  var STATIONS = ["Thinks strategically", "Develops the idea", "Shapes the visual world", "Stays close to the making"];

  var scenes, chEls, stage, about, rafP = 0, act = -1, fanState = { hv: -1 };

  function covers() {
    var l = (window.PROJECTS || []).map(function (p) { return p.cover && p.cover.src; }).filter(function (x) { return x && x.indexOf("data:image/jpeg") === 0; });
    return l.length ? l : [];
  }

  /* ---------- scenes: each has el, and update(q, t) */
  function sPortrait() {
    var root = h("div", "ab2-sc"), d = h("div", "dotimg"), img = h("img"); img.src = "portrait.jpg"; img.alt = ""; d.append(img); root.append(d);
    return { el: root, update: function (q) { d.style.transform = "scale(" + (reduced ? 1 : lerp(.9, 1.04, ease(clamp(q * 1.3)))) + ")"; } };
  }
  function sSimplify() {
    var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg);
    var cov = covers(), uid = "ab2c" + Math.floor(Math.random() * 1e6);
    var defs = s("defs", {}, svg), cp = s("clipPath", { id: uid }, defs), cc = s("circle", { cx: 300, cy: 300, r: 0 }, cp);
    var dots = [];
    for (var i = 0; i < 36; i++) { var gx = 300 + ((i % 6) - 2.5) * 78, gy = 300 + (Math.floor(i / 6) - 2.5) * 78; dots.push({ gx: gx, gy: gy, e: s("circle", { r: 16, cx: gx, cy: gy, fill: "#000" }, svg) }); }
    var big = s("circle", { cx: 300, cy: 300, r: 0, fill: "#000" }, svg);
    var img = s("image", { x: 90, y: 90, width: 420, height: 420, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#" + uid + ")", opacity: 0 }, svg);
    return { el: root, update: function (q) {
      var m = ease(clamp((q - .1) / .45)), R = 200 * ease(clamp((q - .4) / .35));
      dots.forEach(function (d, i) { var dl = i / 36 * .25, mm = ease(clamp((q - .1 - dl * .5) / .4)); d.e.setAttribute("cx", lerp(d.gx, 300, mm)); d.e.setAttribute("cy", lerp(d.gy, 300, mm)); d.e.setAttribute("r", lerp(16, 0, ease(clamp((mm - .6) / .4)))); });
      big.setAttribute("r", R); cc.setAttribute("r", R);
      if (cov.length) { var k = Math.floor(q * 60) % cov.length; img.setAttribute("href", cov[k]); img.setAttribute("opacity", clamp((q - .62) / .12)); }
    } };
  }
  function sSize() {
    var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg);
    var c = s("circle", { cx: 300, cy: 300, r: 40, fill: "#000" }, svg);
    return { el: root, update: function (q, t) { var w = .5 - .5 * Math.cos(Math.PI * 2 * clamp(q * 1.05)); c.setAttribute("r", reduced ? 120 : 34 + 176 * ease(w)); } };
  }
  function sFan() {
    var root = h("div", "ab2-sc"), fan = h("div", "fan"), cap = h("div", "fcap"), pv = h("i", "fp"); root.append(fan); fan.append(cap);
    var EX = (window.SITE && window.SITE.expertise) || [], TH = [80, 52, 18, -26, -62, -98], ws = [], geo = {};
    EX.slice(0, 6).forEach(function (e, i) { var w = h("span", "fw", esc(e[0])); w.dataset.i = i; fan.append(w); ws.push(w);
      w.addEventListener("pointerenter", function () { fanState.hv = i; paint(); }); w.addEventListener("pointerleave", function () { fanState.hv = -1; paint(); });
      w.addEventListener("click", function () { fanState.hv = fanState.hv === i ? -1 : i; paint(); }); });
    fan.append(pv);
    var last = { o: 0 };
    function paint() { fan.classList.toggle("hv", fanState.hv >= 0); ws.forEach(function (w, i) { w.classList.toggle("on", i === fanState.hv); }); cap.textContent = fanState.hv >= 0 ? EX[fanState.hv][1] : ""; draw(last.o); }
    function geom() { var W = root.clientWidth, H = root.clientHeight; geo.px = W * .5; geo.py = H * (W < 600 ? .66 : .7); geo.fs = Math.min(W * .042, 30); ws.forEach(function (w, i) { w.style.fontSize = geo.fs + "px"; w.style.padding = TH[i] > 0 ? "0 0 0 " + geo.fs * .75 + "px" : "0 " + geo.fs * .75 + "px 0 0"; w.wid = w.offsetWidth; w.style.marginTop = -geo.fs / 2 + "px"; w.style.transformOrigin = TH[i] > 0 ? "0 50%" : "100% 50%"; }); pv.style.transform = "translate(" + geo.px + "px," + geo.py + "px)"; }
    function draw(o) { last.o = o; if (!geo.px) geom(); ws.forEach(function (w, i) { var th = TH[i], fold = 1 - o, a = th * (1 - fold * 1), lift = fanState.hv === i ? (th > 0 ? 7 : -7) : 0; a = th * o + 0 * (1 - o); var rot = th > 0 ? -90 + a + lift * .0 : 90 + a; if (fanState.hv === i) rot += th > 0 ? 6 : -6;
      w.style.transform = "translate(" + (th > 0 ? geo.px : geo.px - w.wid) + "px," + geo.py + "px) rotate(" + rot + "deg) scale(" + (fanState.hv === i ? 1.08 : 1) + ")"; w.style.visibility = o < .02 ? "hidden" : "visible"; }); pv.style.transform = "translate(" + geo.px + "px," + geo.py + "px) scale(" + (.6 + .4 * o) + ")"; }
    return { el: root, resize: function () { geo = {}; draw(last.o); }, update: function (q, t) { var o = reduced ? 1 : back(clamp(q / .3)); draw(clamp(o, 0, 1.08)); } };
  }
  function sTen() {
    var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg);
    var D = []; for (var i = 0; i < 10; i++) D.push(s("circle", { r: 20, fill: "#000" }, svg));
    var big = s("circle", { cx: 300, cy: 300, r: 0, fill: "#000" }, svg);
    return { el: root, update: function (q) {
      var c = ease(clamp((q - .3) / .45)), rot = q * 70;
      D.forEach(function (d, i) { var a = (i / 10) * Math.PI * 2 + rot * Math.PI / 180, R = lerp(190, 0, c), ap = 1 - clamp((c - .75) / .25);
        d.setAttribute("cx", 300 + Math.cos(a) * R); d.setAttribute("cy", 300 + Math.sin(a) * R); d.setAttribute("r", lerp(20, 8, c) * ap); });
      big.setAttribute("r", 120 * ease(clamp((q - .55) / .35)));
    } };
  }
  function sLead() {
    var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg);
    s("line", { x1: 40, y1: 300, x2: 560, y2: 300, stroke: "#000", "stroke-width": 2 }, svg);
    var labs = STATIONS.map(function (t, i) { var x = 40 + i * (520 / 3), up = i % 2 === 0; s("circle", { cx: x, cy: 300, r: 5, fill: "#000" }, svg);
      var tx = s("text", { x: Math.min(Math.max(x, 100), 500), y: up ? 244 : 366, "text-anchor": "middle", "font-size": 21, fill: "#000", "font-family": "inherit" }, svg); tx.textContent = t; return { x: x, e: tx }; });
    var dot = s("circle", { cx: 40, cy: 300, r: 12, fill: "#000" }, svg);
    return { el: root, update: function (q) { var p = ease(clamp(q / .85)), x = 40 + 520 * p; dot.setAttribute("cx", x); dot.setAttribute("r", 12 + 30 * p);
      labs.forEach(function (l) { l.e.setAttribute("opacity", clamp((x - l.x + 10) / 50)); }); } };
  }
  function sKnife() {
    var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg);
    var g = s("g", { transform: "translate(300 300)" }, svg), r = s("g", {}, g);
    s("circle", { r: 210, fill: "#000" }, r); s("rect", { x: -34, y: -130, width: 68, height: 260, fill: "#fff" }, r); s("rect", { x: -130, y: -34, width: 260, height: 68, fill: "#fff" }, r);
    return { el: root, update: function (q) { var a = reduced ? 0 : (1 - back(clamp(q / .45))) * 90; r.setAttribute("transform", "rotate(" + a + ")"); } };
  }

  function render() {
    about = document.getElementById("view-about"); if (!about) return;
    about.className = ""; about.replaceChildren();
    var root = h("div", "ab2"), st = h("div", "ab2-st"), copy = h("div", "ab2-copy");
    stage = st; scenes = [sPortrait(), sSimplify(), sSize(), sFan(), sTen(), sLead(), sKnife()];
    scenes.forEach(function (sc) { st.append(sc.el); });
    chEls = CH.map(function (c) {
      var sec = h("section", "ab2-ch"); sec.append(h("p", "d", esc(c.d))); if (c.p) sec.append(h("p", "b", esc(c.p)));
      if (c.links) { var L = h("div", "links"); ((window.SITE && window.SITE.contact) || []).forEach(function (k) { var a = h("a", "ln"); a.href = k.href; if (/^http/.test(k.href)) { a.target = "_blank"; a.rel = "noopener"; } a.innerHTML = "<i></i><b>" + esc(k.label) + "</b><span>" + esc(k.value) + "</span>"; L.append(a); }); sec.append(L); }
      copy.append(sec); return sec;
    });
    root.append(st, copy); about.append(root); act = -1;
    requestAnimationFrame(function () { scenes.forEach(function (sc) { sc.resize && sc.resize(); }); frame(); });
  }

  function frame() {
    rafP = 0; if (!about || about.hidden || !chEls) return;
    var vh = innerHeight, a = 0, now = performance.now();
    chEls.forEach(function (c, i) { if (c.getBoundingClientRect().top < vh * .62) a = i; });
    var r = chEls[a].getBoundingClientRect(), q = clamp((vh * .78 - r.top) / (r.height + vh * .3));
    var si = CH[a].sc;
    scenes.forEach(function (sc, i) { sc.el.classList.toggle("on", i === si); });
    scenes[si].update(q, now); act = a;
  }
  function kick() { if (!rafP) rafP = requestAnimationFrame(frame); }
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", function () { scenes && scenes.forEach(function (sc) { sc.resize && sc.resize(); }); kick(); });
  App.about = { render: render };
  var v = document.getElementById("view-about"); if (v && !v.hidden) render();
})();

;

(function () {
  var KEY = "xhv", V = "zoom"; try { V = sessionStorage.getItem(KEY) || "zoom"; } catch (e) {}
  var reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var clamp = function (v, a, b) { return Math.min(b == null ? 1 : b, Math.max(a == null ? 0 : a, v)); };
  var back = function (t) { var c = 1.70158, d = c + 1; return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
  var WORDS = ["Creative Direction", "Art Direction", "Brand & Visual Identity", "Graphic Design", "Campaigns & Content", "Creative AI"];
  var SW;
  function sw() {
    SW = document.createElement("div"); SW.id = "xh-sw"; SW.innerHTML = '<span>Home option:</span><button type="button" data-v="zoom">C Extension zoom</button><button type="button" data-v="fan">A Fan intro</button><button type="button" data-v="handle">B Many tools</button>';
    document.body.append(SW);
    SW.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === V); b.addEventListener("click", function () { try { sessionStorage.setItem(KEY, b.dataset.v); sessionStorage.removeItem("xh2"); sessionStorage.removeItem("xz"); } catch (e) {} location.hash = "#work"; location.reload(); }); });
  }
  function build() {
    var vw = document.getElementById("view-work"); if (!vw) return;
    var sec = document.createElement("section"); sec.id = "x-handle";
    sec.innerHTML = '<div class="l1"><span class="in">Many tools.</span><i class="pv"></i></div><div class="l2"><span class="in">One handle.</span></div><div class="fb"><i class="fp"></i></div><p class="note">Pocket-sized creative department.</p>';
    vw.insertBefore(sec, vw.firstChild);
    var fb = sec.querySelector(".fb"), fp = sec.querySelector(".fp"), l1 = sec.querySelector(".l1 .in"), l2 = sec.querySelector(".l2 .in"), ws = [], hv = -1, G = {};
    WORDS.forEach(function (t, i) { var w = document.createElement("span"); w.className = "fw"; w.textContent = t; fb.append(w); ws.push(w);
      w.addEventListener("pointerenter", function () { hv = i; paint(); }); w.addEventListener("pointerleave", function () { hv = -1; paint(); }); w.addEventListener("click", function () { hv = hv === i ? -1 : i; paint(); }); });
    var t0 = performance.now(), raf = 0, fo = 1, fv = 0, near = false, pin = false;
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    sec.addEventListener("pointermove", function (e) { var r = sec.getBoundingClientRect(), dx = e.clientX - r.left - G.px, dy = e.clientY - r.top - G.py, n = Math.hypot(dx, dy) < 300 && dx > -60; if (n !== near) { near = n; kick(); } });
    sec.addEventListener("pointerleave", function () { near = false; kick(); });
    fp.style.pointerEvents = "auto"; fp.style.cursor = "pointer"; fp.addEventListener("click", function () { pin = !pin; kick(); });
    function layout() {
      var vw_ = innerWidth, m = parseFloat(getComputedStyle(sec).paddingLeft) || 24, mob = vw_ < 700;
      var fs = mob ? clamp(vw_ * .06, 15, 20) : clamp(vw_ * .019, 15, 26); G.fs = fs; G.mob = mob;
      var hf = parseFloat(getComputedStyle(sec.querySelector(".l1")).fontSize);
      /* fit the headline so the fan has room on the right */
      var avail = mob ? vw_ - 2 * m : vw_ - 2 * m - 360; sec.style.setProperty("--hf", "100px");
      var w100 = Math.max(l1.offsetWidth, l2.offsetWidth); var f = clamp(avail / w100 * 100, 40, vw_ * .09 * (mob ? 1.6 : 1)); sec.style.setProperty("--hf", f + "px");
      var wmax = Math.max(l1.offsetWidth, l2.offsetWidth), r1 = sec.querySelector(".l1").getBoundingClientRect(), rs = sec.getBoundingClientRect();
      G.px = mob ? m + 10 : m + wmax + f * .12; var r2 = sec.querySelector(".l2").getBoundingClientRect(); G.py = mob ? (r2.bottom - rs.top) + 74 : (r1.bottom - rs.top);
      if (mob) sec.style.paddingBottom = "250px"; else sec.style.paddingBottom = "";
      ws.forEach(function (w) { w.style.fontSize = fs + "px"; w.style.paddingLeft = fs * (G.mob ? 1.5 : 2.3) + "px"; w.style.marginTop = -fs / 2 + "px"; });
      fp.style.transform = "translate(" + G.px + "px," + G.py + "px)";
      draw(performance.now());
    }
    var TH = [-40, -26, -13, 0, 13, 26], TM = [-22, -12, -2, 8, 18, 28];
    function draw(now) {
      var el = now - t0, th = G.mob ? TM : TH, done = true;
      var tg = (reduced || el < 3000 || near || pin) ? (reduced ? 0 : 1) : 0; if (reduced && (near || pin)) tg = 1;
      fv += (tg - fo) * .1; fv *= .74; fo += fv;
      ws.forEach(function (w, i) {
        var k = reduced ? 1 : clamp((el - 900 - i * 90) / 1100); if (k < 1) done = false;
        var o = reduced ? 1 : back(k), a = -90 + (th[i] + 90) * o; /* swings from vertical (closed) to its angle */
        if (hv === i) a -= th[i] * .55;
        w.style.transform = "translate(" + G.px + "px," + (G.py + (i - 2.5) * G.fs * 1.5 * (1 - fo)) + "px) rotate(" + (a * fo) + "deg)";
        w.style.visibility = (k <= 0) ? "hidden" : "visible";
      });
      fb.classList.toggle("hv", hv >= 0); ws.forEach(function (w, i) { w.classList.toggle("on", i === hv); });
      var pk = reduced ? 1 : back(clamp((el - 700) / 380)); fp.style.transform = "translate(" + G.px + "px," + G.py + "px) scale(" + pk + ")";
      return !done || el < 3600 || Math.abs(fv) > .002 || Math.abs(tg - fo) > .004;
    }
    function paint() { draw(performance.now()); }
    function loop(now) { raf = 0; if (draw(now)) raf = requestAnimationFrame(loop); }
    /* the two blades of the headline */
    if (!reduced) {
      var ease = "cubic-bezier(.3,1.5,.5,1)";
      l1.animate([{ transform: "rotate(-90deg)", opacity: 0 }, { transform: "rotate(-90deg)", opacity: 1, offset: .01 }, { transform: "rotate(0)", opacity: 1 }], { duration: 900, delay: 150, easing: ease, fill: "backwards" });
      l2.animate([{ transform: "rotate(90deg)", opacity: 0 }, { transform: "rotate(90deg)", opacity: 1, offset: .01 }, { transform: "rotate(0)", opacity: 1 }], { duration: 900, delay: 360, easing: ease, fill: "backwards" });
      sec.querySelector(".pv").animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 300, easing: ease, fill: "backwards" });
    }
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { layout(); raf = requestAnimationFrame(loop); });
    layout(); raf = requestAnimationFrame(loop);
    addEventListener("resize", function () { layout(); });
  }
  function start() { sw(); if (V === "handle") build(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

;

(function(){var last=0,shut=false;
function f(){var y=scrollY,d=y-last;if(y<40&&shut){shut=false;document.body.classList.remove("kn-shut")}
else if(d>6&&y>140&&!shut){shut=true;document.body.classList.add("kn-shut")}
else if(d<-6&&shut){shut=false;document.body.classList.remove("kn-shut")}
last=y}
addEventListener("scroll",f,{passive:true});
addEventListener("hashchange",function(){document.body.classList.remove("kn-shut")});})();

;

(function(){
var NAMES=["Current","Blade","Pendulum","Drawer","Lid","Fold away","Lens"],iv="0";
try{iv=sessionStorage.getItem("kniv")||"0"}catch(e){}
document.body.dataset.iv=iv;
var bar=document.createElement("div");bar.id="kn-iv";bar.innerHTML="<span>Image hover:</span>"+NAMES.map(function(n,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(String(i)===iv)+'">'+n+'</button>'}).join("");
document.body.append(bar);
bar.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;iv=b.dataset.i;document.body.dataset.iv=iv;try{sessionStorage.setItem("kniv",iv)}catch(x){}bar.querySelectorAll("button").forEach(function(c){c.setAttribute("aria-pressed",c===b)})});
var lens=document.createElement("div");lens.id="kn-lens";document.body.append(lens);
document.addEventListener("pointermove",function(e){
  if(iv!=="6"||e.pointerType!=="mouse"){lens.classList.remove("on");return}
  var fr=e.target.closest&&e.target.closest(".grid .tile .frame");if(!fr){lens.classList.remove("on");return}
  var img=fr.querySelector("img:not(.wide)");if(!img){lens.classList.remove("on");return}
  var r=fr.getBoundingClientRect(),z=2;
  if(lens._s!==img.currentSrc){lens._s=img.currentSrc;lens.style.backgroundImage='url("'+img.currentSrc+'")'}
  lens.style.backgroundSize=r.width*z+"px "+r.height*z+"px";
  lens.style.backgroundPosition=(-(e.clientX-r.left)*z+66)+"px "+(-(e.clientY-r.top)*z+66)+"px";
  lens.style.left=e.clientX+"px";lens.style.top=e.clientY+"px";lens.classList.add("on");
},{passive:true});
document.addEventListener("pointerleave",function(){lens.classList.remove("on")});
})();

;

(function(){
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
var reduced=matchMedia("(prefers-reduced-motion:reduce)").matches,EASE="cubic-bezier(.3,1.35,.5,1)",kx=null,blades=[],tok=0,closeT=0,cur="";
function nameEl(){return document.querySelector('.head-name [data-site="name"]')}
function cap(s){s=(s||"").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):""}
function roleOf(p){var c=(p.credits||[]).filter(function(r){return /stephanie/i.test(r[1])})[0];
  if(c)return cap(c[0]);
  var cat=(p.categories||[])[0];return cat==="branding"?"Branding":cat==="campaigns"?"Campaign":""}
function clear(){clearTimeout(closeT);tok++;blades.forEach(function(b){try{b.getAnimations().forEach(function(a){a.cancel()})}catch(e){}});if(kx){kx.remove();kx=null}blades=[];document.body.classList.remove("kx-on");cur=""}
function open(texts,key){
  var n=nameEl();if(!n||document.body.classList.contains("xh-on")||document.body.dataset.route==="fan")return;
  if(cur===key&&kx)return;clear();cur=key;var my=++tok;
  var hn=n.closest(".head-name"),cs=getComputedStyle(n),hr=hn.getBoundingClientRect(),nr=n.getBoundingClientRect();
  kx=document.createElement("span");kx.className="kx"+(key.indexOf("n:")===0?" kc":"");if(key.indexOf("n:")!==0)kx.setAttribute("aria-hidden","true");hn.append(kx);
  var nav=document.querySelector(".head-nav"),limit=(nav?nav.getBoundingClientRect().left:innerWidth)-28;
  var x=nr.right-hr.left,top=nr.top-hr.top,items=[{t:null}].concat(texts.map(function(t){return typeof t==="string"?{t:t}:t}));
  items.forEach(function(it,i){
    var b=document.createElement("span");b.className="kb";
    b.style.cssText="left:"+x+"px;top:"+top+"px;font-size:"+cs.fontSize+";font-weight:"+cs.fontWeight+";letter-spacing:"+cs.letterSpacing+";line-height:"+cs.lineHeight+";color:"+cs.color;
    var esc=function(x){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;")};
    if(it.t===null){b.innerHTML='<i class="kd"></i>'}else b.innerHTML=(it.href?'<a href="'+it.href+'"'+(/^http/.test(it.href)?' target="_blank" rel="noopener"':'')+'>'+esc(it.t)+'</a>':esc(it.t))+'<i class="kd"></i>';
    kx.append(b);var w=b.offsetWidth;
    if(it.t!==null&&hr.left+x+w>limit){b.remove();return}
    x+=w+ (it.t===null?0:0);if(it.t!==null)x+=nr.height*.22;b._w=w;blades.push(b)});
  /* each blade after the first is placed after the previous full stop + a space; fix their lefts */
  var xx=nr.right-hr.left;blades.forEach(function(b,i){b.style.left=xx+"px";xx+=b._w+(i?nr.height*.22:nr.height*.12)});
  document.body.classList.add("kx-on");
  blades.forEach(function(b,i){
    if(reduced){b.style.visibility="visible";return}
    if(i===0){b.animate([{transform:"scale(0)",visibility:"visible"},{transform:"scale(1)",visibility:"visible"}],{duration:260,easing:EASE,fill:"both"});return}
    b.animate([{transform:"rotate(180deg)",visibility:"visible"},{transform:"rotate(0)",visibility:"visible"}],{duration:560,delay:140+(i-1)*470,easing:EASE,fill:"both"})});
}
function close(){
  var my=tok,list=blades.slice();if(!list.length){clear();return}
  if(reduced){clear();return}
  var last=0;
  list.slice().reverse().forEach(function(b,k){var i=list.length-1-k;
    var a=b.animate(i===0?[{transform:"scale(1)",visibility:"visible"},{transform:"scale(0)",visibility:"visible"}]:[{transform:"rotate(0)",visibility:"visible"},{transform:"rotate(180deg)",visibility:"hidden",offset:.98},{transform:"rotate(180deg)",visibility:"hidden"}],{duration:i===0?200:390,delay:k*330,easing:"cubic-bezier(.5,0,.3,1)",fill:"both"});last=Math.max(last,k*330+(i===0?200:390));});
  setTimeout(function(){if(tok===my)clear()},last+30);
  document.body.classList.remove("kx-on");
}
function later(){clearTimeout(closeT);closeT=setTimeout(close,140)}
document.addEventListener("pointerover",function(e){
  if(e.pointerType!=="mouse")return;
  var t=e.target.closest&&e.target.closest(".grid .tile");
  if(t){var a=t.querySelector("a"),slug=a&&(a.getAttribute("href")||"").replace(/^#\/?/,""),p=(window.PROJECTS||[]).filter(function(q){return q.slug===slug})[0];
    if(!p)return;var tx=[roleOf(p),p.client&&!/^\[/.test(p.client)?p.client:""].filter(Boolean).map(function(s){return cap(s)+"."}).map(function(s){return s});
    if(!tx.length)return;clearTimeout(closeT);open(tx.map(function(s){return s.replace(/\.$/,"")}),"p:"+slug);return}
  if(e.target.closest&&e.target.closest(".head-name")){clearTimeout(closeT);open(["Designer","Art Director","Creative Director"],"roles")}
});
document.addEventListener("pointerout",function(e){
  if(e.pointerType!=="mouse")return;
  var from=e.target.closest&&(e.target.closest(".grid .tile")||e.target.closest(".head-name"));if(!from)return;
  var to=e.relatedTarget&&e.relatedTarget.closest&&(e.relatedTarget.closest(".grid .tile")||e.relatedTarget.closest(".head-name"));
  if(to===from)return;later();
});
var NAVW={bout:["Swiss","Dutch","Pocket knife"]};
document.addEventListener("pointerover",function(e){
  if(e.pointerType!=="mouse")return;
  var a=e.target.closest&&e.target.closest(".head-nav a[data-nav]");
  if(a&&NAVW[a.dataset.nav]){clearTimeout(closeT);open(NAVW[a.dataset.nav],"n:"+a.dataset.nav);return}
  if(e.target.closest&&e.target.closest(".kx.kc"))clearTimeout(closeT);
});
document.addEventListener("pointerout",function(e){
  if(e.pointerType!=="mouse")return;
  var f=e.target.closest&&(e.target.closest(".head-nav a[data-nav]")||e.target.closest(".kx.kc"));if(!f)return;
  var to=e.relatedTarget&&e.relatedTarget.closest&&(e.relatedTarget.closest(".head-nav a[data-nav]")||e.relatedTarget.closest(".kx.kc"));
  if(to)return;clearTimeout(closeT);closeT=setTimeout(close,650);
});
addEventListener("hashchange",clear);
})();

;


;

(function(){
var KEY="kroute",route="ext",RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
route="fan";
document.body.dataset.route="fantext";
var cl=function(v){return Math.max(0,Math.min(1,v))},ease=function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
/* text fans: blocks riveted at the bottom left of their root; open when they arrive, closed in the reading position */
var fans=[];
function setup(root,sel,mode,step){if(root._kf)return;var bl=[].slice.call(root.querySelectorAll(sel));if(bl.length<1)return;
  root._kf=1;if(getComputedStyle(root).position==="static")root.style.position="relative";
  var rv=document.createElement("i");rv.className="kfr";root.append(rv);fans.push({root:root,bl:bl,rv:rv,mode:mode,step:step||7})}
function geo(f){var last=f.bl[f.bl.length-1],B=last.offsetTop+last.offsetHeight*.62,rx=-Math.max(14,parseFloat(getComputedStyle(last).fontSize)*.5);
  f.rv.style.left=rx+"px";f.rv.style.top=B+"px";
  f.bl.forEach(function(b){b.style.transformOrigin=(rx-b.offsetLeft)+"px "+(B-b.offsetTop)+"px"});f.rx=rx;f.B=B}
function upd(){if(route!=="fan"){fans.forEach(function(f){f.bl.forEach(function(b){b.style.transform=""});f.rv.style.display="none"});return}
  var vh=innerHeight;fans.forEach(function(f){if(!f.root.isConnected)return;var r=f.root.getBoundingClientRect();f.rv.style.display="";
    if(r.bottom<-50||r.top>vh+50)return;if(f.g!==f.root.offsetHeight+":"+f.root.offsetWidth){geo(f);f.g=f.root.offsetHeight+":"+f.root.offsetWidth}
    var p=cl((vh*.95-r.top)/(vh*.55)),v=RM?0:(f.mode==="open"?ease(p):1-ease(p)),n=f.bl.length;
    f.bl.forEach(function(b,i){var k=n-1-i;b.style.transform=v?"rotate("+(-k*f.step*v).toFixed(2)+"deg)":""})})}
function scan(){
  document.querySelectorAll(".ab2-ch").forEach(function(c){setup(c,".d,.b","close",7)});
  var cp=document.querySelector(".fx .copy");if(cp)setup(cp,"h3,p","open",5);
  fans.forEach(function(f){f.g=""});upd()}
/* header name: two blades riveted at one dot */
var fl=null,fv=0,fid=0,fTop=true;
function buildLogo(){killLogo();var hn=document.querySelector(".head-name"),n=hn&&hn.querySelector('[data-site="name"]');if(!hn||!n||document.body.classList.contains("xz-on"))return;
  var cs=getComputedStyle(n),fs=parseFloat(cs.fontSize)*.86,txt=n.textContent,sp=txt.indexOf(" ");if(sp<0)return;
  fl=document.createElement("span");fl.className="kfl";fl.style.fontSize=fs+"px";fl.style.left=(n.offsetLeft)+"px";fl.style.marginTop=(-fs*.9)+"px";
  fl.innerHTML='<div>'+txt.slice(0,sp)+'</div><div>'+txt.slice(sp+1)+'.</div>';hn.append(fl);
  var rv=document.createElement("i");rv.className="kfr";rv.style.cssText="width:"+fs*.26+"px;height:"+fs*.26+"px;margin:0";hn.append(rv);fl._rv=rv;
  var d=fl.children,low=d[1],B=low.offsetTop+low.offsetHeight*.58,rx=n.offsetLeft-fs*.34;
  rv.style.left=(rx-fs*.13)+"px";rv.style.top=(fl.offsetTop+B-fs*.13)+"px";
  fl._o=[(rx-n.offsetLeft)+"px "+(B-d[0].offsetTop)+"px",(rx-n.offsetLeft)+"px "+(B-d[1].offsetTop)+"px"];
  d[0].style.transformOrigin=fl._o[0];d[1].style.transformOrigin=fl._o[1];fLogo(RM?0:fv)}
function fLogo(v){if(!fl)return;fl.children[0].style.transform="rotate("+(-6*v).toFixed(2)+"deg)"}
function killLogo(){if(fl){fl._rv.remove();fl.remove();fl=null}}
function tweenLogo(to){var from=fv,s=performance.now(),id=++fid;if(RM){fv=to;fLogo(fv);return}
  (function st(t){if(id!==fid)return;var p=cl((t-s)/700);fv=from+(to-from)*ease(p);fLogo(fv);if(p<1)requestAnimationFrame(st)})(s)}
document.addEventListener("pointerover",function(e){if(route==="fan"&&fl&&e.target.closest&&e.target.closest(".head-name"))tweenLogo(1)});
document.addEventListener("pointerout",function(e){if(route==="fan"&&fl&&e.target.closest&&e.target.closest(".head-name")&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(".head-name")))tweenLogo(scrollY<80?1:0)});
addEventListener("scroll",function(){upd();},{passive:true});
addEventListener("resize",function(){fans.forEach(function(f){f.g=""});upd()});
function apply(){if(route==="fan"){fv=scrollY<80?1:0;fTop=scrollY<80;var t=0,iv=setInterval(function(){t++;if(!document.body.classList.contains("xz-on")||t>40){clearInterval(iv);scan()}},250);scan()}else{killLogo();upd()}}
addEventListener("hashchange",function(){setTimeout(scan,120);setTimeout(scan,700)});
setTimeout(apply,300);
})();
