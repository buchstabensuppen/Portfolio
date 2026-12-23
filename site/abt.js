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

  var STATIONS = ["Thinks strategically", "Develops the idea", "Shapes the visual world", "Stays close to the making"];

  var about, rafP = 0, fanState = { hv: -1 }, blocks = [];

  function covers() {
    var l = (window.PROJECTS || []).map(function (p) { return p.cover && p.cover.src; }).filter(function (x) { return x && x.indexOf("data:image/jpeg") === 0; });
    return l.length ? l : [];
  }

  /* ---------- scenes: black dots on white. update(tt): tt = seconds since the text on the right appeared */
  function mk() { var root = h("div", "ab2-sc"), svg = s("svg", { viewBox: "0 0 600 600", "aria-hidden": "true" }); root.append(svg); return { root: root, svg: svg }; }
  function dot(svg, r, extra) { var a = { cx: 300, cy: 300, r: r || 10, fill: "#000" }; for (var k in (extra || {})) a[k] = extra[k]; return s("circle", a, svg); }
  function seg(tt, a, b, fn) { return (fn || ease)(clamp((tt - a) / (b - a))); }
  function put(c, x, y, r, o) { c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", Math.max(0, r)); if (o != null) c.setAttribute("opacity", o); }

  /* 1  One person. Many configurations: one dot becomes several arrangements and returns */
  function sConfig() { var m = mk(); return { el: m.root, update: function () {} }; } /* empty on purpose: only the cursor (her portrait) lives here */
  /* 2  Never liked choosing: one dot springs up and down between three lines (making, shaping, leading) */
  function sChoose() {
    var m = mk(), Y = [140, 300, 460], R = 44, SEQ = [0, 1, 2, 1], HOP = .85, T0 = 1.0;
    Y.forEach(function (y) { s("line", { x1: 150, y1: y + R + 4, x2: 450, y2: y + R + 4, stroke: "#000", "stroke-width": 4 }, m.svg); });
    var d = s("ellipse", { cx: 300, cy: Y[0], rx: R, ry: R, fill: "#000" }, m.svg);
    return { el: m.root, update: function (tt) {
      var t = reduced ? 0 : tt - T0, y = Y[0], sx = 1, sy = 1;
      if (t > 0) { var k = Math.floor(t / HOP), f = (t - k * HOP) / HOP, A = Y[SEQ[k % SEQ.length]], B = Y[SEQ[(k + 1) % SEQ.length]], e = f;
        y = lerp(A, B, e) - Math.sin(Math.PI * e) * 70;
        if (f < .18) { var q = 1 - f / .18; sy = 1 - .22 * q * q; sx = 1 + .18 * q * q; y += R * (1 - sy); }
        else if (f > .82) { var q2 = (f - .82) / .18; sy = 1 + .1 * q2; sx = 1 - .06 * q2; } }
      d.setAttribute("cy", y); d.setAttribute("rx", R * sx); d.setAttribute("ry", R * sy);
    } };
  }
  /* 3  Designer / Art Director / Creative Director: three roles, one after the other */
  function sRoles() {
    var m = mk(), R = [34, 62, 96], X = [110, 245, 440], D = [], F = [];
    R.forEach(function (r, i) { s("circle", { cx: X[i], cy: 300, r: r - 2, fill: "none", stroke: "#000", "stroke-width": 4 }, m.svg); F.push(dot(m.svg, 0, { cx: X[i] })); });
    return { el: m.root, update: function (tt) { F.forEach(function (c, i) { var f = reduced ? 1 : seg(tt, .5 + i * .85, 1.05 + i * .85, back); c.setAttribute("r", Math.max(0, (R[i] - 2) * f)); }); } };
  }
  /* 3  three roles, three lines, three dot animations from the earlier draft: grid to one dot, ten dots into one, a dot that grows along a line */
  function sRolesTri() {
    var S = [sSimplify(), sSize(), sLead()], T = [.2, 2.4, 4.6], root = h("div", "ab2-sc");
    S.forEach(function (x) { root.append(x.el); });
    return { el: root, update: function (tt) {
      var i = reduced ? 2 : tt < T[1] ? 0 : tt < T[2] ? 1 : 2;
      S.forEach(function (x, k) { x.el.classList.toggle("on", k === i); }); S[i].update(Math.max(0, tt - T[i]) * 1.15);
    } };
  }
  /* 4  Big ideas, minus the big setup: a ring of setup falls away, the idea stays */
  function sSetup() {
    var m = mk(), D = [], big = dot(m.svg, 0, { r: 0 });
    for (var i = 0; i < 24; i++) D.push(dot(m.svg, 9));
    return { el: m.root, update: function (tt) {
      var g = reduced ? 1 : seg(tt, .1, .8, back), fall = reduced ? 1 : clamp((tt - 1.3) / 1.2);
      big.setAttribute("r", 116 * g);
      D.forEach(function (d, i) { var a = i / 24 * Math.PI * 2, R0 = 220, dl = (i % 6) * .12, ff = clamp(fall * 1.5 - dl), y = Math.sin(a) * R0 + ff * ff * 520;
        put(d, 300 + Math.cos(a) * R0, 300 + y, 9 * (1 - ff * .2), 1 - ff); });
    } };
  }
  /* ten dots turn into one: ten people, or one good brain and a laptop */
  function sTenOne() {
    var m = mk(), D = [], big = dot(m.svg, 0); for (var i = 0; i < 10; i++) D.push(dot(m.svg, 20));
    return { el: m.root, update: function (tt) {
      var q = reduced ? 1 : clamp(tt / 3.4), c = ease(clamp((q - .3) / .45)), rot = q * 70;
      D.forEach(function (d, i) { var a = (i / 10) * Math.PI * 2 + rot * Math.PI / 180, R = lerp(190, 0, c), ap = 1 - clamp((c - .75) / .25);
        put(d, 300 + Math.cos(a) * R, 300 + Math.sin(a) * R, lerp(20, 8, c) * ap); });
      big.setAttribute("r", 120 * ease(clamp((q - .55) / .35)));
    } };
  }
  /* 5  The laptop can do quite a lot: ten dots pop out, one by one */
  function sTen() {
    var m = mk(), c = dot(m.svg, 64), D = []; for (var i = 0; i < 10; i++) D.push(dot(m.svg, 0));
    return { el: m.root, update: function (tt) {
      var rot = reduced ? 0 : Math.max(0, tt - 2.6) * .35;
      D.forEach(function (d, i) { var f = reduced ? 1 : seg(tt, .35 + i * .16, .75 + i * .16, back), a = i / 10 * Math.PI * 2 - Math.PI / 2 + rot, R = 195 * f; put(d, 300 + Math.cos(a) * R, 300 + Math.sin(a) * R, 21 * f); });
      c.setAttribute("r", 64 + (reduced ? 0 : Math.sin(tt * 2) * 5));
    } };
  }
  /* 6  From first thought to final result: one dot travels and grows, four stations */
  function sLead() {
    var m = mk(); s("line", { x1: 60, y1: 300, x2: 540, y2: 300, stroke: "#000", "stroke-width": 3 }, m.svg);
    var st = [0, 1, 2, 3].map(function (i) { return dot(m.svg, 7, { cx: 60 + i * 160, cy: 300 }); }), d = dot(m.svg, 12, { cx: 60, cy: 300 });
    return { el: m.root, update: function (tt) { var p = reduced ? 1 : seg(tt, .4, 3.2), x = 60 + 480 * p; put(d, x, 300, 12 + 44 * p);
      st.forEach(function (c, i) { c.setAttribute("r", x > 60 + i * 160 + 4 ? 0 : 7); }); } };
  }
  /* 7  Being small means moving quickly: a small dot follows the cursor and leaves a trail */
  var PTR = { x: null, y: null };
  addEventListener("pointermove", function (e) { if (e.pointerType !== "touch") { PTR.x = e.clientX; PTR.y = e.clientY; } }, { passive: true });
  function sQuick() {
    var m = mk(), P = [[110, 430], [300, 140], [500, 380], [220, 250], [450, 150], [110, 430]], N = 12, D = [], head = { x: 110, y: 430 }, hist = [];
    for (var i = 0; i < N; i++) D.push(dot(m.svg, 0));
    function pos(t) { var n = P.length - 1, u = (t / .55) % n, k = Math.floor(u), f = ease(u - k); return [lerp(P[k][0], P[k + 1][0], f), lerp(P[k][1], P[k + 1][1], f)]; }
    return { el: m.root, update: function (tt) {
      var tx, ty;
      if (PTR.x != null && !reduced) { var r = m.svg.getBoundingClientRect(), k = (r.width || 600) / 600; tx = clamp((PTR.x - r.left) / k, 24, 576); ty = clamp((PTR.y - r.top) / k, 24, 576); }
      else { var q = pos(reduced ? 0 : Math.max(0, tt - .3)); tx = q[0]; ty = q[1]; }
      if (tt < .3) { head.x = tx; head.y = ty; hist = []; }
      head.x += (tx - head.x) * .2; head.y += (ty - head.y) * .2;
      hist.unshift([head.x, head.y]); if (hist.length > N * 3 + 2) hist.length = N * 3 + 2;
      for (var i = 0; i < N; i++) { var p = hist[Math.min(i * 3, hist.length - 1)], a = 1 - i / N; put(D[i], p[0], p[1], 24 * a, tt < .3 ? 0 : a); }
    } };
  }
  /* 8  A creative Swiss pocket knife: one pivot, six blades that open one by one */
  function sKnife() {
    var m = mk(), px = 130, py = 470, L = [400, 360, 320, 280, 240, 200], AN = [-84, -66, -48, -30, -12, 6], B = [];
    for (var i = 0; i < 6; i++) B.push(s("line", { x1: 0, y1: 0, x2: L[i], y2: 0, stroke: "#000", "stroke-width": 20, "stroke-linecap": "round" }, m.svg));
    var rv = dot(m.svg, 30, { cx: px, cy: py }), hole = dot(m.svg, 10, { cx: px, cy: py, fill: "#fff" });
    return { el: m.root, update: function (tt) {
      B.forEach(function (b, i) { var f = reduced ? 1 : seg(tt, .4 + i * .22, 1 + i * .22, back), a = lerp(AN[5] + 4, AN[i], Math.min(1.06, f)); b.setAttribute("transform", "translate(" + px + " " + py + ") rotate(" + a + ")"); });
    } };
  }
  /* 9  Complicated into simple: a grid of dots collapses into one */
  function sSimplify() {
    var m = mk(), D = [], big = dot(m.svg, 0);
    for (var i = 0; i < 36; i++) { var gx = 300 + ((i % 6) - 2.5) * 78, gy = 300 + (Math.floor(i / 6) - 2.5) * 78; D.push({ gx: gx, gy: gy, e: dot(m.svg, 16, { cx: gx, cy: gy }) }); }
    return { el: m.root, update: function (tt) {
      var q = reduced ? 1 : clamp(tt / 2.6);
      D.forEach(function (d, i) { var dl = i / 36 * .22, mm = ease(clamp((q - .1 - dl * .5) / .45)); put(d.e, lerp(d.gx, 300, mm), lerp(d.gy, 300, mm), lerp(16, 0, ease(clamp((mm - .6) / .4)))); });
      big.setAttribute("r", 170 * ease(clamp((q - .45) / .4)));
    } };
  }
  /* 10  Getting to the bottom of things: rings close in on one dot */
  function sBottom() {
    var m = mk(), R = [240, 195, 150, 105, 60], C = R.map(function (r) { return s("circle", { cx: 300, cy: 300, r: r, fill: "none", stroke: "#000", "stroke-width": 5 }, m.svg); }), c = dot(m.svg, 0);
    return { el: m.root, update: function (tt) {
      C.forEach(function (e, i) { var f = reduced ? 1 : seg(tt, .3 + i * .22, 1.5 + i * .22); e.setAttribute("r", Math.max(0, lerp(R[i], 0, f))); e.setAttribute("opacity", f > .98 ? 0 : 1); });
      c.setAttribute("r", 52 * (reduced ? 1 : seg(tt, 1.8, 2.5, back)));
    } };
  }
  /* 11  Small and big: one dot changes size */
  function sSize() {
    var m = mk(), c = dot(m.svg, 30);
    return { el: m.root, update: function (tt) { var w = .5 - .5 * Math.cos(Math.PI * 2 * (reduced ? .5 : tt / 4)); c.setAttribute("r", 30 + 180 * ease(w)); } };
  }

  var STAT = STATIONS;
  var B1 = [
    { m: 0, sc: 0, d: "One person. Many configurations.", p: "I\u2019m Stephanie. An independent creative, based between Amsterdam and Zurich with over 15 years of experience." },
    { m: 1, sc: 1, big: 1, d: "In all that time I\u2019ve never liked.", p: "choosing between making things\nshaping things\nleading teams." },
    { sc: 2, rl: ["I\u2019m a Designer when making.", "I\u2019m an Art Director when shaping.", "I\u2019m a Creative Director when leading."] },
    { m: 3, sc: 3, d: "I like big ideas, minus the big setup.", p: "I work independently, but not necessarily alone. Instead of keeping a fixed team around, I build one around the project." },
    { m: 4, sc: 8, d: "Sometimes a project needs ten people. Sometimes one good brain and a laptop will do." },
    { m: 4, sc: 4, d: "These days, that laptop can do quite a lot.", p: "AI has become part of my toolkit, used where it makes the process faster, smarter, or opens up possibilities that otherwise wouldn\u2019t exist. But it doesn\u2019t replace the best part of the job: working with other creatives. Every project brings different partners, and with them new perspectives, skills and ideas I wouldn\u2019t have come up with alone." },
    { m: 5, sc: 5, d: "One creative lead from first thought to final result.", p: "Someone who thinks strategically, develops the idea, shapes the visual world and stays close to the making." },
    { m: 2, sc: 6, d: "Being small means moving quickly.", p: "Keeping communication direct and spending the budget where it actually makes a difference. And when a small project suddenly becomes a rather big one, the team grows, shrinks and shapeshifts with it." },
    { m: 6, sc: 9, full: 1, d: "Basically, a creative Swiss pocket knife.", p: "Being Swiss, I couldn\u2019t resist the analogy. But having spent a good part of my creative career in Amsterdam, I\u2019ve probably picked up a few unconventional tools along the way." }
  ];
  var B2 = [
    { m: 1, sc: 0, d: "What I like using them for most?", p: "Turning complicated things into simple ideas, and simple ideas into campaigns, identities and visual worlds. Like explaining data to children with a monster, inviting a whole region to buy a painting together, or making mountains out of Dutch food." },
    { m: 3, sc: 1, d: "The goal stays the same: helping brands and organisations be seen, valued and understood." },
    { m: 2, sc: 2, d: "For clients small and big.", p: "And projects that have a habit of changing size along the way. I love working with brands and organisations that have something worth telling, and with agencies that share my curiosity for good ideas. And I’m always happy to meet other curious human beings over tea or beer.", n: "Amsterdam & Zurich. German, Dutch, English." }
  ];
  var SK = [
    ["Creative Direction", "Creative concepts, campaign platforms, visual direction, and translating strategy into something people actually notice."],
    ["Art Direction", "Photography, film, casting, styling, set design, illustration and motion."],
    ["Brand & Visual Identity", "Identity concepts, rebrands, visual systems, typography, colour, imagery and guidelines."],
    ["Creative AI", "Emerging tools for concept development, experimentation, image-making and production."],
    ["Campaigns & Content", "From a single key visual to integrated campaigns across film, social, digital, print and physical spaces."],
    ["Graphic Design", "Editorial, print, digital, social, outdoor, packaging, and all the details that turn an idea into something tangible."]
  ];

  function block(chs, makers) {
    var root = h("div", "ab2"), st = h("div", "ab2-st"), copy = h("div", "ab2-copy");
    var scenes = makers.map(function (m) { return m(); }); scenes.forEach(function (sc) { st.append(sc.el); });
    var els = chs.map(function (c) {
      var sec = h("section", "ab2-ch" + (c.full ? " full" : "")); sec.dataset.abx = c.m; if (c.rl) { sec.dataset.own = "1"; c.rl.forEach(function (t) { sec.append(h("p", "rl", esc(t))); }); } else sec.append(h("p", "d", esc(c.d))); if (c.p) sec.append(h("p", c.big ? "b tri" : "b", esc(c.p))); if (c.n) sec.append(h("p", "abt-n", esc(c.n)));
      copy.append(sec); return sec;
    });
    root.append(st, copy);
    function fit() { els.forEach(function (sec) { if (!sec.classList.contains("full")) return; sec.style.marginLeft = "0"; sec.style.width = "";
      if (innerWidth <= 820) return; var pr = sec.parentNode, M = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--m")) || 24, L = pr.getBoundingClientRect().left + parseFloat(getComputedStyle(pr).paddingLeft);
      sec.style.marginLeft = (M - L) + "px"; sec.style.width = (document.documentElement.clientWidth - 2 * M) + "px"; }); }
    if (els.some(function (e) { return e.classList.contains("full"); })) { scenes.push({ el: h("div"), update: function () {}, resize: fit }); setTimeout(fit, 300); setTimeout(fit, 1200); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); }
    return { el: root, scenes: scenes, els: els, chs: chs };
  }

  /* the one full-screen scene: skills as a fan */
  function skills() {
    var sec = h("section", "abt-sk"), st = h("div", "abt-sk-st"), cap = h("div", "abt-cap"), hint = h("div", "abt-hint", "Move over a skill");
    var TH = [80, 52, 18, -26, -62, -98], ws = [], geo = {}, hv = -1, last = 0, auto = -1;
    var pv = h("i", "abt-pv");
    sec.append(st); st.append(cap, hint);
    SK.forEach(function (e, i) { var w = h("button", "abt-fw", esc(e[0])); w.type = "button"; w.dataset.i = i; st.append(w); ws.push(w);
      w.addEventListener("pointerenter", function () { hv = i; paint(); }); w.addEventListener("pointerleave", function () { hv = -1; paint(); });
      w.addEventListener("click", function () { hv = hv === i ? -1 : i; paint(); }); });
    st.append(pv);
    function cur() { return hv >= 0 ? hv : auto; }
    function paint() { var c = cur(); ws.forEach(function (w, i) { w.classList.toggle("on", i === c); w.classList.toggle("dim", c >= 0 && i !== c); }); cap.textContent = c >= 0 ? SK[c][1] : ""; hint.style.opacity = c >= 0 ? 0 : (last > .9 ? 1 : 0); draw(last); }
    function geom() { var W = st.clientWidth, H = st.clientHeight; geo.px = W * .5; geo.py = H * .9; geo.fs = Math.max(15, Math.min(W * .05, H * .064, 84));
      ws.forEach(function (w, i) { w.style.fontSize = geo.fs + "px"; w.style.padding = TH[i] > 0 ? "0 0 0 " + geo.fs * .8 + "px" : "0 " + geo.fs * .8 + "px 0 0"; w.wid = w.offsetWidth; w.style.marginTop = -geo.fs / 2 + "px"; w.style.transformOrigin = TH[i] > 0 ? "0 50%" : "100% 50%"; });
      pv.style.width = pv.style.height = Math.max(18, geo.fs * .5) + "px"; pv.style.margin = -Math.max(18, geo.fs * .5) / 2 + "px 0 0 " + -Math.max(18, geo.fs * .5) / 2 + "px"; }
    function draw(o) { last = o; if (!geo.px) geom(); var c = cur();
      ws.forEach(function (w, i) { var th = TH[i], a = th * o, rot = th > 0 ? -90 + a : 90 + a; if (c === i) rot += th > 0 ? 5 : -5;
        w.style.transform = "translate(" + (th > 0 ? geo.px : geo.px - w.wid) + "px," + geo.py + "px) rotate(" + rot + "deg) scale(" + (c === i ? 1.05 : 1) + ")"; w.style.visibility = o < .02 ? "hidden" : "visible"; });
      pv.style.transform = "translate(" + geo.px + "px," + geo.py + "px) scale(" + (.5 + .5 * Math.min(1, o)) + ")"; }
    return { el: sec, resize: function () { geo = {}; draw(last); },
      update: function () { var r = sec.getBoundingClientRect(), vh = innerHeight, p = clamp(-r.top / (r.height - vh));
        var o = reduced ? 1 : back(clamp((p) / .22)); var a = p < .3 ? -1 : Math.min(SK.length - 1, Math.floor(clamp((p - .3) / .62) * SK.length)); if (a !== auto) { auto = a; } draw(clamp(o, 0, 1.08)); paint(); } };
  }



  /* the small line at the very end: Amsterdam / Zurich time and "Fold it back up." */
  function footLine() {
    var l = h("div", "abt-line"), t = h("span", "abt-tm"), b = h("button", "abt-up", "Fold it back up."); b.type = "button";
    function tick() { try { var o = { hour: "2-digit", minute: "2-digit", hour12: false }; t.textContent = "Amsterdam " + new Date().toLocaleTimeString("en-GB", Object.assign({ timeZone: "Europe/Amsterdam" }, o)) + " / Zurich " + new Date().toLocaleTimeString("en-GB", Object.assign({ timeZone: "Europe/Zurich" }, o)); } catch (e) {} }
    tick(); setInterval(tick, 20000);
    b.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
    l.append(t, h("span", "abt-copy", "\u00a9 " + new Date().getFullYear() + " Stephanie L\u00fcscher"), b); return l;
  }
  new MutationObserver(function () { var pg = document.querySelector(".cs-page"); if (pg && !pg.querySelector(".abt-line")) { var l = footLine(); l.classList.add("abt-line-cs"); pg.append(l); } }).observe(document.documentElement, { childList: true, subtree: true });

  /* the footer of the homepage, as a static section at the end of this page: cross + word, text, contact rows, small line */
  function footer() {
    var sec = h("section", "abt-ft abt-ft2"), C = (window.SITE && window.SITE.contact) || [];
    var x = h("div", "abt-cross"), big = h("h2", "abt-un", "Untitled."), copy = h("div", "abt-copy2");
    copy.append(h("h3", "", "No brief too big. No idea too small."), h("p", "", "I love working with brands that stand for something, organisations that make a difference and agencies that share my curiosity for good ideas. And I’m always happy to meet other curious human beings over tea or beer."));
    var nav = h("nav", "abt-rows"); nav.setAttribute("aria-label", "Contact");
    C.forEach(function (c) { var a = h("a"); a.href = c.href || "#"; if (/^http/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; }
      a.append(h("b", "", c.label), h("small", "", c.label === "LinkedIn" ? (window.SITE.name || "Stephanie L\u00fcscher") : c.value)); nav.append(a); });
    var line = footLine();
    sec.append(x, big, copy, nav, line);
    return { el: sec, update: function () {} };
  }

  function render() {
    about = document.getElementById("view-about"); if (!about) return;
    about.className = ""; about.replaceChildren(); blocks = [];
    var b1 = block(B1, [sConfig, sChoose, sRolesTri, sSetup, sTen, sLead, sQuick, sKnife, sTenOne, sConfig]);
    var sk = skills();
    var b2 = block(B2, [sSimplify, sBottom, sSize]);
    /* b2 first scene: reuse portrait as a dot, fine; replace with a plain dot-based simplify */
    var ft = footer(); about.append(b1.el, sk.el, b2.el, ft.el); blocks = [b1, sk, b2, ft];
    requestAnimationFrame(function () { blocks.forEach(function (b) { (b.scenes || [b]).forEach(function (sc) { sc.resize && sc.resize(); }); }); frame(); });
  }

  function frame() {
    rafP = 0; if (!about || about.hidden) return; var vh = innerHeight, now = performance.now();
    blocks.forEach(function (b) {
      if (!b.els) { b.update(); return; }
      var a = 0; b.els.forEach(function (c, i) { if (c.getBoundingClientRect().top < vh * .62) a = i; });
      b.els.forEach(function (c, i) { var rev;
        if (c.dataset.own) { var r = c.getBoundingClientRect(), inV = r.top < vh * .62 && r.bottom > vh * .25, far = r.top > vh * .98 || r.bottom < vh * .02; if (inV) { if (c._t0 == null) c._t0 = now; } else if (far) c._t0 = null; rev = c._t0 != null; }
        else { rev = !c.classList.contains("abx-pre"); if (rev) { if (c._t0 == null) c._t0 = now; } else c._t0 = null; } });
      var c = b.els[a], si = b.chs[a].sc, tt = c._t0 == null ? 0 : (now - c._t0) / 1000;
      b.scenes.forEach(function (sc, i) { sc.el.classList.toggle("on", i === si); }); b.scenes[si].update(tt); if (c.dataset.own) c.querySelectorAll(".rl").forEach(function (p, k) { p.classList.toggle("on", reduced || (c._t0 != null && tt >= .2 + k * 2.2)); });
    });
    if (!document.hidden && about && !about.hidden) rafP = requestAnimationFrame(frame);
  }
  function kick() { if (!rafP) rafP = requestAnimationFrame(frame); }
  addEventListener("scroll", kick, { passive: true });
  addEventListener("resize", function () { blocks.forEach(function (b) { (b.scenes || [b]).forEach(function (sc) { sc.resize && sc.resize(); }); }); kick(); });

  /* her portrait as the cursor, only at the very top of this page ("One person. Many configurations.") */
  (function () {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var c = h("div", "abt-cur"), im = h("img"); im.src = "portrait.jpg"; im.alt = ""; c.append(im); document.body.append(c);
    var x = -400, y = -400, tx = x, ty = y, raf = 0, seen = false, inHead = false;
    function active() { return document.body.getAttribute("data-view") === "about" && (window.scrollY || document.documentElement.scrollTop) < 40; }
    function apply() { var o = active() && seen && !inHead; c.classList.toggle("show", o); document.documentElement.classList.toggle("abt-nocur", o); }
    function loop() { raf = 0; x += (tx - x) * .3; y += (ty - y) * .3; c.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%)"; if (Math.abs(tx - x) + Math.abs(ty - y) > .3) raf = requestAnimationFrame(loop); }
    addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; seen = true; tx = e.clientX; ty = e.clientY; inHead = !!(e.target && e.target.closest && (e.target.closest(".head") || e.target.closest(".kx"))) || e.clientY < 62; apply(); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    addEventListener("scroll", apply, { passive: true });
    document.addEventListener("pointerleave", function () { seen = false; apply(); });
    addEventListener("hashchange", function () { setTimeout(apply, 60); });
  })();

  /* Previous / Next project on the project pages: the words open like blades from a dot */
  (function () {
    var io = null;
    function open(a) {
      var wd = a.querySelector(".cs-wd"), ar = a.querySelector(".cs-ar"), pnt = a.querySelector(".cs-pnt"), dt = a.querySelector(".abt-pd");
      if (reduced || !wd || !wd.animate) { a.classList.add("abt-in"); return; }
      var prev = a.classList.contains("prev"), org = prev ? "100% 100%" : "0 100%", from = prev ? 90 : -90;
      wd.style.transformOrigin = org;
      if (dt) dt.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 380, easing: "cubic-bezier(.3,1.6,.5,1)", fill: "both" });
      wd.animate([{ transform: "rotate(" + from + "deg)", opacity: 0, offset: 0 }, { transform: "rotate(" + from + "deg)", opacity: 1, offset: .001 }, { transform: "rotate(0deg)", opacity: 1 }], { duration: 820, delay: 260, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "both" });
      if (ar) ar.animate([{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 900, easing: "cubic-bezier(.3,1.6,.5,1)", fill: "both" });
      if (pnt) pnt.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 1000, fill: "both" });
      a.classList.add("abt-in");
    }
    function prep(a) {
      if (a._abt) return; a._abt = 1;
      var d = document.createElement("i"); d.className = "abt-pd"; d.setAttribute("aria-hidden", "true"); var w0 = a.querySelector(".cs-wd"); if (w0) { if (a.classList.contains("prev")) w0.after(d); else w0.before(d); } else a.append(d);
      var wd = a.querySelector(".cs-wd"); if (wd && !reduced) { wd.style.opacity = "0"; }
      var ar = a.querySelector(".cs-ar"), pnt = a.querySelector(".cs-pnt"); if (!reduced) { if (ar) ar.style.opacity = "0"; if (pnt) pnt.style.opacity = "0"; }
      if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); open(e.target); } }); }, { threshold: .6 });
      io.observe(a);
    }
    function scan() { [].slice.call(document.querySelectorAll(".cs-pn")).forEach(prep); }
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true }); scan();
  })();

  /* Who's this: one chapter after another. Scrolling steps to the next chapter and waits until text and animation are done. */
  (function () {
    var DUR = [2200, 3800, 7800, 3200, 4200, 3800, 3800, 3000, 3000, 3400, 2600, 3400]; /* ms per chapter (B1 then B2) */
    var cur = 0, lockUntil = 0, lastWheel = 0, tween = 0, anim = false, tY = null, steps = [], on = false;
    function active() { return document.body.getAttribute("data-view") === "about" && about && !about.hidden && !reduced; }
    function head() { return 60; }
    function maxY() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
    function build() {
      var vh = innerHeight, sy = window.scrollY || 0, L = [];
      var chs = [].slice.call(about.querySelectorAll(".ab2-ch")), sk = about.querySelector(".abt-sk"), ft = about.querySelector(".abt-ft"), n = 0;
      function add(y, dur, kind) { y = Math.round(Math.min(maxY(), Math.max(0, y))); if (L.length && Math.abs(L[L.length - 1].y - y) < 6) { return; } L.push({ y: y, dur: dur || 0, kind: kind || "ch" }); }
      var b1n = chs.filter(function (c) { return c.closest(".ab2") === about.querySelector(".ab2"); }).length;
      chs.forEach(function (c, i) {
        if (i === b1n && sk) { var r = sk.getBoundingClientRect(); add(r.top + sy, 0, "sk0"); add(r.top + sy + r.height - vh, 0, "sk1"); }
        var r = c.getBoundingClientRect(), mid = r.top + sy + r.height / 2; add(mid - (vh + head()) / 2 , DUR[i] || 2800, "ch");
      });
      if (ft) { var r = ft.getBoundingClientRect(); add(r.top + sy - head(), 0, "ft"); }
      steps = L;
    }
    function nearest() { var sy = window.scrollY || 0, b = 0, d = 1e9; steps.forEach(function (st, i) { var dd = Math.abs(st.y - sy); if (dd < d) { d = dd; b = i; } }); return b; }
    function free() { /* inside the skills fan or the footer the page scrolls normally */
      var st = steps[cur], sy = window.scrollY || 0; if (!st) return true;
      if (st.kind === "sk0") { var e = steps[cur + 1]; return !!e && sy >= st.y - 2 && sy <= e.y + 2; }
      if (st.kind === "sk1") return true;
      if (st.kind === "ft") return true; return false;
    }
    function go(i, fast) {
      if (i < 0 || i >= steps.length) return; var st = steps[i], from = window.scrollY || 0, t0 = performance.now(), D = fast ? 450 : Math.min(950, 500 + Math.abs(st.y - from) * .25);
      var forward = i > cur; cur = i; anim = true; cancelAnimationFrame(tween);
      lockUntil = performance.now() + D + (forward ? st.dur : 150);
      (function step(now) { var p = clamp((now - t0) / D), e = ease(p); window.scrollTo({ top: from + (st.y - from) * e, behavior: "instant" }); if (p < 1) tween = requestAnimationFrame(step); else anim = false; })(performance.now());
    }
    function dirStep(dir) {
      if (performance.now() < lockUntil) return;
      build(); if (!steps.length) return;
      var sy = window.scrollY || 0, st = steps[cur];
      if (!st || Math.abs(st.y - sy) > innerHeight * .8) cur = nearest();
      st = steps[cur];
      if (st.kind === "sk0" && dir > 0) { /* inside the skills fan: scroll normally until its end */ return go(cur + 1, true); }
      if (st.kind === "sk1" && dir < 0) { var s0 = steps[cur - 1]; if (s0 && sy > s0.y + 2) { return go(cur - 1, true); } }
      go(cur + dir);
    }
    function inFree(dir) { /* true if the browser may scroll by itself */
      build(); var sy = window.scrollY || 0, st = steps[cur]; if (!st) return false;
      if (Math.abs(st.y - sy) > innerHeight * .8) { cur = nearest(); st = steps[cur]; }
      if (st.kind === "ft") return dir > 0 || sy > st.y + 2;
      if (st.kind === "sk0") { var e = steps[cur + 1]; return !!e && sy > st.y + 2 && sy < e.y - 2 || (dir > 0 && sy >= st.y - 2 && sy < e.y - 2); }
      if (st.kind === "sk1") { var s0 = steps[cur - 1]; return sy < st.y - 2 && sy > (s0 ? s0.y + 2 : 0) || (dir < 0 && sy > (s0 ? s0.y + 2 : 0) && sy <= st.y + 2); }
      return false;
    }
    addEventListener("wheel", function (e) {
      if (!active() || e.ctrlKey || Math.abs(e.deltaY) < 1) return;
      var now = performance.now(), gap = now - lastWheel; lastWheel = now; var dir = e.deltaY > 0 ? 1 : -1;
      if (inFree(dir) && now >= lockUntil) { /* free zone: allow, but hand over at its edges */
        var sy = window.scrollY || 0, st = steps[cur];
        if (st && st.kind === "sk0" && dir > 0) { var en = steps[cur + 1]; if (en && sy >= en.y - 2) { e.preventDefault(); if (gap > 120) dirStep(1); } }
        return; }
      e.preventDefault(); if (anim || now < lockUntil || gap < 120) return; dirStep(dir);
    }, { passive: false });
    addEventListener("keydown", function (e) {
      if (!active() || e.metaKey || e.ctrlKey || e.altKey) return; var t = e.target; if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      var d = 0; if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) d = 1; else if (e.key === "ArrowUp" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) d = -1; else return;
      if (inFree(d) && performance.now() >= lockUntil) return; e.preventDefault(); if (!anim) dirStep(d);
    });
    var ty0 = null;
    addEventListener("touchstart", function (e) { ty0 = e.touches[0].clientY; }, { passive: true });
    addEventListener("touchmove", function (e) { if (!active() || ty0 == null) return; var d = ty0 - e.touches[0].clientY; if (inFree(d > 0 ? 1 : -1) && performance.now() >= lockUntil) return; if (e.cancelable) e.preventDefault(); }, { passive: false });
    addEventListener("touchend", function (e) { if (!active() || ty0 == null) return; var d = ty0 - (e.changedTouches[0] ? e.changedTouches[0].clientY : ty0); ty0 = null; if (Math.abs(d) < 36) return; var dir = d > 0 ? 1 : -1; if (inFree(dir) && performance.now() >= lockUntil) return; if (!anim) dirStep(dir); }, { passive: true });
    /* scrollbar drags, anchors and the like: never let the page run ahead of the chapter that is current */
    addEventListener("scroll", function () {
      if (!active() || anim) return; if (!steps.length) build(); var sy = window.scrollY || 0, st = steps[cur]; if (!st) return;
      var lim = st.y; if (st.kind === "sk0" && steps[cur + 1]) lim = steps[cur + 1].y; if (st.kind === "sk1" || st.kind === "ft") lim = 1e9;
      if (sy > lim + 6 && performance.now() >= 0) { window.scrollTo({ top: lim, behavior: "instant" }); }
    }, { passive: true });
    function enter() { if (!active()) return; cur = 0; steps = []; lockUntil = performance.now() + DUR[0]; }
    new MutationObserver(function () { var v = document.body.getAttribute("data-view"); if (v === "about" && !on) { on = true; setTimeout(function () { build(); cur = nearest(); lockUntil = performance.now() + (cur === 0 ? DUR[0] : 400); }, 50); } else if (v !== "about") on = false; }).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });
    addEventListener("resize", function () { steps = []; });
    if (document.body.getAttribute("data-view") === "about") { on = true; setTimeout(function () { build(); cur = nearest(); lockUntil = performance.now() + 2200; }, 200); }
  })();
  App.about = { render: render };
  var v = document.getElementById("view-about"); if (v && !v.hidden) render();
})();

/* flat country: photo first, then the card turns and the back stays put to read */
(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches, tick = 0;
  function ez(t) { return t * t * (3 - 2 * t); }
  function cl(t) { return Math.min(1, Math.max(0, t)); }
  function upd() {
    tick = 0;
    var vh = innerHeight;
    [].forEach.call(document.querySelectorAll(".cs-flip"), function (s) {
      var bk = s.querySelector(".cs-bface"), fr = s.querySelector(".cs-fface"); if (!bk || !fr) return;
      var r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - vh)), a = rm ? 0 : 180 * ez(cl((p - .32) / .28));
      var c = "translate(-50%,-50%) ";
      if (a < 90) { fr.style.visibility = "visible"; bk.style.visibility = "hidden"; fr.style.transform = c + "rotateY(" + a + "deg)"; }
      else { fr.style.visibility = "hidden"; bk.style.visibility = "visible"; bk.style.transform = c + "rotateY(" + (a - 180) + "deg)"; }
    });
  }
  function q() { if (!tick) tick = requestAnimationFrame(upd); }
  addEventListener("scroll", q, { passive: true }); addEventListener("resize", q);
  new MutationObserver(q).observe(document.documentElement, { childList: true, subtree: true });
  q();
})();

/* flat country: opening reel driver */
(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches, tick = 0;
  function cl(t) { return Math.min(1, Math.max(0, t)); }
  function eo(t) { return 1 - Math.pow(1 - t, 3); }
  function upd() {
    tick = 0;
    var vh = innerHeight;
    [].forEach.call(document.querySelectorAll(".cs-reel"), function (s) {
      var im = s.querySelectorAll(".cs-rimg"), n = im.length, r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - vh)) * (n - .0001);
      for (var i = 0; i < n; i++) {
        var t = i === 0 ? 1 : cl(p - (i - 1) - .15) / .85;
        t = rm ? (p >= i ? 1 : 0) : eo(cl(t));
        im[i].style.transform = "translate(-50%,-50%) translateY(" + (-(1 - t) * 120) + "vh) rotate(var(--a))";
        im[i].style.zIndex = i;
      }
      var top = 0; for (var m = 0; m < n; m++) if (p >= m + .5 || m === 0) top = m;
      var key = im[top].getAttribute("data-k"), ls = s.querySelectorAll(".cs-rlist li");
      [].forEach.call(ls, function (li) { li.classList.toggle("on", li.getAttribute("data-k") === key); });
    });
  }
  function q() { if (!tick) tick = requestAnimationFrame(upd); }
  addEventListener("scroll", q, { passive: true }); addEventListener("resize", q);
  new MutationObserver(q).observe(document.documentElement, { childList: true, subtree: true });
  q();
})();

/* flat country: the greeting is written in the Kindergarten hand while you scroll (outline filled through a pen-stroke mask) */
(function () {
  var rm = matchMedia("(prefers-reduced-motion: reduce)").matches, loading = false, tick = 0, NS = "http://www.w3.org/2000/svg";
  function cl(t) { return Math.min(1, Math.max(0, t)); }
  function build(svg) {
    var K = window.KG; if (!K) return;
    svg.setAttribute("viewBox", K.vb); svg.removeAttribute("stroke"); svg.removeAttribute("stroke-width"); svg.setAttribute("fill", "none");
    var vb = K.vb.split(" ").map(Number);
    svg.innerHTML = '<defs><mask id="khm" maskUnits="userSpaceOnUse" x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '"><g fill="none" stroke="#fff" stroke-width="' + K.sw + '" stroke-linecap="round" stroke-linejoin="round">' + K.strokes.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</g></mask></defs><path d="' + K.outline + '" fill="#000" stroke="none" mask="url(#khm)"/>';
    var ps = [].slice.call(svg.querySelectorAll("mask path")), tot = 0;
    ps.forEach(function (p) { p._L = p.getTotalLength(); p._a = tot; tot += p._L; p.style.strokeDasharray = p._L + " " + (p._L + 5); p.style.strokeDashoffset = rm ? 0 : p._L + 1; });
    svg._ps = ps; svg._tot = tot; svg.setAttribute("data-kg", "1"); q();
  }
  function upd() {
    tick = 0; var vh = innerHeight;
    [].forEach.call(document.querySelectorAll("svg.cs-hw[data-kg]"), function (svg) {
      if (rm) return;
      var s = svg.closest(".cs-hand"), r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - vh)), f = cl((p - .04) / .66) * svg._tot;
      svg._ps.forEach(function (x) { x.style.strokeDashoffset = (x._L + 1) - cl((f - x._a) / x._L) * (x._L + 1); });
    });
  }
  function q() { if (!tick) tick = requestAnimationFrame(upd); }
  function scan() {
    var todo = document.querySelectorAll("svg.cs-hw:not([data-kg])"); if (!todo.length) return;
    if (window.KG) { [].forEach.call(todo, build); return; }
    if (loading) return; loading = true;
    var s = document.createElement("script"); s.src = "kg.js"; s.onload = function () { scan(); }; document.head.appendChild(s);
  }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener("scroll", q, { passive: true }); addEventListener("resize", q); scan();
})();

/* flat country: the cover with its rubber band comes in at the end */
(function () {
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .3 }) : null;
  function scan() { [].forEach.call(document.querySelectorAll(".cs-cover:not([data-c])"), function (c) { c.setAttribute("data-c", "1"); if (io) io.observe(c); else c.classList.add("in"); }); }
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true }); scan();
})();

/* flat country: big type slides in from both sides, scroll-linked */
(function(){
  function cl(v){return v<0?0:v>1?1:v}
  var raf=0;
  function upd(){
    raf=0;
    var vh=innerHeight;
    [].forEach.call(document.querySelectorAll("h2.cs-pkb"),function(h){
      if(!h.dataset.m){
        h.dataset.m="1";
        var sp=h.querySelector("span"),sm=h.querySelector("small");
        if(sp){
          var t=sp.textContent,hv=sm?parseFloat(sm.textContent):20,n=t.length,c=(n-1)/2;
          var A=.22+Math.max(0,Math.min(1,hv/26))*.5;
          sp.setAttribute("aria-label",t);sp.textContent="";
          Array.prototype.forEach.call(t,function(ch,i){
            var l=document.createElement("i");l.textContent=ch;l.setAttribute("aria-hidden","true");
            l.style.transform="translateY("+(-A*(1-Math.abs(i-c)/c)).toFixed(3)+"em)";
            sp.appendChild(l);
          });
          sp.style.paddingTop=A+"em";
        }
      }
      var r=h.getBoundingClientRect();
      var base=(vh*0.98-r.top)/(vh*0.5);
      var a=cl(base), b=cl(base-.22);
      var ea=1-Math.pow(1-a,3), eb=1-Math.pow(1-b,3);
      var s=h.querySelector("span"), m=h.querySelector("small");
      if(s)s.style.transform="translateX("+((1-ea)*-110)+"vw)";
      if(m)m.style.transform="translateX("+((1-eb)*110)+"vw)";
    });
  }
  function q(){if(!raf)raf=requestAnimationFrame(upd)}
  addEventListener("scroll",q,{passive:true});addEventListener("resize",q);
  new MutationObserver(q).observe(document.body,{childList:true,subtree:true});
  q();
})();

/* Stroopalp: scroll-driven 3D postcard -> lies down -> stamp + postmark -> handwritten note */
(function(){
  function cl(v){return v<0?0:v>1?1:v}
  function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function mk(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
  var NOTE=["Liebe Grüsse","Stephanie"];
  function seed(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
  function build(fig){
    var sec=fig.closest("section");var img=fig.querySelector("img");
    var wrap=mk("div","c3-wrap"),stick=mk("div","c3-stick"),stage=mk("div","c3-stage"),card=mk("div","c3-card");
    var fr=mk("div","c3-face c3-front"),bk=mk("div","c3-face c3-back");
    img.removeAttribute("width");img.removeAttribute("height");fr.appendChild(img);
    var land=mk("div","c3-land");
    var bi=document.createElement("img");bi.src="images/flat-country/fc-stroop-back.jpg";bi.alt="Stroopalp (18.4 cm), back of the postcard";bi.decoding="async";land.appendChild(bi);
    bk.appendChild(land);card.appendChild(fr);card.appendChild(bk);
    var frame=mk("div","c3-frame");
    var st=mk("div","c3-stamp");var si=document.createElement("img");si.src="images/flat-country/fc-stamp.png";si.alt="";st.appendChild(si);
    var pm=mk("div","c3-pm");var pi=document.createElement("img");pi.src="images/flat-country/fc-postmark.png";pi.alt="";pm.appendChild(pi);
    var note=mk("div","c3-note");var chars=[];
    NOTE.forEach(function(t,li){
      var p=mk("p");var slope=-3+(seed(li+9)-.5)*2+li*.6;
      p.style.transform="translateY("+((seed(li)-.5)*.1).toFixed(3)+"em) rotate("+slope.toFixed(2)+"deg)";p.style.marginLeft=((seed(li+4)-.5)*.8).toFixed(2)+"em";
      var drift=0;
      Array.prototype.forEach.call(t,function(ch,ci){
        var s=mk("span","c3-ch");s.textContent=ch===" "?"\u00a0":ch;var k=li*40+ci;
        drift+=(seed(k+300)-.5)*.05;drift*=.88;
        var sz=.9+seed(k+900)*.22;
        s.style.transform="translateY("+(drift+(seed(k)-.5)*.1).toFixed(3)+"em) rotate("+((seed(k+500)-.5)*7).toFixed(2)+"deg) skewX("+(-17+(seed(k+700)-.5)*8).toFixed(1)+"deg) scale("+sz.toFixed(3)+")";
        s.style.letterSpacing=((seed(k+1300)-.4)*.07).toFixed(3)+"em";
        s.dataset.o=(0.72+seed(k+1700)*.28).toFixed(2);
        s.style.opacity="0";p.appendChild(s);chars.push(s);
      });
      note.appendChild(p);
    });
    frame.appendChild(st);frame.appendChild(pm);frame.appendChild(note);
    stage.appendChild(card);stage.appendChild(frame);stick.appendChild(stage);wrap.appendChild(stick);
    if(!document.getElementById("c3ink")){var sv=document.createElementNS("http://www.w3.org/2000/svg","svg");sv.setAttribute("width","0");sv.setAttribute("height","0");sv.style.position="absolute";sv.innerHTML='<filter id="c3ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6"/></filter>';document.body.appendChild(sv)}
    sec.classList.add("has3d");fig.parentNode.replaceChild(wrap,fig);
    var ord=mk("div","c3-order");var oa=document.createElement("a");oa.className="c3-btn";oa.href="mailto:stephanie.luescher@icloud.com?subject="+encodeURIComponent("Postcard set: Greetings from a flat country");oa.innerHTML='<span class="tl">Order the<br>postcard set.</span>';oa.setAttribute("data-tl","1");ord.appendChild(oa);wrap.parentNode.insertBefore(ord,wrap.nextSibling);
    wrap._o={fr:frame,card:card,st:st,pm:pm,chars:chars,stick:stick};
  }
  var raf=0;
  function upd(){
    raf=0;
    [].forEach.call(document.querySelectorAll("figure.cs-pkf"),function(f){
      var im=f.querySelector("img");if(im&&im.alt==="Stroopalp"&&!f.dataset.b3){f.dataset.b3="1";build(f)}
    });
    [].forEach.call(document.querySelectorAll(".c3-wrap"),function(w){
      var o=w._o;if(!o)return;
      var r=w.getBoundingClientRect(),sh=o.stick.offsetHeight;
      var p=cl((56-r.top)/Math.max(1,r.height-sh));
      var s=ez(cl(p/.30)),f=ez(cl((p-.30)/.12));
      var rotY=540*s,rotX=14*Math.sin(Math.PI*s),rotZ=-90*f-2.8*f,sc=1+.22*f;
      o.card.style.transform="scale("+sc.toFixed(3)+") rotateZ("+rotZ.toFixed(2)+"deg) rotateX("+rotX.toFixed(2)+"deg) rotateY("+rotY.toFixed(2)+"deg)";
      o.fr.style.transform="translateY(-50%) scale("+sc.toFixed(3)+") rotate("+(-2.8*f).toFixed(2)+"deg)";
      var t=cl((p-.46)/.09),e=1-Math.pow(1-t,3);
      o.st.style.opacity=cl(t*5);
      o.st.style.transform="translateY("+((1-e)*-70).toFixed(1)+"vh) rotate("+(10-14*e).toFixed(2)+"deg) scale("+(1.9-.9*e).toFixed(3)+")";
      var t2=cl((p-.58)/.07);
      o.pm.style.opacity=(t2*.88).toFixed(3);
      o.pm.style.transform="rotate(-9deg) scale("+(1.25-.25*(1-Math.pow(1-t2,3))).toFixed(3)+")";
      var n=cl((p-.68)/.30)*o.chars.length;
      o.chars.forEach(function(c,i){c.style.opacity=(cl(n-i)*c.dataset.o).toFixed(2)});
    });
  }
  function q(){if(!raf)raf=requestAnimationFrame(upd)}
  addEventListener("scroll",q,{passive:true});addEventListener("resize",q);
  new MutationObserver(q).observe(document.body,{childList:true,subtree:true});
  q();
})();

/* all text links: tilt on hover, like the header */
(function(){
  var raf=0;
  function run(){
    raf=0;
    [].forEach.call(document.querySelectorAll("a:not([data-tl])"),function(a){
      a.setAttribute("data-tl","1");
      if(a.closest(".kx,.cs-pn")||a.classList.contains("skip")||a.children.length||!a.textContent.trim())return;
      var s=document.createElement("span");s.className="tl";
      while(a.firstChild)s.appendChild(a.firstChild);a.appendChild(s);
    });
  }
  function q(){if(!raf)raf=requestAnimationFrame(run)}
  new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true});
  q();
})();

/* credits: spec table. Role left, name right; when it scrolls in, each name swings open like a blade, one after the other. */
(function(){
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,io=null;
  function setup(sec){
    if(sec._sp)return;var ul=sec.querySelector(".cs-people");if(!ul||!ul.children.length)return;
    sec._sp=1;sec.classList.add("spec");
    [].forEach.call(ul.children,function(li,i){li.style.setProperty("--d",(i*.16)+"s")});
    if(rm){sec.classList.add("open");return}
    if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("open");io.unobserve(e.target)}})},{threshold:.35});
    io.observe(sec);
  }
  function scan(){[].forEach.call(document.querySelectorAll(".cs-cred.v4"),setup)}
  new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();
})();

/* footer: copyright between the times and "Fold it back up." */
(function(){
  function run(){var l=document.querySelector(".foot-line");if(!l||l.querySelector(".abt-copy"))return;
    var s=document.createElement("span");s.className="abt-copy";s.textContent="\u00a9 "+new Date().getFullYear()+" Stephanie L\u00fcscher";
    var t=l.querySelector(".to-top");l.insertBefore(s,t||null);}
  new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});run();
})();
